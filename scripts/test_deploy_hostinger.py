"""Offline regressions for release verification, interruption and script updates."""
from contextlib import ExitStack
from hashlib import sha256
import os
from pathlib import Path
import shutil
import signal
import stat
import subprocess
import tempfile
import time
import unittest
from unittest.mock import patch
from urllib.parse import unquote, urlsplit
from zipfile import BadZipFile, ZipFile, ZipInfo

import deploy_hostinger as deployer


class ArtifactReleaseTests(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        root = Path(temp.name).resolve()
        self.archive = root / "ci.zip"
        self.scratch = root / ".deploy"
        self.scratch.mkdir()
        self.release = root / "candidate"
        self.previous = root / "previous"
        self.previous.mkdir()
        self.current = root / "current"
        self.current.symlink_to(self.previous)
        self.files = {name: name.encode() for name in deployer.PORTAL_PAGES}
        self.files.update({"404.html": b"missing", "apps/404.html": b"missing app",
                           "apps/_astro/layout.css": b"body {}"})
        self.write_zip()

        # Only the GitHub download is simulated. No Node, npm or build tree is available.
        commands = root / "bin"
        commands.mkdir()
        (commands / "sha256sum").symlink_to(shutil.which("sha256sum"))
        gh = commands / "gh"
        gh.write_text('#!/bin/sh\nexec /bin/cat "$PORTAL_TEST_ZIP"\n')
        gh.chmod(0o755)
        env = patch.dict(os.environ, PATH=str(commands), PORTAL_TEST_ZIP=str(self.archive))
        env.start()
        self.addCleanup(env.stop)

    def write_zip(self):
        with ZipFile(self.archive, "w") as archive:
            for name, data in self.files.items():
                archive.writestr(name, data)

    def stage(self, digest=None):
        digest = digest or sha256(self.archive.read_bytes()).hexdigest()
        deployer.prepare_release(self.release, {"id": 42, "digest": "sha256:" + digest}, self.scratch)

    def test_stages_verified_bytes_and_rechecks_existing_release(self):
        mask = os.umask(0o077)
        try:
            self.stage()
        finally:
            os.umask(mask)
        for name, data in self.files.items():
            file = self.release / name
            self.assertEqual(file.read_bytes(), data)
            self.assertEqual(stat.S_IMODE(file.stat().st_mode), 0o644)
            self.assertEqual(stat.S_IMODE(file.parent.stat().st_mode), 0o755)
        self.stage()
        (self.release / "index.html").write_text("different")
        with self.assertRaisesRegex(ValueError, "File differs from CI"):
            self.stage()
        self.assertEqual((self.release / "index.html").read_text(), "different")
        self.assertEqual(self.current.resolve(), self.previous)

    def test_bad_digest_or_invalid_zip_stops_before_publication(self):
        with self.assertRaisesRegex(ValueError, "checksum"):
            self.stage("0" * 64)
        self.archive.write_bytes(b"invalid zip")
        with self.assertRaises(BadZipFile):
            self.stage()
        self.assertFalse(self.release.exists())
        self.assertEqual(self.current.resolve(), self.previous)

    def test_rejects_non_portal_archive_and_symlink_entries(self):
        self.files.pop("enghub/index.html")
        self.write_zip()
        with self.assertRaisesRegex(ValueError, "enghub/index.html"):
            self.stage()
        with ZipFile(self.archive, "a") as archive:
            link = ZipInfo("enghub/index.html")
            link.external_attr = (stat.S_IFLNK | 0o777) << 16
            archive.writestr(link, "index.html")
        with self.assertRaisesRegex(ValueError, "regular file"):
            self.stage()
        self.assertFalse(self.release.exists())


class DeploymentTests(unittest.TestCase):
    def setUp(self):
        stack = ExitStack()
        self.addCleanup(stack.close)
        root = Path(stack.enter_context(tempfile.TemporaryDirectory())).resolve()
        self.repo = root / "repo"
        self.repo.mkdir()
        self.previous = root / "releases/old"
        self.release = root / "releases/new"
        self.current = root / "current"
        self.journal = root / "releases/.pending-deploy.json"
        self.shared = root / "releases/.retained"
        self.checkout_sha = "abc"
        self.redirects = {}
        self.requests = []
        self.pricing = Path("apps/fsm/pricing/index.html")
        for release in (self.previous, self.release):
            for file in ("index.html", "apps/index.html", "enghub/index.html", "contact/index.html",
                         "sitemap.xml", "apps/_astro/style.css", "404.html", "apps/404.html", self.pricing):
                path = release / file
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_text(str(file))
        self.current.symlink_to(self.previous)
        self.script = self.repo / "deploy_hostinger.py"
        self.script.write_text("original")
        stack.callback(os.chdir, Path.cwd())
        stack.enter_context(patch.object(deployer, "ROOT", root))
        stack.enter_context(patch.object(deployer, "__file__", str(self.script)))
        stack.enter_context(patch.object(deployer, "github"))
        self.sync = stack.enter_context(patch.object(deployer, "sync_main", return_value="abc"))
        stack.enter_context(patch.object(deployer, "portal_artifact", return_value=("new", {})))
        stack.enter_context(patch.object(deployer, "prepare_release"))
        self.served = self.release
        stack.enter_context(patch.object(deployer, "output", side_effect=self.response))
        self.real_activate = deployer.activate
        self.activate = stack.enter_context(patch.object(deployer, "activate", side_effect=self.switch))

    def switch(self, release):
        link = self.current.with_name("next")
        link.symlink_to(release)
        link.replace(self.current)

    def response(self, command, *args):
        if command == "git":
            if args == ("rev-parse", "HEAD"):
                return self.checkout_sha
            self.assertEqual(args[:2], ("ls-remote", "--exit-code"))
            return "abc refs/heads/main"
        self.assertEqual(command, "curl")
        path = unquote(urlsplit(args[-1]).path)
        self.requests.append(path)
        if path in self.redirects:
            return "301\n" + self.redirects[path]
        file = self.served / path.lstrip("/")
        if path.endswith("/"):
            file /= "index.html"
        status = "200"
        if not file.exists() and deployer.retained_asset(Path(path.lstrip("/"))):
            file = self.shared / path.lstrip("/")
        if not file.is_file():
            file = self.served / ("apps/404.html" if path.startswith("/apps/") else "404.html")
            status = "404"
        args[args.index("-o") + 1].write_bytes(file.read_bytes())
        return status

    def test_changed_pricing_page_must_be_live(self):
        (self.release / self.pricing).write_text("revised price")
        self.served = self.previous
        with self.assertRaisesRegex(ValueError, "Public GET /apps/fsm/pricing/"):
            deployer.deploy()
        self.assertEqual(self.current.resolve(), self.previous)
        self.served = self.release
        deployer.deploy()
        self.assertEqual(self.current.resolve(), self.release)

    def test_asset_change_and_deletion_only_release(self):
        asset = Path("apps/diagram 1.svg")
        (self.release / asset).write_text("new artwork")
        self.served = self.previous
        with self.assertRaisesRegex(ValueError, "diagram%201.svg"):
            deployer.deploy()
        (self.release / asset).rename(self.previous / asset)
        with self.assertRaisesRegex(ValueError, "HTTP 200"):
            deployer.deploy()
        self.served = self.release
        deployer.deploy()
        self.assertEqual(self.current.resolve(), self.release)

    def test_interrupted_switch_restores_previous(self):
        def interrupted(target):
            self.switch(target)
            if target == self.release:
                raise KeyboardInterrupt

        self.activate.side_effect = interrupted
        with self.assertRaises(KeyboardInterrupt):
            deployer.deploy()
        self.assertEqual(self.current.resolve(), self.previous)
        self.assertFalse(self.journal.exists())

    def test_retry_after_process_death_checks_changed_page(self):
        (self.release / self.pricing).write_text("revised price")
        child = os.fork()
        if child == 0:
            with patch.object(deployer, "check_site", side_effect=lambda *_: os.kill(os.getpid(), signal.SIGKILL)):
                try:
                    deployer.deploy()
                finally:
                    os._exit(1)
        _, status = os.waitpid(child, 0)
        self.assertEqual(os.waitstatus_to_exitcode(status), -signal.SIGKILL)
        self.assertTrue(self.journal.is_file())
        self.assertEqual(self.current.resolve(), self.release)
        self.served = self.previous
        with self.assertRaisesRegex(ValueError, "Public GET /apps/fsm/pricing/"):
            deployer.deploy()
        self.assertEqual(self.current.resolve(), self.previous)
        self.assertFalse(self.journal.exists())
        self.served = self.release
        deployer.deploy()
        self.assertEqual(self.current.resolve(), self.release)

    def test_retry_waits_for_pending_rename_after_deployer_is_killed(self):
        started = self.repo / "rename-started"
        proceed = self.repo / "rename-proceed"

        def run_locally(sudo, tool, *args):
            self.assertEqual(sudo, "sudo")
            if tool == "ln":
                _, target, link = args
                link.symlink_to(target)
                return
            self.assertEqual(tool, "mv")
            _, link, current = args
            subprocess.run([deployer.sys.executable, "-c", """
from pathlib import Path
import sys
import time

started, proceed, link, current = map(Path, sys.argv[1:])
started.touch()
deadline = time.monotonic() + 10
while not proceed.exists():
    if time.monotonic() > deadline:
        raise TimeoutError("Timed out waiting for the test")
    time.sleep(0.01)
link.replace(current)
""", started, proceed, link, current], check=True)

        with patch.object(deployer, "activate", self.real_activate), patch.object(deployer, "run", run_locally):
            child = os.fork()
            if child == 0:
                try:
                    deployer.run_locked()
                finally:
                    os._exit(1)
        try:
            deadline = time.monotonic() + 5
            while not started.exists() and time.monotonic() < deadline:
                time.sleep(0.01)
            self.assertTrue(started.exists(), "Switch command did not start")
        finally:
            os.kill(child, signal.SIGKILL)
            _, status = os.waitpid(child, 0)
        try:
            self.assertEqual(os.waitstatus_to_exitcode(status), -signal.SIGKILL)
            self.assertEqual(self.current.resolve(), self.previous)
            self.assertTrue(self.journal.is_file())
            with self.assertRaises(BlockingIOError):
                deployer.run_locked()
            self.assertTrue(self.journal.is_file())
        finally:
            proceed.touch()

        deadline = time.monotonic() + 5
        with patch.object(deployer, "github", side_effect=OSError("offline")):
            while True:
                try:
                    deployer.run_locked()
                except BlockingIOError:
                    self.assertLess(time.monotonic(), deadline, "Switch worker kept the lock")
                    time.sleep(0.01)
                except OSError as error:
                    self.assertEqual(str(error), "offline")
                    break
                else:
                    self.fail("Recovery did not reach the GitHub access check")
        self.assertEqual(self.current.resolve(), self.previous)
        self.assertFalse(self.journal.exists())
        self.activate.assert_called_once_with(self.previous)

    def test_hangup_and_termination_restore_previous_immediately(self):
        for signum in (signal.SIGHUP, signal.SIGTERM):
            with self.subTest(signal=signum):
                child = os.fork()
                if child == 0:
                    signal.signal(signum, deployer.interrupted)
                    with patch.object(deployer, "check_site", side_effect=lambda *_: os.kill(os.getpid(), signum)):
                        try:
                            deployer.deploy()
                        except SystemExit as error:
                            os._exit(error.code)
                        finally:
                            os._exit(1)
                _, status = os.waitpid(child, 0)
                self.assertEqual(os.waitstatus_to_exitcode(status), 128 + signum)
                self.assertEqual(self.current.resolve(), self.previous)
                self.assertFalse(self.journal.exists())

    def test_recovery_precedes_github_even_if_switch_did_not_finish(self):
        for active in (self.previous, self.release):
            with self.subTest(active=active):
                deployer.record_switch(self.journal, self.previous, self.release)
                self.switch(active)
                with patch.object(deployer, "github", side_effect=OSError("offline")):
                    with self.assertRaisesRegex(OSError, "offline"):
                        deployer.deploy()
                self.assertEqual(self.current.resolve(), self.previous)
                self.assertFalse(self.journal.exists())

    def test_retry_preserves_a_manual_switch(self):
        other = self.previous.with_name("other")
        other.mkdir()
        deployer.record_switch(self.journal, self.previous, self.release)
        self.switch(other)
        with self.assertRaisesRegex(ValueError, "active release changed"):
            deployer.deploy()
        self.assertEqual(self.current.resolve(), other)
        self.sync.assert_not_called()

    def test_changed_redirect_checks_visitor_url_including_fragment(self):
        file = Path("guides/topics/index.html")
        path = "/guides/topics/"
        target = "/enghub/guides/?view=all#categories-heading"
        for release, destination in ((self.previous, "/old/"), (self.release, target)):
            (release / file).parent.mkdir(parents=True)
            (release / file).write_text(f'<meta http-equiv="refresh" content="0;url={destination}">')
        (self.release / self.pricing).write_text("unrelated price change")
        self.redirects[path] = deployer.SITE + target.partition("#")[0]
        with self.assertRaisesRegex(ValueError, "redirects to"):
            deployer.deploy()
        self.assertEqual(self.current.resolve(), self.previous)
        self.redirects[path] = deployer.SITE + target
        deployer.deploy()
        self.switch(self.previous)
        del self.redirects[path]
        self.served = self.previous
        with self.assertRaisesRegex(ValueError, "Public GET /guides/topics/"):
            deployer.deploy()
        self.served = self.release
        deployer.deploy()
        self.assertIn(path, self.requests)
        self.assertNotIn(path + "index.html", self.requests)

    def test_same_destination_redirect_cannot_hide_stale_pricing(self):
        for release in (self.previous, self.release):
            file = release / "apps/contact/index.html"
            file.parent.mkdir()
            file.write_text(f'<meta http-equiv="refresh" content="0;url=/contact/">{release.name}')
        self.redirects["/apps/contact/"] = deployer.SITE + "/contact/"
        (self.release / self.pricing).write_text("revised price")
        self.served = self.previous
        with self.assertRaisesRegex(ValueError, "Public GET /apps/fsm/pricing/"):
            deployer.deploy()
        self.assertEqual(self.current.resolve(), self.previous)
        self.served = self.release
        deployer.deploy()
        self.assertEqual(self.current.resolve(), self.release)

    def test_assets_survive_switch_and_rollback(self):
        old = deployer.ASSETS / "old.hash.svg"
        new = deployer.ASSETS / "new.hash.svg"
        (self.previous / old).write_bytes(b"old artwork")
        (self.release / new).write_bytes(b"new artwork")
        self.served = self.current
        deployer.deploy()
        self.assertIn("/" + old.as_posix(), self.requests)
        self.assertIn("/" + new.as_posix(), self.requests)
        for active in (self.release, self.previous):
            self.switch(active)
            for path, source in ((new, self.release), (old, self.previous)):
                deployer.check_response(deployer.Probe("/" + path.as_posix(), source / path), self.repo)
        self.assertFalse((self.release / old).exists())
        self.assertFalse((self.previous / new).exists())

    def test_named_images_survive_rollback_at_their_public_urls(self):
        for image in deployer.RETAINED_IMAGES:
            file = self.release / image
            file.parent.mkdir(parents=True, exist_ok=True)
            file.write_text(image.name)
        self.served = self.current
        deployer.deploy()
        self.switch(self.previous)
        for image in deployer.RETAINED_IMAGES:
            probe = deployer.Probe(deployer.public_path(image), self.release / image)
            self.assertEqual(self.requests.count(probe.path), 2)
            deployer.check_response(probe, self.repo)
            self.assertFalse((self.previous / image).exists())

    def test_asset_collision_stops_before_activation(self):
        file = deployer.ASSETS / "same.hash.css"
        (self.previous / file).write_text("original")
        deployer.retain_portal_assets(self.previous.parent)
        (self.release / file).write_text("different")
        with self.assertRaises(subprocess.CalledProcessError):
            deployer.deploy()
        self.assertEqual((self.shared / file).read_text(), "original")
        self.activate.assert_not_called()

    def test_concurrent_switch_is_preserved(self):
        other = self.previous.with_name("other")
        other.mkdir()
        with patch.object(deployer, "check_site", side_effect=lambda *_: self.switch(other)):
            with self.assertRaisesRegex(ValueError, "active release changed"):
                deployer.deploy()
        self.assertEqual(self.current.resolve(), other)
        self.activate.assert_called_once_with(self.release)

    def test_checkout_change_reloads_script_and_helpers_before_artifact_selection(self):
        self.checkout_sha = "old"
        with patch.object(deployer.os, "execv", side_effect=SystemExit) as restart:
            with self.assertRaises(SystemExit):
                deployer.deploy()
        restart.assert_called_once_with(deployer.sys.executable, [deployer.sys.executable, str(self.script)])
        deployer.portal_artifact.assert_not_called()
        self.activate.assert_not_called()


if __name__ == "__main__":
    unittest.main()

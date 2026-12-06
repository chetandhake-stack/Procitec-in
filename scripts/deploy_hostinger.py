"""Publish main and deploy the full Procitec.in portal from the Hostinger checkout."""

import argparse
import fcntl
import json
import os
from pathlib import Path
import shutil
import signal
import stat
import subprocess
import sys
import tempfile
import time
from typing import NamedTuple, Optional
from urllib.parse import quote, urljoin
from uuid import uuid4
from zipfile import BadZipFile, ZipFile

from check_routes import Page, SITE
from release_assets import retain_assets


ROOT = Path("/var/www/procitec-in").resolve()
ACTIONS = "repos/{owner}/{repo}/actions"
ASSETS = Path("apps/_astro")
PORTAL_PAGES = ("index.html", "apps/index.html", "enghub/index.html", "contact/index.html", "sitemap.xml")
RETAINED_IMAGES = (Path("media/figures/harmonic-pcc.svg"), Path("apps/dashflow-og.png"))
INTERRUPT_SIGNALS = (signal.SIGINT, signal.SIGHUP, signal.SIGTERM)


def output(*args):
    return subprocess.check_output(args, text=True).strip()


def run(*args):
    subprocess.run(args, check=True)


def github(path):
    return json.loads(output("gh", "api", f"{ACTIONS}/{path}"))


def sync_main():
    if output("git", "status", "--porcelain"):
        raise ValueError("The VPS checkout has local changes. Review them before deploying.")
    branch = output("git", "rev-parse", "--abbrev-ref", "HEAD")
    if branch not in ("main", "HEAD"):
        raise ValueError("Select main in the VPS checkout before deploying.")
    run("git", "fetch", "origin", "refs/heads/main:refs/remotes/origin/main")
    if branch == "HEAD":
        # The manual runbook can leave the checkout detached at a previous release.
        run("git", "merge-base", "--is-ancestor", "HEAD", "origin/main")
        run("git", "switch", "--detach", "origin/main")
    else:
        run("git", "merge", "--ff-only", "origin/main")
        if output("git", "rev-parse", "HEAD") != output("git", "rev-parse", "origin/main"):
            run("git", "push", "origin", "HEAD:refs/heads/main")
    return output("git", "rev-parse", "HEAD")


def portal_artifact(sha):
    print(f"Waiting for CI on main at {sha} …", flush=True)
    query = f"workflows/ci.yml/runs?branch=main&event=push&head_sha={sha}&per_page=1"
    deadline = time.monotonic() + 1800
    while time.monotonic() < deadline:
        runs = github(query)["workflow_runs"]
        if runs and runs[0]["status"] == "completed":
            workflow = runs[0]
            if workflow["conclusion"] != "success":
                raise ValueError(f"CI {workflow['conclusion']}: {workflow['html_url']}")
            name = f"procitec-portal-{sha}-{workflow['run_attempt']}"
            artifacts = github(f"runs/{workflow['id']}/artifacts?name={name}")["artifacts"]
            for artifact in artifacts:
                if artifact["name"] == name and not artifact["expired"]:
                    return name.removeprefix("procitec-"), artifact
            raise ValueError(f"The full portal artifact is unavailable: {workflow['html_url']}")
        time.sleep(10)
    raise ValueError("CI has not completed within 30 minutes. Retry after it finishes.")


def validate_portal_archive(archive):
    files = set()
    for entry in archive.infolist():
        name = entry.filename.removesuffix("/")
        path = Path(name)
        if not path.parts or path.is_absolute() or ".." in path.parts or path.as_posix() != name:
            raise ValueError(f"Invalid path in the portal ZIP: {entry.filename!r}")
        entry_type = stat.S_IFMT(entry.external_attr >> 16)
        if entry_type not in (0, stat.S_IFDIR if entry.is_dir() else stat.S_IFREG):
            raise ValueError(f"Expected a regular file or directory in the portal ZIP: {name}")
        if not entry.is_dir():
            files.add(name)
    missing = set(PORTAL_PAGES).union({"404.html", "apps/404.html"}) - files
    if missing:
        raise ValueError(f"Missing files in the full portal ZIP: {', '.join(sorted(missing))}")
    if not any(Path(name).parent == ASSETS and name.endswith(".css") for name in files):
        raise ValueError("The portal ZIP is missing its compiled stylesheets.")


def verify_files(archive, directory):
    files = set()
    for path in directory.rglob("*"):
        if path.is_symlink():
            raise ValueError(f"Unexpected symlink in the static release: {path}")
        if path.is_file():
            files.add(path.relative_to(directory).as_posix())
    members = [entry for entry in archive.infolist() if not entry.is_dir()]
    if len(files) != len(members) or files != {entry.filename for entry in members}:
        raise ValueError(f"File list differs from CI in {directory}")
    for entry in members:
        if (directory / entry.filename).read_bytes() != archive.read(entry):
            raise ValueError(f"File differs from CI: {directory / entry.filename}")


def prepare_release(release, artifact, scratch):
    archive_path = scratch / "portal.zip"
    with archive_path.open("wb") as download:
        subprocess.run(["gh", "api", f"{ACTIONS}/artifacts/{artifact['id']}/zip"],
                       stdout=download, check=True)
    digest = output("sha256sum", archive_path).split()[0]
    if f"sha256:{digest}" != artifact["digest"]:
        raise ValueError("The portal ZIP checksum differs from GitHub's digest.")

    with ZipFile(archive_path) as archive:
        validate_portal_archive(archive)
        if release.is_symlink():
            raise ValueError(f"Expected a release directory at {release}")
        if release.exists():
            verify_files(archive, release)
            return
        staged = scratch / "site"
        # The scratch directory stays private. Its published contents must be readable by Nginx.
        old_mask = os.umask(0o022)
        try:
            archive.extractall(staged)
        finally:
            os.umask(old_mask)
        verify_files(archive, staged)
        staged.rename(release)


def activate(release):
    link = ROOT / f"next-{uuid4().hex}"
    run("sudo", "ln", "-sT", release, link)
    # A forked worker keeps the deployment lock open even if the caller dies.
    # Defer the caller's interrupt until the worker can no longer rename current.
    old_mask = signal.pthread_sigmask(signal.SIG_BLOCK, INTERRUPT_SIGNALS)
    try:
        worker = os.fork()
        if worker == 0:
            code = 1
            try:
                for signum in INTERRUPT_SIGNALS:
                    signal.signal(signum, lambda *_: None)
                signal.pthread_sigmask(signal.SIG_SETMASK, old_mask)
                run("sudo", "mv", "-Tf", link, ROOT / "current")
                sync_directory(ROOT)
                code = 0
            except Exception as error:
                print(f"Release switch failed: {error}", file=sys.stderr, flush=True)
            finally:
                os._exit(code)
        _, status = os.waitpid(worker, 0)
    finally:
        signal.pthread_sigmask(signal.SIG_SETMASK, old_mask)
    if status:
        raise ValueError(f"Could not switch the active release to {release}")


def retain_portal_assets(releases):
    shared = releases / ".retained"
    for release in sorted(releases.iterdir()):
        if not release.name.startswith(".") and not release.is_symlink() and (release / ASSETS).is_dir():
            retain_assets(release / "apps", shared / ASSETS)
            for image in RETAINED_IMAGES:
                source, fallback = release / image, shared / image
                if not source.is_file() or fallback.exists():
                    continue
                # The active file takes precedence. Keep a copy for releases
                # that predate the URL, without changing any release artifact.
                fallback.parent.mkdir(parents=True, exist_ok=True)
                with tempfile.TemporaryDirectory(dir=fallback.parent) as tmp:
                    staged = Path(tmp) / fallback.name
                    shutil.copyfile(source, staged)
                    staged.chmod(0o644)
                    staged.replace(fallback)


def retained_asset(file):
    return ASSETS in file.parents or file in RETAINED_IMAGES


class Probe(NamedTuple):
    path: str
    file: Optional[Path]
    status: str = "200"
    destination: Optional[str] = None


def public_path(file):
    path = "/" + quote(file.as_posix())
    return path.removesuffix("index.html") if file.name == "index.html" else path


def redirect_target(file, data):
    if file.suffix != ".html" or b'http-equiv="refresh"' not in data:
        return None
    refresh, = Page(data.decode()).values("meta", "content", **{"http-equiv": "refresh"})
    _, separator, target = refresh.partition(";url=")
    if not separator or not target:
        raise ValueError(f"Missing redirect destination in {file}")
    return urljoin(SITE + public_path(file), target)


def changed_requests(previous, release):
    """Check changed redirect destinations and a representative changed response."""
    if previous == release:
        return []
    old = {p.relative_to(previous) for p in previous.rglob("*") if p.is_file()}
    new = {p.relative_to(release) for p in release.rglob("*") if p.is_file()}
    probes = []
    representative = None
    for file in sorted(new, key=lambda p: (p.name != "index.html", p)):
        data = (release / file).read_bytes()
        before = (previous / file).read_bytes() if file in old else None
        if data == before:
            continue
        path = public_path(file)
        target = redirect_target(file, data)
        probe = Probe(path, release / file, destination=target)
        if path in ("/404.html", "/apps/404.html"):
            probe = Probe(path.replace("404.html", "missing-page-check/"), release / file, "404")
        if target != redirect_target(file, before or b""):
            probes.append(probe)
        elif before is None and file in RETAINED_IMAGES:
            probes.append(probe)
        elif target is None and representative is None and (before is not None or not retained_asset(file)):
            representative = probe

    # Retained fingerprints deliberately stay public, including after rollback.
    removed = sorted(old - new)
    old_asset = next((file for file in removed if ASSETS in file.parents), None)
    if old_asset:
        probes.append(Probe(public_path(old_asset), previous / old_asset))
    for file in removed:
        if retained_asset(file):
            continue
        probe = Probe(public_path(file), None, "404")
        if file.suffix == ".html" and redirect_target(file, (previous / file).read_bytes()):
            probes.append(probe)
        elif representative is None:
            representative = probe
    if representative is not None:
        probes.append(representative)
    return probes


def check_response(probe, scratch):
    body = scratch / "response"
    result = output("curl", "-sS", "--max-time", "20", "-o", body, "-w",
                    "%{http_code}\n%{redirect_url}", SITE + probe.path)
    status, _, location = result.partition("\n")
    if probe.destination and status in ("301", "302", "303", "307", "308"):
        if location == probe.destination:
            return
        raise ValueError(f"Public GET {probe.path} redirects to {location}, expected {probe.destination}.")
    if status != probe.status or (probe.file and body.read_bytes() != probe.file.read_bytes()):
        raise ValueError(f"Public GET {probe.path} differs from the release (HTTP {status}).")


def check_site(release, scratch, changed):
    asset = next((release / ASSETS).glob("*.css"), None)
    if asset is None:
        raise ValueError("The release is missing its compiled stylesheets.")
    for file in PORTAL_PAGES:
        check_response(Probe(public_path(Path(file)), release / file), scratch)
    check_response(Probe(public_path(asset.relative_to(release)), asset), scratch)
    for prefix in ("", "apps/"):
        check_response(Probe("/" + prefix + "missing-page-check/", release / prefix / "404.html", "404"), scratch)
    for probe in changed:
        check_response(probe, scratch)


def sync_directory(directory):
    fd = os.open(directory, os.O_RDONLY)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def record_switch(journal, previous, candidate):
    temp = journal.with_suffix(".tmp")
    with temp.open("w") as file:
        json.dump({"previous": previous.name, "candidate": candidate.name}, file)
        file.flush()
        os.fsync(file.fileno())
    temp.replace(journal)
    sync_directory(journal.parent)


def clear_switch(journal):
    journal.unlink()
    sync_directory(journal.parent)


def recover_switch(journal):
    if not journal.exists():
        return
    record = json.loads(journal.read_text())
    if not isinstance(record, dict) or record.keys() != {"previous", "candidate"}:
        raise ValueError(f"Invalid pending deployment in {journal}")
    targets = []
    for key in ("previous", "candidate"):
        name = record[key]
        if not isinstance(name, str) or not name or Path(name).name != name or name.startswith("."):
            raise ValueError(f"Invalid release name in {journal}")
        target = journal.parent / name
        if not target.is_dir() or target.is_symlink():
            raise ValueError(f"Invalid recorded release: {target}")
        targets.append(target)
    previous, candidate = targets
    if previous == candidate:
        raise ValueError(f"Invalid rollback target in {journal}")
    active = (ROOT / "current").resolve(strict=True)
    if active == candidate:
        activate(previous)
        print(f"Restored {previous}", file=sys.stderr)
    elif active != previous:
        clear_switch(journal)
        raise ValueError(f"The active release changed to {active}. Preserved the operator's selection.")
    clear_switch(journal)


def deploy():
    os.chdir(ROOT / "repo")
    releases = ROOT / "releases"
    journal = releases / ".pending-deploy.json"
    recover_switch(journal)
    previous = (ROOT / "current").resolve(strict=True)
    if previous.parent != releases or not previous.is_dir():
        raise ValueError(f"Unexpected rollback target: {previous}")
    print(f"Rollback target: {previous}", flush=True)
    github("workflows/ci.yml")  # Check Actions access before publishing a local commit.
    script = Path(__file__).resolve()
    original_sha = output("git", "rev-parse", "HEAD")
    sha = sync_main()
    if sha != original_sha:
        print("Checkout updated. Restarting with the synchronized deployment code.", flush=True)
        os.execv(sys.executable, [sys.executable, str(script)])
    name, artifact = portal_artifact(sha)
    release = releases / name
    with tempfile.TemporaryDirectory(dir=releases, prefix=".deploy-") as tmp:
        scratch = Path(tmp)
        prepare_release(release, artifact, scratch)
        retain_portal_assets(releases)
        # A new fingerprint must already be readable so rollback also preserves it.
        for asset in sorted((release / ASSETS).rglob("*")):
            relative = asset.relative_to(release)
            if asset.is_file() and not (previous / relative).exists():
                check_response(Probe(public_path(relative), asset), scratch)
                break
        for image in RETAINED_IMAGES:
            if (release / image).is_file() and not (previous / image).exists():
                check_response(Probe(public_path(image), None), scratch)
        changed = changed_requests(previous, release)
        if output("git", "rev-parse", "HEAD") != sha:
            raise ValueError("The VPS checkout changed during release preparation. Retry the deployment.")
        if output("git", "ls-remote", "--exit-code", "origin", "refs/heads/main").split()[0] != sha:
            raise ValueError("GitHub main advanced during the deployment. Retry for the new commit.")
        if (ROOT / "current").resolve(strict=True) != previous:
            raise ValueError("The active release changed during release preparation. Review before retrying.")
        try:
            if previous != release:
                record_switch(journal, previous, release)
                activate(release)
            check_site(release, scratch, changed)
            if (ROOT / "current").resolve(strict=True) != release:
                raise ValueError("The active release changed during public verification.")
        except BaseException:
            recover_switch(journal)
            raise
        if previous != release:
            clear_switch(journal)
        print(f"Live and verified: {release}")


def interrupted(signum, _frame):
    raise SystemExit(128 + signum)


def run_locked(retain_only=False):
    with (ROOT / "releases/.deploy.lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        if retain_only:
            retain_portal_assets(ROOT / "releases")
        else:
            deploy()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--retain-assets", action="store_true", help="Prepare assets for a manual switch.")
    args = parser.parse_args()
    for signum in (signal.SIGHUP, signal.SIGTERM):
        signal.signal(signum, interrupted)
    try:
        run_locked(args.retain_assets)
    except BlockingIOError:
        sys.exit("Another Hostinger deployment is running.")
    except (OSError, ValueError, BadZipFile, subprocess.CalledProcessError) as error:
        sys.exit(str(error))

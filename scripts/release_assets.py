"""Publish fingerprinted assets without changing bytes at existing URLs."""
import subprocess


def retain_assets(apps, shared):
    source = apps / "_astro"
    shared.mkdir(parents=True, exist_ok=True)
    subprocess.run(["rsync", "-rt", "--ignore-existing", f"{source}/", f"{shared}/"], check=True)
    manifest = subprocess.check_output(
        ["find", ".", "-type", "f", "-exec", "sha256sum", "{}", "+"], cwd=source
    )
    subprocess.run(["sha256sum", "-c", "-"], input=manifest, cwd=shared, check=True,
                   stdout=subprocess.PIPE)

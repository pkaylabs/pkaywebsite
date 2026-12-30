#!/usr/bin/python3 -I
"""Forced SSH command for the unprivileged pkay-publish account."""
import fcntl
import io
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tarfile
import tempfile

SITE = Path("/srv/pkaylabs/site")
RELEASES = SITE / "releases"
MAX_BYTES = 40 * 1024 * 1024


def unpack(data, stage):
    # Materialize only normal files. Never trust ownership, modes or links.
    total = 0
    with tarfile.open(fileobj=io.BytesIO(data), mode="r:") as archive:
        for i, member in enumerate(archive):
            total += member.size
            if i >= 4096 or member.size < 0 or total > MAX_BYTES or member.issparse():
                raise ValueError("Archive exceeds release limits")
            path = Path(member.name)
            if path.is_absolute() or any(part.startswith(".") for part in path.parts):
                raise ValueError("Invalid archive path")
            if member.isdir():
                continue
            if not member.isfile() or not path.parts or path.parts[0] == "server":
                raise ValueError("Invalid archive member")
            target = stage / path
            target.parent.mkdir(parents=True, exist_ok=True)
            with archive.extractfile(member) as source, target.open("xb") as output:
                shutil.copyfileobj(source, output)

    index = (stage / "index.html").read_text()
    assets = re.findall(r'(?:src|href)="(/assets/[\w./-]+)"', index)
    if '<div id="root">' not in index or not any(asset.endswith(".js") for asset in assets):
        raise ValueError("Missing entry point")
    for asset in assets:
        if ".." in Path(asset).parts or not (stage / asset[1:]).is_file():
            raise ValueError("Missing referenced asset")
    return assets


def activate(target):
    link = SITE / ".next"
    link.unlink(missing_ok=True)
    link.symlink_to(target)
    link.replace(SITE / "current")


def check(release, paths):
    for path in paths:
        response = subprocess.check_output([
            "/usr/bin/curl", "-q", "--noproxy", "*", "--fail", "--silent",
            "--show-error", "--max-time", "8", "--resolve",
            "www.pkaylabs.com:443:127.0.0.1", "https://www.pkaylabs.com" + path,
        ])
        if response != (release / path[1:]).read_bytes():
            raise RuntimeError("Unexpected content from Nginx")


def publish():
    command = os.environ.get("SSH_ORIGINAL_COMMAND", "")
    match = re.fullmatch(r"publish ([0-9a-f]{40})", command)
    if not match:
        sys.exit("Expected publish followed by the commit SHA")
    sha = match[1]
    os.umask(0o022)
    data = sys.stdin.buffer.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        sys.exit("Archive too large")
    with (SITE / ".lock").open("a") as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        current = SITE / "current"
        previous = current.readlink() if current.is_symlink() else None
        release = RELEASES / sha
        with tempfile.TemporaryDirectory(dir=RELEASES) as staging:
            stage = Path(staging) / "site"
            stage.mkdir()
            assets = unpack(data, stage)
            if not release.exists():
                stage.rename(release)
            elif (stage / "index.html").read_bytes() != (release / "index.html").read_bytes():
                sys.exit("This commit was already deployed with a different build")

        activate(release)
        try:
            check(release, ["/index.html", *assets])
        except Exception:
            if previous:
                activate(previous)
            else:
                current.unlink()
            raise

        print(f"Verified PKay release {sha} over HTTPS")


if __name__ == "__main__":
    publish()

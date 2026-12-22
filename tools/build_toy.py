#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Build the Bilibili Toy upload zip (pure static runtime files only)."""
from __future__ import annotations

import json
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / ".tmp" / "toy-upload"
ZIP_PATH = ROOT / ".tmp" / "yijie-fanren-toy-1.3.9.zip"

HTML_FILES = [
    "404.html",
    "about.html",
    "account.html",
    "changelog.html",
    "codex.html",
    "hall.html",
    "index.html",
    "life.html",
    "month-1.html",
    "play.html",
    "support.html",
]
ASSET_FILES = ["favicon.svg", "og.png", "dev-usage.js", "dev-usage.json"]


def runtime_files() -> list[Path]:
    files = [ROOT / name for name in HTML_FILES]
    files += sorted((ROOT / "css").glob("*.css"))
    files += sorted((ROOT / "js").glob("*.js"))
    files += [ROOT / "assets" / name for name in ASSET_FILES]
    files.append(ROOT / "version.json")
    return files


def main() -> None:
    files = runtime_files()
    missing = [str(p.relative_to(ROOT)) for p in files if not p.is_file()]
    if missing:
        raise SystemExit("missing runtime files: " + ", ".join(missing))

    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True)

    for src in files:
        rel = src.relative_to(ROOT)
        dst = OUT_DIR / rel
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dst)

    total = sum(p.stat().st_size for p in OUT_DIR.rglob("*") if p.is_file())
    count = sum(1 for p in OUT_DIR.rglob("*") if p.is_file())
    index_size = (OUT_DIR / "index.html").stat().st_size
    if total > 50 * 1024 * 1024:
        raise SystemExit(f"package too large: {total}")
    if index_size > 1024 * 1024:
        raise SystemExit(f"index.html too large: {index_size}")
    if count > 10000:
        raise SystemExit(f"too many files: {count}")

    ZIP_PATH.parent.mkdir(parents=True, exist_ok=True)
    if ZIP_PATH.exists():
        ZIP_PATH.unlink()
    with zipfile.ZipFile(ZIP_PATH, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for p in sorted(OUT_DIR.rglob("*")):
            if p.is_file():
                zf.write(p, p.relative_to(OUT_DIR).as_posix())

    print(
        json.dumps(
            {
                "zip": str(ZIP_PATH),
                "files": count,
                "bytes": total,
                "indexBytes": index_size,
                "zipBytes": ZIP_PATH.stat().st_size,
            },
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()

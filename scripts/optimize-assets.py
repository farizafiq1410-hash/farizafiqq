"""
Optimize portfolio assets for the web.

Reads original files from ./asset (never modified) and writes web-ready
files into ./public/media, which Vite copies as-is into dist/ for Vercel.

Usage (from project root):
    python scripts/optimize-assets.py

Requires: Pillow, PyMuPDF (pip install pillow pymupdf)
"""
from __future__ import annotations

import io
import shutil
from pathlib import Path

import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "asset"
OUT = ROOT / "public" / "media"

FULL_MAX = 1800   # long side for lightbox / detail views
THUMB_MAX = 720   # long side for grids, marquee & cards

# source filename -> clean output path (without extension)
IMAGES: dict[str, str] = {
    # MABIMS 2026
    "kv utama.png": "mabims/kv-utama",
    "kv utama11.png": "mabims/kv-varian-biru",
    "ss mabims.png": "mabims/figma-proses",
    # Wisuda ke-141
    "Videotron Wisuda 7x3.5.png": "wisuda/videotron",
    "Live Report WISUDA.png": "wisuda/live-report",
    "Cover Wisudawan Terbaik 5 Sept.png": "wisuda/wisudawan-terbaik-cover",
    "Cover Wisudawan Terbaik 5 Sept-1.png": "wisuda/wisudawan-terbaik-profil",
    "ss wisuda.png": "wisuda/figma-proses",
    # Hari besar & event
    "event (2).png": "event/hari-guru",
    "event.png": "event/sumpah-pemuda",
    "hi prio doa.png": "event/doa-bersama",
    "daily7.png": "event/akip-informatif",
    "contoh ss event.png": "event/figma-proses",
    # Konten harian PIH
    "Slide 25.png": "daily/uinjkt-news",
    "daily.png": "daily/alumni-joey",
    "daily1.png": "daily/pray-for-ntt",
    "daily2.png": "daily/faktanya-fdikom",
    "daily3.png": "daily/semester-akhir",
    "daily4.png": "daily/uinjkt-insight",
    "daily5.png": "daily/jaga-sikap",
    "medpard baru.png": "daily/medpart-cover",
    "ini medpard baru.png": "daily/medpart-imanity",
    # RDKFM
    "rdk1.png": "rdkfm/pdd-revisi",
    "rdk2.png": "rdkfm/kebiasaan-sebelum-pergi",
    "rdk3.png": "rdkfm/earth-day",
    "rdk4.png": "rdkfm/ekspektasi-maba",
    "rdk5.png": "rdkfm/sertifikat-roffair",
    "rdk6.png": "rdkfm/sertifikat-saos",
    # Personal project
    "per proj.webp": "personal/persona-study",
    "per proj.png": "personal/cuman-temen",
    "per proj.jpg": "personal/sakura-wallpaper",
    "per proj (2).jpg": "personal/blocky-portrait",
    "per proj (3).jpg": "personal/sky-landscape",
    # Pinterest analytics & profile
    "stat2.jpeg": "pinterest/stat-overview",
    "stat1.jpeg": "pinterest/stat-top-pins",
    "profil.jpeg": "profile/profil",
}

COPIES: dict[str, str] = {
    "MUHAMMAD FARIZ AFIQ - CV Revised.pdf": "docs/cv-muhammad-fariz-afiq.pdf",
}

DECK_SOURCE = "ppt vo.pdf"
DECK_DIR = "deck"
DECK_WIDTH = 1600


def save_webp(img: Image.Image, dest: Path, max_side: int, quality: int) -> tuple[int, int]:
    im = img.copy()
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, "WEBP", quality=quality, method=6)
    return im.size


def optimize_images() -> None:
    for src_name, out_stem in IMAGES.items():
        src_path = SRC / src_name
        if not src_path.exists():
            print(f"  [skip] missing: {src_name}")
            continue
        with Image.open(src_path) as raw:
            img = raw.convert("RGB")
        full = save_webp(img, OUT / f"{out_stem}.webp", FULL_MAX, 82)
        save_webp(img, OUT / f"{out_stem}-sm.webp", THUMB_MAX, 78)
        print(f"  [img] {src_name} -> {out_stem}.webp {full}")


def copy_files() -> None:
    for src_name, out_rel in COPIES.items():
        src_path = SRC / src_name
        if not src_path.exists():
            print(f"  [skip] missing: {src_name}")
            continue
        dest = OUT / out_rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src_path, dest)
        print(f"  [copy] {src_name} -> {out_rel}")


def render_deck() -> None:
    src_path = SRC / DECK_SOURCE
    if not src_path.exists():
        print(f"  [skip] missing deck: {DECK_SOURCE}")
        return

    deck_out = OUT / DECK_DIR
    deck_out.mkdir(parents=True, exist_ok=True)
    light_pdf = pymupdf.open()

    with pymupdf.open(src_path) as doc:
        for i, page in enumerate(doc, start=1):
            zoom = DECK_WIDTH / page.rect.width
            pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), alpha=False)
            img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)

            stem = f"slide-{i:02d}"
            save_webp(img, deck_out / f"{stem}.webp", DECK_WIDTH, 82)
            save_webp(img, deck_out / f"{stem}-sm.webp", 480, 75)

            # lightweight downloadable PDF rebuilt from rendered slides
            buf = io.BytesIO()
            img.save(buf, "JPEG", quality=80, optimize=True)
            pdf_page = light_pdf.new_page(width=page.rect.width, height=page.rect.height)
            pdf_page.insert_image(pdf_page.rect, stream=buf.getvalue())
            print(f"  [deck] slide {i:02d} {img.size}")

    light_pdf.set_metadata({"title": "Deck AMH 2026 — Pengabdian Masyarakat Desa Bojong Menteng", "author": "Muhammad Fariz Afiq"})
    light_pdf.save(OUT / "docs" / "deck-amh-2026.pdf", garbage=4, deflate=True)
    light_pdf.close()


if __name__ == "__main__":
    print("Optimizing images...")
    optimize_images()
    print("Copying documents & video...")
    copy_files()
    print("Rendering deck slides...")
    (OUT / "docs").mkdir(parents=True, exist_ok=True)
    render_deck()
    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"Done. public/media total: {total / 1_048_576:.2f} MB")

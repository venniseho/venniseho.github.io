"""Prepare an explicit public-only artifact for GitHub Pages. No dependencies."""

from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "dist"
PUBLIC_FILES = (
    "index.html",
    ".nojekyll",
    "css/styles.css",
    "js/theme.js",
    "js/main.js",
    "assets/images/profile.jpg",
    "assets/images/favicon.svg",
    "assets/documents/CV.pdf",
    "assets/documents/research/closure-metrics-report.pdf",
    "assets/documents/research/perceptual-grouping-poster.pdf",
)


def build():
    # Do not sweep the repository: only these reviewed public files can deploy.
    if OUTPUT.exists():
        if OUTPUT.is_symlink() or OUTPUT.resolve().parent != ROOT:
            raise RuntimeError("Output must be the dist directory in this checkout.")
        shutil.rmtree(OUTPUT)
    OUTPUT.mkdir()
    for name in PUBLIC_FILES:
        source = ROOT / name
        if source.is_symlink() or not source.is_file():
            raise RuntimeError(f"Expected a regular public file: {name}")
        destination = OUTPUT / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, destination)
    print(f"Prepared {len(PUBLIC_FILES)} public files in {OUTPUT}")


if __name__ == "__main__":
    build()

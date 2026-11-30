"""Convert a complete batch of portfolio files into gallery assets."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import tempfile


ROOT = Path(__file__).resolve().parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("files", type=Path, nargs="+")
    files = [path.resolve(strict=True) for path in parser.parse_args().files]
    for path in files:
        if not path.is_file() or path.suffix.lower() not in {".pdf", ".png"}:
            parser.error(f"Expected a PDF or PNG file: {path}")

    # Each batch gets its own asset paths so existing pages stay usable during retries.
    media = ROOT / "media"
    media.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=ROOT) as temporary:
        staging = Path(temporary)
        batch = media / staging.name
        projects = []
        for index, path in enumerate(files, 1):
            destination = staging / str(index)
            destination.mkdir()
            if path.suffix.lower() == ".pdf":
                subprocess.run(
                    ["pdftoppm", "-scale-to", "2000", "-png", str(path), str(destination / "page")],
                    check=True,
                )
                images = sorted(destination.glob("page-*.png"),
                                key=lambda image: int(image.stem.split("-")[-1]))
                if not images:
                    raise ValueError(f"No pages rendered: {path.name}")
            else:
                images = [destination / "image.png"]
                shutil.copyfile(path, images[0])
            projects.append({
                "title": path.stem,
                "type": path.suffix.lower()[1:],
                "images": [(batch / image.relative_to(staging)).relative_to(ROOT).as_posix()
                           for image in images],
            })

        manifest = staging / "projects.js"
        manifest.write_text("window.portfolioProjects = " + json.dumps(projects, indent=2) + ";\n",
                            encoding="utf-8")
        batch.mkdir()
        for index in range(1, len(files) + 1):
            shutil.move(staging / str(index), batch)
        manifest.replace(ROOT / "projects.js")


if __name__ == "__main__":
    main()

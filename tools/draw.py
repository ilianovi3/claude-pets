"""Every pet in every pose as one picture, large and at about the real size.

    uv run --no-project --with pillow python tools/draw.py [out.png] [pet ...]

Reads pets/hooks/pets/*.ts, so what it draws is what the terminal will show. Stops at a row that is not 16 letters.
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw

WIDTH, HEIGHT = 16, 14
DARK, LIGHT = "#1E1E1E", "#FFFFFF"


def rows(text: str) -> dict[int, str]:
    return {int(n): r for n, r in re.findall(r"(\d+): '([.A-Z]+)'", text)}


def pets(folder: Path) -> dict[str, dict]:
    found = {}
    for file in sorted(folder.glob("*.ts")):
        for name, body in re.findall(r"export const (\w+): Pet = \{\n(.*?)\n\}\n", file.read_text(encoding="utf-8"), re.S):
            colors = dict(re.findall(r"(\w): '(#\w{6})'", body))
            if base := re.match(r"  \.\.\.(\w+),$", body, re.M):
                # Another coat of a pet above it.
                found[name] = {**found[base[1]], "colors": colors}
                continue
            face = re.findall(r"^    '([.A-Z]+)',$", body, re.M)
            eyes = {k: rows(re.search(rf"^  {k}: \{{(.*?)\}},$", body, re.M | re.S).group(1)) for k in ("left", "right", "shut", "glad")}
            work = [rows(x) for x in re.findall(r"\{([^{}]*)\}", body.split("  work: [")[1])]
            assert len(face) == HEIGHT, f"{name}: {len(face)} rows"
            for row in [*face, *(r for p in [*eyes.values(), *work] for r in p.values())]:
                assert len(row) == WIDTH, f"{name}: {row!r} is {len(row)} wide"
                assert set(row) <= {".", *colors}, f"{name}: {row!r} has a letter with no colour"
            found[name] = {"colors": colors, "face": face, **eyes, "work": work, "free": "  isFree: true,\n" in body}
    return found


def draw(to: Path, chosen: list[str]) -> None:
    all_pets = pets(Path(__file__).parent.parent / "pets" / "hooks" / "pets")
    shown = {k: v for k, v in all_pets.items() if not chosen or k in chosen}
    # A long story goes on in the next line.
    columns = 14
    lines = {name: -(-(4 + len(pet["work"])) // columns) for name, pet in shown.items()}
    big, small, step = 8, 3, 145
    out = Image.new("RGB", (columns * step + 90, sum(lines.values()) * 135), DARK)
    pen = ImageDraw.Draw(out)
    line = 0
    for name, pet in shown.items():
        poses = [{}, pet["left"], pet["shut"], pet["glad"], *pet["work"]]

        def paint(pose: dict[int, str], x0: int, y0: int, size: int) -> None:
            for y, row in enumerate(pose.get(n, r) for n, r in enumerate(pet["face"])):
                for x, letter in enumerate(row):
                    if letter != ".":
                        a, b = x0 + x * size, y0 + y * size
                        pen.rectangle((a, b, a + size - 1, b + size - 1), fill=pet["colors"][letter])

        top = line * 135 + 12
        for i, pose in enumerate(poses):
            paint(pose, 10 + i % columns * step, top + i // columns * 135, big)
        # At its size in a terminal, on dark and on light.
        x = columns * step + 15
        pen.rectangle((x - 10, top + 52, x + 60, top + 110), fill=LIGHT)
        paint({}, x, top, small)
        paint({}, x, top + 60, small)
        line += lines[name]
    out.save(to)


if __name__ == "__main__":
    args = sys.argv[1:]
    target = Path(args.pop(0)) if args and args[0].endswith(".png") else Path("pets.png")
    draw(target, args)
    print(target)

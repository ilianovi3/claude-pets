"""The README's pictures: docs/title.png, docs/working.gif, docs/library.gif, docs/menu.gif, docs/scene-*.gif; the plugin's icon; docs/social.png for shared links.

    uv run --no-project --with pillow python tools/media.py [title] [working] [library] [menu] [scenes] [icon] [social]

The pets come from pets/hooks/pets/*.ts and move as pets/hooks/pet.tsx moves them. The terminal is drawn here, with made-up text.
"""
import math
import re
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from draw import pets

ROOT = Path(__file__).parent.parent
PLUGIN = ROOT / "pets"
MENLO = "/System/Library/Fonts/Menlo.ttc"
if not Path(MENLO).exists():
    # Its free sister, for the library GIF drawn on GitHub's Linux.
    MENLO = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"
NIGHT = "#0D1319"
TEXT, DIM, FAINT = "#D6DADF", "#8A9199", "#3C454E"
TICK = 600
STARS = [(3, 70, "*"), (9, 12, "."), (17, 88, "+"), (24, 6, "*"), (33, 93, "."), (41, 9, "."), (48, 90, "*"), (57, 5, "+"), (66, 94, "."),
         (74, 10, "*"), (83, 89, "."), (90, 7, "."), (96, 60, "*"), (98, 25, "."), (1.5, 30, ".")]

PETS = pets(PLUGIN / "hooks" / "pets")
CARDS = {
    key: (name, glad)
    for key, name, glad in re.findall(r"^  (\w+): \{ name: '([^']+)'.*?glad: '([^']+)'", (PLUGIN / "hooks/pets/cards.ts").read_text("utf-8"), re.M)
}

ABOUT = dict(re.findall(r"^  (\w+): \{.*?about: '([^']+)'", (PLUGIN / "hooks/pets/cards.ts").read_text("utf-8"), re.M))
BUSY = dict(re.findall(r"^  (\w+): \{.*?busy: '([^']+)'", (PLUGIN / "hooks/pets/cards.ts").read_text("utf-8"), re.M))


def sky(width: int, height: int, pen: ImageDraw.ImageDraw, size: int) -> None:
    for x, y, star in STARS:
        a, b = int(x / 100 * width), int(y / 100 * height)
        arms = {"*": [(0, 0), (1, 0), (-1, 0), (0, 1), (0, -1)], "+": [(0, 0), (1, 0)], ".": [(0, 0)]}[star]
        for dx, dy in arms:
            pen.rectangle((a + dx * size, b + dy * size, a + dx * size + size - 1, b + dy * size + size - 1), fill="#4A5661" if star == "*" else FAINT)


def pose_of(pet: dict, tick: int, mood: str) -> dict[int, str]:
    """As hooks/pet.tsx: the work frame, a look aside, joy, a blink."""
    pose: dict[int, str] = {}
    if mood == "works":
        pose |= pet["work"][tick % len(pet["work"])]
        pose |= [pet["left"], {}, pet["right"]][tick // 3 % 3]
        if pet["free"]:
            return pose
    if mood == "glad":
        pose |= pet["glad"]
    elif tick % 9 == 8:
        pose |= pet["shut"]
    return pose


def paint(pen: ImageDraw.ImageDraw, rows: list[str], colors: dict[str, str], x0: int, y0: int, size: int) -> None:
    for y, row in enumerate(rows):
        for x, letter in enumerate(row):
            if letter != ".":
                a, b = x0 + x * size, y0 + y * size
                pen.rectangle((a, b, a + size - 1, b + size - 1), fill=colors[letter])


def rows_of(pet: dict, pose: dict[int, str]) -> list[str]:
    return [pose.get(i, row) for i, row in enumerate(pet["face"])]


def save(frames: list[tuple[Image.Image, int]], to: Path) -> None:
    """Equal neighbours make one longer frame; one palette for all, so nothing flickers."""
    joined: list[list] = []
    for image, ms in frames:
        if joined and joined[-1][0].tobytes() == image.tobytes():
            joined[-1][1] += ms
        else:
            joined.append([image, ms])
    some = [joined[i * len(joined) // 12][0] for i in range(12)]
    sheet = Image.new("RGB", (some[0].width, some[0].height * 12))
    for i, image in enumerate(some):
        sheet.paste(image, (0, i * image.height))
    palette = sheet.quantize(255, dither=Image.Dither.NONE)
    flat = [image.quantize(palette=palette, dither=Image.Dither.NONE) for image, _ in joined]
    flat[0].save(to, save_all=True, append_images=flat[1:], duration=[ms for _, ms in joined], loop=0, optimize=False, disposal=1)
    print(to, f"{to.stat().st_size // 1024} KB, {len(joined)} frames, {sum(ms for _, ms in joined) / 1000:.1f} s")


# ---- The title: every letter is an animal, by its ears and eyes alone; the first one is Claude. ----

PALE = "#EDE8DF"
TITLE = [
    [
        "...........",
        "...........",
        "...........",
        ".##########",
        "###.###.###",
        "###.###.###",
        "###########",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "###########",
        "###########",
        ".##########",
    ],
    [
        ".###.......",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
        "####.#...#.",
        "###########",
        "#####.###.#",
        "###########",
        "###########",
        "###########",
    ],
    [
        "#.........#",
        "##.......##",
        "###.....###",
        "###########",
        "###########",
        "###.###.###",
        "###########",
        "###########",
        "####...####",
        "####...####",
        "###########",
        "###########",
        "####...####",
        "####...####",
        "####...####",
    ],
    [
        ".##.....##.",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "###########",
        "###.###.###",
        "###########",
        "###########",
        "###########",
        ".#########.",
    ],
    [
        "...........",
        "...........",
        "...........",
        "#########..",
        "##########.",
        "###.###.###",
        "###########",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "####...####",
        "###########",
        "##########.",
        "#########..",
    ],
    [
        "...........",
        ".#.......#.",
        "###.....###",
        "###########",
        "###########",
        "###.###.###",
        "###########",
        "####.......",
        "####.......",
        "########...",
        "########...",
        "####.......",
        "###########",
        "###########",
        "###########",
    ],
    None,
    [
        "#.........#",
        "##.......##",
        "###.....###",
        "###########",
        "###########",
        "###.###.###",
        "###########",
        "####...####",
        "####...####",
        "###########",
        "##########.",
        "####.......",
        "####.......",
        "####.......",
        "####.......",
    ],
    [
        "...........",
        ".#.......#.",
        "###.....###",
        "###########",
        "###########",
        "###.###.###",
        "###########",
        "####.......",
        "####.......",
        "########...",
        "########...",
        "####.......",
        "###########",
        "###########",
        "###########",
    ],
    [
        "..##...##..",
        "..##...##..",
        "..##...##..",
        "###########",
        "###########",
        "###.###.###",
        "###########",
        "...#####...",
        "...#####...",
        "...#####...",
        "...#####...",
        "...#####...",
        "...#####...",
        "...#####...",
        "...#####...",
    ],
    [
        "...........",
        "...........",
        "...##.##...",
        ".##########",
        "###########",
        "###.###.###",
        "###########",
        "####.......",
        "##########.",
        ".##########",
        ".......####",
        ".......####",
        "###########",
        "###########",
        "##########.",
    ],
]


GAP, SPACE = 2, 6
TITLE_WIDTH = sum(SPACE if x is None else 11 + GAP for x in TITLE) - GAP


def letters(pen: ImageDraw.ImageDraw, x0: int, y0: int, size: int) -> None:
    x = 0
    for i, rows in enumerate(TITLE):
        if rows is None:
            x += SPACE
            continue
        assert len(rows) == 15 and all(len(r) == 11 for r in rows), [len(r) for r in rows]
        paint(pen, rows, {"#": PALE if i else ORANGE}, x0 + x * size, y0, size)
        x += 11 + GAP


def title() -> None:
    size = 9
    canvas = Image.new("RGB", ((TITLE_WIDTH + 12) * size, 27 * size), NIGHT)
    letters(ImageDraw.Draw(canvas), 6 * size, 6 * size, size)
    canvas.save(ROOT / "docs/title.png", optimize=True)
    print(ROOT / "docs/title.png", canvas.size)


# ---- Claude at work, Patrick beside it. ----

COLUMNS, ROWS, CW, CH = 100, 27, 10, 20
ORANGE, GREEN, RED = "#D97757", "#6CC070", "#E0707A"
ASK = "fix the login test, it fails at midnight"
# When it comes, in ms after Enter, and the runs of a line.
SCRIPT = [
    (900, [("● ", TEXT), ("I'll read the test and the code it covers.", TEXT)]),
    (900, []),
    (1900, [("● ", GREEN), ("Read 2 files", TEXT)]),
    (1900, []),
    (3600, [("● ", GREEN), ("Update", "bold"), ("(src/session.ts)", TEXT)]),
    (3600, [("  └ Added 1 line, removed 1 line", DIM)]),
    (3600, [("     41 - ", RED), ("return expires.getDate() > now.getDate()", RED)]),
    (3600, [("     41 + ", GREEN), ("return expires.getTime() > now.getTime()", GREEN)]),
    (3600, []),
    (5600, [("● ", GREEN), ("Bash", "bold"), ("(npm test)", TEXT)]),
    (8000, [("  └ 42 passed", DIM)]),
    (8000, []),
    (9600, [("● ", TEXT), ("Fixed. It compared days where it had to compare moments.", TEXT)]),
]
DONE = 9600


def working() -> None:
    plain, bold, small = ImageFont.truetype(MENLO, 16), ImageFont.truetype(MENLO, 16, index=1), ImageFont.truetype(MENLO, 15)
    hare = PETS["patrick"]
    typed_at, step = 700, 60
    enter = typed_at + len(ASK) * step + 500
    enter += -enter % TICK
    end = enter + DONE + 4800
    frames = []

    for ms in range(0, end, 60):
        canvas = Image.new("RGB", (COLUMNS * CW, ROWS * CH), NIGHT)
        pen = ImageDraw.Draw(canvas)
        since = ms - enter
        is_working = 0 <= since < DONE

        def put(row: float, column: int, runs: list[tuple[str, str]]) -> None:
            x = column * CW
            for text, color in runs:
                for letter in text:
                    pen.text((x, int(row * CH)), letter, font=bold if color == "bold" else plain, fill=TEXT if color == "bold" else color)
                    x += CW

        put(1, 2, [("Claude Code", "bold")])
        put(2, 2, [("~/projects/my-app", DIM)])
        if since >= 0:
            pen.rectangle((CW, int(3.9 * CH), (5 + len(ASK)) * CW, 5 * CH), fill="#252D35")
            put(4, 2, [("> ", DIM), (ASK, TEXT)])
            for i, (at, runs) in enumerate(SCRIPT):
                if since >= at:
                    put(6 + i, 2, runs)
        if is_working:
            star = "·+*✻*+"[since // 120 % 6]
            below = 6 + sum(since >= at for at, _ in SCRIPT)
            put(below, 2, [(f"{star} Nibbling…", ORANGE), (f" ({since // 1000 + 1}s · ↓ {0.3 + since / 4000:.1f}k tokens)", DIM)])
        # The prompt keeps clear of the pet, as in Claude Code.
        for row in (20.4, 22.6):
            pen.line((CW, int(row * CH), 80 * CW, int(row * CH)), fill="#5B6570", width=1)
        text = "" if since >= 0 else ASK[: max(0, (ms - typed_at) // step)]
        put(21, 2, [("> ", DIM), (text, TEXT)])
        if ms // 540 % 2 == 0 or 0 < len(text) < len(ASK):
            pen.rectangle(((4 + len(text)) * CW, 21 * CH, (5 + len(text)) * CW - 1, 22 * CH), fill="#9AA3AD")
        put(23, 2, [("esc to interrupt" if is_working else "? for shortcuts", DIM)])

        tick = (ms - enter) // TICK
        mood = "works" if is_working else "glad" if DONE <= since < DONE + 7 * TICK else "waits"
        word = {"works": "crunch", "glad": CARDS["patrick"][1], "waits": ""}[mood]
        paint(pen, rows_of(hare, pose_of(hare, tick, mood)), hare["colors"], 82 * CW, int(18.2 * CH), CW)
        pen.text((90 * CW, int(17.4 * CH)), word, font=small, fill=DIM, anchor="mm")
        frames.append((canvas, 60))
    save(frames, ROOT / "docs/working.gif")


# ---- Every pet there is. ----

SHELF = [
    (kind, re.findall(r"'(\w+)'", names))
    for kind, names in re.findall(r"^  (\w+): \[(.*)\],$", (PLUGIN / "hooks/pets/index.ts").read_text("utf-8"), re.M)
]


def library() -> None:
    size, width, height = 9, 232, 222
    name_font, kind_font = ImageFont.truetype(MENLO, 16), ImageFont.truetype(MENLO, 14)
    order = [(kind, name) for kind, names in SHELF for name in names]
    assert sorted(n + v for _, n in order for v in ("", "Whole")) == sorted(PETS), "a pet is missing on the shelf, or one of its views"
    across = 6
    down = -(-len(order) // across)
    aside = (across * down - len(order)) * width // 2
    frames = []
    for tick in range(24):
        canvas = Image.new("RGB", (width * across + 40, height * down + 30), NIGHT)
        pen = ImageDraw.Draw(canvas)
        sky(*canvas.size, pen, 3)
        for i, (kind, name) in enumerate(order):
            x, y = 20 + i % across * width + (aside if i // across == down - 1 else 0), 15 + i // across * height
            # Whole, then the face.
            pet = PETS[name + "Whole" if tick < 12 else name]
            # Each finishes its work at its own time; Patrick needs two cabbages of eight frames.
            # The beaver starts from its seat, or its walk is all there is to see.
            own = (tick + (0 if name == "beaver" else i * 5 % 8)) % 24
            mood = "works" if own < 16 else "glad" if own < 21 else "waits"
            pen.rounded_rectangle((x + 8, y + 8, x + width - 8, y + height - 8), 6, fill=NIGHT, outline="#2C363F", width=1)
            paint(pen, rows_of(pet, pose_of(pet, own, mood)), pet["colors"], x + (width - 16 * size) // 2, y + 36, size)
            pen.text((x + 22, y + 18), kind, font=kind_font, fill="#6B7681")
            word = CARDS[name][1] if mood == "glad" else BUSY.get(name, "") if mood == "works" else ""
            pen.text((x + width - 22, y + 18), word, font=kind_font, fill=DIM, anchor="ra")
            pen.text((x + width // 2, y + height - 30), CARDS[name][0], font=name_font, fill=TEXT, anchor="mm")
        frames.append((canvas, TICK))
    save(frames, ROOT / "docs/library.gif")


# ---- How to open the menu and take a pet: the command in large pixels, the menu itself, the keys as they are pressed. ----

GLYPHS = {
    ">": (0, ["##....", ".##...", "..##..", "...##.", "..##..", ".##...", "##...."]),
    "/": (-3, ["....##", "....##", "...##.", "...##.", "..##..", "..##..", ".##...", ".##...", "##....", "##...."]),
    "p": (0, ["#######.", "########", "##....##", "##....##", "##....##", "########", "#######.", "##......", "##......", "##......"]),
    "e": (0, [".######.", "########", "##....##", "########", "##......", "########", ".#######"]),
    "t": (-2, ["..##....", "..##....", "########", "########", "..##....", "..##....", "..##....", "..######", "...#####"]),
}
MENU_CARDS = ["claude", "red", "maineCoon", "fox"]
# When each key goes down, in ms: the menu opens, one kind to the right, two styles down, the pet is taken.
OPEN, RIGHT, DOWN, TAKE, SEATED, LAST = 1800, 3600, (4600, 5500), 6600, 7900, 10800


def menu() -> None:
    """docs/menu.gif, and its still with everything on it as docs/menu.png."""
    width, height, cw, ch, big = 1240, 680, 10, 20, 8
    font, bold, cap = ImageFont.truetype(MENLO, 16), ImageFont.truetype(MENLO, 16, index=1), ImageFont.truetype(MENLO, 20, index=1)
    shelf = dict(SHELF)
    kinds = [next(names for names in shelf.values() if name in names) for name in MENU_CARDS]
    left, top = (width - (4 * 28 + 3 * 2) * cw) // 2, 190

    def ease(ms: float, start: float, length: float) -> float:
        share = min(1.0, max(0.0, (ms - start) / length))
        return 1 - (1 - share) ** 3

    def frame(ms: int) -> Image.Image:
        canvas = Image.new("RGB", (width, height), NIGHT)
        pen = ImageDraw.Draw(canvas)
        tick = ms // TICK
        is_menu = OPEN <= ms < SEATED
        sky(width, height, pen, 3)

        def key(x: int, y: int, wide: int, text: str, is_down: bool) -> None:
            y += 4 * is_down
            if not is_down:
                pen.rounded_rectangle((x, y + 5, x + wide, y + 49), 8, fill="#2C363F")
            pen.rounded_rectangle((x, y, x + wide, y + 44), 8, fill=ORANGE if is_down else "#1B232B", outline=ORANGE if is_down else "#5B6570", width=2)
            pen.text((x + wide // 2, y + 22), text, font=cap, fill=NIGHT if is_down else TEXT, anchor="mm")

        def is_down(*at: int) -> bool:
            return any(0 <= ms - x < 260 for x in at)

        # The prompt: in the middle, over the cards while they are there, then back.
        up = ease(ms, OPEN, 450) - ease(ms, SEATED, 450)
        x, y = int(170 + 165 * up), int(300 - 246 * up)
        # No star between the letters or the keys.
        pen.rectangle((x - 10, y - 30, x + 570, y + 90), fill=NIGHT)
        if is_menu:
            pen.rectangle((170, 570, 1100, 650), fill=NIGHT)
        typed = "/pet"[: max(0, (ms - 600) // 170)] if ms < SEATED else ""
        at = x
        for i, letter in enumerate("> " + typed):
            if letter == " ":
                at += 3 * big
                continue
            shift, rows = GLYPHS[letter]
            paint(pen, rows, {"#": ORANGE if i else DIM}, at, y + shift * big, big)
            at += (len(rows[0]) + 2) * big
        if not is_menu and (ms // 500 % 2 == 0 or 600 < ms < OPEN):
            pen.rectangle((at, y - 2 * big, at + 4 * big, y + 8 * big), fill="#9AA3AD")
        if 1300 <= ms < SEATED:
            key(x + 450, y + 2, 110, "Enter", is_down(OPEN - 150))

        # Sparks fly from the key when it goes down.
        burst = (ms - OPEN + 100) / 700
        if 0 <= burst < 1:
            for i in range(28):
                turn, far = i * math.tau / 28, (120 + i * 53 % 190) * ease(burst, 0, 1)
                a, b, dot = 675 +int(far * 1.7 * math.cos(turn)), 325 + int(far * math.sin(turn)), int(10 * (1 - burst)) + 2
                pen.rectangle((a, b, a + dot, b + dot), fill=(ORANGE, "#F2C14E", PALE)[i % 3])

        # Who sits beside the prompt: Claude before, the taken one after.
        if not is_menu:
            pet = PETS["claudeWhole" if ms < OPEN else "dalmatianWhole"]
            own = (ms - SEATED) // TICK
            mood = "works" if ms < OPEN else "glad" if own < 3 else "works"
            paint(pen, rows_of(pet, pose_of(pet, tick, mood)), pet["colors"], 860, 226, 14)
            if mood == "glad":
                pen.text((972, 196), CARDS["dalmatian"][1], font=cap, fill=TEXT, anchor="mm")
            return canvas

        front = int(ms >= RIGHT)
        style = sum(ms >= x for x in DOWN)
        for i, names in enumerate(kinds):
            rise = ease(ms, OPEN + 100 + i * 90, 450)
            if rise == 0:
                continue
            is_at = i == front
            turned = style if i == 1 else 0
            name = names[turned]
            x, y = left + i * 30 * cw, top + (0 if is_at else ch) + int(420 * (1 - rise))
            ink, frame_ink = (TEXT, PALE) if is_at else (DIM, "#5B6570")
            if is_at and ms >= TAKE:
                frame_ink = ORANGE
            pen.rounded_rectangle((x + 5, y + 10, x + 28 * cw - 5, y + 13 * ch - 10), 4, fill=NIGHT, outline=frame_ink, width=3 if frame_ink == ORANGE else 2 if is_at else 1)
            if name == ("dalmatian" if ms >= TAKE else "claude"):
                pen.text((x + 25, y + 30), "★", font=font, fill=ORANGE if ms >= TAKE else TEXT, anchor="mm")
            pet = PETS[name + "Whole"]
            pose = pose_of(pet, tick, "glad" if ms >= TAKE else "works") if is_at else {}
            paint(pen, rows_of(pet, pose), pet["colors"], x + 6 * cw, y + 2 * ch, cw)
            dots = ["●" if n == turned else "○" for n in range(len(names))]
            line = (" " if len(names) < 9 else "").join(dots) if len(names) > 1 else ""
            middle = x + 14 * cw
            pen.text((middle, y + 9 * ch + 10), f"↑ {line} ↓" if is_at and line else line, font=font, fill=ink, anchor="mm")
            pen.text((middle, y + 10 * ch + 10), CARDS[name][0], font=bold if is_at else font, fill=ink, anchor="mm")
            if is_at:
                pen.text((middle, y + 11 * ch + 10), ABOUT[name], font=font, fill=DIM, anchor="mm")

        if ms >= OPEN + 700:
            pen.text((width // 2, 482), f"{len(SHELF) + 1 - len(kinds)} more ›", font=font, fill=DIM, anchor="mm")
            words = [("Enter", "take"), ("Space", "face"), ("F", "favourite"), ("S", "shuffle: styles, 5 min")]
            x = (width - (sum(len(a) + len(b) + 1 for a, b in words) + 6) * cw) // 2
            for name, does in words:
                for letters_, face, ink in ((name + " ", bold, TEXT), (does + "  ", font, DIM)):
                    for letter in letters_:
                        pen.text((x, 512), letter, font=face, fill=ink)
                        x += cw
            y = 582
            key(180, y, 48, "←", False)
            key(236, y, 48, "→", is_down(RIGHT))
            pen.text((302, y + 24), "pick a pet", font=cap, fill=TEXT, anchor="lm")
            key(494, y, 48, "↑", False)
            key(550, y, 48, "↓", is_down(*DOWN))
            pen.text((616, y + 24), "change its style", font=cap, fill=TEXT, anchor="lm")
            key(870, y, 110, "Enter", is_down(TAKE))
            pen.text((998, y + 24), "take it", font=cap, fill=TEXT, anchor="lm")
        return canvas

    save([(frame(ms), 60) for ms in range(0, LAST, 60)], ROOT / "docs/menu.gif")
    frame(RIGHT - 300).save(ROOT / "docs/menu.png", optimize=True)


def scenes() -> None:
    """The two scenes README shows beside the words they were asked for with: docs/scene-beaver.gif, docs/scene-cowboy.gif."""
    size = 14
    for name in ("beaver", "cowboy"):
        pet = PETS[name + "Whole"]
        frames = []
        for tick in range(len(pet["work"])):
            canvas = Image.new("RGB", (20 * size, 18 * size), NIGHT)
            paint(ImageDraw.Draw(canvas), rows_of(pet, pose_of(pet, tick, "works")), pet["colors"], 2 * size, 2 * size, size)
            frames.append((canvas, TICK))
        save(frames, ROOT / f"docs/scene-{name}.gif")


def icon() -> None:
    """The title's first letter: Claude."""
    canvas = Image.new("RGB", (1024, 1024), NIGHT)
    paint(ImageDraw.Draw(canvas), TITLE[0][3:], {"#": ORANGE}, 171, 140, 62)
    canvas.save(PLUGIN / ".claude-plugin/icon.png", optimize=True)


def social() -> None:
    """The terminal of working.gif, closer: the title over it, Patrick large beside the prompt."""
    canvas = Image.new("RGB", (1280, 640), NIGHT)
    pen = ImageDraw.Draw(canvas)
    plain, bold = ImageFont.truetype(MENLO, 25), ImageFont.truetype(MENLO, 25, index=1)
    left, cell = 56, 15

    def put(y: int, runs: list[tuple[str, str]]) -> None:
        x = left
        for text, color in runs:
            for letter in text:
                pen.text((x, y), letter, font=bold if color == "bold" else plain, fill=TEXT if color == "bold" else color)
                x += cell

    letters(pen, left, 48, 8)
    put(192, [("Animated pixel pets for Claude Code", DIM)])
    pen.rectangle((left - 12, 262, left + (len(ASK) + 2) * cell + 12, 302), fill="#252D35")
    put(267, [("> ", DIM), (ASK, TEXT)])
    put(332, [("● ", GREEN), ("Update", "bold"), ("(src/session.ts)", TEXT)])
    put(368, [("  41 + ", GREEN), ("return expires.getTime() > now.getTime()", GREEN)])
    put(428, [("✻ Nibbling…", ORANGE), (" (5s · ↓ 1.5k tokens)", DIM)])
    for y in (492, 556):
        pen.line((left - 12, y, 872, y), fill="#5B6570", width=2)
    put(509, [("> ", DIM), ("/pet", TEXT)])
    pen.rectangle((left + 6 * cell, 508, left + 7 * cell - 1, 540), fill="#9AA3AD")
    put(572, [("esc to interrupt", DIM)])

    hare = PETS["patrick"]
    paint(pen, rows_of(hare, hare["work"][0]), hare["colors"], 896, 316, 20)
    pen.text((1056, 282), "crunch", font=plain, fill=DIM, anchor="mm")
    canvas.save(ROOT / "docs/social.png", optimize=True)


if __name__ == "__main__":
    known = {"title": title, "working": working, "library": library, "menu": menu, "scenes": scenes, "icon": icon, "social": social}
    for what in sys.argv[1:] or known:
        known[what]()

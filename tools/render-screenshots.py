#!/usr/bin/env python3
"""Render the four 1024x640 screenshots from the game's own scene
numbers (level 113 cover, Season IV finale, almanac, debrief)."""
import math, os, random
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), "..")
OUT = os.path.join(ROOT, "screenshots")
os.makedirs(OUT, exist_ok=True)
B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
R = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
S = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"

def font(path, size):
    return ImageFont.truetype(path, size)

INK = (242, 234, 216); GOLD = (232, 197, 110); RED = (228, 87, 46)
DARK = (13, 23, 18); PANEL = (22, 38, 30); MINT = (159, 216, 168)

def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ""
    for word in words:
        trial = (cur + " " + word).strip()
        if draw.textlength(trial, font=fnt) <= width:
            cur = trial
        else:
            lines.append(cur); cur = word
    if cur:
        lines.append(cur)
    return lines

def text(draw, xy, s, fnt, fill=INK, anchor="la"):
    draw.text(xy, s, font=fnt, fill=fill, anchor=anchor)

def garden(draw, box, seed, dark=False):
    x0, y0, x1, y1 = box
    rng = random.Random(seed)
    base = (16, 34, 26) if dark else (24, 48, 36)
    draw.rectangle(box, fill=base)
    for i in range(14):
        y = y0 + i * (y1 - y0) // 14
        draw.rectangle([x0, y, x1, y + 14], fill=(30, 58, 42) if not dark
                       else (20, 42, 32))
    for _ in range(260):  # lavender flecks and gravel
        x = rng.randint(x0 + 4, x1 - 6); y = rng.randint(y0 + 4, y1 - 6)
        c = rng.choice([(122, 102, 168), (150, 128, 190), (90, 130, 84),
                        (200, 190, 160)])
        draw.ellipse([x, y, x + 5, y + 4], fill=c)
    # hedge rows with gaps (cover to hide behind)
    for row in range(4):
        y = y0 + 52 + row * 104
        for seg in range(3):
            x = x0 + 26 + seg * 232 + (row % 2) * 60
            draw.rounded_rectangle([x, y, x + 168, y + 30], 12,
                                   fill=(38, 84, 52), outline=(96, 150, 96),
                                   width=2)
            for i in range(9):
                hx = x + 10 + i * 18
                draw.ellipse([hx, y + 4, hx + 12, y + 16],
                             fill=(140, 120, 196))
    # basins
    for bx, by in [(x0 + 96, y1 - 70), (x0 + 560, y0 + 64),
                   (x0 + 330, y1 - 56)]:
        draw.ellipse([bx - 34, by - 24, bx + 34, by + 24],
                     fill=(96, 160, 190), outline=(190, 225, 240), width=3)
        draw.ellipse([bx - 20, by - 13, bx + 20, by + 13],
                     fill=(140, 196, 220))

def cone(draw, x, y, facing, length=118, spread=0.52):
    pts = [(x, y)]
    for a in (facing - spread, facing + spread):
        pts.append((x + math.cos(a) * length, y + math.sin(a) * length))
    draw.polygon(pts, fill=(240, 150, 90, 105))

def person(draw, x, y, coat, hat, r=15):
    draw.ellipse([x - r, y - r, x + r, y + r], fill=coat,
                 outline=(240, 235, 220), width=2)
    draw.ellipse([x - 9, y - 13, x + 9, y + 3], fill=hat)
    draw.rectangle([x - 12, y - 5, x + 12, y - 1], fill=hat)

def label(draw, x, y, lines, fill=(10, 18, 14), fg=INK, size=14):
    fnt = font(B, size)
    w = max(draw.textlength(s, font=fnt) for s in lines) + 14
    h = len(lines) * (size + 4) + 8
    x = min(x, 1024 - w - 4)
    draw.rounded_rectangle([x, y, x + w, y + h], 6, fill=fill,
                           outline=GOLD, width=1)
    for i, s in enumerate(lines):
        text(draw, (x + 7, y + 4 + i * (size + 4)), s, fnt, fg)

def plume(draw, x, y, dx, dy, length=300):
    # scent plume: widening golden wedge downwind with scent motes
    px, py = -dy, dx
    pts = [(x, y), (x + dx * length + px * 86, y + dy * length + py * 86),
           (x + dx * length - px * 86, y + dy * length - py * 86)]
    draw.polygon(pts, fill=(214, 178, 92, 150))
    rng = random.Random(7)
    for _ in range(46):
        t = rng.random(); off = rng.uniform(-1, 1) * 80 * t
        mx = x + dx * length * t + px * off
        my = y + dy * length * t + py * off
        draw.ellipse([mx - 3, my - 3, mx + 3, my + 3], fill=(250, 226, 150))

def wind_ribbons(draw, box, dx, dy):
    x0, y0, x1, y1 = box
    for i in range(6):
        sx = x0 + 60 + i * 112; sy = y0 + 26
        ex, ey = sx + dx * 66, sy + dy * 66
        draw.line([sx, sy, ex, ey], fill=(190, 225, 240), width=4)
        draw.polygon([(ex, ey), (ex - dx * 16 - dy * 8, ey - dy * 16 + dx * 8),
                      (ex - dx * 16 + dy * 8, ey - dy * 16 - dx * 8)],
                     fill=(190, 225, 240))

WARDENS = [
    ("Petra Vane · MASTER NOSE", "names the vial in 2.8s", 470, 300, 2.7),
    ("Odile Roux · Basin Keeper", "counts wet prints 5.0s", 196, 430, 0.3),
    ("Bram Hols · Lavender Cutter", "cuts your hedge 6.0s", 330, 196, 1.5),
    ("Ines Marr · Cedar Tender", "smells cedar in 3.8s", 588, 452, 3.5),
    ("Cato Brell · Gate Nose", "smells the gate 4.2s", 648, 210, 3.1),
]

def scene_sheet(fname, level_line, headline, subline, percent,
                wind_label, veer, dark, seed, options, roster_note):
    img = Image.new("RGB", (1024, 640), DARK)
    d = ImageDraw.Draw(img, "RGBA")
    garden(d, (0, 96, 700, 556), seed, dark)
    # scent plume south from the player to Petra, then wardens
    plume(d, 286, 330, 0.42, 0.91, 250)
    wind_ribbons(d, (0, 96, 700, 556), 0.42, 0.91)
    for name, cd, x, y, facing in WARDENS:
        cone(d, x, y, facing)
    for name, cd, x, y, facing in WARDENS:
        person(d, x, y, (232, 227, 213), (90, 45, 32))
    person(d, 286, 330, GOLD, (32, 24, 10), 17)
    # exit gate and vial pedestal
    d.rectangle([636, 118, 692, 166], fill=(70, 130, 92),
                outline=MINT, width=3)
    text(d, (664, 134), "EXIT", font(B, 17), (10, 24, 16), "ma")
    text(d, (664, 152), "gate nose", font(B, 11), (10, 24, 16), "ma")
    d.rectangle([36, 116, 96, 162], fill=(120, 96, 40), outline=GOLD, width=2)
    text(d, (66, 128), "EMPTY", font(B, 14), (255, 240, 200), "ma")
    text(d, (66, 146), "pedestal", font(B, 12), (255, 240, 200), "ma")
    label(d, 196, 282, ["YOU · vial $500 · purse $118"], size=15)
    label(d, 396, 238, ["Petra Vane · MASTER NOSE",
                        "names the vial in 2.8s"], fg=(255, 214, 170))
    label(d, 96, 376, ["Odile Roux", "counts wet prints 5.0s"], size=13)
    label(d, 252, 142, ["Bram Hols · cuts hedge 6.0s"], size=13)
    label(d, 452, 478, ["Ines Marr · cedar 3.8s"], size=13)
    label(d, 486, 176, ["Cato Brell · gate 4.2s"], size=13)
    label(d, 30, 522, ["BASIN · wash $16"], size=13)
    label(d, 420, 522, [wind_label], size=14, fg=(190, 225, 240))
    # top band
    d.rectangle([0, 0, 1024, 96], fill=(10, 18, 14))
    text(d, (18, 8), headline, font(S, 37), GOLD)
    text(d, (18, 54), subline, font(B, 19), INK)
    d.rounded_rectangle([806, 8, 1010, 88], 10, fill=(58, 26, 18),
                        outline=RED, width=3)
    text(d, (908, 12), percent, font(B, 40), (255, 180, 140), "ma")
    text(d, (908, 58), "SMELLED · " + veer, font(B, 14), INK, "ma")
    # right panel: next move
    d.rectangle([700, 96, 1024, 556], fill=PANEL)
    text(d, (716, 104), "NEXT MOVE — pick your loss", font(B, 18), GOLD)
    y = 136
    for n, head, loss in options:
        d.ellipse([716, y, 748, y + 32], fill=GOLD)
        text(d, (732, y + 4), str(n), font(B, 20), (20, 16, 8), "ma")
        for line in wrap(d, head, font(B, 18), 252):
            text(d, (758, y), line, font(B, 18), INK); y += 22
        for line in wrap(d, loss, font(R, 15), 252):
            text(d, (758, y), line, font(R, 15), (205, 190, 163)); y += 19
        y += 10
    d.line([716, y, 1008, y], fill=GOLD, width=2); y += 8
    text(d, (716, y), "THE HOUSE OF NOSES", font(B, 17), GOLD); y += 24
    for line in wrap(d, roster_note, font(R, 15), 292):
        text(d, (716, y), line, font(R, 15), INK); y += 19
    # footer strip
    d.rectangle([0, 556, 1024, 640], fill=(10, 18, 14))
    text(d, (18, 562), level_line, font(B, 18), MINT)
    text(d, (18, 588),
         "44 gardens x 4 seasons = 176 levels · 528 medals · 11 terraces"
         " · 12 warden kinds · 1,140 shifts · 2,020 hides",
         font(B, 16), INK)
    text(d, (18, 612),
         "6 priced tools · bot 176/176 never smelled, worst peak 69%,"
         " spends $1,776 · $65,040 of vials",
         font(B, 16), GOLD)
    img.save(os.path.join(OUT, fname), optimize=True)
    print(fname, os.path.getsize(os.path.join(OUT, fname)))

def almanac():
    img = Image.new("RGB", (1024, 640), DARK)
    d = ImageDraw.Draw(img, "RGBA")
    text(d, (20, 12), "THE HOUSE ALMANAC — every garden, every wind",
         font(S, 32), GOLD)
    text(d, (20, 54), "44 gardens x 4 wind seasons = 176 levels · "
         "528 medals · peak under 70% is never smelled", font(B, 18), INK)
    seasons = ["I North", "II East", "III South", "IV Still Air"]
    for s in range(4):
        y = 96 + s * 74
        text(d, (20, y + 12), seasons[s], font(B, 16), MINT)
        for g in range(44):
            x = 128 + (g % 22) * 30; yy = y + (g // 22) * 30
            shade = (46 + s * 34, 104 - s * 8, 66)
            d.rounded_rectangle([x, yy, x + 25, yy + 25], 4, fill=shade,
                                outline=(16, 30, 22))
            if (g + s) % 9 == 0:
                d.ellipse([x + 8, yy + 8, x + 17, yy + 17], fill=GOLD)
    text(d, (128, 392), "gold dot = Petra herself is on shift that night",
         font(R, 15), (205, 190, 163))
    # bot proof + tools + rules columns
    d.rounded_rectangle([20, 424, 500, 622], 10, fill=PANEL, outline=GOLD)
    text(d, (36, 434), "BOT PROOF — measured, not claimed", font(B, 19), GOLD)
    rows = ["searches wait / wash $16 / cedar $22 at every gap",
            "176/176 levels finished never smelled",
            "worst peak 69% · spends $1,776 all campaign",
            "1,140 warden shifts · 2,020 basins and hedges",
            "$65,040 of vials across 11 terraces"]
    y = 466
    for row in rows:
        text(d, (36, y), "· " + row, font(B, 16), INK); y += 29
    d.rounded_rectangle([516, 424, 1004, 622], 10, fill=PANEL, outline=GOLD)
    text(d, (532, 434), "6 PRICED TOOLS — every price a loss", font(B, 19), GOLD)
    tools = ["wash $16 — lose the $60 time medal",
             "cedar $22 — Ines comes to look",
             "pepper $9 — she tells Petra your way",
             "wet cloak $27 — no sprint, crouch speed",
             "anise decoy $14 — then they search hedges",
             "bellows $48 — heard two gardens over"]
    y = 466
    for row in tools:
        text(d, (532, y), "· " + row, font(B, 16), INK); y += 26
    img.save(os.path.join(OUT, "3-house-almanac.png"), optimize=True)
    print("3-house-almanac.png",
          os.path.getsize(os.path.join(OUT, "3-house-almanac.png")))

def debrief():
    img = Image.new("RGB", (1024, 640), DARK)
    d = ImageDraw.Draw(img, "RGBA")
    garden(d, (0, 0, 620, 640), 23, dark=True)
    # route: dashed gold path north of Petra's search
    route = [(70, 560), (150, 470), (140, 360), (240, 300), (330, 330),
             (420, 240), (520, 170), (572, 110)]
    for a, b in zip(route, route[1:]):
        steps = 14
        for i in range(steps):
            if i % 2:
                continue
            x = a[0] + (b[0] - a[0]) * i / steps
            y = a[1] + (b[1] - a[1]) * i / steps
            d.ellipse([x - 5, y - 5, x + 5, y + 5], fill=GOLD)
    plume(d, 330, 330, -0.3, -0.95, 190)
    person(d, 470, 430, (232, 227, 213), (90, 45, 32))
    label(d, 392, 462, ["Petra searched the south hedge"], size=14)
    label(d, 330, 96, ["you were north of the wind"], size=14)
    d.rectangle([620, 0, 1024, 640], fill=PANEL)
    text(d, (644, 26), "UNSEEN DEBRIEF", font(S, 34), GOLD)
    text(d, (644, 74), "S · NEVER SMELLED", font(B, 30), MINT)
    text(d, (644, 118), "peak 61% · L113 Terrace of Nine Basins",
         font(B, 17), INK)
    rows = [("Vial taken", "$500 · medal"),
            ("Under the veer", "1 veer · medal"),
            ("Never smelled", "peak 61% · medal"),
            ("Spent", "wash $16 + cedar $22"),
            ("Petra's search", "south hedge, wrong wind")]
    y = 162
    for k, v in rows:
        d.rounded_rectangle([644, y, 1000, y + 52], 8, fill=(16, 30, 22),
                            outline=(96, 150, 96))
        text(d, (660, y + 6), k, font(B, 18), GOLD)
        text(d, (660, y + 28), v, font(R, 16), INK)
        y += 64
    for line in wrap(d, "Where she searched is where the wind had been. "
                     "Next: Season IV, the still air — scent 10m, "
                     "Petra names you in 2.4s.", font(R, 17), 356):
        text(d, (644, y + 6), line, font(R, 17), INK); y += 23
    img.save(os.path.join(OUT, "4-never-smelled-debrief.png"), optimize=True)
    print("4-never-smelled-debrief.png",
          os.path.getsize(os.path.join(OUT, "4-never-smelled-debrief.png")))

scene_sheet(
    "1-wind-betrays-you-first.png",
    "L113 · Terrace of Nine Basins · Season III South Veer · purse $118",
    "THE WIND CARRIES YOU FIRST.",
    "Petra Vane smells the $500 vial in 2.8s — she is downwind of you.",
    "87%", "WIND: NORTH veers SOUTH in 4s", "veer in 4s", False, 11,
    [(1, "Cross now, 4s sprint", "Petra names you in 2.8s — lose the $500 vial"),
     (2, "Wash in the basin, $16", "scent quarters 20s — lose the $60 time medal"),
     (3, "Burn cedar smoke, $22", "noses blind 6s — Ines comes to look")],
    "12 warden kinds: Master Nose, Basin Keeper, Lavender Cutter, "
    "Cedar Tender, Gate Nose and 7 more. Scent blows 9m downwind, "
    "nothing upwind. Wind veers every 9s.")
scene_sheet(
    "2-season-iv-still-air.png",
    "L176 · Petra's Own Garden · Season IV The Still Air · purse $96",
    "STILL AIR: SHE SMELLS ALL.",
    "Scent reaches 10m, Petra names the vial in 2.4s, veer in 7s.",
    "93%", "STILL AIR: scent 10m, veer 7s", "veer in 7s", True, 29,
    [(1, "Sprint the lavender row", "plume grows — named in 2.4s, lose $620"),
     (2, "Wet cloak, $27", "plume halves — crouch speed, no sprint"),
     (3, "Garden bellows, $48", "wind reverses 5s — heard two gardens over")],
    "Season IV tightens every number: scent 10m, naming 2.4s, "
    "washing 6s, veer 7s. The same garden is a different heist "
    "in every season.")
almanac()
debrief()

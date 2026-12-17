#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif with PIL.

Mirrors the real building-guide UI: dark teal background, building mark,
big stat cards, and the preventive-maintenance checklist with overdue
rows highlighted. Deterministic: fixed fictional demo values.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (4, 17, 15)
PANEL = (13, 38, 35)
LINE = (21, 94, 86)
TEAL = (45, 212, 191)
TEAL2 = (13, 148, 136)
TEXT = (204, 251, 241)
MUTED = (143, 199, 189)
RED = (248, 113, 113)
YELLOW = (250, 204, 21)

# (id, system, task, status, elapsed ratio) — plan order, same as demo.
ROWS = [
    ("T04", "FIRE SAFETY", "Test fire alarm and emergency lighting", "overdue", 1.0),
    ("T06", "ELECTRICAL", "Thermography of electrical panels", "overdue", 1.0),
    ("T02", "WATER TANK", "Clean and disinfect the water tank", "overdue", 1.0),
    ("T12", "GARAGE", "Service garage gates and ventilation", "overdue", 1.0),
    ("T07", "LIGHTNING PROTECTION", "Inspect lightning protection (SPDA)", "due-soon", 1.0),
    ("T03", "FIRE SAFETY", "Inspect and recharge extinguishers", "due-soon", 0.92),
    ("T08", "GAS", "Leak-test the gas network", "ok", 0.33),
]
COLOR = {"overdue": RED, "due-soon": YELLOW, "ok": TEAL}
BADGE = {"overdue": "Overdue", "due-soon": "Due soon", "ok": "On time"}


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ]
    for n in names:
        if Path(n).exists():
            return ImageFont.truetype(n, size)
    return ImageFont.load_default()


def rounded(d, box, r, **kw):
    d.rounded_rectangle(box, radius=r, **kw)


def draw_frame(w=1280, h=800, checked=0):
    img = Image.new("RGB", (w, h), BG)
    d = ImageDraw.Draw(img, "RGBA")
    d.ellipse([w - 520, -260, w + 160, 300], fill=(15, 61, 56, 90))
    d.ellipse([-260, 320, 320, 780], fill=(10, 46, 42, 80))
    # building mark
    rounded(d, [48, 36, 110, 128], 10, fill=(45, 212, 191, 36), outline=TEAL, width=3)
    for r in range(3):
        for c in range(3):
            x, y = 60 + c * 17, 48 + r * 20
            d.rectangle([x, y, x + 11, y + 12],
                        fill=TEAL if (r + c) % 2 == 0 else (45, 212, 191, 90))
    d.rectangle([72, 106, 86, 128], fill=TEAL)
    d.text((130, 40), "ARA 1081 · Building Guide", font=font(40, True), fill=TEXT)
    d.text((132, 92), "Preventive maintenance by system and periodicity — overdue stands out",
           font=font(19), fill=MUTED)
    # language pills
    x = w - 250
    rounded(d, [x, 44, x + 202, 88], 22, fill=PANEL, outline=LINE, width=2)
    for i, lab in enumerate(["EN", "PT", "ES"]):
        bx = x + 8 + i * 64
        if i == 0:
            rounded(d, [bx, 50, bx + 58, 82], 16, fill=TEAL)
            d.text((bx + 16, 57), lab, font=font(17, True), fill=(4, 33, 29))
        else:
            d.text((bx + 16, 57), lab, font=font(17, True), fill=MUTED)
    # stats
    stats = [("66.67%", "On time", TEAL), ("12", "Tasks tracked", TEAL),
             ("11", "Systems", TEAL), ("4", "Overdue", RED)]
    sw = (w - 96 - 3 * 16) // 4
    for i, (v, k, col) in enumerate(stats):
        x = 48 + i * (sw + 16)
        rounded(d, [x, 146, x + sw, 232], 20, fill=PANEL, outline=LINE, width=2)
        d.text((x + 20, 160), v, font=font(36, True), fill=col)
        d.text((x + 20, 204), k, font=font(16), fill=MUTED)
    # checklist progress
    pct = round(checked / len(ROWS) * 100)
    d.text((48, 254), "Maintenance checklist", font=font(22, True), fill=TEXT)
    d.text((w - 300, 252), f"{pct}%  {checked}/{len(ROWS)} done", font=font(20, True), fill=TEAL)
    rounded(d, [48, 288, w - 48, 300], 6, fill=(7, 33, 30))
    if checked:
        rounded(d, [48, 288, 48 + (w - 96) * checked / len(ROWS), 300], 6, fill=TEAL)
    # checklist rows
    y = 318
    for i, (tid, system, task, status, ratio) in enumerate(ROWS):
        col = COLOR[status]
        done = i < checked
        rounded(d, [48, y, w - 48, y + 56], 16, fill=(17, 50, 46) if not done else (10, 30, 28),
                outline=RED if status == "overdue" and not done else LINE, width=2)
        d.rectangle([48, y + 8, 54, y + 48], fill=col)
        # checkbox
        rounded(d, [70, y + 16, 94, y + 40], 6, outline=TEAL, width=3,
                fill=TEAL if done else None)
        if done:
            d.line([75, y + 28, 80, y + 34], fill=(4, 33, 29), width=4)
            d.line([80, y + 34, 90, y + 21], fill=(4, 33, 29), width=4)
        d.text((112, y + 8), f"{system} · {tid}", font=font(12, True), fill=TEAL)
        name_col = MUTED if done else TEXT
        d.text((112, y + 26), task, font=font(18, True), fill=name_col)
        if done:
            tw = int(d.textlength(task, font=font(18, True)))
            d.line([112, y + 37, 112 + tw, y + 37], fill=MUTED, width=2)
        # clock meter
        mx = w - 430
        rounded(d, [mx, y + 16, mx + 190, y + 26], 5, fill=(7, 33, 30))
        rounded(d, [mx, y + 16, mx + 190 * ratio, y + 26], 5, fill=col)
        d.text((mx, y + 32), "Priority: " + ("Urgent" if i < 2 else "High" if i < 6 else "Low"),
               font=font(13), fill=MUTED)
        # badge
        label = BADGE[status]
        tw = int(d.textlength(label, font=font(14, True))) + 28
        rounded(d, [w - 48 - tw - 14, y + 14, w - 62, y + 42], 14, outline=LINE, width=2)
        d.text((w - 48 - tw, y + 20), label, font=font(14, True), fill=col)
        y += 66
    d.text((48, y + 2),
           "Local only · 127.0.0.1:10810 · fictional demo building · does not replace the building manager or official codes",
           font=font(15), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_frame(checked=2).save(ASSETS / "print.png")
    frames = []
    seq = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 7, 0]
    for c in seq:  # ~1.8 s loop: tasks get ticked, progress fills
        frames.append(draw_frame(checked=c).resize((768, 480))
                      .convert("P", palette=Image.ADAPTIVE, colors=128))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=110, loop=0)
    print("wrote", ASSETS / "print.png", "and", ASSETS / "demo.gif")


if __name__ == "__main__":
    main()

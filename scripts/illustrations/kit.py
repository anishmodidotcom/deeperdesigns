"""dd/studio line people: one generator for every pose, prop and sample.

Style rules live here as code, so the canvas, the PNG previews and the loop
all draw from the same numbers.
"""

INK = "#0b0a10"
TILE = "#15151f"
PAPER = "#f1f1f8"
MUTED = "#aaaacd"
MUTED80 = "#bcbcca"
LIME = "#b1ef4a"
TANG = "#ff6d31"
SKY = "#00bfff"

LW = 4.5  # limb line at scale 1
FONT_LINK = '<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700&amp;family=Geist+Mono:wght@400;500&amp;display=swap" rel="stylesheet">'

# ---------------------------------------------------------------- faces
EYES = {
    "dot": lambda d: f'<circle cx="{-6 + 3 * d}" cy="-1" r="2.3" fill="{PAPER}"/><circle cx="{6 + 3 * d}" cy="-1" r="2.3" fill="{PAPER}"/>',
    "wide": lambda d: f'<circle cx="{-6 + 3 * d}" cy="-1" r="3.4" fill="none" stroke="{PAPER}" stroke-width="1.8"/><circle cx="{6 + 3 * d}" cy="-1" r="3.4" fill="none" stroke="{PAPER}" stroke-width="1.8"/><circle cx="{-6 + 3 * d}" cy="-1" r="1.2" fill="{PAPER}"/><circle cx="{6 + 3 * d}" cy="-1" r="1.2" fill="{PAPER}"/>',
    "happy": lambda d: f'<path d="M{-9 + 3 * d},0 q3,-4 6,0 M{3 + 3 * d},0 q3,-4 6,0" fill="none" stroke="{PAPER}" stroke-width="2" stroke-linecap="round"/>',
    "closed": lambda d: f'<path d="M{-9 + 3 * d},-1 q3,3 6,0 M{3 + 3 * d},-1 q3,3 6,0" fill="none" stroke="{PAPER}" stroke-width="2" stroke-linecap="round"/>',
}
BROWS = {
    "none": "",
    "worried": "M-11,-7 L-4,-10 M4,-10 L11,-7",
    "angry": "M-11,-11 L-4,-7 M4,-7 L11,-11",
    "up": "M-10,-10 L-4,-11 M4,-11 L10,-10",
}
MOUTH = {
    "smile": "M-6,6 Q0,12 6,6",
    "frown": "M-6,10 Q0,4 6,10",
    "flat": "M-4,8 L4,8",
    "wavy": "M-7,8 q1.75,-3 3.5,0 q1.75,3 3.5,0 q1.75,-3 3.5,0 q1.75,3 3.5,0",
    "open": None,
}


def face(d, eyes, brows, mouth):
    out = EYES[eyes](d)
    if BROWS[brows]:
        out += f'<path d="{BROWS[brows]}" transform="translate({3 * d},0)" fill="none" stroke="{PAPER}" stroke-width="2" stroke-linecap="round"/>'
    if mouth == "open":
        out += f'<ellipse cx="{3 * d}" cy="8" rx="3.6" ry="4.6" fill="{INK}" stroke="{PAPER}" stroke-width="2"/>'
    else:
        out += f'<path d="{MOUTH[mouth]}" transform="translate({3 * d},0)" fill="none" stroke="{PAPER}" stroke-width="2" stroke-linecap="round"/>'
    return out


HAIR = {
    "plain": "",
    "bun": f'<circle cx="-14" cy="-19" r="7" fill="{TILE}" stroke="{PAPER}" stroke-width="3.5"/>',
    "part": f'<path d="M-17,-9 Q-12,-22 2,-20 Q12,-19 17,-9" fill="none" stroke="{PAPER}" stroke-width="3.5" stroke-linecap="round"/>',
    "glasses": "",  # drawn over the eyes
}


def head(hx, hy, d, eyes, brows, mouth, hair, tilt=0):
    g = f'<g transform="translate({hx},{hy}) rotate({tilt})">'
    if hair == "bun":
        g += HAIR["bun"]
    g += f'<circle cx="0" cy="0" r="21" fill="{TILE}" stroke="{PAPER}" stroke-width="{LW}"/>'
    if hair == "part":
        g += HAIR["part"]
    g += face(d, eyes, brows, mouth)
    if hair == "glasses":
        g += f'<g fill="none" stroke="{PAPER}" stroke-width="1.8"><circle cx="{-6 + 3 * d}" cy="-1" r="5.2"/><circle cx="{6 + 3 * d}" cy="-1" r="5.2"/><path d="M{-1 + 3 * d},-1 h2"/></g>'
    g += "</g>"
    return g


# ---------------------------------------------------------------- poses
# Joints in a 160 x 260 box, feet on y=240. s = shoulder point.
POSES = {
    "confused": dict(
        h=(64, 40, 8), n=(60, 64), p=(60, 150),
        arms=[[(60, 74), (90, 74), (74, 40)], [(60, 74), (46, 110), (44, 144)]],
        legs=[[(60, 150), (53, 195), (50, 240)], [(60, 150), (68, 195), (72, 240)]],
        face=(0, "dot", "up", "flat"),
        extra=f'<text x="96" y="30" font-family="Sora" font-weight="700" font-size="30" fill="{TANG}">?</text>',
    ),
    "phone": dict(
        h=(62, 40, -4), n=(60, 64), p=(60, 150),
        arms=[[(60, 74), (88, 96), (76, 46)], [(60, 74), (36, 98), (20, 80)]],
        legs=[[(60, 150), (52, 195), (46, 240)], [(60, 150), (70, 195), (76, 240)]],
        face=(-1, "dot", "worried", "open"),
        extra=f'<rect x="70" y="22" width="13" height="26" rx="4" transform="rotate(14 76 35)" fill="{INK}" stroke="{PAPER}" stroke-width="3"/>'
              f'<path d="M26,30 l-10,-4 M24,40 l-12,0 M26,50 l-10,4" stroke="{TANG}" stroke-width="3" stroke-linecap="round"/>',
    ),
    "overwhelmed": dict(
        h=(60, 44, 0), n=(60, 68), p=(60, 152),
        arms=[[(60, 78), (28, 66), (44, 34)], [(60, 78), (92, 66), (76, 34)]],
        legs=[[(60, 152), (50, 196), (54, 240)], [(60, 152), (70, 196), (66, 240)]],
        face=(0, "wide", "worried", "wavy"),
        extra=f'<path d="M44,6 c-8,-6 4,-14 10,-8 c4,-10 18,-6 14,4 c10,-4 14,10 4,12" fill="none" stroke="{TANG}" stroke-width="3" stroke-linecap="round"/>'
              f'<path d="M98,40 q4,8 0,12 q-4,-4 0,-12z" fill="{MUTED}"/>',
    ),
    "arguing": dict(
        h=(72, 42, 6), n=(68, 66), p=(58, 152),
        arms=[[(68, 76), (94, 82), (122, 72)], [(68, 76), (40, 118), (54, 142)]],
        legs=[[(58, 152), (48, 196), (42, 240)], [(58, 152), (70, 196), (76, 240)]],
        face=(1, "dot", "angry", "open"),
        extra=f'<path d="M100,30 l10,-6 l2,8 l10,-6" fill="none" stroke="{TANG}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
    ),
    "focused": dict(
        h=(58, 52, 4), n=(58, 76), p=(62, 160),
        arms=[[(58, 86), (82, 120), (106, 120)], [(58, 86), (76, 124), (100, 126)]],
        legs=[[(62, 160), (98, 164), (98, 230)], [(62, 160), (92, 170), (90, 230)]],
        face=(1, "dot", "none", "flat"),
        extra=f'<path d="M30,168 h50 M40,168 v62 M90,128 h62 M140,128 v102" stroke="{MUTED}" stroke-width="3" stroke-linecap="round"/>'
              f'<path d="M104,126 h30 l12,-34 h-30 z" fill="{INK}" stroke="{PAPER}" stroke-width="3" stroke-linejoin="round"/>'
              f'<circle cx="131" cy="109" r="3.5" fill="{LIME}"/>',
    ),
    "relaxed": dict(
        h=(46, 60, -12), n=(52, 82), p=(66, 162),
        arms=[[(52, 90), (22, 70), (36, 50)], [(52, 90), (80, 62), (58, 48)]],
        legs=[[(66, 162), (100, 168), (136, 196)], [(66, 162), (98, 174), (132, 206)]],
        face=(0, "closed", "none", "smile"),
        extra=f'<path d="M44,176 L28,92 M40,176 h46 M48,176 l-8,54 M80,176 l8,54" stroke="{MUTED}" stroke-width="3" stroke-linecap="round"/>',
    ),
    "highfive": dict(
        h=(56, 44, -6), n=(58, 68), p=(58, 152),
        arms=[[(58, 78), (86, 56), (100, 22)], [(58, 78), (40, 114), (42, 146)]],
        legs=[[(58, 152), (50, 196), (44, 240)], [(58, 152), (68, 196), (74, 240)]],
        face=(1, "happy", "none", "smile"),
        extra="",
    ),
    "presenting": dict(
        h=(56, 42, 0), n=(58, 66), p=(58, 152),
        arms=[[(58, 76), (88, 86), (114, 66)], [(58, 76), (36, 104), (28, 128)]],
        legs=[[(58, 152), (50, 196), (46, 240)], [(58, 152), (66, 196), (70, 240)]],
        face=(1, "dot", "up", "smile"),
        extra=f'<rect x="124" y="8" width="96" height="74" rx="10" fill="{INK}" stroke="{PAPER}" stroke-width="3"/>'
              f'<path d="M136,66 l18,-14 l16,8 l22,-26" fill="none" stroke="{LIME}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
              f'<circle cx="192" cy="34" r="4.5" fill="{LIME}"/>',
    ),
}

CHEST = {k: ((v["n"][0] + v["p"][0]) / 2, (v["n"][1] + v["p"][1]) / 2 - 10) for k, v in POSES.items()}


def person(pose, x, y, s=1.0, hair="plain", flip=False, cls="", extra=True):
    """A person with the box's foot line at (x, y). flip mirrors left-right."""
    P = POSES[pose]
    sx = -s if flip else s
    ox = 160 if flip else 0
    g = f'<g class="{cls}" transform="translate({x - 80 * s},{y - 240 * s}) scale({sx},{s}) translate({-ox},0)">'
    if extra and P["extra"]:
        g += P["extra"]
    pl = lambda pts: " ".join(f"{a},{b}" for a, b in pts)
    for leg in P["legs"]:
        g += f'<polyline points="{pl(leg)}" fill="none" stroke="{PAPER}" stroke-width="{LW}" stroke-linecap="round" stroke-linejoin="round"/>'
    (nx, ny), (px, py) = P["n"], P["p"]
    g += f'<line x1="{nx}" y1="{ny}" x2="{px}" y2="{py}" stroke="{PAPER}" stroke-width="40" stroke-linecap="round"/>'
    g += f'<line x1="{nx}" y1="{ny}" x2="{px}" y2="{py}" stroke="{TILE}" stroke-width="31" stroke-linecap="round"/>'
    for arm in P["arms"]:
        g += f'<polyline points="{pl(arm)}" fill="none" stroke="{PAPER}" stroke-width="{LW}" stroke-linecap="round" stroke-linejoin="round"/>'
    hx, hy, tilt = P["h"]
    d, eyes, brows, mouth = P["face"]
    if flip:  # keep faces reading the right way: mirror back the head content
        g += f'<g transform="translate({2 * hx},0) scale(-1,1)">{head(hx, hy, d, eyes, brows, mouth, hair, tilt)}</g>'
    else:
        g += head(hx, hy, d, eyes, brows, mouth, hair, tilt)
    g += "</g>"
    return g


def chest_at(pose, x, y, s=1.0, flip=False):
    cx, cy = CHEST[pose]
    if flip:
        cx = 160 - cx
    return (x - 80 * s + cx * s, y - 240 * s + cy * s)


# ---------------------------------------------------------------- props
def prop(name, x, y, s=1.0):
    t = f'<g transform="translate({x},{y}) scale({s})">'
    if name == "phone":
        t += f'<rect x="-18" y="-32" width="36" height="64" rx="9" fill="{INK}" stroke="{PAPER}" stroke-width="3.5"/><path d="M-6,22 h12" stroke="{PAPER}" stroke-width="3" stroke-linecap="round"/>'
    elif name == "missed":
        t += (f'<path d="M-24,6 Q0,-20 24,6" fill="none" stroke="{TANG}" stroke-width="9" stroke-linecap="round"/>'
              f'<path d="M-24,6 l-2,10 h12 l2,-9 M24,6 l2,10 h-12 l-2,-9" fill="{TANG}" stroke="{TANG}" stroke-width="3" stroke-linejoin="round"/>'
              f'<path d="M-12,-30 l10,10 l14,-14 M6,-34 h6 v6" fill="none" stroke="{TANG}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>'
              f'<circle cx="28" cy="-26" r="11" fill="{TANG}"/><text x="28" y="-21.5" text-anchor="middle" font-family="Sora" font-weight="700" font-size="13" fill="{INK}">3</text>')
    elif name == "ticks":
        t += (f'<path d="M-34,-20 h60 a8,8 0 0 1 8,8 v24 a8,8 0 0 1 -8,8 h-46 l-12,10 v-10 a8,8 0 0 1 -8,-8 v-24 a8,8 0 0 1 8,-8z" fill="{INK}" stroke="{PAPER}" stroke-width="3.5" stroke-linejoin="round"/>'
              f'<path d="M-6,2 l5,5 l10,-11 M4,2 l5,5 l10,-11" fill="none" stroke="{MUTED}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
              f'<circle cx="34" cy="-22" r="11" fill="{TANG}"/><text x="34" y="-17.5" text-anchor="middle" font-family="Sora" font-weight="700" font-size="12" fill="{INK}">12</text>')
    elif name == "sheet":
        t += f'<rect x="-34" y="-28" width="68" height="56" rx="6" fill="{INK}" stroke="{PAPER}" stroke-width="3.5"/>'
        for i in range(1, 4):
            t += f'<path d="M-34,{-28 + i * 14} h68" stroke="{MUTED}" stroke-width="1.6"/>'
        for i in range(1, 3):
            t += f'<path d="M{-34 + i * 22.6},-28 v56" stroke="{MUTED}" stroke-width="1.6"/>'
        t += f'<rect x="-11.4" y="0" width="22.6" height="14" fill="{TANG}" opacity="0.9"/>'
    elif name == "files":
        for i, (dx, dy) in enumerate([(8, -10), (4, -5), (0, 0)]):
            t += f'<rect x="{-28 + dx}" y="{-24 + dy}" width="50" height="62" rx="6" fill="{TILE if i < 2 else INK}" stroke="{PAPER}" stroke-width="3"/>'
        t += f'<path d="M-18,-10 h30 M-18,0 h24 M-18,10 h30 M-18,20 h18" stroke="{MUTED}" stroke-width="2.4" stroke-linecap="round"/>'
    elif name == "clock":
        t += f'<circle r="28" fill="{INK}" stroke="{PAPER}" stroke-width="3.5"/>'
        for a in range(0, 360, 90):
            t += f'<path d="M0,-22 v4" transform="rotate({a})" stroke="{MUTED}" stroke-width="3" stroke-linecap="round"/>'
        t += f'<path d="M0,0 V-16 M0,0 L13,7" stroke="{TANG}" stroke-width="3.5" stroke-linecap="round"/>'
        t += f'<circle r="3" fill="{TANG}"/>'
    elif name == "hub":
        t += hub_shape(0, 0, 1)
    t += "</g>"
    return t


def hub_shape(x, y, s=1.0, cls=""):
    """The one-system hub: an ink tile with the lime slash, the dd/ mark's idea."""
    return (f'<g transform="translate({x},{y}) scale({s})"><g class="{cls}">'
            f'<circle r="74" fill="none" stroke="{LIME}" stroke-width="1.6" opacity="0.35"/>'
            f'<rect x="-46" y="-46" width="92" height="92" rx="20" fill="{INK}" stroke="{LIME}" stroke-width="4"/>'
            f'<path d="M10,-26 L-10,26" stroke="{LIME}" stroke-width="11" stroke-linecap="round"/>'
            f'</g></g>')


def tangle(points, color=TANG, w=3.2, cls="", seed=1, opacity=1.0, spread=160):
    """Messy curves between a list of points: every pair, with loops."""
    import random
    r = random.Random(seed)
    out = ""
    for i, a in enumerate(points):
        for b in points[i + 1:]:
            if r.random() < 0.35:
                continue
            mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
            c1 = (mx + r.uniform(-spread, spread), my + r.uniform(-spread * .85, spread * .85))
            c2 = (mx + r.uniform(-spread, spread), my + r.uniform(-spread * .85, spread * .85))
            loop = ""
            if r.random() < 0.5:
                lx, ly = mx + r.uniform(-40, 40), my + r.uniform(-40, 40)
                loop = f" S{lx + 30:.0f},{ly - 30:.0f} {lx:.0f},{ly:.0f} S{lx - 30:.0f},{ly + 20:.0f} {lx + 10:.0f},{ly + 10:.0f}"
            col = color if r.random() < 0.6 else MUTED
            out += (f'<path class="{cls}" d="M{a[0]:.0f},{a[1]:.0f} C{c1[0]:.0f},{c1[1]:.0f} {c2[0]:.0f},{c2[1]:.0f} {mx:.0f},{my:.0f}{loop} '
                    f'S{b[0] + r.uniform(-60, 60):.0f},{b[1] + r.uniform(-60, 60):.0f} {b[0]:.0f},{b[1]:.0f}" '
                    f'fill="none" stroke="{col}" stroke-width="{w}" stroke-linecap="round" opacity="{opacity}" pathLength="1"/>')
    return out


def spokes(points, hub, cls="", w=3.2):
    out = ""
    for (x, y) in points:
        out += (f'<path class="{cls}" d="M{x:.0f},{y:.0f} L{hub[0]},{hub[1]}" stroke="{LIME}" stroke-width="{w}" stroke-linecap="round" pathLength="1"/>'
                f'<circle class="{cls}-dot" cx="{x:.0f}" cy="{y:.0f}" r="6" fill="{LIME}"/>')
    return out


GRAIN = ('<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>'
         '<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.07 0"/></filter>')


def grain_rect(w, h):
    return f'<rect width="{w}" height="{h}" filter="url(#grain)" pointer-events="none"/>'

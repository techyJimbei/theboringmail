"""Draws the artsy snail-mail SVG assets into public/images/ with the moth motif."""
import math
import pathlib

out = pathlib.Path(__file__).resolve().parent.parent / "public" / "images"

INK = "#1E2A5A"
RED = "#E0412E"
BLUE = "#9ECAE6"
COBALT = "#0878C9"
GREEN = "#2C6E52"
OLIVE = "#8DA336"
GOLD = "#F5B82E"
ORANGE = "#E57A1F"
PAPER = "#FBFAF6"
PINK = "#E52B7A"
BLUSH = "#F7A6C4"
LILAC = "#C4B5FD"
MINT = "#8BE0B0"
CORAL = "#FF7A59"


def svg(name, w, h, body):
    (out / name).write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">{body}</svg>'
    )


def polka(w, h, step=34, r=4.2, color=PAPER, opacity=0.38):
    dots = []
    row = 0
    for y in range(step // 2, h, step):
        offset = (step // 2) if (row % 2) else 0
        for x in range(step // 2 + offset, w, step):
            dots.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{color}" opacity="{opacity}"/>')
        row += 1
    return "".join(dots)


def moth(x, y, s, wing=OLIVE, thorax=ORANGE, line=INK):
    return (
        f'<g transform="translate({x} {y}) scale({s})" stroke="{line}" stroke-width="3.4" '
        f'stroke-linecap="round" stroke-linejoin="round">'
        # Sweeping curved antennae
        f'<path d="M-8 -44 C-26 -54 -46 -48 -52 -24" fill="none"/>'
        f'<path d="M8 -44 C26 -54 46 -48 52 -24" fill="none"/>'
        # Wings (hand-painted silhouette echoing the brand moth)
        f'<path d="M0 -42 C24 -36 48 6 44 36 C42 54 18 58 4 42 L0 36 L-4 42 C-18 58 -42 54 -44 36 C-48 6 -24 -36 0 -42 Z" fill="{wing}"/>'
        # Thorax & head
        f'<ellipse cx="0" cy="-24" rx="16" ry="18" fill="{thorax}"/>'
        f'<ellipse cx="0" cy="-41" rx="11" ry="8" fill="{GOLD}"/>'
        # Wing spots (magenta pink & cobalt blue)
        f'<ellipse cx="-26" cy="10" rx="8" ry="12" transform="rotate(14 -26 10)" fill="{PINK}"/>'
        f'<ellipse cx="26" cy="10" rx="8" ry="12" transform="rotate(-14 26 10)" fill="{PINK}"/>'
        f'<ellipse cx="-28" cy="34" rx="7" ry="10" transform="rotate(-8 -28 34)" fill="{COBALT}"/>'
        f'<ellipse cx="28" cy="34" rx="7" ry="10" transform="rotate(8 28 34)" fill="{COBALT}"/>'
        f'<ellipse cx="-12" cy="40" rx="6" ry="9" fill="{PINK}"/>'
        f'<ellipse cx="12" cy="40" rx="6" ry="9" fill="{PINK}"/>'
        # Central body & crest
        f'<ellipse cx="0" cy="8" rx="9" ry="18" fill="{COBALT}"/>'
        f'<ellipse cx="0" cy="4" rx="5" ry="11" fill="{GOLD}" stroke="none"/>'
        f"</g>"
    )


def flower(x, y, r, petal, heart=GOLD):
    p = "".join(
        f'<ellipse cx="0" cy="{-r * .62:.1f}" rx="{r * .32:.1f}" ry="{r * .6:.1f}" '
        f'fill="{petal}" transform="rotate({i * 45})"/>'
        for i in range(8)
    )
    return f'<g transform="translate({x} {y})">{p}<circle r="{r * .3:.1f}" fill="{heart}"/></g>'


def star(x, y, r, color):
    pts = " ".join(
        f"{x + (r if i % 2 == 0 else r * .44) * math.sin(i * math.pi / 5):.1f},"
        f"{y - (r if i % 2 == 0 else r * .44) * math.cos(i * math.pi / 5):.1f}"
        for i in range(10)
    )
    return f'<polygon points="{pts}" fill="{color}"/>'


def crochet_flower(x, y, scale=1.0, petal=BLUSH, center=GOLD):
    petals = "".join(
        f'<g transform="rotate({i * 60})">'
        f'<circle cx="0" cy="-34" r="22" fill="{petal}" stroke="{INK}" stroke-width="3.5"/>'
        f'<circle cx="0" cy="-34" r="14" fill="none" stroke="{PAPER}" stroke-width="2.5" stroke-dasharray="4 4"/>'
        f"</g>"
        for i in range(6)
    )
    return (
        f'<g transform="translate({x} {y}) scale({scale})">'
        f'<circle cx="0" cy="-98" r="22" fill="none" stroke="{INK}" stroke-width="6"/>'
        f'<circle cx="0" cy="-98" r="22" fill="none" stroke="#D9DCE8" stroke-width="2.5"/>'
        f'<rect x="-7" y="-80" width="14" height="24" rx="7" fill="{GOLD}" stroke="{INK}" stroke-width="3"/>'
        f'<path d="M0 -56 V-38" stroke="{INK}" stroke-width="5" stroke-linecap="round"/>'
        f"{petals}"
        f'<circle cx="0" cy="0" r="20" fill="{center}" stroke="{INK}" stroke-width="3.5"/>'
        f'<circle cx="0" cy="0" r="11" fill="none" stroke="{INK}" stroke-width="2" stroke-dasharray="3 3"/>'
        f'<circle cx="-6" cy="-2" r="2.2" fill="{INK}"/><circle cx="6" cy="-2" r="2.2" fill="{INK}"/>'
        f'<path d="M-4 5 Q0 9 4 5" fill="none" stroke="{INK}" stroke-width="2.2" stroke-linecap="round"/>'
        f"</g>"
    )


# 1. Loader & Logo fallback SVG (moth-art.png is primary)
svg("loader.svg", 200, 200, f'<circle cx="100" cy="100" r="96" fill="{COBALT}"/>' + moth(100, 102, 1.35))
svg("logo.svg", 120, 120, f'<circle cx="60" cy="60" r="58" fill="{COBALT}"/>' + moth(60, 62, 0.8))

# 2. Hero envelope contents
svg(
    "hero-letter.svg",
    360,
    460,
    f'<rect width="360" height="460" fill="{PAPER}"/>'
    + f'<rect width="360" height="24" fill="{BLUSH}"/>'
    + polka(360, 24, step=18, r=3, color=PAPER, opacity=0.85)
    + "".join(f'<path d="M30 {y}H330" stroke="{BLUE}" stroke-width="2"/>' for y in range(96, 420, 34))
    + f'<text x="34" y="68" font-family="Georgia, serif" font-style="italic" font-size="30" fill="{INK}">dear you,</text>'
    + "".join(
        f'<path d="M34 {y} q 18 -11 36 0 t 36 0 t 36 0 t 36 0 {"t 36 0 t 36 0" if i % 2 else ""}" '
        f'fill="none" stroke="{INK}" stroke-width="2.4" opacity=".68"/>'
        for i, y in enumerate(range(122, 360, 34))
    )
    + flower(290, 395, 34, CORAL, GOLD),
)
svg(
    "hero-postcard.svg",
    420,
    300,
    f'<rect width="420" height="300" fill="{PAPER}"/>'
    + f'<rect x="14" y="14" width="392" height="272" fill="{GREEN}"/>'
    + polka(420, 220, step=36, r=4.5, color=MINT, opacity=0.35)
    + f'<circle cx="315" cy="90" r="46" fill="{GOLD}"/>'
    + f'<path d="M14 220 Q110 140 210 215 T406 190 V286 H14 Z" fill="{BLUE}"/>'
    + flower(95, 200, 44, CORAL, GOLD)
    + flower(172, 232, 30, PAPER, BLUSH)
    + flower(260, 245, 24, BLUSH, PAPER),
)
svg(
    "hero-sticker.svg",
    200,
    200,
    f'<circle cx="100" cy="100" r="98" fill="{PAPER}"/>'
    + f'<circle cx="100" cy="100" r="88" fill="{COBALT}"/>'
    + moth(100, 102, 1.2),
)

# 3. Published issues (Oct Ch.1, Nov Ch.2, Dec Ch.3 Tier 1 & Tier 2)
def stamp_art(name, bg, art):
    svg(name, 400, 500, f'<rect width="400" height="500" fill="{bg}"/>{art}')


stamp_art(
    "issue-october.svg",
    INK,
    polka(400, 500, step=46, r=3.5, color=LILAC, opacity=0.3)
    + f'<circle cx="275" cy="128" r="64" fill="{GOLD}"/>'
    + f'<circle cx="249" cy="110" r="56" fill="{INK}"/>'
    + "".join(star(x, y, r, c) for x, y, r, c in [(85, 95, 16, PAPER), (155, 185, 11, BLUSH), (330, 245, 13, MINT), (72, 265, 10, GOLD)])
    + moth(200, 325, 1.45)
    + f'<rect x="75" y="428" width="250" height="40" rx="20" fill="{PAPER}"/>'
    + f'<text x="200" y="455" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="{INK}" text-anchor="middle">CHAPTER 1</text>',
)

stamp_art(
    "issue-november.svg",
    CORAL,
    polka(400, 500, step=42, r=5, color=PAPER, opacity=0.28)
    + "".join(
        flower(x, y, r, c, h)
        for x, y, r, c, h in [
            (118, 136, 86, PAPER, GOLD),
            (292, 224, 72, MINT, INK),
            (130, 336, 74, GOLD, RED),
            (305, 382, 48, LILAC, PAPER),
            (295, 86, 44, BLUSH, GOLD),
        ]
    )
    + f'<rect x="75" y="428" width="250" height="40" rx="20" fill="{PAPER}"/>'
    + f'<text x="200" y="455" font-family="Georgia, serif" font-weight="bold" font-size="20" fill="{INK}" text-anchor="middle">CHAPTER 2</text>',
)

stamp_art(
    "issue-december-tier1.svg",
    GREEN,
    polka(400, 500, step=40, r=4.5, color=PAPER, opacity=0.35)
    + f'<path d="M0 345 Q120 265 220 335 T400 315 V500 H0 Z" fill="{PAPER}"/>'
    + "".join(
        f'<path d="M{x} {y - 110} L{x + 50} {y} H{x - 50} Z" fill="{INK}"/>'
        for x, y in [(90, 315), (165, 275)]
    )
    + crochet_flower(290, 215, scale=1.1, petal=BLUSH, center=GOLD)
    + moth(126, 365, 0.95)
    + f'<rect x="46" y="424" width="308" height="44" rx="22" fill="{INK}"/>'
    + f'<text x="200" y="453" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="{PAPER}" text-anchor="middle">TIER 1 · CH. 3 + KEYCHAIN</text>',
)

stamp_art(
    "issue-december-tier2.svg",
    LILAC,
    polka(400, 500, step=40, r=5, color=PAPER, opacity=0.45)
    + f'<rect x="54" y="64" width="175" height="225" rx="8" fill="{PAPER}" stroke="{INK}" stroke-width="4" transform="rotate(-7 140 175)"/>'
    + f'<rect x="72" y="82" width="139" height="150" fill="{CORAL}" transform="rotate(-7 140 175)"/>'
    + flower(140, 155, 48, GOLD, PAPER)
    + f'<rect x="182" y="138" width="166" height="210" rx="10" fill="{PAPER}" stroke="{INK}" stroke-width="4" transform="rotate(6 265 243)"/>'
    + f'<rect x="194" y="150" width="142" height="46" rx="4" fill="{GREEN}" transform="rotate(6 265 243)"/>'
    + f'<text x="265" y="180" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="{PAPER}" text-anchor="middle" transform="rotate(6 265 243)">DEC</text>'
    + "".join(
        f'<circle cx="{212 + col * 28}" cy="{225 + row * 28}" r="7" fill="{BLUSH if (row + col) % 2 == 0 else BLUE}" transform="rotate(6 265 243)"/>'
        for row in range(4)
        for col in range(4)
    )
    + f'<rect x="52" y="424" width="296" height="44" rx="22" fill="{INK}"/>'
    + f'<text x="200" y="453" font-family="Georgia, serif" font-weight="bold" font-size="19" fill="{PAPER}" text-anchor="middle">TIER 2 · CH. 3 PAPER</text>',
)

svg("issue-december.svg", 400, 500, (out / "issue-december-tier1.svg").read_text().split(">", 1)[1].rsplit("</svg>", 1)[0])

# 4. Inside the envelope (8 items)
svg(
    "item-chapter.svg",
    300,
    380,
    f'<rect x="18" y="16" width="264" height="348" rx="8" fill="{LILAC}" stroke="{INK}" stroke-width="4"/>'
    + polka(300, 380, step=32, r=3.5, color=PAPER, opacity=0.45)
    + f'<rect x="40" y="42" width="220" height="296" rx="6" fill="{PAPER}" stroke="{INK}" stroke-width="3"/>'
    + f'<rect x="40" y="42" width="26" height="296" fill="{GOLD}" stroke="{INK}" stroke-width="3"/>'
    + f'<path d="M210 42 V102 L224 90 L238 102 V42 Z" fill="{RED}" stroke="{INK}" stroke-width="2.5"/>'
    + f'<text x="163" y="128" font-family="Georgia, serif" font-weight="bold" font-size="22" fill="{INK}" text-anchor="middle">CHAPTER 3</text>'
    + "".join(f'<path d="M84 {y} H236" stroke="{INK}" stroke-width="2.5" opacity=".55" stroke-linecap="round"/>' for y in range(164, 304, 24))
    + star(163, 304, 16, CORAL),
)

svg(
    "item-print.svg",
    300,
    380,
    f'<rect width="300" height="380" rx="6" fill="{PAPER}" stroke="{INK}" stroke-width="4"/>'
    + f'<rect x="22" y="22" width="256" height="314" fill="{GOLD}"/>'
    + polka(300, 240, step=34, r=4.5, color=PAPER, opacity=0.55)
    + f'<path d="M22 336 V196 a128 128 0 0 1 256 0 V336 Z" fill="{CORAL}"/>'
    + flower(150, 214, 78, PAPER, GREEN)
    + f'<text x="150" y="362" font-family="Georgia, serif" font-style="italic" font-size="16" fill="{INK}" text-anchor="middle">art print · edition 03</text>',
)

svg(
    "item-stickers.svg",
    320,
    320,
    # Sticker 1: Moth
    f'<circle cx="96" cy="96" r="82" fill="{PAPER}" stroke="{INK}" stroke-width="3"/>'
    + f'<circle cx="96" cy="96" r="71" fill="{COBALT}"/>'
    + moth(96, 98, 0.96)
    # Sticker 2: Polka flower
    + f'<circle cx="226" cy="128" r="72" fill="{PAPER}" stroke="{INK}" stroke-width="3"/>'
    + f'<circle cx="226" cy="128" r="61" fill="{BLUSH}"/>'
    + flower(226, 128, 40, PAPER, CORAL)
    # Sticker 3: Starburst
    + f'<circle cx="132" cy="232" r="74" fill="{PAPER}" stroke="{INK}" stroke-width="3"/>'
    + f'<circle cx="132" cy="232" r="63" fill="{MINT}"/>'
    + star(132, 232, 42, GOLD)
    + f'<circle cx="132" cy="232" r="12" fill="{INK}"/>',
)

svg(
    "item-letter.svg",
    300,
    380,
    f'<rect width="300" height="380" rx="6" fill="{PAPER}" stroke="{INK}" stroke-width="3.5"/>'
    + f'<rect x="92" y="-6" width="116" height="28" rx="4" fill="{BLUSH}" opacity=".85" transform="rotate(-3 150 8)"/>'
    + polka(300, 380, step=42, r=2.5, color=BLUE, opacity=0.4)
    + "".join(f'<path d="M28 {y} H{270 if y % 56 else 204}" stroke="{INK}" stroke-width="3" stroke-linecap="round" opacity=".58"/>' for y in range(74, 306, 28))
    + f'<circle cx="236" cy="322" r="26" fill="{RED}"/>'
    + star(236, 322, 14, GOLD),
)

svg(
    "item-postcard.svg",
    400,
    280,
    f'<rect width="400" height="280" rx="6" fill="{BLUE}" stroke="{INK}" stroke-width="4"/>'
    + polka(400, 180, step=34, r=4, color=PAPER, opacity=0.45)
    + f'<rect x="16" y="16" width="368" height="248" fill="none" stroke="{PAPER}" stroke-width="4"/>'
    + f'<circle cx="200" cy="170" r="74" fill="{CORAL}"/>'
    + f'<path d="M16 170 H384 V264 H16 Z" fill="{INK}"/>'
    + "".join(f'<path d="M{120 + i * 8} {190 + i * 16} H{280 - i * 8}" stroke="{GOLD}" stroke-width="6" stroke-linecap="round"/>' for i in range(4))
    + f'<text x="200" y="68" font-family="Georgia, serif" font-style="italic" font-size="30" fill="{INK}" text-anchor="middle">wish you were here</text>',
)

svg(
    "item-activity.svg",
    300,
    380,
    f'<rect width="300" height="380" rx="6" fill="{PAPER}" stroke="{INK}" stroke-width="3.5"/>'
    + "".join(f'<path d="M{x} 46 V298 M28 {x + 18} H272" stroke="{BLUE}" stroke-width="1.5"/>' for x in range(30, 290, 25))
    + f'<g fill="none" stroke="{INK}" stroke-width="3.5">'
    + "".join(f'<circle cx="150" cy="170" r="{r}"/>' for r in (30, 60, 92))
    + "".join(f'<path d="M150 78 Q190 124 150 170 Q110 124 150 78" transform="rotate({a} 150 170)"/>' for a in range(0, 360, 60))
    + f"</g>"
    + f'<circle cx="150" cy="170" r="14" fill="{GOLD}" stroke="{INK}" stroke-width="3"/>'
    + f'<text x="150" y="344" font-family="Georgia, serif" font-style="italic" font-size="24" fill="{RED}" text-anchor="middle">monthly activity</text>',
)

svg(
    "item-calendar.svg",
    300,
    380,
    f'<rect x="14" y="20" width="272" height="340" rx="14" fill="{PAPER}" stroke="{INK}" stroke-width="4"/>'
    + f'<rect x="14" y="20" width="272" height="92" rx="14" fill="{CORAL}" stroke="{INK}" stroke-width="4"/>'
    + polka(286, 110, step=28, r=3.5, color=PAPER, opacity=0.45)
    + "".join(f'<rect x="{x}" y="6" width="12" height="30" rx="6" fill="{GOLD}" stroke="{INK}" stroke-width="3"/>' for x in (64, 144, 224))
    + f'<text x="150" y="84" font-family="Georgia, serif" font-weight="bold" font-size="34" fill="{PAPER}" text-anchor="middle">DEC 2026</text>'
    + "".join(
        f'<rect x="{38 + col * 48}" y="{138 + row * 48}" width="34" height="34" rx="8" '
        f'fill="{[MINT, BLUSH, GOLD, BLUE, LILAC][(row * 5 + col) % 5]}" opacity=".85" stroke="{INK}" stroke-width="2"/>'
        for row in range(4)
        for col in range(5)
    ),
)

svg(
    "item-keychain.svg",
    300,
    380,
    f'<rect x="18" y="16" width="264" height="348" rx="14" fill="{MINT}" stroke="{INK}" stroke-width="4"/>'
    + polka(300, 380, step=32, r=4.5, color=PAPER, opacity=0.5)
    + crochet_flower(150, 200, scale=1.28, petal=BLUSH, center=GOLD)
    + f'<rect x="44" y="308" width="212" height="36" rx="18" fill="{PAPER}" stroke="{INK}" stroke-width="3"/>'
    + f'<text x="150" y="332" font-family="Georgia, serif" font-weight="bold" font-size="16" fill="{INK}" text-anchor="middle">CROCHET KEYCHAIN</text>',
)

svg(
    "maker.svg",
    400,
    480,
    f'<rect width="400" height="480" fill="{LILAC}"/>'
    + polka(400, 480, step=38, r=5, color=PAPER, opacity=0.45)
    + f'<circle cx="200" cy="185" r="82" fill="{INK}" opacity=".88"/>'
    + f'<path d="M62 480 C72 330 132 290 200 290 S328 330 338 480 Z" fill="{INK}" opacity=".88"/>'
    + star(320, 90, 34, GOLD)
    + flower(86, 110, 34, BLUSH, PAPER)
    + moth(308, 398, 0.9),
)
print("Regenerated all SVG assets with moth motif.")

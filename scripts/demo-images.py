"""Генерирует абстрактные демо-изображения без текста: python3 scripts/demo-images.py"""
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent / "public"
W, H = 1600, 1200

def R(x, y, w, h, fill, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" {extra}/>'
def C(cx, cy, r, fill, extra=""):
    return f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{fill}" {extra}/>'
def P(d, fill):
    return f'<path d="{d}" fill="{fill}"/>'
def clip(key, x, y, w, h, body):
    return f'<clipPath id="{key}">{R(x,y,w,h,"#000")}</clipPath><g clip-path="url(#{key})">{body}</g>'

def scene(key, x, y, w, h, p, v):
    """Условный кадр: фон, светило и два плана."""
    sky, mid, dark, light = p
    body = R(x, y, w, h, sky)
    body += C(x + w * (.68 - .17 * v), y + h * (.34 + .05 * v), min(w, h) * .16, light)
    body += P(f"M{x} {y+h*.68} C{x+w*.3} {y+h*(.48+.06*v)} {x+w*.55} {y+h*.8} {x+w} {y+h*(.55+.04*v)} V{y+h} H{x} Z", mid)
    body += P(f"M{x} {y+h*(.84-.04*v)} C{x+w*.35} {y+h*.72} {x+w*.7} {y+h*.98} {x+w} {y+h*.8} V{y+h} H{x} Z", dark)
    return clip(key, x, y, w, h, body)

def lines(x, y, widths, color, gap=34, h=10):
    return "".join(R(x, y + i * gap, w, h, color) for i, w in enumerate(widths))

# ---------- сайты ----------
def website(p, v, kind):
    bg, paper, ink, tone, pale = p
    pic = (tone, ink, "#2b2724", pale)
    s = R(0, 0, W, H, bg)
    if kind in (0, 2):
        X, Y, WW = 170, 150, 1260
        s += R(X, Y, WW, 1200, paper)
        s += R(X+60, Y+52, 150, 18, ink) + "".join(R(X+WW-340+i*100, Y+56, 62, 9, ink) for i in range(3))
        if v == 0:
            s += R(X+60, Y+190, 440, 52, ink) + R(X+60, Y+266, 340, 52, ink)
            s += lines(X+60, Y+380, [380, 410, 290], "#bdb8b0") + R(X+60, Y+520, 190, 58, ink)
            s += scene(f"w{kind}", X+580, Y+140, 620, 560, pic, kind/2)
            for i in range(3):
                s += R(X+60+i*390, Y+780, 360, 270, [pale, tone, ink][i])
        else:
            s += scene(f"a{kind}", X+60, Y+140, 740, 500, pic, 0)
            s += scene(f"b{kind}", X+830, Y+140, 370, 500, pic, 1)
            s += R(X+60, Y+690, 420, 40, ink) + lines(X+640, Y+692, [520, 480, 330], "#bdb8b0")
            s += scene(f"c{kind}", X+60, Y+850, 560, 300, pic, 2) + scene(f"d{kind}", X+650, Y+850, 550, 300, pic, .5)
    else:
        for i, (x, y) in enumerate([(250, 190), (630, 90), (1010, 230)]):
            s += R(x, y, 340, 920, paper)
            s += R(x+30, y+36, 90, 12, ink) + R(x+266, y+36, 44, 12, ink)
            s += scene(f"m{v}{i}", x+30, y+90, 280, 390 if i != 1 else 470, pic, i * .8)
            top = y + (530 if i != 1 else 610)
            s += R(x+30, top, 220, 28, ink) + lines(x+30, top+62, [280, 250, 270, 180], "#bdb8b0", 28, 8)
            s += R(x+30, top+210, 280, 52, ink if i == 1 else pale)
    return s

def website_detail(p, v, kind):
    bg, paper, ink, tone, pale = p
    pic = (tone, ink, "#2b2724", pale)
    s = R(0, 0, W, H, bg)
    if kind == 2:  # палитра и текстовые уровни
        s += R(170, 150, 1260, 900, paper)
        for i, color in enumerate([ink, tone, pale, bg]):
            s += R(250 + i*280, 230, 250, 340, color)
        for i, (w, h) in enumerate([(760, 64), (520, 38), (360, 22)]):
            s += R(250, 660 + i*110, w, h, ink)
        s += lines(1090, 668, [260, 240, 270, 190, 250, 140], "#bdb8b0", 44, 12)
    else:  # крупный фрагмент страницы
        s += scene(f"full{v}", 0, 0, W, H, pic, .9 + v)
        s += R(130, 620, 720, 450, paper) + R(200, 700, 470, 46, ink) + R(200, 772, 340, 46, ink)
        s += lines(200, 870, [560, 520, 380], "#bdb8b0", 36, 10) + R(200, 990 - 20, 200, 50, ink)
    return s

# ---------- видео ----------
def video(p, v, kind):
    bg, paper, ink, tone, pale = p
    pic = (tone, paper, ink, pale)
    s = R(0, 0, W, H, bg)
    vertical = v == 1
    if kind == 0:
        if vertical:
            s += scene("v0", 535, 130, 530, 940, pic, .3) + scene("v1", 130, 270, 340, 660, pic, 1.4) + scene("v2", 1130, 270, 340, 660, pic, 2)
        else:
            s += scene("v0", 160, 170, 1280, 720, pic, .4)
            for i in range(5):
                s += scene(f"s{i}", 160+i*260, 930, 240, 135, pic, i * .55)
    elif kind == 1:
        cols, rows = (4, 2) if vertical else (3, 3)
        fw, fh = (290, 450) if vertical else (400, 280)
        ox, oy = (W - cols*fw - (cols-1)*30)/2, (H - rows*fh - (rows-1)*30)/2
        for i in range(cols*rows):
            s += scene(f"g{i}", ox+(i % cols)*(fw+30), oy+(i//cols)*(fh+30), fw, fh, pic, (i % 5)*.5)
    else:
        if vertical:
            s += scene("l0", 575, 150, 450, 900, pic, 1.1)
            s += R(625, 850, 350, 34, "#f4f1ec") + R(675, 904, 250, 34, "#f4f1ec")
        else:
            s += scene("l0", 0, 150, 1600, 900, pic, 1.6)
            s += R(520, 900, 560, 22, "#f4f1ec") + R(610, 942, 380, 22, "#f4f1ec")
    return s

# ---------- графика ----------
def art(p, v, x, y, w, h, key):
    bg, paper, ink, tone, pale = p
    b = R(x, y, w, h, [tone, paper, ink, pale][v % 4])
    m = min(w, h)
    if v % 4 == 0:
        b += C(x+w*.72, y+h*.5, m*.36, pale) + R(x+w*.08, y+h*.62, w*.42, h*.1, paper) + R(x+w*.08, y+h*.76, w*.3, h*.1, paper)
    elif v % 4 == 1:
        b += R(x+w*.52, y, w*.48, h, tone) + C(x+w*.52, y+h, m*.42, ink) + R(x+w*.08, y+h*.14, w*.34, h*.1, ink) + R(x+w*.08, y+h*.29, w*.26, h*.1, ink)
    elif v % 4 == 2:
        b += P(f"M{x+w*.45} {y+h} L{x+w*.75} {y+h*.12} L{x+w*1.05} {y+h} Z", tone) + C(x+w*.2, y+h*.28, m*.12, pale) + R(x+w*.08, y+h*.68, w*.36, h*.12, paper)
    else:
        for i in range(5):
            b += R(x+w*(.46+i*.11), y+h*(.1+i*.07), w*.07, h, ink if i % 2 else tone)
        b += R(x+w*.08, y+h*.14, w*.28, h*.11, ink) + R(x+w*.08, y+h*.3, w*.2, h*.11, ink)
    return clip(key, x, y, w, h, b)

def design(p, v, kind):
    bg = p[0]
    s = R(0, 0, W, H, bg)
    if v == 0:  # превью 16:9
        if kind == 0:
            for i in range(4):
                s += art(p, i, 110+(i % 2)*710, 190+(i//2)*430, 670, 377, f"t{i}")
        elif kind == 1:
            s += art(p, 0, 160, 240, 1280, 720, "t0")
        elif kind == 2:
            for i in range(9):
                s += art(p, i+1, 100+(i % 3)*475, 235+(i//3)*260, 450, 253, f"t{i}")
        else:
            s += art(p, 2, 200, 150, 800, 450, "t0") + art(p, 3, 600, 600, 800, 450, "t1")
    else:  # баннеры разных форматов
        boxes = [
            [(110,150,980,420),(1130,150,360,900),(110,610,460,440),(610,610,480,440)],
            [(100,370,1400,460)],
            [(220,150,500,900),(780,290,600,600)],
            [(160,170,1280,300),(160,510,620,520),(820,510,620,520)],
        ][kind]
        for i, (x, y, w, h) in enumerate(boxes):
            s += art(p, i+kind, x, y, w, h, f"e{i}")
    return s

#            фон        бумага     тёмный     тон        светлый
SETS = {
    "coffee-shop-website":  (website, 0, ("#c9bcab", "#f6f2ea", "#35291f", "#9a765a", "#e2cdb0")),
    "city-walk-video":      (video,   0, ("#252628", "#8b979b", "#33403f", "#c4c9c6", "#e6d9bf")),
    "video-thumbnails":     (design,  0, ("#d9d7d0", "#f3f1ea", "#242522", "#8f9480", "#d6c48f")),
    "photographer-website": (website, 1, ("#aeb3ae", "#f5f5f1", "#262b29", "#6f7d76", "#d3d6cc")),
    "vertical-promo-video": (video,   1, ("#d6cfc8", "#8d6f66", "#33282a", "#c0a59a", "#eee2d3")),
    "event-banners":        (design,  1, ("#bcc2c6", "#f1f0eb", "#222a31", "#677b89", "#d9c9ad")),
}

with sync_playwright() as pw:
    browser = pw.chromium.launch()
    page = browser.new_page(viewport={"width": W, "height": H})
    def shot(svg, path, w=W, h=H):
        page.set_viewport_size({"width": w, "height": h})
        page.set_content(f'<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice">{svg}</svg></body>')
        page.screenshot(path=str(path), type="jpeg", quality=88)
    for slug, (fn, v, palette) in SETS.items():
        folder = ROOT / "images" / "projects" / slug
        folder.mkdir(parents=True, exist_ok=True)
        for kind, name in enumerate(["cover", "1", "2", "3"]):
            if fn is design:
                svg = design(palette, v, kind)
            elif fn is website:
                svg = website(palette, v, kind) if kind < 2 else website_detail(palette, v, kind)
            elif kind < 3:
                svg = video(palette, v, kind)
            else:
                pic = (palette[3], palette[1], palette[2], palette[4])
                svg = R(0, 0, W, H, palette[0]) + "".join(
                    scene(f"z{i}", 100 + i*480, 240 if v else 420, 440, 720 if v else 360, pic, i*.9 + .2) for i in range(3))
            shot(svg, folder / f"{name}.jpg")
    # Картинка Open Graph по умолчанию
    p = SETS["video-thumbnails"][2]
    shot(R(0,0,W,H,"#F8F8F6") + art(p, 1, 200, 250, 580, 700, "o0") + art(("", "#F8F8F6", "#171717", "#777777", "#E8E8E5"), 2, 820, 250, 580, 700, "o1"), ROOT / "og.jpg", 1200, 630)
    browser.close()

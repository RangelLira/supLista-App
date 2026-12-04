"""Gera todos os recursos do ícone a partir da arte em logo/icone-fonte.jpeg.

Rodar da raiz do projeto:  python scripts/icon/build.py   (requer Pillow)

A arte veio pronta (gerada por IA, em JPEG, fundo roxo liso). O script:
1. separa o desenho (pena + "S") do fundo: tudo o que tem a cor do fundo e
   está ligado à borda da imagem é fundo; o resto é desenho;
2. recentra o desenho e o redimensiona para caber na zona segura do ícone
   adaptativo (círculo de 66dp num canvas de 108dp), com folga;
3. sobrescreve: mipmap-*/ic_launcher*.png (ícone antigo, quadrado e
   redondo), mipmap-*/ic_launcher_foreground.png e _monochrome.png (camadas
   do adaptativo), mipmap-anydpi-v26/*.xml, values/ic_launcher_background.xml,
   logo/icone-512.png e store/feature-graphic.png.

Para trocar a arte: substitua logo/icone-fonte.jpeg (fundo de cor lisa) e
rode de novo. Não editar os recursos gerados à mão.
"""
import os
from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
RES = os.path.join(ROOT, "android", "app", "src", "main", "res")
SRC = os.path.join(ROOT, "logo", "icone-fonte.jpeg")

BG_TOLERANCE = 30      # distância de cor até o fundo que ainda conta como fundo
SAFE_RADIUS = 30.0     # raio (dp, de 108) onde o desenho cabe; zona segura = 33
LEGACY_RADIUS = 0.36   # raio do desenho no ícone antigo (fração do lado)
STORE_RADIUS = 0.36    # idem no ícone da loja (a Play arredonda os cantos)

DENS = {"mdpi": 1, "hdpi": 1.5, "xhdpi": 2, "xxhdpi": 3, "xxxhdpi": 4}


def load_art():
    """Retorna (desenho RGBA recortado e centrado num quadrado, cor do fundo)."""
    im = Image.open(SRC).convert("RGB")
    w, h = im.size
    px = im.load()
    border = [px[x, 0] for x in range(w)] + [px[x, h - 1] for x in range(w)]
    bg = tuple(sorted(c[i] for c in border)[len(border) // 2] for i in range(3))

    near = Image.new("L", im.size, 0)
    npx = near.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            if abs(r - bg[0]) + abs(g - bg[1]) + abs(b - bg[2]) < BG_TOLERANCE:
                npx[x, y] = 255
    for seed in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
        if npx[seed] == 255:
            ImageDraw.floodfill(near, seed, 128)
    # fundo = 128 (ligado à borda). Desenho = o resto. Borda suave: 1px de blur.
    alpha = near.point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.GaussianBlur(0.8))
    art = im.convert("RGBA")
    art.putalpha(alpha)

    # centro = centro da caixa do desenho; raio = ponto mais distante dele
    x0, y0, x1, y1 = alpha.point(lambda v: 255 if v > 128 else 0).getbbox()
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    apx = alpha.load()
    rad = max(((x - cx) ** 2 + (y - cy) ** 2) ** 0.5
              for y in range(y0, y1, 2) for x in range(x0, x1, 2) if apx[x, y] > 128)
    side = int(rad * 2) + 8
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(art, (int(side / 2 - cx), int(side / 2 - cy)))
    return sq, bg


def place(art, size, radius_frac, bg=None):
    """Desenho num canvas `size`, com raio = radius_frac * size."""
    d = int(round(size * radius_frac * 2))
    a = art.resize((d, d), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (bg + (255,)) if bg else (0, 0, 0, 0))
    off = (size - d) // 2
    canvas.alpha_composite(a, (off, off))
    return canvas


def monochrome(art):
    """Versão de uma cor (Android 13+, o sistema pinta com a cor do tema).
    Usa só o traço laranja (contorno da pena, haste e "S"): a silhueta
    inteira virava uma mancha sem forma. O risco de baixo fica de fora."""
    px = art.load()
    w, h = art.size
    m = Image.new("L", art.size, 0)
    mp = m.load()
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 128 and r > 170 and b < 120 and r - b > 90:
                mp[x, y] = 255
    m = m.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    out = Image.new("RGBA", art.size, (255, 255, 255, 0))
    out.putalpha(m)
    return out


def circle_mask(size):
    S = size * 4
    m = Image.new("L", (S, S), 0)
    ImageDraw.Draw(m).ellipse((0, 0, S - 1, S - 1), fill=255)
    return m.resize((size, size), Image.LANCZOS)


ADAPTIVE = '''<?xml version="1.0" encoding="utf-8"?>
<!-- Gerado por scripts/icon/build.py — não editar à mão. -->
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
    <monochrome android:drawable="@mipmap/ic_launcher_monochrome" />
</adaptive-icon>
'''


def feature_graphic(art, bg):
    W, H = 1024, 500
    img = Image.new("RGBA", (W, H), bg + (255,))
    icon = place(art, 400, 0.48)
    img.alpha_composite(icon, (70, 50))
    d = ImageDraw.Draw(img)
    fonts = "C:/Windows/Fonts/"
    title = ImageFont.truetype(fonts + "segoeuib.ttf", 112)
    sub = ImageFont.truetype(fonts + "segoeui.ttf", 34)
    d.text((500, 150), "supLista", font=title, fill="white")
    d.text((506, 300), "Listas de compras e tarefas", font=sub, fill="white")
    d.text((506, 345), "sem anúncios", font=sub, fill="white")
    return img.convert("RGB")


if __name__ == "__main__":
    art, bg = load_art()
    mono = monochrome(art)
    for dn, k in DENS.items():
        d = os.path.join(RES, f"mipmap-{dn}")
        legacy = int(48 * k)
        sq = place(art, legacy, LEGACY_RADIUS, bg)
        sq.save(os.path.join(d, "ic_launcher.png"))
        rnd = Image.new("RGBA", (legacy, legacy), (0, 0, 0, 0))
        rnd.paste(sq, (0, 0), circle_mask(legacy))
        rnd.save(os.path.join(d, "ic_launcher_round.png"))
        layer = int(108 * k)
        place(art, layer, SAFE_RADIUS / 108).save(os.path.join(d, "ic_launcher_foreground.png"))
        place(mono, layer, SAFE_RADIUS / 108).save(os.path.join(d, "ic_launcher_monochrome.png"))
    any_ = os.path.join(RES, "mipmap-anydpi-v26")
    os.makedirs(any_, exist_ok=True)
    for n in ("ic_launcher.xml", "ic_launcher_round.xml"):
        open(os.path.join(any_, n), "w", encoding="utf-8", newline="\n").write(ADAPTIVE)
    open(os.path.join(RES, "values", "ic_launcher_background.xml"), "w",
         encoding="utf-8", newline="\n").write(
        '<?xml version="1.0" encoding="utf-8"?>\n<!-- Gerado por scripts/icon/build.py. -->\n'
        '<resources>\n    <color name="ic_launcher_background">#FF%02X%02X%02X</color>\n'
        '</resources>\n' % bg)
    place(art, 512, STORE_RADIUS, bg).convert("RGB").save(os.path.join(ROOT, "logo", "icone-512.png"))
    feature_graphic(art, bg).save(os.path.join(ROOT, "store", "feature-graphic.png"))
    print("ok · fundo #%02X%02X%02X" % bg)

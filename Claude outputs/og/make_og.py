"""Genera las imágenes Open Graph (1200x630) de lucatoral.com, EN y ES, con la estética del hero."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
SS = 2  # trabajo a 2x y reduzco al final
F = "/home/claude/fonts/"
GEIST = F + "geist-1.10.0/package/dist/fonts/geist-sans/"
SERIF = F + "Cormorant-500.ttf"

RING = sys.argv[1]
OUT = sys.argv[2]
# recorte en el render original: centro x, centro y, ancho (px del original); "ivory" aplica el filtro del hero
SCX, SCY, SW = (int(v) for v in sys.argv[3:6]) if len(sys.argv) > 5 else (1140, 680, 1180)
IVORY = "--ivory" in sys.argv

TEXT = {
    "en": dict(
        eyebrow="BARCELONA  ·  JEWELLERY DESIGN",
        lead="3D Jewelry CAD & Product Developer",
        detail="Production-ready CAD  ·  Metal samples  ·  CGI",
        brands="Pandora  ·  Two Jeys  ·  D’Or Joiers",
    ),
    "es": dict(
        eyebrow="BARCELONA  ·  DISEÑO DE JOYERÍA",
        lead="CAD 3D de joyería y desarrollo de producto",
        detail="CAD para producción  ·  Muestras en metal  ·  CGI",
        brands="Pandora  ·  Two Jeys  ·  D’Or Joiers",
    ),
}


def font(path, size):
    return ImageFont.truetype(path, size * SS)


def tracked(draw, xy, text, fnt, fill, tracking=0.0):
    """Texto con tracking (em) como el uppercase tracking-[0.32em] de la web."""
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=fnt, fill=fill)
        x += draw.textlength(ch, font=fnt) + tracking * fnt.size
    return x


def build(lang):
    t = TEXT[lang]
    w, h = W * SS, H * SS
    base = Image.new("RGB", (w, h), (0, 0, 0))

    # Glow blanco suave arriba a la izquierda (como el hero)
    glow = Image.new("L", (w, h), 0)
    gd = ImageDraw.Draw(glow)
    gd.ellipse((-500 * SS, -620 * SS, 760 * SS, 420 * SS), fill=26)
    glow = glow.resize((w // 8, h // 8)).filter(ImageFilter.GaussianBlur(28)).resize((w, h), Image.BICUBIC)
    base = Image.composite(Image.new("RGB", (w, h), (255, 255, 255)), base, glow)

    # Tarjeta marfil con el anillo (bg-ivory, rounded-[1.75rem])
    cx0, cy0, cx1, cy1 = 612 * SS, 56 * SS, 1144 * SS, 574 * SS
    cw, ch = cx1 - cx0, cy1 - cy0
    ring = Image.open(RING).convert("RGB")
    # recorte en el render original alrededor del anillo, con aire
    sw = SW
    sh = round(sw * ch / cw)
    scx, scy = SCX, SCY
    ring = ring.crop((scx - sw // 2, scy - sh // 2, scx - sw // 2 + sw, scy - sh // 2 + sh))
    ring = ring.resize((cw, ch), Image.LANCZOS)
    # sepia(0.05) brightness(0.985) del CSS, aproximado
    a = np.asarray(ring).astype(np.float32)
    sep = a @ np.array([[0.393, 0.349, 0.272], [0.769, 0.686, 0.534], [0.189, 0.168, 0.131]], np.float32)
    if IVORY:
        a = (a * 0.95 + sep * 0.05) * 0.985
    # degradado inferior to-black/[0.05]
    yy = np.linspace(0, 1, ch, dtype=np.float32)
    grad = (1.0 - 0.05 * np.clip((yy - 0.45) / 0.55, 0, 1) ** 2)[:, None, None]
    a = np.clip(a * grad, 0, 255).astype(np.uint8)
    ring = Image.fromarray(a)
    mask = Image.new("L", (cw, ch), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, cw - 1, ch - 1), radius=28 * SS, fill=255)
    base.paste(ring, (cx0, cy0), mask)

    d = ImageDraw.Draw(base)
    x = 72 * SS

    # Eyebrow con línea
    eb = font(GEIST + "Geist-Regular.ttf", 13)
    d.line((x, 150 * SS, x + 32 * SS, 150 * SS), fill=(140, 140, 140), width=SS)
    tracked(d, (x + 50 * SS, 141 * SS), t["eyebrow"], eb, (212, 212, 212), 0.24)

    # LT Design (serif, como en la portada)
    d.text((x - 4 * SS, 178 * SS), "LT Design", font=font(SERIF, 112), fill=(255, 255, 255))

    # Titular
    lead_size = 30 if lang == "en" else 25
    d.text((x, 330 * SS), t["lead"], font=font(GEIST + "Geist-Light.ttf", lead_size), fill=(245, 245, 245))

    # Detalle + marcas
    small = font(GEIST + "Geist-Light.ttf", 18)
    d.text((x, 384 * SS), t["detail"], font=small, fill=(163, 163, 163))
    d.text((x, 414 * SS), t["brands"], font=small, fill=(163, 163, 163))

    # Pie: línea fina + dominio
    d.line((x, 512 * SS, x + 470 * SS, 512 * SS), fill=(48, 48, 48), width=SS)
    tracked(d, (x, 530 * SS), "lucatoral.com", font(GEIST + "Geist-Regular.ttf", 15), (200, 200, 200), 0.08)

    img = base.resize((W, H), Image.LANCZOS)

    # Grano muy sutil (la web lleva grain.png)
    rng = np.random.default_rng(7)
    n = rng.normal(0, 3.2, (H, W, 1)).astype(np.float32)
    arr = np.clip(np.asarray(img).astype(np.float32) + n, 0, 255).astype(np.uint8)
    img = Image.fromarray(arr)
    img.save(OUT.format(lang=lang), "JPEG", quality=88, progressive=True, subsampling=0)


for lang in ("en", "es"):
    build(lang)

"""Fondos de "One file" (variante con la foto de fondo): a partir de las imágenes cuadradas de 1200 px crea una versión
ancha (16:10, escritorio) y una alta (9:16, móvil). La pieza se queda a su resolución original en el centro y los lados
se rellenan estirando el borde de la propia imagen, desenfocado, fundida con un degradado suave. Uso: python scripts/onefile-backdrops.py"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent / "assets" / "images"
NAMES = ["halo-of1-concept", "halo-of2-cad", "halo-of3-campaign", "halo-of3-campaign-blue", "halo-of3-campaign-rose", "halo-of4-packshot"]
FEATHER = 160


def cover(img, w, h):
    s = max(w / img.width, h / img.height)
    r = img.resize((round(img.width * s), round(img.height * s)), Image.LANCZOS)
    x, y = (r.width - w) // 2, (r.height - h) // 2
    return r.crop((x, y, x + w, y + h))


def extend(img, w, h, horizontal):
    """Rellena los lados estirando solo el borde exterior de la foto (sin fantasmas de la pieza) y lo desenfoca."""
    bg = Image.new("RGB", (w, h))
    bg.paste(img, ((w - img.width) // 2, (h - img.height) // 2))  # el centro también, para que el desenfoque no meta negro
    strip = 24
    if horizontal:
        pad = (w - img.width) // 2
        left = img.crop((10, 0, 10 + strip, img.height)).resize((pad + FEATHER, h), Image.BILINEAR)
        right = img.crop((img.width - 10 - strip, 0, img.width - 10, img.height)).resize((pad + FEATHER, h), Image.BILINEAR)
        bg.paste(left, (0, 0))
        bg.paste(right, (w - pad - FEATHER, 0))
    else:
        pad = (h - img.height) // 2
        top = img.crop((0, 10, img.width, 10 + strip)).resize((w, pad + FEATHER), Image.BILINEAR)
        bottom = img.crop((0, img.height - 10 - strip, img.width, img.height - 10)).resize((w, pad + FEATHER), Image.BILINEAR)
        bg.paste(top, (0, 0))
        bg.paste(bottom, (0, h - pad - FEATHER))
    bg = bg.filter(ImageFilter.GaussianBlur(28))
    mask = Image.new("L", img.size, 255)
    px = mask.load()
    n = img.width if horizontal else img.height
    for i in range(FEATHER):
        a = round(255 * (i / FEATHER) ** 1.5)
        for j in range(img.height if horizontal else img.width):
            if horizontal:
                px[i, j] = min(px[i, j], a)
                px[n - 1 - i, j] = min(px[n - 1 - i, j], a)
            else:
                px[j, i] = min(px[j, i], a)
                px[j, n - 1 - i] = min(px[j, n - 1 - i], a)
    bg.paste(img, ((w - img.width) // 2, (h - img.height) // 2), mask)
    return bg


for name in NAMES:
    src = Image.open(ROOT / f"{name}.webp").convert("RGB")
    s = src.width  # 1200
    # Escritorio: 16:10 con margen también arriba y abajo, para que la pieza no ocupe toda la altura
    wide = extend(src, s * 2, s, True)
    wide = extend(wide, wide.width, round(s * 1.25), False)
    wide.save(ROOT / f"{name}-wide.webp", quality=82, method=6)
    extend(src, s, round(s * 16 / 9), False).save(ROOT / f"{name}-tall.webp", quality=82, method=6)
    print("ok", name, wide.size)

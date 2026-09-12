"""
Genera la imagen Open Graph (1200x630) en public/assets/social/og-total-tech.jpg
combinando únicamente assets reales: casa verano/invierno, balde Total Tech 4 L,
logotipo Total Tech, logo Netcolor y el claim de campaña.

Uso:  python scripts/build-og.py   (después de optimize-images.py)
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-source"
PUB = ROOT / "public" / "assets"
OUT = PUB / "social" / "og-total-tech.jpg"

sys.stdout.reconfigure(encoding="utf-8")

W, H = 1200, 630
INK = (6, 17, 31)


def font(size: int, weight: int) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(PUB / "fonts" / "manrope-latin-variable.woff2"), size)
    f.set_variation_by_axes([weight])
    return f


def main() -> None:
    # Fondo: recorte apaisado de la casa, ajustado a 1200x630 por altura (cover) y desplazado
    # para dejar la mitad izquierda a la tipografía.
    house = Image.open(SRC / "campaign/casa-verano-invierno.jpg").convert("RGB")
    land = house.crop((0, 700, 1536, 1900))  # 1536x1200 (1.28:1)
    scale = H / land.height
    bg = land.resize((round(land.width * scale), H), Image.LANCZOS)  # ~806x630
    canvas = Image.new("RGB", (W, H), INK)
    # Extensión izquierda con el propio borde desenfocado (mismo criterio que el hero).
    edge = land.crop((0, 0, 24, land.height)).resize((W - bg.width + 120, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(60))
    canvas.paste(edge, (0, 0))
    mask = Image.linear_gradient("L").rotate(90, expand=True).resize((120, H))
    full_mask = Image.new("L", bg.size, 255)
    full_mask.paste(mask, (0, 0))
    canvas.paste(bg, (W - bg.width, 0), full_mask)

    # Overlay oscuro de izquierda a derecha + inferior para legibilidad.
    overlay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    for x in range(W):
        a = int(max(0.0, 0.88 - x / W * 1.15) * 255)
        od.line([(x, 0), (x, H)], fill=(*INK, a))
    for y in range(H):
        a = int(max(0.0, (y - H * 0.55) / (H * 0.45)) * 0.7 * 255)
        od.line([(0, y), (W, y)], fill=(*INK, a))
    canvas = Image.alpha_composite(canvas.convert("RGBA"), overlay)

    # Balde 4 L a la derecha.
    bucket = Image.open(PUB / "product/total-tech-4l-800w.png").convert("RGBA")
    bh = 400
    bucket = bucket.resize((round(bucket.width * bh / bucket.height), bh), Image.LANCZOS)
    shadow = Image.new("RGBA", bucket.size, (0, 0, 0, 0))
    shadow.paste((0, 0, 0, 150), (0, 0, bucket.width, bucket.height), bucket.split()[3])
    shadow = shadow.filter(ImageFilter.GaussianBlur(28))
    bx, by = W - bucket.width - 70, H - bh - 60
    canvas.alpha_composite(shadow, (bx + 10, by + 34))
    canvas.alpha_composite(bucket, (bx, by))

    # Logos.
    netcolor = Image.open(PUB / "brand/netcolor-logo-white.png").convert("RGBA")
    netcolor = netcolor.resize((190, round(netcolor.height * 190 / netcolor.width)), Image.LANCZOS)
    canvas.alpha_composite(netcolor, (64, 54))
    logotipo = Image.open(PUB / "brand/totaltech-logotipo-720w.png").convert("RGBA")
    logotipo = logotipo.resize((440, round(logotipo.height * 440 / logotipo.width)), Image.LANCZOS)
    canvas.alpha_composite(logotipo, (58, 150))

    d = ImageDraw.Draw(canvas)
    d.text((64, 300), "Más fresco en verano.", font=font(58, 800), fill=(255, 255, 255))
    d.text((64, 368), "Más cálido en invierno.", font=font(58, 800), fill=(255, 255, 255, 170))
    d.text((64, 470), "NO ES PINTURA. ES TECNOLOGÍA.", font=font(22, 800), fill=(246, 165, 0))
    d.text((64, 520), "Membrana Impermeable Atérmica · Techos y muros", font=font(22, 600), fill=(255, 255, 255, 210))

    OUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.convert("RGB").save(OUT, "JPEG", quality=88, optimize=True, progressive=True)
    print(f"  {OUT.relative_to(ROOT)}  {W}x{H}  {OUT.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()

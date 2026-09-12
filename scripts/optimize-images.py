"""
Genera las versiones web (AVIF / WebP / fallback) de todos los assets en public/assets/.
Lee de ./assets-source (salida de extract-assets.py) y de ./Logo Netcolor.png.

Uso:  python scripts/optimize-images.py
Requiere: pillow >= 11 (con soporte avif y webp), numpy
"""
from __future__ import annotations

import shutil
import sys
from pathlib import Path

from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets-source"
PUB = ROOT / "public" / "assets"

sys.stdout.reconfigure(encoding="utf-8")

WEBP_Q = 82
AVIF_Q = 62
JPG_Q = 86


def out_path(rel: str) -> Path:
    p = PUB / rel
    p.parent.mkdir(parents=True, exist_ok=True)
    return p


def emit(img: Image.Image, rel_base: str, widths: list[int], formats=("avif", "webp", "jpg"),
         sharpen: bool = False) -> None:
    """Guarda <rel_base>-<w>w.<ext> para cada ancho (nunca agranda)."""
    for w in widths:
        if w > img.width:
            continue
        im = img if w == img.width else img.resize((w, round(img.height * w / img.width)), Image.LANCZOS)
        if sharpen and w != img.width:
            im = im.filter(ImageFilter.UnsharpMask(radius=1.0, percent=45, threshold=2))
        has_alpha = im.mode == "RGBA"
        for fmt in formats:
            p = out_path(f"{rel_base}-{w}w.{fmt}")
            if fmt == "avif":
                im.save(p, "AVIF", quality=AVIF_Q, speed=4)
            elif fmt == "webp":
                im.save(p, "WEBP", quality=WEBP_Q, method=6, lossless=False)
            elif fmt == "png":
                im.save(p, "PNG", optimize=True)
            elif fmt == "jpg":
                (im.convert("RGB") if has_alpha else im).save(p, "JPEG", quality=JPG_Q, optimize=True,
                                                               progressive=True, subsampling=1)
            print(f"  {p.relative_to(PUB)}  {im.size[0]}x{im.size[1]}  {p.stat().st_size // 1024} KB")


def extend_sides(img: Image.Image, target_w: int, feather: int = 120) -> Image.Image:
    """Extiende una imagen apaisada hacia los lados con su propio borde estirado y desenfocado."""
    w, h = img.size
    pad = (target_w - w) // 2
    canvas = Image.new("RGB", (target_w, h))
    left = img.crop((0, 0, 24, h)).resize((pad + feather, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(70))
    right = img.crop((w - 24, 0, w, h)).resize((pad + feather, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(70))
    canvas.paste(left, (0, 0))
    canvas.paste(right, (target_w - pad - feather, 0))
    # Máscara con bordes suaves para fundir la foto con las extensiones.
    mask = Image.new("L", (w, h), 255)
    ramp = Image.linear_gradient("L").rotate(90, expand=True).resize((feather, h))  # 0→255 de izq a der
    mask.paste(ramp, (0, 0))
    mask.paste(ramp.transpose(Image.FLIP_LEFT_RIGHT), (w - feather, 0))
    canvas.paste(img, (pad, 0), mask)
    return canvas


def crop_alpha(img: Image.Image, pad: int = 12) -> Image.Image:
    bbox = img.getbbox()
    if not bbox:
        return img
    x0, y0, x1, y1 = bbox
    return img.crop((max(0, x0 - pad), max(0, y0 - pad), min(img.width, x1 + pad), min(img.height, y1 + pad)))


def main() -> None:
    print("Hero / campaña:")
    house = Image.open(SRC / "campaign/casa-verano-invierno.jpg").convert("RGB")  # 1536x2752
    # Recorte apaisado 3:2 centrado en la casa (sol, casa, nieve).
    land = house.crop((0, 790, 1536, 1814))
    emit(land, "campaign/casa-verano-invierno-landscape", [1536, 1200, 960, 640])
    # Versión panorámica para desktop: se extienden los laterales con el propio borde de la
    # foto (estirado + desenfocado, sin generar contenido nuevo) para que la casa no ocupe
    # todo el ancho del hero y el texto tenga aire.
    # Se parte de un recorte más alto (cielo + casa + jardín) para que, ajustada por altura,
    # la casa ocupe ~55 % del ancho en un viewport 16:10.
    tall = house.crop((0, 480, 1536, 2200))
    wide = extend_sides(tall, target_w=3870, feather=200)
    emit(wide, "campaign/casa-verano-invierno-wide", [2560, 1920, 1440, 1024])
    # Versión vertical para mobile (recorte 4:5 que conserva sol + casa + jardín).
    port = house.crop((0, 560, 1536, 2480))
    emit(port, "campaign/casa-verano-invierno-portrait", [1080, 800, 560])

    print("Producto (renders oficiales, alpha):")
    for name in ("total-tech-4l", "total-tech-20l", "total-tech-4l-34"):
        im = crop_alpha(Image.open(SRC / f"product/{name}.png").convert("RGBA"))
        emit(im, f"product/{name}", [1200, 800, 480], formats=("avif", "webp"), sharpen=True)
        emit(im, f"product/{name}", [800], formats=("png",))

    print("Marca:")
    escudo = crop_alpha(Image.open(SRC / "brand/escudo-termico-total.png").convert("RGBA"), pad=0)
    emit(escudo, "brand/escudo-termico-total", [640, 320], formats=("webp", "png"))
    logotipo = crop_alpha(Image.open(SRC / "brand/totaltech-logotipo.png").convert("RGBA"), pad=0)
    emit(logotipo, "brand/totaltech-logotipo", [1200, 720, 480], formats=("webp", "png"))
    # "Logo Netcolor.png" trae el lockup "Netcolor | El Coatí": la landing usa sólo el
    # isologotipo Netcolor (identidad 100 % Netcolor), recortado del archivo original.
    lockup = Image.open(ROOT / "Logo Netcolor.png").convert("RGBA")
    netcolor = crop_alpha(lockup.crop((0, 0, 166, lockup.height)), pad=0)
    netcolor.save(out_path("brand/netcolor-logo-white.png"), "PNG", optimize=True)
    print(f"  brand/netcolor-logo-white.png  {netcolor.size[0]}x{netcolor.size[1]} (recorte del lockup)")

    print("Aplicación:")
    for name in ("pincel", "rodillo", "soplete-tolva"):
        im = Image.open(SRC / f"application/{name}.jpg").convert("RGB")
        emit(im, f"application/{name}", [720, 480, 360])
        icon = Image.open(SRC / f"application/icono-{name}.png").convert("RGBA")
        # Variante blanca para fondos oscuros: conserva el arco amarillo, pinta de blanco el resto.
        px = icon.load()
        for y in range(icon.height):
            for x in range(icon.width):
                r, g, b, a = px[x, y]
                if a and not (r > 150 and g > 110 and b < 90):
                    px[x, y] = (255, 255, 255, a)
        emit(icon, f"application/icono-{name}-white", [256], formats=("png",))
        emit(Image.open(SRC / f"application/icono-{name}.png").convert("RGBA"),
             f"application/icono-{name}", [256], formats=("png",))

    print("Superficies:")
    # Los tiles originales traen el rótulo impreso en la franja inferior (~18 %); se recorta
    # esa franja y la landing pone el rótulo con HTML (texto real, accesible).
    for name in ("chapa-galvanizada-cincalum", "fibrocemento", "concreto", "mamposteria", "baldosas",
                 "superficies-con-asfalto"):
        im = Image.open(SRC / f"surfaces/{name}.jpg").convert("RGB")
        im = im.crop((0, 0, im.width, round(im.height * 0.80)))
        emit(im, f"surfaces/{name}", [im.width, 320])
    muros = Image.open(SRC / "surfaces/muros-paredes-expuestas-al-sol.jpg").convert("RGB")
    muros = muros.crop((0, 0, muros.width, round(muros.height * 0.78)))
    emit(muros, "surfaces/muros-paredes-expuestas-al-sol", [1254, 900, 640])

    print("Posters de video:")
    for name in ("lanzamiento", "aplicacion"):
        src = SRC / f"video/{name}-poster.png"
        if src.exists():
            im = Image.open(src).convert("RGB")
            emit(im, f"video/{name}-poster", [576], formats=("webp", "jpg"))
        else:
            print(f"  (falta {src.name}: ejecutar scripts/optimize-video.sh primero)")

    print("Documentos:")
    shutil.copy(ROOT / "TotalTech Ficha técnica.pdf", out_path("documents/total-tech-ficha-tecnica.pdf"))
    print("  documents/total-tech-ficha-tecnica.pdf (copia)")


if __name__ == "__main__":
    main()

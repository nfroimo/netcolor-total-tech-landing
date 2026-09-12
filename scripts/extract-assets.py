"""
Extrae los assets originales embebidos en "Material Imagenes e info.pdf"
hacia ./assets-source/ (sin tocar los archivos fuente).

Uso:  python scripts/extract-assets.py
Requiere: pymupdf, pillow, numpy
"""
from __future__ import annotations

import io
import sys
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "Material Imagenes e info.pdf"
OUT = ROOT / "assets-source"

sys.stdout.reconfigure(encoding="utf-8")


def save(img: Image.Image, rel: str, **kw) -> None:
    path = OUT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, **kw)
    print(f"  {rel}  {img.size[0]}x{img.size[1]} {img.mode}")


def image_with_alpha(doc: pymupdf.Document, xref: int) -> Image.Image:
    """Devuelve la imagen del xref combinada con su SMask (si tiene)."""
    base = doc.extract_image(xref)
    img = Image.open(io.BytesIO(base["image"])).convert("RGB")
    smask = doc.xref_get_key(xref, "SMask")
    if smask[0] == "xref":
        mask_xref = int(smask[1].split()[0])
        pix = pymupdf.Pixmap(doc, mask_xref)
        mask = Image.frombytes("L", (pix.width, pix.height), pix.samples)
        if mask.size != img.size:
            mask = mask.resize(img.size, Image.LANCZOS)
        img.putalpha(mask)
    return img


def fix_halo(img: Image.Image) -> Image.Image:
    """Corrige el halo blanco en bordes semitransparentes (premultiplicación)."""
    a = np.asarray(img.convert("RGBA")).astype(np.float32)
    alpha = a[..., 3:4] / 255.0
    edge = (alpha > 0) & (alpha < 1)
    # En los píxeles de borde el color viene mezclado con blanco: lo desmezclamos.
    rgb = a[..., :3]
    unmixed = (rgb - 255.0 * (1 - alpha)) / np.maximum(alpha, 1e-3)
    rgb = np.where(edge, np.clip(unmixed, 0, 255), rgb)
    a[..., :3] = rgb
    return Image.fromarray(a.astype(np.uint8), "RGBA")


def render_clip_alpha(doc: pymupdf.Document, page_no: int, clip: tuple, scale: float,
                      hide_images: bool = True, strip_shadings: tuple = (),
                      redact_rects: tuple = ()) -> Image.Image:
    """Renderiza una región vectorial de una página con fondo transparente.

    - hide_images: elimina las imágenes de la página (fotos de fondo).
    - strip_shadings: nombres de shadings (p. ej. "Sh0") a quitar del content stream
      (fondos degradados de página).
    - redact_rects: rectángulos de texto a eliminar (texto vecino que entra en el clip).
    """
    tmp = pymupdf.open()
    tmp.insert_pdf(doc, from_page=page_no, to_page=page_no)
    page = tmp[0]
    if hide_images:
        for info in page.get_images(full=True):
            try:
                page.delete_image(info[0])
            except Exception:
                pass
    if strip_shadings:
        for xref in page.get_contents():
            data = tmp.xref_stream(xref)
            for name in strip_shadings:
                data = data.replace(f"/{name} sh".encode(), b"")
            tmp.update_stream(xref, data)
    if redact_rects:
        for r in redact_rects:
            page.add_redact_annot(pymupdf.Rect(*r))
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
    pix = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), clip=pymupdf.Rect(*clip), alpha=True)
    img = Image.frombytes("RGBA", (pix.width, pix.height), pix.samples)
    bbox = img.getbbox()
    return img.crop(bbox) if bbox else img


def keep_main_component(img: Image.Image) -> Image.Image:
    """Conserva sólo la figura contigua central (elimina restos de elementos vecinos)."""
    from PIL import ImageDraw

    alpha = img.getchannel("A")
    mask = alpha.point(lambda v: 255 if v > 0 else 0)
    ImageDraw.floodfill(mask, (mask.width // 2, mask.height // 2), 128)
    keep = mask.point(lambda v: 255 if v == 128 else 0)
    new_alpha = Image.composite(alpha, Image.new("L", alpha.size, 0), keep)
    out = img.copy()
    out.putalpha(new_alpha)
    return out.crop(out.getbbox())


def white_to_alpha(img: Image.Image, threshold: int = 235) -> Image.Image:
    """Convierte un fondo casi blanco en transparencia (para iconos planos)."""
    a = np.asarray(img.convert("RGB")).astype(np.float32)
    lum = a.mean(axis=2)
    alpha = np.clip((threshold - lum) / (threshold - 40), 0, 1)
    alpha = np.where(lum >= threshold, 0, np.maximum(alpha, 0)).astype(np.float32)
    out = np.dstack([a, alpha * 255]).astype(np.uint8)
    return Image.fromarray(out, "RGBA")


def main() -> None:
    doc = pymupdf.open(PDF)
    OUT.mkdir(exist_ok=True)

    print("Producto (renders oficiales con alpha nativo):")
    save(fix_halo(image_with_alpha(doc, 277)), "product/total-tech-4l.png")
    save(fix_halo(image_with_alpha(doc, 4)), "product/total-tech-20l.png")
    save(fix_halo(image_with_alpha(doc, 126)), "product/total-tech-4l-34.png")

    print("Campaña:")
    house = image_with_alpha(doc, 210).convert("RGB")
    save(house, "campaign/casa-verano-invierno.jpg", quality=96, subsampling=0)

    print("Métodos de aplicación (fotos 9:16):")
    save(image_with_alpha(doc, 223).convert("RGB"), "application/pincel.jpg", quality=94)
    save(image_with_alpha(doc, 245).convert("RGB"), "application/rodillo.jpg", quality=94)
    save(image_with_alpha(doc, 244).convert("RGB"), "application/soplete-tolva.jpg", quality=94)

    print("Iconos de métodos (tira 2048x768 → 3 iconos con alpha):")
    strip = image_with_alpha(doc, 224).convert("RGB")
    icon_boxes = {"icono-pincel": (164, 0, 617, 768), "icono-rodillo": (776, 0, 1224, 768),
                  "icono-soplete-tolva": (1356, 0, 1914, 768)}
    for name, box in icon_boxes.items():
        ic = white_to_alpha(strip.crop(box))
        ic = ic.crop((0, 0, ic.width, 470))  # sólo el círculo, sin el rótulo
        ic = ic.crop(ic.getbbox())
        save(ic, f"application/{name}.png")

    print("Superficies (grilla 1254x1254 → 6 tiles + panorámica):")
    grid = image_with_alpha(doc, 235).convert("RGB")
    cols = [(0, 413), (418, 836), (841, 1254)]
    rows = [(0, 415), (418, 820)]
    names = [["chapa-galvanizada-cincalum", "fibrocemento", "concreto"],
             ["mamposteria", "baldosas", "superficies-con-asfalto"]]
    for r, (y0, y1) in enumerate(rows):
        for c, (x0, x1) in enumerate(cols):
            save(grid.crop((x0, y0, x1, y1)), f"surfaces/{names[r][c]}.jpg", quality=94)
    save(grid.crop((0, 823, 1254, 1254)), "surfaces/muros-paredes-expuestas-al-sol.jpg", quality=94)

    print("Especificaciones (referencia):")
    save(image_with_alpha(doc, 240).convert("RGB"), "reference/especificaciones.jpg", quality=90)

    print("Vectores rasterizados con alpha:")
    # Escudo Térmico Total (página 4, índice 3)
    escudo = render_clip_alpha(doc, 3, (400, 238, 680, 545), 6.0)
    # Los rótulos vectoriales "MÁS FRESCO EN VERANO / MÁS CÁLIDO EN INVIERNO" tocan el borde
    # blanco del escudo: en esas franjas laterales se eliminan los píxeles de color (no blancos).
    arr = np.asarray(escudo).copy()
    h, w = arr.shape[:2]
    # El escudo se angosta hacia abajo: el borde de una fila limpia (arriba de los rótulos)
    # acota por fuera todo lo que sea escudo en las filas inferiores.
    y_clean = int(h * 0.40)
    opaque = np.where(arr[y_clean, :, 3] > 0)[0]
    left_edge, right_edge = int(opaque.min()), int(opaque.max())
    for y in range(y_clean, int(h * 0.70)):
        arr[y, :left_edge, 3] = 0
        arr[y, right_edge + 1:, 3] = 0
    save(keep_main_component(Image.fromarray(arr, "RGBA")), "brand/escudo-termico-total.png")
    # Logotipo TOTALTECH (página 3, índice 2) – incluye brillo; se quita el degradado de fondo (Sh0)
    save(render_clip_alpha(doc, 2, (270, 60, 830, 230), 5.0, strip_shadings=("Sh0",)),
         "brand/totaltech-logotipo.png")
    # Bloques de beneficios (referencia de color/tipografía)
    blocks = [("barrera-solar", 58), ("ahorra-energia", 225), ("techos-y-muros", 392),
              ("confort-termico", 559), ("aislante-acustico", 726), ("anti-granizo", 893)]
    for name, x in blocks:
        save(render_clip_alpha(doc, 3, (x, 932, x + 134, 1067), 4.0, hide_images=False),
             f"reference/beneficio-{name}.png")

    print("Muestreo de colores (página 4 renderizada):")
    pix = doc[3].get_pixmap(matrix=pymupdf.Matrix(1, 1))
    page_img = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    samples = {
        "beneficio barrera solar": (70, 945), "beneficio ahorra energia": (237, 945),
        "beneficio techos y muros": (404, 945), "beneficio confort termico": (571, 945),
        "beneficio aislante acustico": (738, 945), "beneficio anti granizo": (905, 945),
        "escudo rojo": (430, 300), "escudo azul": (650, 300),
    }
    for label, (x, y) in samples.items():
        print(f"  {label:32s} #%02x%02x%02x" % page_img.getpixel((x, y)))

    lbl = image_with_alpha(doc, 277).convert("RGB")
    lbl_samples = {"etiqueta verde netcolor": (600, 520), "etiqueta azul": (450, 900),
                   "etiqueta azul profundo": (1500, 1300), "tapa roja": (900, 140)}
    for label, (x, y) in lbl_samples.items():
        print(f"  {label:32s} #%02x%02x%02x" % lbl.getpixel((x, y)))


if __name__ == "__main__":
    main()

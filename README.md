# Netcolor · Total Tech — Landing de lanzamiento

Landing oficial de lanzamiento de **Total Tech — Membrana Impermeable Atérmica** (Netcolor).
Sitio estático (React + Vite + TypeScript + Framer Motion) pensado para publicarse en:

```
https://elcoati.com.ar/totaltech/
```

Identidad visual 100 % Netcolor. Contenido técnico tomado exclusivamente de la ficha técnica oficial
y del material comercial entregado.

**CONTACT EMAIL:** info@elcoati.com.ar

---

## Repositorio y preview en vivo

- **Código (GitHub):** https://github.com/nfroimo/netcolor-total-tech-landing
- **Preview funcionando (para abrir en el celular o compartir):**
  https://nfroimo.github.io/netcolor-total-tech-landing/

El preview de GitHub Pages se genera a partir de `master` con un `base` distinto
(`/netcolor-total-tech-landing/` en vez de `/totaltech/`), publicado en la rama
`gh-pages` — es sólo para visualizar el sitio, **no** es el build de producción.
`vite.config.ts` sigue apuntando a `/totaltech/` para el deploy real en
`elcoati.com.ar/totaltech/`.

Para actualizar el preview después de nuevos cambios en `master`:

```bash
# 1) build con el base de GitHub Pages, en una carpeta aparte
MSYS_NO_PATHCONV=1 npx vite build --base=/netcolor-total-tech-landing/ --outDir dist-pages

# 2) publicar ese build en la rama gh-pages (usa un worktree para no tocar master)
git worktree add --detach /tmp/gh-pages-worktree
cd /tmp/gh-pages-worktree && git checkout --orphan gh-pages && git rm -rf . 
cp -r ../../dist-pages/. . && touch .nojekyll
git add -A && git commit -m "Preview build" && git push -f origin gh-pages
cd - && git worktree remove /tmp/gh-pages-worktree --force
```

> Nota Windows/Git Bash: el `--base=/...` con barra inicial puede ser reescrito como
> una ruta de Windows por MSYS; por eso el `MSYS_NO_PATHCONV=1` antes del comando.

## Requisitos

| Herramienta | Uso | Obligatoria |
|---|---|---|
| Node.js 20+ (probado con 24 LTS) y npm | desarrollo y build | sí |
| Python 3.10+ con `pillow`, `numpy`, `pymupdf` | regenerar imágenes / OG / extraer assets del PDF | sólo si se cambian assets |
| FFmpeg | regenerar videos | sólo si se cambian videos |

## Instalación y comandos

```bash
npm install          # instala dependencias
npm run dev          # servidor de desarrollo → http://localhost:5173/totaltech/
npm run build        # genera el sitio estático en /dist
npm run preview      # sirve /dist localmente para verificar
npm run typecheck    # chequeo de tipos
```

> El servidor de desarrollo también sirve bajo `/totaltech/` (mismo `base` que producción).

> Nota Windows/PowerShell: si aparece el error "la ejecución de scripts está deshabilitada"
> al correr `npm`, usar `npm.cmd` en su lugar (por ejemplo `npm.cmd run preview`).

## Publicación bajo /totaltech/

1. `npm run build` → se genera la carpeta **`dist/`**.
2. Subir **todo el contenido** de `dist/` a la carpeta `totaltech/` del hosting, de modo que
   `https://elcoati.com.ar/totaltech/index.html` exista.
3. No hace falta ninguna configuración de servidor: es HTML estático. Todas las rutas ya salen
   con el prefijo `/totaltech/` (ver `base` en `vite.config.ts`).
4. Si algún día cambiara la URL de publicación, cambiar `base` en `vite.config.ts`, la URL canónica
   en `index.html` (`canonical`, `og:url`, `og:image`, JSON-LD), `SITE.canonical` en
   `src/config/site.ts` y `public/robots.txt` / `public/sitemap.xml`.

Recomendado en el hosting: gzip/brotli para `.js`/`.css`, cache largo para `/totaltech/assets/`
(los bundles llevan hash) y tipo MIME correcto para `.avif`, `.webp`, `.woff2` y `.mp4`.

## Dónde cambiar cada cosa

| Qué | Archivo |
|---|---|
| Link **Dónde comprar**, contacto, web oficial | `src/config/site.ts` → `LINKS` |
| **Teléfono** y **email** | `src/config/site.ts` → `CONTACT` |
| Redes sociales (Instagram / Facebook / YouTube) | `src/config/site.ts` → `SOCIAL` |
| Ítems del menú | `src/config/site.ts` → `NAV` |
| Textos de todas las secciones, beneficios, métodos, superficies, datos rápidos | `src/config/content.ts` |
| Title, meta description, Open Graph, JSON-LD | `index.html` |
| Colores, tipografía, radios, sombras, espaciados | `src/styles/tokens.css` |
| IDs de Google Analytics 4 y Meta Pixel | `src/config/site.ts` → `ANALYTICS` |

### Ficha técnica

El PDF oficial está copiado sin modificaciones en
`public/assets/documents/total-tech-ficha-tecnica.pdf` (se sirve como
`/totaltech/assets/documents/total-tech-ficha-tecnica.pdf`). Para actualizarlo, reemplazar el
archivo con el mismo nombre.

### Videos

`public/assets/video/`

| Archivo | Uso |
|---|---|
| `lanzamiento-loop.mp4` | loop del hero (sin audio, autoplay) en desktop/tablet |
| `lanzamiento-loop-mobile.mp4` | loop del hero en pantallas ≤ 767 px (más liviano) |
| `lanzamiento.mp4` | video de lanzamiento con audio (modal) |
| `aplicacion.mp4` | video de aplicación con audio (sección Aplicación) |
| `lanzamiento-poster-576w.*`, `aplicacion-poster-576w.*` | posters |
| `demo-agua.mp4`, `demo-hielo.mp4`, `demo-huevo.mp4` | demostraciones con audio (sección "Total Tech en acción", modal) |
| `demo-agua-poster.*`, `demo-hielo-poster.*`, `demo-huevo-poster.*` | miniaturas de las demostraciones (WebP + JPG) |

Para regenerarlos desde los originales (`Video Home Lanzamiento.mp4`, `Video Aplicación.mp4` en la
raíz del proyecto): `bash scripts/optimize-video.sh` (requiere FFmpeg; si no está en PATH,
`FFMPEG_BIN=/ruta/a/bin bash scripts/optimize-video.sh`) y luego `python scripts/optimize-images.py`
para los posters.

#### Videos de demostración

Originales entregados por el cliente (no están en el repo): `Hidro repelencia.mp4` (1080×1920),
`TOTAL TECH HIELO (1).mp4` (480×860) y `TOTAL TECH PRUEBA HUEVO.mp4` (1080×1920), todos HEVC.
Las versiones web son H.264 + AAC 128 kbps estéreo, duración completa, y quedan en **9:16 exacto**
para que el modal (`object-fit: cover`) no recorte nada:

```bash
COMMON="-c:v libx264 -preset slow -profile:v high -level 4.0 -pix_fmt yuv420p -r 30 -c:a aac -b:a 128k -ac 2 -movflags +faststart"
ffmpeg -i "Hidro repelencia.mp4" -vf "scale=720:1280:flags=lanczos,setsar=1" -crf 25 -maxrate 3500k -bufsize 7000k $COMMON public/assets/video/demo-agua.mp4
ffmpeg -i "TOTAL TECH HIELO (1).mp4" -vf "pad=486:864:3:2:black,setsar=1" -crf 22 $COMMON public/assets/video/demo-hielo.mp4   # resolución nativa + bandas mínimas
ffmpeg -i "TOTAL TECH PRUEBA HUEVO.mp4" -vf "scale=720:1280:flags=lanczos,setsar=1" -crf 22 $COMMON public/assets/video/demo-huevo.mp4
```

Posters: un fotograma del planteo de cada prueba (agua 12,5 s · hielo 17,5 s · huevo 24 s), con el
mismo filtro de escala/pad, exportado a JPG y WebP con el nombre `demo-<prueba>-poster.*`.

### Sello "Garantía 15 años"

`public/assets/brand/garantia-15-anios-{320,640}w.{png,webp}` (fondo transparente). Se extrajo del
sello vectorial de la etiqueta oficial del balde de 20 L (`TOTAL TECH 20L_GREIF-IML.pdf`),
renderizado en alta resolución con PyMuPDF; sólo se volvió transparente el blanco exterior al
círculo (los blancos internos del diseño se conservan). No se redibujó ni se cambiaron colores.
Se muestra en la sección de información técnica, sobre el grupo de envases
(`src/sections/TechnicalInfo.tsx`, clases `.techinfo__seal`).

### Imágenes

Todas las imágenes web viven en `public/assets/` (AVIF + WebP + fallback, varios anchos) y se
generan con `python scripts/optimize-images.py` a partir de `assets-source/` (originales extraídos
del PDF de materiales con `python scripts/extract-assets.py`).

Para **reemplazar una imagen** (por ejemplo la foto real del balde): poner el archivo nuevo en
`assets-source/<carpeta>/<mismo-nombre>` y volver a correr `python scripts/optimize-images.py`.

> **Packshots:** las fotos de producto actuales son los renders oficiales incluidos en el PDF de
> materiales (marcados “DEBE SER FOTO REAL”). Cuando exista la fotografía real, reemplazar
> `assets-source/product/total-tech-4l.png`, `total-tech-20l.png` y `total-tech-4l-34.png`
> (PNG con fondo transparente) y regenerar.

Imagen Open Graph (1200×630): `python scripts/build-og.py` → `public/assets/social/og-total-tech.jpg`.

## Analítica (GA4 y Meta Pixel)

En `src/config/site.ts`:

```ts
export const ANALYTICS = {
  GA_MEASUREMENT_ID: '',   // p. ej. 'G-XXXXXXXXXX'
  META_PIXEL_ID: '',       // p. ej. '1234567890'
}
```

Con los IDs vacíos **no se carga ningún script**. Al completarlos se inyectan gtag.js / fbevents.js
y se envían estos eventos (`src/utils/analytics.ts`):

- `click_donde_comprar` (header, hero, menú, cierre, footer)
- `click_ficha_tecnica` (ver / descargar)
- `click_contacto` (email, teléfono, redes)
- `play_video_lanzamiento`
- `play_video_aplicacion`

## Estructura

```
index.html                 SEO, OG, JSON-LD, preloads
vite.config.ts             base: '/totaltech/'
public/
  favicon.png, apple-touch-icon.png, robots.txt, sitemap.xml
  assets/
    brand/                 logo Netcolor (blanco), logotipo Total Tech, Escudo Térmico Total, sello Garantía 15 años
    product/               packshots 4 L / 20 L (alpha)
    campaign/              casa verano/invierno (panorámica, apaisada, vertical)
    video/                 mp4 optimizados + posters
    application/           fotos e iconos de métodos de aplicación
    surfaces/              superficies de aplicación
    documents/             ficha técnica PDF
    social/                imagen Open Graph
    fonts/                 Manrope + Inter (woff2, self-hosted)
src/
  config/site.ts           links, contacto, redes, analítica, menú
  config/content.ts        copy y datos
  styles/tokens.css        design tokens
  styles/global.css        reset, tipografía, botones, utilidades
  components/              Header, Reveal, Picture, VideoModal
  sections/                Hero, Technology (incluye los 6 beneficios), Application, Surfaces, TechnicalInfo, Demos, FinalCta, Footer
  hooks/                   useReducedMotion, useScrollTo, useLockBody
  utils/                   assets (rutas con base), analytics
scripts/
  extract-assets.py        extrae assets del PDF de materiales → assets-source/
  optimize-images.py       genera AVIF/WebP/fallback → public/assets/
  optimize-video.sh        genera MP4 optimizados y posters
  build-og.py              genera la imagen Open Graph
assets-source/             originales extraídos (fuente de los assets web)
```

## Historial de cambios

Ajustes hechos después de la primera entrega (ver `git log` para el detalle completo):

- **2026-09-12 — Sección Tecnología simplificada.** Se quitó el texto de composición
  química (dióxido de titanio, polímeros elastoméricos, microesferas de EPS) y los
  tres bloques Reflexión / Impermeabilidad / Aislación — esa información técnica
  queda sólo en la ficha PDF. En su lugar hay un mensaje comercial breve, y los
  **seis beneficios** (antes en una sección aparte "Seis razones, un solo escudo")
  se integraron como grilla dentro de esta misma sección para evitar la
  duplicación (`src/sections/Technology.tsx`; se eliminó `Benefits.tsx`).
- **2026-09-12 — Jerarquía pareja en el claim del hero.** "Más fresco en verano." y
  "Más cálido en invierno." ahora tienen el mismo tamaño, peso y contraste (antes
  la segunda línea se veía apagada); sólo las diferencia un matiz de color mínimo
  (frío/cálido) (`src/sections/Hero.css`).
- **2026-09-12 — Video del hero reubicado.** La tarjeta del video de lanzamiento
  pasó de estar pegada abajo a la izquierda (tapando la casa y compitiendo con el
  copy y los CTA) a una tarjeta flotante centrada a la derecha, más compacta
  (280–340 px de ancho según viewport). El layout lateral se sostiene hasta 900 px
  de ancho; por debajo, la tarjeta pasa a un bloque propio, centrado y separado
  del copy (`src/sections/Hero.css`).
- **2026-09-12 — Repositorio en GitHub y preview público.** Se publicó el
  código en https://github.com/nfroimo/netcolor-total-tech-landing (público) y
  un build de preview navegable en
  https://nfroimo.github.io/netcolor-total-tech-landing/ (rama `gh-pages`,
  no es el build de producción — ver "Repositorio y preview en vivo" arriba).
- **2026-09-12 — Revisión de seguridad.** Se encontró y quitó del repo un
  archivo `.pyc` trackeado por error (`scripts/__pycache__/`) que embebía una
  ruta local de Windows; se ignoran `__pycache__/` y `*.pyc` a futuro. Resto
  de la revisión sin hallazgos: sin secretos/tokens/`.env`, `npm audit` sin
  vulnerabilidades, links externos con `rel="noopener noreferrer"`, sin
  `innerHTML`/`eval`, analítica sólo con IDs estáticos hacia dominios
  oficiales (hoy desactivada). Se activaron las alertas de Dependabot del
  repo, que estaban deshabilitadas.
- **2026-11-27 — Sección "Total Tech en acción".** Nueva sección entre la ficha
  técnica y el cierre (`src/sections/Demos.tsx` / `Demos.css`, clases `.demos*`) con
  tres demostraciones: la prueba del agua, del hielo y del huevo. Tres tarjetas en
  fila en escritorio y una columna en celular (sin carrusel), con miniatura real y
  botón "Ver demostración". Cada video se abre en el `VideoModal` existente (sin
  modificarlo), con controles y audio; no hay autoplay, el MP4 sólo se descarga al
  abrirlo, se pausa apenas se cierra y el foco vuelve a la tarjeta. No se agregó al
  menú ni envía eventos de analítica.
- **2026-11-27 — Sello "Garantía 15 años".** Se incorporó el sello oficial en la
  sección de información técnica, como distintivo secundario sobre el grupo de
  envases (120 px en escritorio, 88 px en celular), sin interacción y con `alt`
  "Garantía de 15 años de Total Tech" (ver "Sello Garantía 15 años" arriba).

## Accesibilidad y performance

- HTML semántico, `alt` en todas las imágenes, foco visible, navegación por teclado, modal con
  focus trap y `Esc`, `prefers-reduced-motion` (sin autoplay: se muestra poster + play).
- Imágenes con `srcset`/`sizes`, AVIF/WebP, dimensiones fijas (CLS 0), hero con `preload` y
  `fetchpriority="high"`; videos con `preload="metadata"` (hero) y `preload="none"` (aplicación);
  los videos de demostración no existen en el DOM hasta que se abre el modal (la carga inicial
  sólo trae las miniaturas, con `loading="lazy"`).
- Fuentes self-hosted (subset latin, variables) con `font-display: swap`.

## Fuentes de información

- `TotalTech Ficha técnica.pdf` (datos técnicos: manda sobre cualquier otra fuente).
- `Material Imagenes e info.pdf` (piezas comerciales: casa verano/invierno, beneficios, métodos, superficies, especificaciones).
- Web oficial (netcolor.com.ar → elcoati.com.ar): URL de Dónde comprar, teléfono y redes.

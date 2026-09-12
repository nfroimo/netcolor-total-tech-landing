#!/usr/bin/env bash
# Genera las versiones web de los videos originales (576x1024, 30 fps) en public/assets/video/.
# Los originales no se modifican.
#
# Uso:  bash scripts/optimize-video.sh
# Requiere: ffmpeg + ffprobe en PATH (o exportar FFMPEG_BIN con la carpeta de binarios).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/assets/video"
mkdir -p "$OUT"

FFMPEG="${FFMPEG_BIN:+$FFMPEG_BIN/}ffmpeg"

SRC_LANZ="$ROOT/Video Home Lanzamiento.mp4"
SRC_APP="$ROOT/Video Aplicación.mp4"

COMMON=(-hide_banner -loglevel error -y)
# Sólo H.264/MP4: en pruebas VP9 no redujo el peso para este material.
# Escalado defensivo: nunca agranda, garantiza dimensiones pares.
VF="scale='min(576,iw)':-2"

echo "→ Hero loop (sin audio, autoplay)"
"$FFMPEG" "${COMMON[@]}" -i "$SRC_LANZ" -an -vf "$VF" -c:v libx264 -preset slow -crf 27 \
  -profile:v high -level 4.0 -pix_fmt yuv420p -movflags +faststart "$OUT/lanzamiento-loop.mp4"

# Variante liviana para mobile (432x768): el hero autoreproduce el loop en 4G.
"$FFMPEG" "${COMMON[@]}" -i "$SRC_LANZ" -an -vf "scale=432:-2" -c:v libx264 -preset slow -crf 29   -profile:v main -level 3.1 -pix_fmt yuv420p -movflags +faststart "$OUT/lanzamiento-loop-mobile.mp4"

echo "→ Lanzamiento completo (con audio, modal)"
"$FFMPEG" "${COMMON[@]}" -i "$SRC_LANZ" -vf "$VF" -c:v libx264 -preset slow -crf 24 \
  -profile:v high -level 4.0 -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "$OUT/lanzamiento.mp4"

echo "→ Aplicación (con audio, controles) – material real con grano: se acota el bitrate"
"$FFMPEG" "${COMMON[@]}" -i "$SRC_APP" -vf "$VF" -c:v libx264 -preset slow -crf 27 \
  -maxrate 1100k -bufsize 2200k -profile:v high -level 4.0 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -movflags +faststart "$OUT/aplicacion.mp4"

echo "→ Posters (frames)"
"$FFMPEG" "${COMMON[@]}" -ss 0.15 -i "$SRC_LANZ" -frames:v 1 "$ROOT/assets-source/video/lanzamiento-poster.png"
"$FFMPEG" "${COMMON[@]}" -ss 4.0 -i "$SRC_APP" -frames:v 1 "$ROOT/assets-source/video/aplicacion-poster.png"

echo "Listo:"
ls -la "$OUT"

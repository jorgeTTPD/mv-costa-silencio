#!/usr/bin/env bash
# Encoda un fragmento ya renderizado (out/frames/fNNNNN.jpg) a MP4 con audio
# y un fade-out en los últimos segundos.
# uso: scripts/encode_fragment.sh START END FPS FADE OUT [CRF]
set -euo pipefail
START=${1:?start} END=${2:?end} FPS=${3:-6} FADE=${4:-3} OUT=${5:-out/fragment.mp4} CRF=${6:-20}

FIRST=$(( START * FPS ))
DUR=$(( END - START ))
FADE_ST=$(( DUR - FADE ))

mkdir -p "$(dirname "$OUT")"
ffmpeg -y -loglevel error -stats \
  -start_number "$FIRST" -framerate "$FPS" -i out/frames/f%05d.jpg \
  -ss "$START" -t "$DUR" -i assets/song.flac \
  -map 0:v -map 1:a \
  -c:v libx264 -preset slow -crf "$CRF" -pix_fmt yuv420p \
  -af "afade=t=out:st=${FADE_ST}:d=${FADE}" \
  -c:a aac -b:a 160k \
  -movflags +faststart -shortest "$OUT"
echo "wrote $OUT"

#!/bin/bash
# Mezcla el audio, codifica el MP4 y hace la revisión técnica.
# Uso: bash motor/final.sh videos/NN audio.mp3 salida.mp4
set -e
M="$(cd "$(dirname "$0")" && pwd)"
D="$1"; AU="$(cd "$(dirname "$2")" && pwd)/$(basename "$2")"; OUT="$3"
# la hoja de sonido sale de son.py: si son.py cambió después de sonido.json, se vuelve a armar antes de mezclar
if [ -f "$D/son.py" ] && { [ ! -f "$D/sonido.json" ] || [ "$D/son.py" -nt "$D/sonido.json" ]; }; then python3 "$D/son.py"; fi
python3 "$M/render.py" "$D" sfx
if [ -f "$D/sonido.json" ]; then python3 "$M/sonido/mezcla.py" "$D" "$AU"; else python3 "$M/mix.py" "$D" "$AU"; fi   # con hoja de sonido: música original y efectos reales
ffmpeg -v error -y -framerate 30 -i "$D/frames/f%05d.jpg" -i "$D/mix.wav" -c:v libx264 -preset veryfast -crf 25 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffprobe -v error -show_entries stream=width,height,r_frame_rate:format=duration -of compact "$OUT"
echo "silencios al inicio (debe ser 0): $(ffmpeg -i "$OUT" -t 3 -af silencedetect=noise=-35dB:d=0.1 -vn -f null - 2>&1 | grep -c silence_start)"

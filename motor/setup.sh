#!/bin/bash
# Prepara el motor en una sesión nueva (una vez por chat).
# Uso: bash motor/setup.sh
set -e
M="$(cd "$(dirname "$0")" && pwd)"
pip install --break-system-packages -q sherpa-onnx 2>&1 | grep -v WARNING || true
# fuentes (Poppins y Liberation Sans Bold = Arial)
cp /usr/share/fonts/truetype/google-fonts/Poppins-{Medium,Bold,Regular}.ttf "$M"/
cp /usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf "$M"/
# letras de la portada viva y del estilo Pulso vivo (OFL, repositorio google/fonts)
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -f "$M/Fredoka.ttf" ] || curl -sSfL -o "$M/Fredoka.ttf" "$G/fredoka/Fredoka%5Bwdth,wght%5D.ttf" || true
[ -f "$M/Caveat.ttf" ] || curl -sSfL -o "$M/Caveat.ttf" "$G/caveat/Caveat%5Bwght%5D.ttf" || true
[ -f "$M/IBMPlexMono-Medium.ttf" ] || curl -sSfL -o "$M/IBMPlexMono-Medium.ttf" "$G/ibmplexmono/IBMPlexMono-Medium.ttf" || true   # cifras de los formatos Lemo-Opuscar (OFL)
[ -f "$M/Poppins-Black.ttf" ] || curl -sSfL -o "$M/Poppins-Black.ttf" "$G/poppins/Poppins-Black.ttf" || true   # títulos del formato Pictogramas (OFL)
[ -f "$M/AlfaSlabOne.ttf" ] || curl -sSfL -o "$M/AlfaSlabOne.ttf" "$G/alfaslabone/AlfaSlabOne-Regular.ttf" || true   # letreros del formato Caricatura años 50 (OFL)
[ -f "$M/Newsreader.ttf" ] || curl -sSfL -o "$M/Newsreader.ttf" "$G/newsreader/Newsreader%5Bopsz,wght%5D.ttf" || true   # palabras en el piso, formato Gente isométrica (OFL)
[ -f "$M/ArchitectsDaughter.ttf" ] || curl -sSfL -o "$M/ArchitectsDaughter.ttf" "$G/architectsdaughter/ArchitectsDaughter-Regular.ttf" || true   # letra de dibujante, formato Plano azul (OFL)
[ -f "$M/Archivo.ttf" ] || curl -sSfL -o "$M/Archivo.ttf" "$G/archivo/Archivo%5Bwdth,wght%5D.ttf" || true   # grotesca del formato Suizo (OFL)
[ -f "$M/Inter.ttf" ] || curl -sSfL -o "$M/Inter.ttf" "$G/inter/Inter%5Bopsz,wght%5D.ttf" || true   # carcasa del formato Hoja de cálculo (OFL)
[ -f "$M/Anton.ttf" ] || curl -sSfL -o "$M/Anton.ttf" "$G/anton/Anton-Regular.ttf" || true   # titulares del formato Pop art (OFL)
[ -f "$M/BigShoulders.ttf" ] || curl -sSfL -o "$M/BigShoulders.ttf" "$G/bigshouldersdisplay/BigShouldersDisplay%5Bwght%5D.ttf" || true   # titulares del formato Serigrafía de viaje (OFL)
[ -f "$M/Outfit.ttf" ] || curl -sSfL -o "$M/Outfit.ttf" "$G/outfit/Outfit%5Bwght%5D.ttf" || true   # rótulos espaciados de la Serigrafía de viaje (OFL)
[ -f "$M/Kalam-Bold.ttf" ] || curl -sSfL -o "$M/Kalam-Bold.ttf" "$G/kalam/Kalam-Bold.ttf" || true   # letra de marcador del Tablero de ingeniería (OFL)
[ -f "$M/UncialAntiqua.ttf" ] || curl -sSfL -o "$M/UncialAntiqua.ttf" "$G/uncialantiqua/UncialAntiqua-Regular.ttf" || true   # inscripciones de la Miniatura dorada (OFL)
[ -f "$M/Silkscreen.ttf" ] || curl -sSfL -o "$M/Silkscreen.ttf" "$G/silkscreen/Silkscreen-Regular.ttf" || true   # letra de píxeles del RPG de 16 bits (OFL)
[ -f "$M/Silkscreen-Bold.ttf" ] || curl -sSfL -o "$M/Silkscreen-Bold.ttf" "$G/silkscreen/Silkscreen-Bold.ttf" || true
[ -f "$M/PatrickHand.ttf" ] || curl -sSfL -o "$M/PatrickHand.ttf" "$G/patrickhand/PatrickHand-Regular.ttf" || true   # notas a mano de las Notas visuales (OFL)
for w in SemiBold Bold; do [ -f "$M/ShipporiMincho-$w.ttf" ] || { curl -sSfL -o /tmp/sm-$w.ttf "$G/shipporiminchob1/ShipporiMinchoB1-$w.ttf" && pyftsubset /tmp/sm-$w.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+2010-2027,U+2030-203A,U+2212,U+00B0" --output-file="$M/ShipporiMincho-$w.ttf"; } || true; done   # cartelas del formato Ukiyo-e (OFL; solo letras latinas)
# textura
[ -f "$M/lija.png" ] || python3 -I "$M/lija.py"
# modelo de transcripción (Whisper small, GitHub de k2-fsa)
if [ ! -d ~/smodel/sherpa-onnx-whisper-small ]; then
  mkdir -p ~/smodel && cd ~/smodel
  curl -sSL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2
  tar xjf w.tar.bz2 && rm w.tar.bz2
fi
echo "Motor listo en $M"

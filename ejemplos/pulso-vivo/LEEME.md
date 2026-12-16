# Estilo «Pulso vivo» · ejemplo «El tiro de tres» (22,8 s)

Alex aprobó este estilo el 16-dic-2026 después de ver la demo. Combina cuatro modos de animación, uno para cada momento de la historia. Todos comparten colores vivos, la tinta índigo de contorno y **un solo pulso** (120 por minuto): los cortes, las tarjetas y los sellos caen en el tiempo de la música.

| Momento | Modo | De dónde viene | Qué se ve |
|---|---|---|---|
| Gancho (0–2,2 s) y cierre (13–22,8 s), abajo | **Maqueta viva** | Memphis Diorama (Lemo-Opuscar) | El lugar como maqueta a todo color: contorno índigo, sombras moradas con trama de puntos, patrones en techos y muros, todo lo pequeño en movimiento, globos con nombres, confeti y la «ola de color» que sale del aro con la respuesta correcta |
| Acción (2,2–13 s), abajo | **Ilustración con energía** | Muestra 7 del motor (15-dic-2026) | La película 3D con más color (`atmIlustracion` con cielo limpio, saturación 1,34 y sombras moradas) y la capa de energía |
| Matemática, arriba | **Tableta a lápiz** | Tablet Sketch Explainer (Lemo-Opuscar) | Sin recuadro: grafito primero, color después (bloque corrido y sin terminar), coral para lo que importa, mostaza bajo la palabra clave y el lápiz digital sobre la marca que se dibuja |
| Opciones y descartes, arriba | **Ronda de concurso** | Rhythm Game Show (Lemo-Opuscar) | Tarjetas A–D que caen en el pulso con rebote, barra «piensa…», sellos «¡DESCARTADA!» y «¡CORRECTA!» con rayos detrás, y la razón escrita a mano; cada descarte marca su punto en la gráfica |

Se conservan la portada en tiras, el formato 9:16, los subtítulos, la regla de pantalla (arriba y abajo nunca repiten información) y los títulos de la lista fija.

## Cómo se arma
```bash
bash motor/setup.sh && bash motor3d/setup3d.sh          # una vez por chat
bash ejemplos/pulso-vivo/fuentes.sh                     # Caveat y Fredoka (OFL)
cd ejemplos/pulso-vivo/maqueta && npm install
node seq.mjs 0 70 ../dio && node seq.mjs 385 690 ../dio  # cuadros de la maqueta (≈ 1,1 s cada uno)
cd ../../..                                              # video.js ya viene unido; si se editan las partes: copiar la carpeta a videos/NN y correr motor3d/ayudas/junta.sh NN
python3 ejemplos/pulso-vivo/pv_render.py ejemplos/pulso-vivo frames 0 2 30 22.8 &   # dos procesos
python3 ejemplos/pulso-vivo/pv_render.py ejemplos/pulso-vivo frames 1 2 30 22.8
python3 -I motor/sonido/banco.py && python3 motor/sonido/mezcla.py ejemplos/pulso-vivo - --capas
ffmpeg -framerate 30 -i ejemplos/pulso-vivo/frames/f%05d.jpg -i ejemplos/pulso-vivo/mix.wav -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest salida.mp4
```
- `pv_render.py` es `motor/render.py` con una espera más: la imagen de la maqueta de cada cuadro tiene que estar decodificada (`window.DIO_PROMISE`) antes de la foto.
- La maqueta se programa aparte (`maqueta/main.js`, three.js r170) y entra en `#movieW` cuadro a cuadro, encima de la película 3D y debajo de los subtítulos.
- Los cortes entre modos van con un destello crema de 0,13 s en el pulso.
- La demo no tiene voz: con la voz de Alex, la mezcla baja la música sola (`mezcla.py videos/NN voz.wav`).

## Para un video nuevo
- **Maqueta viva** solo para el gancho y el cierre: ahí las personas son pequeñas y no actúan (así es el estilo). La actuación va en la película 3D.
- En `maqueta/main.js` se cambian el lugar (casas, cancha, calle, árboles, chiva), la cámara del gancho y del cierre (`CAM_G`, `CAM_C`), los globos (`globo(t, texto, punto, t0, dx, dy)`) y lo que cambia con la ola (`col2` en los materiales y `setSeason(x, z, radio)`).
- Zona de arriba: copiar el bloque «Zona de arriba · estilo Pulso vivo» de `partes/a.js`. `lapiz()`, `bloque()`, `mano()` y `stylus()` sirven para cualquier gráfica; la ronda (`OP`, `VER`, `PTS`) se ajusta a las opciones y a los puntos de cada pregunta.
- Sonido: `sonido.json` lleva `bpm: 120` en todas las escenas (un solo pulso), silencio con reloj en «piensa…», `descarta` en cada descarte y `acierto` en la correcta.

## Licencias
- `maqueta/memphis_v.js` y `maqueta/people_v.js` adaptan el código de Memphis Diorama de Lemo-Opuscar (MIT): ver `maqueta/LICENCIA-MIT-Lemo-Opuscar.txt`.
- Las ideas de Tablet Sketch y Rhythm Game Show se programaron aquí desde cero; no se copió texto de sus guías.
- Letras: Caveat y Fredoka (SIL Open Font License), se bajan con `fuentes.sh`.
- Sonidos e instrumentos: el banco CC0 del motor (`sonidos_usados.json` sale con cada mezcla).

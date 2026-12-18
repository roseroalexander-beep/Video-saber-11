# Banda sonora original (dic-2026)
Música compuesta para cada video, sonidos reales para la película y sonidos afinados para la matemática. La voz del narrador siempre queda por encima.

```bash
python3 -I motor/sonido/banco.py                       # una vez por chat: baja instrumentos y efectos libres (CC0) a ~/.banco_sonido (≈ 1,7 GB)
python3 motor/render.py videos/NN sfx                  # marcas sfx() del video
python3 motor/sonido/borrador.py videos/NN             # primer videos/NN/sonido.json
# … afinar a mano la hoja de sonido …
python3 motor/sonido/mezcla.py videos/NN voz.wav       # → videos/NN/mix.wav (con --capas guarda cada capa aparte)
```
`motor/final.sh` usa esta mezcla si existe `videos/NN/sonido.json`; si no, usa la anterior (`mix.py`).

## Hoja de sonido (`sonido.json`)
| Campo | Qué lleva |
|---|---|
| `dur`, `off` | duración y desfase de la voz, iguales a `sfx.json` |
| `musica.escenas` | `{a, b, emocion, fuerza}`: los límites son los cortes de la película; la música cambia ahí |
| `musica.acentos` | `{t, tipo, fuerza}`: `sube` (platillo que crece hasta `t`), `golpe`, `sube_golpe`, `brillo` (arpa), `cae`, `cortina` |
| `musica.nombre`, `semilla`, `tono`, `paleta` | el tema propio sale de la semilla (o del nombre). Paletas: `andina`, `orquesta`, `selva`, `laboratorio` |
| `ambientes` | `{a, b, k, v}`: `ciudad`, `avenida`, `parque`, `cabina`, `barrio`, `noche`, `ventarron`, `tormenta`, `sala_tormenta`, `mar_calma`, `artico`, `laboratorio`, `estadio` (multitud) |
| `pelicula` | `{t, k, v, pan}`: el golpe del sonido cae en `t`. Nombres en `efectos.py`, o el nombre de cualquier efecto del banco |
| `mate` | `{t, k, …}`: `dato`, `valor` (x, lo, hi), `cuenta` (n), `opera`, `parcial`, `suma`, `resultado`, `opcion` (i), `error`, `descarta`, `acierto`, `onda` (alto), `salta` (n), `luces` (n), `invita`, `aparece` |
| `parlante` | `{a, b}`: música que sale de un aparato dentro de la historia |
| `vacios` | `[a, b, nivel]`: el mundo se calla (pausa del ejercicio, instante antes del clímax) |

Emociones: `intriga`, `amanecer`, `ajetreo`, `calma`, `urgencia`, `trabajo`, `duda`, `tension`, `razona`, `descubre`, `misterio`, `amenaza`, `alivio`, `triunfo`, `humor` (pizzicato, marimba y clarinete), `cierre`.

**El chiste necesita silencio**: la música se corta de golpe en el accidente (`vacios`, o una escena con `capas: []`), se oyen solo el ambiente y el detalle (la paloma, el picotazo), y vuelve con `humor` en la reacción. Risas: `laugh_1` (niño) y `laugh_crowd` (familia), bajas.

## Sucesos de mar, tormenta y nieve (Reto 7)
`trueno` (d = distancia), `ola` (rompe 0,5 s después de `t`), `motor_barco`, `bocina_barco`, `radar`, `crujido`, `bengala`, `rafaga`, `cable`, `nieve` (un paso), `helices`, `avion_pasa`, `puerta_acero`, `aire_frio`, `lapiz`, `resbala`, `caja`, `riego`.

## Comprobar sin oír
```bash
python3 motor/sonido/niveles.py videos/NN niveles.png     # cada capa frente a la voz, escena por escena (después de mezcla.py --capas)
python3 motor/sonido/sincro.py voz.wav video.mp4          # desfase de la voz: debe dar 0 ms en todo el video
```
El golpe de una escena de `tension` o `amenaza` en un silencio puede pasar la voz: bajar su `fuerza` hasta que ningún pico del fondo supere −17 dB.

## Cómo se cuida la voz
- La melodía solo suena en los silencios del narrador.
- Mientras habla, la música baja y se le abre un hueco entre 700 y 4500 Hz, donde están las consonantes.
- Cada décima de segundo se compara el fondo con la voz en esa zona y se baja lo que estorbe.
- La mezcla informa cuánto queda el fondo por debajo de la voz (≈ 18 LU) y el total (−15 LUFS).

## Origen y licencias
- Instrumentos: VSCO 2 Community Edition y VCSL, de Versilian Studios (CC0).
- Efectos: `S3Electronics/anim-sounds`, grabaciones CC0 de Freesound. Cada mezcla deja `sonidos_usados.json` con título, autor y enlace.
- Ni las muestras ni las mezclas se suben al repositorio.

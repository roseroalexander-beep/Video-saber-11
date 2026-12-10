# motor3d · Película 3D AlexRMate (dic-2026)

La mini película de abajo en 3D, dentro del motor de siempre: portada, encabezado, subtítulos, matemática en tiras, sonido y cierre siguen saliendo de `motor/`. Solo cambia la película.

## Preparar (una vez por chat)
```bash
bash motor/setup.sh        # fuentes, textura y Whisper
bash motor3d/setup3d.sh    # three + esbuild → motor3d/p3d.js; modelo con movimientos → motor3d/modelos/xbot.js
bash motor/nuevo.sh NN guiones/NN.txt audios/NN.mp3 3d   # copia plantilla/index3d.html y plantilla/video3d.js
```
Render y cierre iguales: `bash motor/rend.sh videos/NN` y `bash motor/final.sh videos/NN audio.mp3 salida/NN.mp4`. `render.py` ya abre Chrome con WebGL por software (≈ 0,35 s por cuadro con 2 procesos: un video de 2:30 en unos 15 min).

## Patrón de video.js (ejemplo completo: `ejemplos/pelicula-3d`)
1. `MV.style.display = 'none'`: la película 3D reemplaza al SVG.
2. `const armado = (async () => { … })(); ESPERAR.push(armado);`: `finish()` espera la película antes de dar READY.
3. Dentro, en orden:
   - `await P3D.fuentes()` (si no, los letreros salen en letra con serifa).
   - `crearPelicula(#movieW)`.
   - El escenario con el kit.
   - `await P3D.reparto({...}, P)`.
   - Tramos de movimiento.
   - `trayecto()` con `medirVelocidad`.
   - Planos de cámara.
   - `sfx` de pasos.
4. `CUSTOM.push(t => peli && peli(t))`.
5. Portada: `art: svg => image` con `P.foto(...)` de un momento de acción.

## API (window.P3D)
| Función | Para qué |
|---|---|
| `crearPelicula(cont, {cielo, niebla, sol, solI, dirSol, fov})` | Lienzo 1010×720 con cielo en degradado, niebla, luz de cielo y sol con sombras. Devuelve `P` con `M(geo, color, x, y, z)`, `plano(A, B, u)`, `enMano(t)`, `enfocarSol(x, z)`, `render()` y `foto(fn)` |
| `reparto(def, P)` | Personajes con pelo, piel y ropa fijos. Opciones de cada uno: `piel` (clara, media, triguena, morena, oscura) · `pelo` (negro, castano, castanoClaro, rubio) · `peinado` (corto, largo, cola, rizado) · `cuerpo` (h, m) · `camisa`, `pantalon`, `zapatos` · `mangaLarga`, `delantal`, `chaleco`, `bolso`, `barba`, `gafas`, `gorra`, `escala` |
| `per.tramos = [[mov, t0, t1, fundido, velocidad], …]` | Movimientos grabados: `walk`, `run`, `idle`, `agree` (asentir), `headShake` (negar), `sad_pose`, `sneak_pose` |
| `per.habla = [[t0, t1]]` · `per.gestos = [[t0, t1, 'sorpresa'\|'enojo'\|'preocupacion']]` | Boca que habla y cejas |
| `medirVelocidad(per, 'walk'\|'run')` | m/s del movimiento; × la velocidad de reproducción = avance sin patinar |
| `trayecto(x0, [[t, v, rampa], …])` | Posición y velocidad en cada t |
| `pasos(per, colocar, t0, t1)` | Tiempos de los pasos para `sfx('paso'\|'carrera', t)` |
| `suelo`, `calle`, `casa`, `filaCasas`, `tienda`, `arbol`, `montanas`, `poste`, `letrero`, `reloj`, `etiqueta`, `polvo`, `aves`, `texto` | Kit de escenario (pueblo colombiano). Para otros lugares, se arman con `P.M(geometría, color, …)` y `toon(color)` |

Sonidos nuevos en `mix.py`: `paso`, `carrera`, `metal` (persiana), `campana` (llegada), `tac` (reloj).

## Trampas ya encontradas
- El contorno de los personajes usa un material compartido con `BackSide`. Si se le cambia el lado, todo el personaje sale negro. Para piezas de doble cara se usa `toonNuevo({..., side: DoubleSide})`.
- Dos superficies a la misma profundidad parpadean (z-fighting). Por ejemplo, el aviso va 0,18 m delante de la persiana.
- La tapa de un cilindro gira la textura. Para relojes y pantallas se usa un plano o un círculo con UV normales.
- Una etiqueta flotante en un primer plano se corta en el borde o queda en la franja de desvanecido. Se pone junto al hombro, dentro del cuadro.
- En una órbita alrededor de un personaje, el punto de mira debe pasar pronto a su cara, o el personaje sale del cuadro a mitad del movimiento.
- El modelo (Xbot, de los ejemplos de three.js; sus movimientos vienen de Mixamo) se descarga en cada chat y no se sube al repositorio. Para publicar con más tranquilidad y tener más movimientos, conviene usar los de la cuenta de Mixamo de Alex.

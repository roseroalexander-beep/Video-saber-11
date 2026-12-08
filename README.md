# Video-saber-11

Preguntas en contexto para Saber 11, matemáticas. Motor de video AlexRMate (9:16, papel recortado, pantalla dividida: matemática arriba y mini película abajo).

El motor ya trae resuelto lo que es igual en todos los videos: portada en tiras, encabezado, subtítulos ES palabra por palabra + EN, pausa congelada, cierre con la tira del enlace, piezas de papel con rebote, personajes con marcha y brazos, opciones A–D en dos rondas, transcripción de la voz, alineación con el guion, render, mezcla y revisión. Cada video solo escribe su `video.js` (datos, tiempos, mini película y matemática).

## Flujo (una sesión nueva)

```bash
git clone --depth 1 https://github.com/roseroalexander-beep/video-saber-11 && cd video-saber-11
bash motor/setup.sh                                  # una vez por chat: fuentes, textura, Whisper
bash motor/nuevo.sh 01 guion01.txt audio01.mp3       # transcribe, alinea y copia la plantilla a videos/01
# editar videos/01/video.js (partir de plantilla/ o de un ejemplo de ejemplos/)
python3 motor/render.py videos/01 shots 0 10 40 80   # fotogramas sueltos para revisar
python3 motor/sheet.py videos/01/shots /tmp/hoja.jpg 5 300   # hoja de contacto
bash motor/rend.sh videos/01                         # render completo (2 procesos, se reanuda)
bash motor/final.sh videos/01 audio01.mp3 salida/01-tema.mp4  # mezcla, MP4 y revisión técnica
```

## Carpetas

| Carpeta | Qué tiene |
|---|---|
| `motor/` | `engine.js` (núcleo + ayudantes), `style.css`, scripts de transcripción (`ts.py`), alineación (`align.py`), datos (`mkdata.py`), render (`render.py`, `rend.sh`), mezcla (`mix.py`), cierre (`final.sh`), hoja de contacto (`sheet.py`) |
| `plantilla/` | `index.html` y `video.js` vacío con la estructura |
| `ejemplos/causalidad/` | Banco de pruebas de `motor/fisica.js`: la misma escena de Atacama con el motor actual (arriba) y con la capa de causalidad (abajo), 14 s. Se abre y se renderiza como cualquier video (`rend.sh`, `final.sh`) |
| `ejemplos/personaje-v2/` | Piloto del personaje 2.0 (`motor/persona2.js`): la misma escena con `makePerson` arriba y `makePersona2` abajo, con las mismas causas y tiempos; `hoja.html` es la hoja de modelo (3 vistas, 6 gestos, Florencia por receta) |
| `ejemplos/reto2/` | Los 10 videos del Reto AlexRMate N.° 2 (28-nov-2026), probados: termómetro y día-noche, carrera que ordena datos, pilas de paquetes, prisma isométrico, tabla con cocientes, bloques de 10 %, plano cartesiano + piso isométrico, triángulo rectángulo y faro, barras que se nivelan (promedio), gráfica por tramos con globo |
| `ejemplos/reto5/` | Los 10 videos en Película 3D del Reto AlexRMate N.° 5 (dic-2026): código y guion de rodaje de cada uno, y `LEEME.md` con cuál copiar según la pregunta |
| `motor3d/ayudas/` | Ayudas para escribir un video 3D por partes: `com3d.js`, `comz.js`, `pel.js`, `zon.js`, `junta.sh`, `ver.sh`, `cada3.sh`, `errores.sh`, `qa.sh`, `pelis.sh`, `par.py`, `huecos.py` |
| `motor3d/REALISMO.md` | Película realista: rostros de primer plano, cabello hebra por hebra, lugares, naturaleza y luz de cine. `bash motor/nuevo.sh NN guion.txt audio.mp3 real` |
| `ejemplos/vestuario-3d/` | Personaje 2 con ropa por oficio, lugar y clima: catálogo de 24 recetas y prueba de 10 s caminando y corriendo |
| `ejemplos/sets-3d/` | Siete juegos de lugares y utilería 3D (ciudad, taller, calle nevada, cubierta, invernadero, dos laboratorios) para copiar como `b.js`, con su tabla de piezas en `LEEME.md` |
| `retos/` | Generador de los Retos (PDF, Explicación 9:16 y Clase) con ilustraciones 3D; las preguntas y las claves no se suben (ver `retos/LEEME.md`) |
| `videos/` | Trabajo de cada lote (no se sube: frames, audios y MP4 están en `.gitignore`) |

## Ayudantes de `engine.js` para escribir menos

- Tiempos: `frase(i)`, `palabra('sesenta', desde)`, `secuencia(['diez','treinta'], desde)`, `congelar(tP0, tP1)`.
- Zona de arriba: `strip(Z, html, x, y, tamaño, clase)` + `pc(el, entra, sale)`, `chip(Z, 'PASO 1 · …', a, b, color)`, `buildOptions({...})`, `razones(Z, [[texto, a, b]])`, `counter(...)`, `ring(...)`, `miniGrid(...)`.
- Película: `makePerson`, `walker`, `makeInforme`, `makeBurbuja`, `makeDuda`, `makeConfeti`.
- Armado: `boot(VIDEO)`, `buildStage(fondoCss)`, `pauseCard(ST, tP0, tP1)`, `finish({EN, tOut, tema, portada})`.

## Capa de causalidad (`motor/fisica.js`, desde el 29-nov-2026)

Se carga después de `engine.js` (la plantilla ya la incluye) y no cambia nada de lo anterior: los videos viejos siguen igual. La idea: en `video.js` se escriben **causas**; el motor calcula la **reacción** y la **consecuencia**.

- **Todo se hornea al cargar** (120 pasos por segundo) y `seek(t)` solo lee: sigue siendo función de t, sirve con los 2 procesos de `rend.sh` y con `congelar()`. Nada de `Math.random`.
- `crearMundo({dur, suelo, viento})` → `cuerpo({forma:'circulo'|'caja'|'hoja', …, fijo})`, `empujar`, `sujetar(b, t0, t1, fn)`, `patada(actor, b)`, `hornear()`. Después: `b.en(t)`, `b.vibra(t)` (cuerpo fijo golpeado), `M.choque(tipo, a, b)`, `M.suceso('arranque', hoja)`, `M.reposo(b)`, `M.sacudida(t)`. La hoja se suelta sola cuando el viento supera su `agarre`.
- `crearActor(parent, aspecto, {x, sc, cara, suelo})` envuelve `makePerson`: `caminar(t0, x1, {correr})` devuelve el tiempo de llegada (velocidad natural de paso: se comprime cuándo llega, no cómo camina), `voltear`, `pose` (las manos y el agacharse se mezclan, sin saltos), `animo`, `mirar` (número, punto o función que sigue un objeto), `reaccionar(tCausa, {…})` (llega ~0,2 s después), `tropezar`, `respingo`, `empujon`, `cargar`, `hornear()`, `upd(t)`. Da `mano(t)`, `pie(t)`, `punto(t, x, y, cabeza)`, `cuello(t)` y `pisadas`.
- `crearCadena(parent, {ancla, n, largo, viento, …})`: cola de caballo, bufanda, cuerdas (Verlet). `crearActor` oculta la cola y la punta de bufanda de `makePerson` para reemplazarlas.
- `crearPolvo(parent, {suelo})` (`emitir`, `montar`, `upd`), `crearHuellas(parent, {borrado: exposicionViento(dur, viento)})`, `sonarChoques(M)` (golpe, papel y roce en el instante exacto).
- **Flujo en dos pasadas**: causas → `hornear()` del actor y del mundo → se leen los choques y sucesos → se agregan las reacciones → se hornea otra vez. Ver `ejemplos/causalidad/video.js`.

Corrige de paso dos defectos del `walker` actual (medido en el banco): el pie apoyado patinaba ~19 px/s cuando `sc ≠ 1` (ahora 0,5 px/s) y los pies saltaban a la pose quieta al llegar (ahora cada tramo termina con los dos pies apoyados).

Límites: el paso de `makePerson` mide 26 px fijos, así que correr se ve como un paso rápido; agacharse hasta el suelo usa `crouch` ≈ 2,7.

## Personaje 2.0 (`motor/persona2.js`, piloto del 29-nov-2026)

Personaje de «papel recortado con volumen» con la misma interfaz que `makePerson` (`upd(st, t)`, `.g`, `.held`). Es opcional: se usa con `crearActor(parent, aspecto, { fabrica: makePersona2 })`; sin esa opción todo sigue con `makePerson`. `engine.js` no cambia.

- ~5,4 cabezas de alto; vista de tres cuartos con giro real (al voltear pasa por la vista de frente).
- Cabeza 2.5D por cortes: ojos con párpados, iris y brillo; cejas; nariz, boca, orejas, barba, gafas y gorro se escorzan solos.
- Gestos: `neutro`, `alegria`, `preocupacion`, `sorpresa`, `concentracion`, `enojo` (también los números de `mood` de siempre); se mezclan en 0,2 s.
- Esqueleto con cuello, torso que se inclina al agacharse, codos, muñecas, rodillas, tobillos y zapatos que ruedan; manos con pulgar que agarran lo que llevan.
- Luz de un lado (`aspecto.luz`, por defecto arriba a la derecha): base, sombra y brillo por pieza, contorno de color y sombra de papel entre capas.
- Recetas: el mismo `aspecto` de `makePerson` más `peinado` (`corto`, `cola`), `cuerpo` (`h`, `m`), `iris`, `rubor`, `shoe`, `shirt`.
- Las poses de mano se escriben en medidas de `makePerson` y se traducen al cuerpo nuevo. `crearActor` ahora pasa `paso` (largo real del paso de cada tramo), `animoDe`/`animoK` y expone `A.persona` y `A.ancla('cola'|'cuello'|'cabeza', t)`.
- Fase 2: `A.hablar(t0, t1)` (boca por sílabas de `WORDS`), poses de mano `manoR`/`manoL` (`abierta`, `puno`, `senalar`, `pulgar`, `contar1..3`), nariz con contorno de perfil y cámara de planos con `crearCamara(cam, {…}).plano(t, { tipo: 'general'|'medio'|'primer', objetivo })`.

## Escenarios (`motor/escenarios.js`, fase 2 del 29-nov-2026)
Opcional, sin dependencias nuevas; se carga después de `engine.js` y todo vive dentro de `Escena` (no choca con nombres de los videos). Una luz compartida (`Escena.luzEscena`) gobierna sombras y colores de cielo, cordilleras, dunas, terreno, rocas, árboles (frondoso, palma de cera, cactus), cultivos (mora, café, plátano, caña), casa campesina de teja, pueblo con iglesia, observatorio, animales de finca, aves, lluvia, río, mar, vehículos (chiva, Willys, moto), salón de clase y un laboratorio contemporáneo completo con vidriería que burbujea, gotea y mide. `Escena.tinte(g)` unifica la escena de noche, de tarde o nublada. Criterios y catálogo en [`docs/guia-estilo.md`](docs/guia-estilo.md).

## Reglas que el motor ya cumple
1080×1920, 30 fps; portada 5 s sin encabezado ni subtítulos (tiras: SABER 11, MATEMÁTICAS, tema, historieta, gancho, PREGUNTA NN); español en una línea en y 961 y en inglés a 60 px del borde; últimos segundos con «Sigue el enlace para adquirir material de estudio Saber 11 de Matemáticas»; textura de papel de lija; solo el MP4 con audio.

## Trampas ya resueltas
- `fit()` se repite tras cargar fuentes (`refitAll()` en `finish`): sin eso, los textos largos se salían por los bordes.
- La película se congela en la pausa con `congelar()`; después sigue con el tiempo real (no desplazar los tiempos).
- Mostrar `?` en un resultado hasta que la voz lo dice (no un valor intermedio).
- Emojis en tiras cambian el ancho: evitarlos en tiras largas.

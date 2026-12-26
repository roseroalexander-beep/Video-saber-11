# motor3d · Película 3D AlexRMate (dic-2026)

La mini película de abajo en 3D, dentro del motor de siempre: portada, encabezado, subtítulos, matemática en tiras, sonido y cierre siguen saliendo de `motor/`. Solo cambia la película.

## Preparar (una vez por chat)
```bash
bash motor/setup.sh        # fuentes, textura y Whisper
bash motor3d/setup3d.sh    # three + esbuild → motor3d/p3d.js; modelo con movimientos → motor3d/modelos/xbot.js
bash motor/nuevo.sh NN guiones/NN.txt audios/NN.mp3 3d   # copia plantilla/index3d.html y plantilla/video3d.js
```
Render y cierre iguales: `bash motor/rend.sh videos/NN` y `bash motor/final.sh videos/NN audio.mp3 salida/NN.mp4`. `render.py` ya abre Chrome con WebGL por software (≈ 0,35 s por cuadro con 2 procesos en dibujo animado; ≈ 0,57 s en modo cine).

## Estilo Grafito Cinemático según el momento del día (dic-2026)
El cielo no es siempre oscuro: la película y la zona de arriba se adaptan al lugar y a la hora de la historia.
```js
const ATM = 'atardecer';                          // mediodia · nublado · atardecer · noche (lo decide el guion de rodaje)
const ZA = P3D.zona(ATM);                         // fondo de arriba + colores de las tiras legibles sobre ese fondo
const VIDEO = { dur: …, css: ZA.css };
const { BG, Z, MV } = buildStage(ZA.fondo); P3D.decorarZona(BG, ATM);
const P = P3D.crearPelicula(document.getElementById('movieW'), { atm: ATM });   // materiales físicos, sombras, bloom y grado
// en cada cuadro: … P.enfocarSol(x, z); P.render(t);   (con t: nubes, rayos, polvo y grano se mueven)
```
| Atmósfera | Película | Zona de arriba |
|---|---|---|
| `mediodia` | cielo azul, sol alto y blanco, nubes blancas, faroles apagados, calle seca | cielo claro azul → marfil |
| `nublado` | gris con **color selectivo** (solo rojos, naranjas y dorados conservan el color), niebla, calle mojada | gris claro; acento naranja |
| `atardecer` | cielo dorado, sol bajo con rayos, contraluz, sombras largas, faroles y ventanas que se encienden | crepúsculo: azul arriba → ámbar abajo, vetas de nube |
| `noche` | estrellas, luna, ventanas y faroles encendidos, calle mojada que refleja | azul noche con estrellas |

Lo lejano (cordilleras en capas con perspectiva aérea, sol o luna, nubes, niebla de valle, estrellas) sigue a la cámara: se ve hacia el fondo y hacia los dos lados de la calle.
Con `{ atm }` el kit cambia solo: muros con estuco, techos de teja, empedrado (mojado si la atmósfera lo pide), aviso y letrero con brillo, faroles con luz real, ventanas encendidas al atardecer y de noche, persiana metálica.
Atmósfera propia: `{ atm: { base: 'atardecer', faroles: 0, grado: { sat: 1.2 } } }` (ver `ATM` en `cine3d.js`).
Pinceladas: solo arcos curvos en las esquinas (rojo, dorado, cian), fuera del encabezado y del inglés. **No** franjas diagonales arriba y abajo: a Alex no le gustan.
Render en modo cine: ≈ 0,57 s por cuadro con 2 procesos (un video de 2:30 en unos 21 min).

## Estilo «Ilustración semirrealista» y capa de energía (15-dic-2026, elegido por Alex)
Alex pidió que la película de abajo se vea más atractiva para redes. Entre ocho muestras eligió la **Muestra 7**: los personajes, la ropa, los movimientos y los escenarios detallados del motor, pintados con la luz y los colores de su imagen de referencia, más la capa de energía de la Muestra 6. Ejemplo completo (13 s, «El tiro de tres»): `ejemplos/ilustracion-energia`.
- **Atmósfera**: `const ATM = P3D.atmIlustracion('mediodia')` (o `'nublado'`, `'atardecer'`, `'noche'`). Devuelve la atmósfera completa de esa hora con el grado de la ilustración: sombras frías, luces cálidas, saturación un poco más alta, sin trazos de grafito, niebla más suave. La hora del día se respeta (regla de Alex del 5-dic-2026). Cambios propios: `P3D.atmIlustracion('atardecer', { expo: .95, grado: { sat: 1.2 } })`. En mediodía son los valores exactos de la Muestra 7 (cielo azul pálido con luz de ventana, `expo .9`, `niebla .003`); en `CFG` del video conviene `bloom: .2, umbral: .93`.
- **Pasada de ilustración**: `P3D.pasoIlustracion(P)` una vez, después de crear la película. Va antes de la salida de color: luz en 4 bandas suaves, sombras azuladas, luces cálidas, trazo fino en los bordes y grano de pincel. Opciones: `{ bandas: 4, mezcla: .5, frio: .65, calido: .5, linea: .7, grano: .025 }`.
- **Capa de energía** (`ayudas/energia.js`, marca `//@ENERGIA` en `b.js` después de `//@PEL3`; los efectos `FX` vienen de `motor/efectos2d.js`, que `plantilla/index3d.html` ya carga):
  - `ENERGIA.lento(a, b, .22)` → función de tiempo con cámara lenta entre `a` y `b` (la acción usa `lento(t)`).
  - `const E = ENERGIA.capa(P, MW)` → lienzo encima de la película; en cada cuadro `E.limpiar()`, los efectos con `E.fg`, `E.W`, `E.H` y `E.scr(vector3)` (posición en pantalla).
  - `const bp = E.burbuja(t, [[desde, hasta, persona, distancia], …])` … efectos … `E.dibujarBurbuja(bp)`: primer plano de la reacción con otra cámara, junto a la cabeza.
  - `E.impacto(t, t0)`: 2 cuadros en tres tintas (blanco, rojo, tinta) y un destello blanco que se apaga en 0,33 s.
  - `FX`: líneas de velocidad (`velocidad`) y de enfoque (`enfoque`), onomatopeyas, destellos, gota de sudor, signos («?!»), notas, motas de luz, rayas de estela, anillo.
- **Receta de energía** (la que funcionó en la Muestra 6): cortes cerca de las caras cada 1–2 s en los momentos clave; burbuja de reacción mientras sigue el plano general; cámara lenta con latido en el momento decisivo; cuadro de impacto y onomatopeya en el resultado; humor al final (la paloma). Arriba sigue siendo solo la matemática: las onomatopeyas y los efectos nunca muestran números ni operaciones.
- **Rostros**: en primeros planos usar el clip `de_pie` (el clip `esperar_joven` gira el torso y deja la cara de perfil).

## Estilo «Pulso vivo» (16-dic-2026, aprobado por Alex)
Cuatro modos de animación, uno por momento de la historia, con colores vivos, tinta índigo de contorno y un solo pulso de 120 por minuto: **Maqueta viva** (gancho y cierre, de Memphis Diorama), **Ilustración con energía** (la acción, Muestra 7 con más color), **Tableta a lápiz** (la matemática de arriba, sin recuadro) y **Ronda de concurso** (opciones y descartes con sellos). Ejemplo completo, cómo se arma y licencias: `ejemplos/pulso-vivo/LEEME.md`.

## Portada viva (16-dic-2026, aprobada por Alex para el próximo lote)
Las tiras de siempre, en su lugar desde el primer cuadro (sirven de miniatura), respiran en el pulso. El recuadro de la historieta deja de ser una foto: es un avance de la película en tres golpes y una entrada (0–1,5 s el lugar · 1,5–3 s la acción · 3–4,2 s suspenso con impacto en tres tintas de marca, congelado, sello y latidos · 4,2–5 s las tiras salen y el recuadro crece hasta la película, que sigue sin corte).
- En `finish`: `portada: { viva: { sello: '¿ENTRA?' }, …lo de siempre… }`. El sello es una pregunta corta de la historia (≤ 12 letras), nunca la cuenta.
- Dos pasadas, porque el avance sale de los cuadros del propio video:
  1. `bash motor/rend.sh videos/NN` (todo el video; la portada sale sin avance).
  2. `python3 motor/avance.py videos/NN --lugar T --accion T --suspenso T --rehacer` (o `--maqueta CARPETA I0` para abrir con la maqueta viva). `--accion`: 1,5 s de lo más movido; `--suspenso`: el instante justo antes del resultado.
  3. `bash motor/rend.sh videos/NN` otra vez: solo rehace los cuadros 0–149.
- `motor/render.py` espera la imagen de cada cuadro (`window.DIO_PROMISE`). Letra del sello: Fredoka (la baja `motor/setup.sh`).
- Sonido de la portada (`sonido.json`): escenas `intriga` 0–3, silencio 3,05–4,15 (`vacios`) y `urgencia` 4,2–5, todas con `bpm: 120`; acentos `cortina` 1,5, `golpe` 3,0 y `sube` hasta 4,95; sucesos `swoosh_1` 1,42, `punch` 3,0, `boing_2` 3,22, `latido` 3,5 y 4,0, `swoosh_2` 4,2 y `aire_hondo` 4,3. Prototipo: «Portada viva demo» del 16-dic-2026.

## Ola AlexRMate (16-dic-2026, el sello de personalidad que Alex eligió para todas las películas)
Con la respuesta correcta, una ola de color sale del lugar de la matemática y recorre la escena.
- Película 3D: `E.ola(t, tCorrecta, punto3D)` en la capa de energía (`ayudas/energia.js`): tinte cálido, anillos de marca con contorno tinta y chispas en el frente (opciones `dur`, `alcance`, `colores`).
- Maqueta viva: `col2` en los materiales y `setSeason(x, z, radio)` (ver `ejemplos/pulso-vivo/maqueta/main.js`).
- Sonido: acento `sube_golpe` y `acierto` en el mismo instante.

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

## Formato fijo de la película (desde el 6-dic-2026, pedido de Alex)
- **A sangre:** `crearPelicula(#movieW, { atm })` ocupa todo el ancho (1080 px) desde y = 975, justo debajo de la matemática, hasta el borde inferior (945 px de alto). Solo hay desvanecido arriba, que queda bajo los subtítulos en español. El inglés va sobre la película, con una sombra suave abajo.
- **Encuadres:** se escriben como si el cuadro fuera de 1010 × 720. `P.plano` agranda el campo vertical para conservar el ancho del encuadre, y `P.fovAncho(f)` hace la misma conversión cuando se pone `P.cam.fov` a mano.
- **Sin arcos de pincel** en las esquinas ni franjas de pincel arriba y abajo: Alex dice que parecen un marco y quitan espacio.
- **Videos viejos:** `{ sangre: false }` vuelve al cuadro de 1010 × 720.
- En la película 2D (SVG), `#movieW` también va a todo el ancho: 1080 × 770 desde y = 985, con el dibujo de 1010 × 720 escalado igual en x e y, sin recortes. La clase `.marco` vuelve al cuadro viejo.

## Ejemplos completos
- `ejemplos/pelicula-3d`: «Cinco minutos» (pueblo al atardecer, carrera a 4 m/s).
- `ejemplos/planetario-3d`: rehecho desde un MP4, de noche, interior con público en `InstancedMesh`.
- `ejemplos/eixample-3d`: rehecho desde un MP4, al atardecer, ciudad entera en cuadrícula (Reto 3 · Pregunta 4). Piezas para copiar:
  - Ciudad con manzanas de chaflán en `InstancedMesh` (fachadas con balcones y persianas, azoteas, patios, aceras de panot, plátanos, faroles, pasos de cebra): ~15 llamadas de dibujo para 56 manzanas.
  - Planos aéreos de una ciudad de ~1 km: `P.cam.far = 6000`, `near` según el plano, lo lejano 12 veces más lejos y siguiendo a la cámara en x y z, sol lejano con sombra de ±520 m (`sol(x, z, mitad)`).
  - `sostener(per, k, 'mapa' | 'calc')`: brazos que sostienen un objeto (después de `pose(t)`), y `sobreHombro()`: inserto sobre el hombro con el texto del objeto derecho en el cuadro.
  - Rutas que se dibujan (`tubo()` + `ver()`), recta que perfora manzanas con su fantasma `depthTest: false` y manzanas que se tiñen; museo con reloj, puertas que se cierran y letrero «CERRADO»; dron que vuela sobre las azoteas.
  - Tarjeta de arriba = la misma ciudad vista desde arriba (plano cartesiano con manzanas de chaflán).
  - Primer video con la película a sangre y sin arcos de pincel (ahora es el formato fijo del motor, ver abajo).

- `ejemplos/reto5`: los 10 videos del Reto 5, con una tabla de cuál copiar según el tipo de pregunta y las lecciones de cada uno (`ejemplos/reto5/LEEME.md`). Se escribieron por partes con las ayudas de `motor3d/ayudas/`.
- `ejemplos/reto8`: los 10 videos del Reto 8 rehechos en Película 3D (dic-2026), cada uno con sus partes y su hoja de sonido (`sonido.py`). Para copiar: esclusa (01), zócalos (02), final de tiro con arco (03), ave en el mirador al amanecer (04), aeropuerto con beagle y lluvia (05), tarima de tijera de noche (06), funicular sobre un cerro (07), laboratorio de acústica con perro (08), sala de tortugas en la playa con turno de cotas (09), páramo con sirena, gallo y vista aérea a escala 1:20 (10).

## Personajes con control: inercia y revisión de movimientos (26-dic-2026, pedido de Alex)
Alex notó movimientos en falso: brazos que se mueven sin orden y cabeza y cuerpo que «bailan». Medidos con `ayudas/movimiento.py` en el Reto 12, salían de cambios de un cuadro al siguiente: un movimiento grabado que cambia por otro sin fundido (de la escalera a de pie), el final de un bucle, un objetivo de la mano o de la mirada que salta, objetivos en el mundo mientras el cuerpo gira (el clavado) y objetivos con `Math.sin` rápido (escribir, ajustar la gorra).

- **Inercia (automática, en `ayudas/pel.js`).** Dentro de un plano, ningún hueso salta: se repasan sin dibujar los cuadros vecinos del plano (con memoria), se detectan los cambios bruscos frente al ritmo de cada hueso antes y después, y la pose vieja se funde con la nueva en 0,4 s con una curva suave. Lo que el personaje tiene en la mano lo acompaña. Un gesto rápido pero continuo (lanzar, saludar) no se frena. Solo depende de t: cualquier cuadro se renderiza suelto. No se notó en el tiempo de render (60 cuadros: 48 s con inercia y 47 s sin ella). Saltos medidos: video 05, de 83 a 7; video 07, de 51 a 18; video 10, de 76 a 41 (lo que queda en el 10 es el braceo rápido del movimiento grabado `andar_alegre`). Se apaga con `CFG.inercia = false` y la duración se cambia con `CFG.inercia = { D: .5 }`.
- **La inercia no inventa acciones.** Si alguien pasa de la escalera a estar de pie en un cuadro, ahora se ve un paso suave, pero la historia necesita ahí una acción real (subir, sentarse, girarse) o un corte. Esos casos salen como CAMBIO GRANDE en la revisión.
- **Revisión antes del render completo:** `python3 motor3d/ayudas/movimiento.py videos/NN` (30–60 s, no dibuja). Lista por segundo, personaje (nombre del reparto) y parte del cuerpo los SALTOS, LATIGAZOS (giros más rápidos que los de una persona), TEMBLORES, AGITACIÓN (alguien de pie que no para de moverse) y CAMBIOS GRANDES, con qué revisar en cada caso. Sale con código 1 si quedan saltos o latigazos. `--desde` y `--hasta` revisan un tramo; `--json` guarda la lista.
- Reglas para escribir las escenas: sección 0 e de la skill `motion-procedural-alexrmate` (movimientos con control y película con sentido común).

## Actuación, luz por hora y piezas nuevas (`fuente/actuacion3d.js`, Reto 4, 6-dic-2026)
Se llaman **después** de `per.pose(t)` y con el personaje ya colocado; `k` va de 0 a 1 para entrar y salir suave.

| Función | Para qué |
|---|---|
| `mano(per, 'Right'\|'Left', V3, k)` | La mano llega exacta a un punto del mundo (perilla, tecla, palanca) |
| `agachar(per, k, baja, inc)` · `inclinar(per, ang)` | Se agacha con los pies quietos · inclina el tronco |
| `mirarA(per, V3, k)` | La cabeza mira un punto con límite natural |
| `sostener(per, k, obj, {adelante, alto, ancho, sube})` | Papel, tableta o libreta entre las dos manos |
| `soloBrazos(per, si)` | Insertos vistos desde los ojos del personaje: deja solo los brazos |
| `crearLuz(P, estados)` → `L.mezcla({dia: .7, amanecer: .3}, x, z, mitad)` | Luz que cambia con la hora (cielo, sol, niebla y relleno) |
| `pantalla(w, h)` → `.dib(clave, fn)`, `.tex` | Pantallas y papeles con texto que cambia |
| `calor(P)` · `terreno(P, {alt, color})` · `ruido(sem)` · `cactus` · `camioneta` · `bocanadas` | Aire caliente, suelo erosionado, plantas, vehículo, humo y polvo |

Reparto: opciones nuevas `sombrero` (con `cinta`), `bata` y `estetoscopio`. Sonidos nuevos en `mix.py`: `motor`, `viento`, `clavar`, `bip`, `alarma`, `tecla`.
Subtítulos: `python3 motor/unir.py videos/NN` después de `nuevo.sh` une «Lunes:» con su dato para que no parpadee, e imprime el índice de frases.
Arreglos: el cuerpo ya no se hunde en las pausas (la cinemática inversa se acumulaba), nadie desaparece si hay un hueco entre tramos y el flequillo no atraviesa la gorra.

Código de referencia: `ejemplos/reto4/01` (desierto, luz por hora), `02` (hospital de noche) y `03` (torneo, 8 sets de interior, fichas en `InstancedMesh`). Traen `video.js` y `rodaje.md`, sin `data.js`: sirven para copiar sets, planos y la matemática de arriba, pero no se renderizan sin el audio y los tiempos de ese lote.

## API (window.P3D)
| Función | Para qué |
|---|---|
| `crearPelicula(cont, {atm, fov})` | Con `atm`: estilo Grafito Cinemático del momento del día (ver arriba). Sin `atm` (dibujo animado de antes): `{cielo, niebla, sol, solI, dirSol, fov}`. Devuelve `P` con `M(geo, color, x, y, z)`, `plano(A, B, u)`, `enMano(t)`, `enfocarSol(x, z)`, `render(t)` y `foto(fn)` (si `fn` devuelve t, la foto usa ese instante) |
| `zona(atm)` · `decorarZona(BG, atm)` · `pinceladas(ST, {desde, hasta})` (desactivada: devuelve una función vacía salvo `{ forzar: true }`) | Zona de arriba del mismo momento del día: `{fondo, css}` para `buildStage` y `VIDEO.css`; textura de grafito (estrellas de noche, vetas de nube al atardecer); arcos de pincel en las esquinas |
| `reparto(def, P)` | Personajes con pelo, piel y ropa fijos. Opciones de cada uno: `piel` (clara, media, triguena, morena, oscura) · `pelo` (negro, castano, castanoClaro, rubio) · `peinado` (corto, largo, cola, rizado) · `cuerpo` (h, m) · `camisa`, `pantalon`, `zapatos` · `mangaLarga`, `delantal`, `chaleco`, `bolso`, `barba`, `gafas`, `gorra`, `escala` |
| `per.tramos = [[mov, t0, t1, fundido, velocidad], …]` | Movimientos grabados: `walk`, `run`, `idle`, `agree` (asentir), `headShake` (negar), `sad_pose`, `sneak_pose` |
| `per.habla = [[t0, t1]]` · `per.gestos = [[t0, t1, 'sorpresa'\|'enojo'\|'preocupacion']]` | Boca que habla y cejas |
| `medirVelocidad(per, 'walk'\|'run')` | m/s del movimiento; × la velocidad de reproducción = avance sin patinar |
| `trayecto(x0, [[t, v, rampa], …])` | Posición y velocidad en cada t |
| `pasos(per, colocar, t0, t1)` | Tiempos de los pasos para `sfx('paso'\|'carrera', t)` |
| `suelo`, `calle`, `casa`, `filaCasas`, `tienda`, `arbol`, `montanas`, `poste`, `letrero`, `reloj`, `etiqueta`, `polvo`, `aves`, `texto` | Kit de escenario (pueblo colombiano). Para otros lugares, se arman con `P.M(geometría, color, …)` y `toon(color)` |

Sonidos nuevos en `mix.py`: `paso`, `carrera`, `metal` (persiana), `campana` (llegada), `tac` (reloj).

## Trampas ya encontradas
- Modo cine: una cara de reloj o pantalla con `MeshBasicMaterial` brilla por encima del umbral del bloom y sale como un disco blanco. En cine va iluminada (`toonNuevo({ map })`).
- Modo cine: el sol bajo se refleja en una calle mojada y deslumbra la mitad del cuadro en los contraluces. Al atardecer y al mediodía la calle va seca (`humedo: false`).
- Una etiqueta que ya está arriba (el dato de la matemática) no se repite abajo en un primer plano: solo cuando el personaje la vive (la carrera).
- Un alejamiento continuo desde un detalle (el reloj) hasta el local deja el aviso cortado por el borde a mitad del movimiento. Mejor: primer plano del detalle y corte al plano general.
- Las motas de polvo que pasan junto a la cámara se ven como globos de luz: `cine3d` las aparta del lente.
- El contorno de los personajes usa un material compartido con `BackSide`. Si se le cambia el lado, todo el personaje sale negro. Para piezas de doble cara se usa `toonNuevo({..., side: DoubleSide})`.
- Dos superficies a la misma profundidad parpadean (z-fighting). Por ejemplo, el aviso va 0,18 m delante de la persiana.
- La tapa de un cilindro gira la textura. Para relojes y pantallas se usa un plano o un círculo con UV normales.
- Una etiqueta flotante en un primer plano se corta en el borde o queda en la franja de desvanecido. Se pone junto al hombro, dentro del cuadro.
- En una órbita alrededor de un personaje, el punto de mira debe pasar pronto a su cara, o el personaje sale del cuadro a mitad del movimiento.
- El modelo (Xbot, de los ejemplos de three.js; sus movimientos vienen de Mixamo) se descarga en cada chat y no se sube al repositorio. Para publicar con más tranquilidad y tener más movimientos, conviene usar los de la cuenta de Mixamo de Alex.

**Reto 11 (12-dic-2026, diez videos seguidos)**
- Nombres de las ayudas que no se deben reutilizar en las partes: `FO` (plano activo), `PLA`, `VID`, `EL`, `fila`, `tVen`, `yT`… Antes de escribir: `grep -ow NOMBRE motor3d/ayudas/*.js`. Un choque da NaN en la cámara o una página que no arranca sin error visible.
- Un `const` dentro de un bloque `{ }` de b.js no existe en c.js: declarar `let X = null` fuera del bloque.
- `Cy` acepta solo 4 argumentos: para un cilindro abierto (canasto, megáfono, pantalla curva) usar `new THREE.CylinderGeometry(…, 1, true)`.
- Los pools (`pool.pon`, `gente(n).pon`, `suave`) van en coordenadas del mundo: en un set desplazado se suma su x.
- Dentro de `ESCENA` el tiempo ya es el de la película: no volver a llamar `mtime(t)`.
- `P3D.mirarA` gira la cabeza respecto al frente de la raíz y los clips ya giran el torso: el primer plano va de frente, en la línea de la mirada (calcular con `haciaY`).
- Antes de renderizar, una hoja de un cuadro por segundo en miniatura encuentra cámaras dentro de un personaje, de un árbol o encima de un techo.
- Objetos pequeños en vuelo (un avión de papel): color que contraste con el fondo y contraplano desde donde llegan.
- Personas en barro o agua hasta las rodillas: `pon(p, x, z, ry, -.38)` y un suelo opaco tapa las piernas; `agachado` necesita bajar la raíz ≈ .42.
- En el turno sobre una mesa o un piso, esconder lo que tapa la figura (sombreros, canastos) y dejar las etiquetas fuera del 14 % de arriba y del 12 % de abajo.
- `motor/engine.js` `finish()`: el cierre se ancla por contenido a «Guarda la lista…» y «Sigue el enlace…», así que esas frases pueden venir partidas en dos subtítulos.

## Personaje 2 con vestuario (`persona3d.js` + `vestuario3d.js`, desde el 7-dic-2026)
Mismo esqueleto y mismos movimientos, pero con cuerpo y telas continuas que se doblan, manos con dedos, rostro modelado y ropa por prendas. Se activa con `ropa` en el reparto; **sin `ropa` sale el personaje de siempre**, así que los videos viejos no cambian (comprobado cuadro contra cuadro).
```js
const V = P3D.VESTUARIO3D, R = await P3D.reparto({
  rosa: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', semilla: 4, ropa: V.caficultora },
  tito: { cuerpo: 'h', piel: 'clara', pelo: 'castano', peinado: 'corto', gafas: true, ropa: { ...V.cientifico, pies: { tipo: 'tenis', color: '#39424e' } } },
}, P);
R.rosa.animo = 'alegria';                    // neutro · alegria · sorpresa · preocupacion · enojo · concentracion (o gestos por tiempo, como antes)
P3D.dedos(R.rosa, 'Right', 'senalar');       // abierta · relajada · agarre · puno · senalar · pulgar (después de pose() y de mano())
```
**Regla de Alex:** ropa del siglo XXI y precisa para el contexto. Antes de vestir a alguien se llena su ficha: quién es, oficio, lugar, clima y hora. No todos tienen que ser modernos: un campesino del páramo lleva ruana y un titiritero de Java lleva batik.

| Parte | Opciones |
|---|---|
| `sup` | `tipo`: camiseta, camisa, polo, blusa, esqueleto, buzo, saco, bata, chaqueta, traje, neopreno · `manga`: sin, corta, remangada, larga · `cuello`: redondo, v, barco, camisa, polo, alto, capota · `estampa`: cuadros, rayas, rayasV, flores, nordico, batik · `color`, `color2`, `dentro`, `texto`, `vivo`, `ribete`, `interior` |
| `inf` | `tipo`: pantalon, jean, corto, falda · `largo`, `vuelo`, `recta`, `doblez`, `vivo`, `bota` |
| `pies` | `tipo`: tenis, zapato, botas, sandalia · `color`, `media`, `caucho`, `alto` |
| `extra` | delantal, chaleco, overol, ruana, correa, carne, mochila, bufanda, audifonos |
| `cabeza` | aguadeno, vueltiao, paja, casco, gorra, lana, blangkon, panuelo |
| persona | `peinado`: corto, largo, cola, mono, trenza, rizado · `barba`: sombra, pelo · `gafas`, `aretes`, `ojos`, `pecas` |

Hay 24 recetas listas: `ejemplos/vestuario-3d/catalogo.html`. Prueba caminando y corriendo: `ejemplos/vestuario-3d/prueba.html` con `render.py`.

**Cuidado con:** la falda, la bata y el delantal siguen a las piernas al caminar; al correr, mejor falda con vuelo o pantalón. Con telas blancas al sol, `expo` ≤ .95 y `P.comp.passes[1].strength` ≤ .15.
**Para fotos grandes:** `crearPelicula(c, { atm, escala: 1.6, muestras: 4 })` (bordes suaves) y `P.grade.uniforms.uAb.value = .25` (menos franja de color en los bordes).

## Arriba la matemática, abajo la película (regla de Alex, 7-dic-2026)
1. Arriba y abajo **nunca** muestran la misma información en el mismo cuadro.
2. Arriba va el proceso matemático: datos, tablas, gráficas, opciones, operaciones y resultados.
3. Abajo va la película del contexto: personajes que actúan, el lugar, el problema, el reloj, el error y sus consecuencias. No repite el número, la tabla, las opciones ni la operación que esté arriba, ni siquiera en 3D, en etiquetas o en pantallas.
4. **Por turnos:** en uno o dos momentos de 3 a 6 s, la película demuestra la cuenta con objetos de la historia, y entonces arriba se despeja.
5. El guion de rodaje dice qué hay arriba y qué hay abajo en cada plano. Antes de renderizar se mira un cuadro cada 3 s (`ayudas/cada3.sh`).

**Para cumplirla:**
- Mientras la voz cuenta el contexto, arriba va la idea matemática que viene, nunca un dibujo del lugar.
- Durante las opciones, la película sigue con su propia acción (una rana que salta por la mesa, un tucán que se roba una tira). La pausa congela algo en el aire.
- La película tiene reloj propio (manecillas sin números, batería, sol que baja), 30 a 35 planos de 2 a 5 s, un error en cámara lenta con viñeta roja y un desenlace.

## Escribir por partes: `pel.js` y `zon.js`
`a.js` (atmósfera, datos verificados y tiempos de la voz), `b.js` (empieza con `//@PEL`: sets y utilería), `c.js` (reparto, escenas y planos) y `d.js` (empieza con `//@ZON`: zona de arriba, sonido y `finish`). `junta.sh NN` los une.

**Piezas de campo (`campo3d.js`, marca `//@CAMPO` después de `//@PEL2`)**
- `paramo(pa, n, R0, R1, semilla, lejos, esc)`: frailejones y paja de páramo como instancias; `casa(pa, x, y, z, escala, giro)`: casa campesina.
- `gallo()` (picotea, canta, aletea y camina) y `tortuga(escala, vieja)` (nada, camina, mira y duerme): animales con `pose(t, {…})` en coordenadas de escena.

**Hoja de sonido (`son.py`)**
- `hoja(…)` revisa cada efecto antes de escribir `sonido.json`: debe existir (película: `Efectos.hace` o el banco; matemática: `Efectos.toca`) y traer sus datos obligatorios (`onda` necesita `alto=`, `salta` y `luces` necesitan `n=`).
- `motor/final.sh` vuelve a correr `son.py` si cambió después de `sonido.json`: así nunca se mezcla con una hoja vieja.

**Película (`pel.js`)**
- `nuevoSet('L', 0)` crea un lugar; `ESCENA.L = t => …` lo actúa; `PLANOS = [[t0, set, luz, posA, miraA, fovA, posB, miraB, fovB, { m, cara, near, t1 }], …]` en coordenadas del set.
- `pon(per, x, z, ry, y, escala)`, `per.pose(t)`, `man(per, 'D' | 'I', punto, k, gesto)`, `cab(per)`, `W(x, y, z)`; `ACT.push(per)` y `POOLS.push(pool)`.
- `EP(i, texto, x, y, z, color, K1(t, t0), escala)`: etiquetas, solo en los turnos.
- `CFG = { ext, umbral, bloom, luces }` y `mezclaLuz = t => ({ … })` si la luz cambia durante la historia.

**Zona de arriba (`zon.js`)**
- `tira(html, y, tam, color, a, b)` y `carta(a, b, rot, y, alto)` (svg de 1040 de ancho).
- Dentro de la tarjeta: `caja`, `num1`, `fra`, `equis`, `chulo`, `tablaG`. Opciones y respuesta: `opcZ`, `respZ`, `razones`.
- `tenue(g, t, t0)` deja la pieza en gris claro hasta que la voz la dice: así la tarjeta nunca queda en blanco.

**Control antes y después del render**

| Cuándo | Comando | Qué muestra |
|---|---|---|
| Antes | `ayudas/cada3.sh NN dur` | Un cuadro cada 3 s: arriba y abajo no coinciden |
| Antes | `ayudas/lupa.sh NN paso` | Solo la película, ampliada: manos vacías y objetos que flotan |
| Antes | `ayudas/errores.sh NN dur` | Errores de JavaScript, también en los últimos segundos |
| Después | `ayudas/qa.sh salida.mp4` | Hoja completa, volumen y tramos quietos (solo la pausa) |
| Después | `ayudas/pelis.sh salida.mp4` | Solo la película: personajes sin cabeza, letreros cortados |

**Lecciones**
- La mano llega a unos 0,6 m del hombro. Con una mesa de por medio, el personaje va pegado al borde (z ≈ −0,62) y lo que toca va en z ≈ −0,1. Si no, el esfero o la taza quedan flotando.
- Un personaje que mira a la cámara tiene su mano derecha (`'D'`) del lado de las x negativas. Si se cruzan los objetivos, cruza los brazos.
- Un gesto con el pie o con la mano se filma con el cuerpo entero en cuadro. Un encuadre cerrado deja al personaje sin cabeza.
- Lluvia, hojas y chispas: saltar las que estén a menos de 2 m de la cámara; si no, salen enormes.
- Una lámpara o una linterna a menos de 1 m de una cara le aclara la piel: intensidad de 0,2 a 1,3.
- De noche, los cerros y el agua necesitan azules medios, no negros; las ventanas encendidas dan el calor.
- Los cielos que se mezclan con `mezclaLuz` llevan la misma cantidad de colores y las mismas posiciones; si no, el video falla en ese tramo.
- Ninguna variable de `b.js` o `c.js` empieza con «t» seguida de mayúscula: taparía un tiempo de la voz.
- Las etiquetas de un turno van por encima de las piezas o entre los grupos, nunca debajo, porque ahí va el inglés.

Sonidos nuevos en `motor/mix.py`: `lluvia`, `trueno` y `gota`.

**Lecciones del Reto 12 en Película 3D (17–18 dic-2026; ejemplos en `ejemplos/reto12-3d`)**
- `videos/NN/caja` debe existir durante el primer render, porque la portada viva la dibuja: si falta, los procesos se caen. Se copia la de otro video y `motor/avance.py --rehacer` la rehace.
- En `fusiona`, cada pieza con un solo material: los arreglos de materiales dentro de un grupo fusionado salen invisibles.
- Con la cámara mirando hacia +z, la derecha de la pantalla es −x: los objetos que se leen de izquierda a derecha se ordenan al revés.
- Para la portada viva se escogen momentos legibles: un plano casi blanco (una pizarra) se pierde en el papel recortado.
- Los efectos solo con nombres de `motor/sonido/efectos.py` o del banco (`footsteps_gravel`, `boing_1`, …); `final.sh` se detiene con un nombre que no existe.

**Lecciones del Reto 9 (8–9 dic-2026; ejemplos en `ejemplos/reto9`)**
- Todo `pool(...)` o `suave(...)` se registra con `POOLS.push(...)`. Si no, nunca se reinicia y queda quieto o no aparece (chispas, abejas y llovizna se perdieron así en algunos videos).
- Nombres que ya existen y no se repiten: `ST` (escenario del motor), `hash`, `palabra`, `congelar`; `flecha` y `cota` (zon2); `hT`, `MET`, `PLA`, `RJ`, `NEG`, `GRI`, `VID`, `AMA`, `BLA`, `MAO` (tren3d). Dentro de la película una sombra no da error de sintaxis, pero cambia lo que se dibuja.
- `cabeza` va dentro de `ropa`. El clip `empujar` no avanza: se mueve al personaje con interpolación propia. Un niño lleva `p._e0 = .72`.
- Las etiquetas de la película van con `EP(...)` (coordenadas del set) o con `etiq().pon(...)` en coordenadas del mundo (`W(x, y, z)`); con coordenadas del set en `etiq` no se ven.
- La franja de desvanecido de arriba de la película se come las cabezas: las caras van a media altura. Cámaras nunca dentro de paredes, escalones o público.
- Utilería grande junto a la acción (tubos, postes, techos, tableros) se cruza en los planos: mejor mover el set que torcer cada plano. Los letreros solo de frente; los de lado quedan cortados en el borde.
- En la zona de arriba, un grupo dentro de otro necesita `esc(hijo, 1)`; si no, queda en (0, 0). En las verificaciones de datos, `reduce` siempre con valor inicial.
- Whisper puede adelantarse 0,4–0,7 s; la pausa real se mide con `ffmpeg … silencedetect=n=-35dB:d=0.25`.
- Poppins no trae los subíndices ₁ ₂: en el svg se cambian por `tspan` pequeños (ver `subT` en `ejemplos/reto9/10/partes/d.js`); en HTML, `<sub>`.

Sonidos nuevos en `motor/sonido/efectos.py`: ambientes `lluvia` y `aguacero`; sucesos `tren`, `chirrido`, `chispa`, `zumbido`, `desliza`, `cinta`, `grano`, `motor`, `trueno` y `gota`. `motor/sonido/hoja.py` arma `sonido.json` escribiendo poco.


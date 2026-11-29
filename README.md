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
| `ejemplos/reto2/` | Los 10 videos del Reto AlexRMate N.° 2 (28-nov-2026), probados: termómetro y día-noche, carrera que ordena datos, pilas de paquetes, prisma isométrico, tabla con cocientes, bloques de 10 %, plano cartesiano + piso isométrico, triángulo rectángulo y faro, barras que se nivelan (promedio), gráfica por tramos con globo |
| `videos/` | Trabajo de cada lote (no se sube: frames, audios y MP4 están en `.gitignore`) |

## Ayudantes de `engine.js` para escribir menos

- Tiempos: `frase(i)`, `palabra('sesenta', desde)`, `secuencia(['diez','treinta'], desde)`, `congelar(tP0, tP1)`.
- Zona de arriba: `strip(Z, html, x, y, tamaño, clase)` + `pc(el, entra, sale)`, `chip(Z, 'PASO 1 · …', a, b, color)`, `buildOptions({...})`, `razones(Z, [[texto, a, b]])`, `counter(...)`, `ring(...)`, `miniGrid(...)`.
- Película: `makePerson`, `walker`, `makeInforme`, `makeBurbuja`, `makeDuda`, `makeConfeti`.
- Armado: `boot(VIDEO)`, `buildStage(fondoCss)`, `pauseCard(ST, tP0, tP1)`, `finish({EN, tOut, tema, portada})`.

## Reglas que el motor ya cumple
1080×1920, 30 fps; portada 5 s sin encabezado ni subtítulos (tiras: SABER 11, MATEMÁTICAS, tema, historieta, gancho, PREGUNTA NN); español en una línea en y 961 y en inglés a 60 px del borde; últimos segundos con «Sigue el enlace para adquirir material de estudio Saber 11 de Matemáticas»; textura de papel de lija; solo el MP4 con audio.

## Trampas ya resueltas
- `fit()` se repite tras cargar fuentes (`refitAll()` en `finish`): sin eso, los textos largos se salían por los bordes.
- La película se congela en la pausa con `congelar()`; después sigue con el tiempo real (no desplazar los tiempos).
- Mostrar `?` en un resultado hasta que la voz lo dice (no un valor intermedio).
- Emojis en tiras cambian el ancho: evitarlos en tiras largas.

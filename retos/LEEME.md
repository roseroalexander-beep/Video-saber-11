# retos · Generador de los Retos AlexRMate (dic-2026)

Arma las tres piezas de un reto: **Reto** (PDF carta, 12 páginas), **Explicación** (PDF 9:16, 52 páginas) y **Clase** (PPTX). Las ilustraciones salen del mismo motor 3D de las películas (`motor3d/`), con el vestuario de cada contexto.

> **Qué no está aquí, a propósito.** Este repositorio es público y los retos se venden: las preguntas, las claves, las gráficas resueltas y la clase de cada reto (`datos.py`, `verificar.py`, `graficas.py`, `clase.py` y sus escenas) **no se suben**. Viven en el ZIP `Codigo-Reto-NN.zip` que guarda Alex. Para un reto nuevo se parte del ZIP del último.

## Empezar un reto
```bash
bash motor3d/setup3d.sh                      # una vez por chat
bash retos/nuevo_reto.sh 11 ../reto11        # copia el generador y enlaza el motor
cd ../reto11/codigo && python3 render_escenas3d.py 1 --previa   # prueba con la escena de muestra
```

## Orden de trabajo (dentro de `codigo/`)
| Paso | Archivo | Qué debe decir |
|---|---|---|
| 1 | `datos.py` + `verificar.py` (del reto) | `OK 10 preguntas, 40 opciones, claves …`: cada opción sale de un modelo de error |
| 2 | `graficas.py` (del reto) | figura neutra, figura resuelta y viñeta de cada error |
| 3 | `render_escenas3d.py [n…] [--previa]` | `build/jpg/eNNa.jpg` y `eNNb.jpg` (2400 × 960) |
| 4 | `pdfs.py` | «desbordes 0» en los dos PDF |
| 5 | `auditoria_icfes.py` | FALLAS 0 |
| 6 | `clase.py` (del reto) + `build_ppt.js` | validación sin errores |
| 7 | `coherencia.py` | mismas claves en las 3 piezas y los 30 QR leídos |
| 8 | `hojas.py archivo.pdf dpi columnas salida.jpg páginas…` | hoja de contacto para revisar página por página (las páginas empiezan en 0) |

## Escenas 3D
- `kit_escenas3d.js`: cámara, materiales, texto en carteles, personajes (`posa`, `mano`), globo, placa y rótulos.
- `accesorios3d.js`: animales (pingüino, nutria, león marino, raya, tortuga, peces, rana, perro, oveja), plantas (palma, maíz, matas, algas), corales, telas, madejas, frascos, matraces, ventana, balón, casa de techo verde.
- Cada escena es `ESC[n] = async (m, k) => { … }`: `m = 0` es el momento del Reto (no revela la respuesta) y `m = 1` el de la Explicación (reacción y globo).
- Cada personaje sale de una **ficha de vestuario**: quién es, oficio, lugar, clima y hora → receta de `VESTUARIO3D` (ver `motor3d/LEEME.md`).
- Nada cortado por el borde: personajes de cuerpo entero o detrás de un mueble completo.
- Los números del dibujo (cuántos animales, distancias, relojes) se toman de la pregunta.

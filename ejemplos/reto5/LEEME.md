# Reto AlexRMate N.° 05 · 10 videos en Película 3D (6 y 7-dic-2026)

Cada carpeta trae `video.js` (código completo del video) y `rodaje.md` (guion interno de la película: premisa con reloj, reparto, escala exacta y planos). No hay audios, `data.js`, fotogramas ni MP4.

**Antes de copiar (regla de Alex del 7-dic-2026):** en estos 10 videos la película de abajo repite la gráfica, los números o las opciones que están arriba. **Eso ya no se hace.** Arriba va el proceso matemático; abajo, la película del contexto; y nunca muestran la misma información en el mismo cuadro.

- De aquí se copian las **técnicas**: sets, cámara, luz, actuación, instancias y tarjetas de arriba. El reparto de pantalla no se copia.
- Las escenas que demuestran una cuenta con cantidades exactas (1 bloque = 1 minuto, 1 vidrio = 1 %, 1 persona = 20 pasajeros) sirven solo **por turnos**: en uno o dos momentos del video, de 3 a 6 s, mientras la zona de arriba se despeja.
- Durante los datos, las opciones, los pasos y los descartes, abajo sigue la historia: los personajes actúan, el problema avanza y el reloj corre.

## Cuál copiar según la pregunta
| N.° | Tema | Historia | Sirve de modelo para |
|---|---|---|---|
| 01 | Porcentajes | Cable aéreo en La Paz | Gráfica de barras con eje engañoso, público instanciado, cabinas |
| 02 | Operaciones y costos | Horno de Ráquira | Problemas de plata: barras de dinero, columnas de monedas, tabla de datos |
| 03 | Funciones lineales | Sonda en el golfo de Urabá | Plano cartesiano, pendiente por tramos, opciones de texto largo, mar y barco |
| 04 | Proporcionalidad | Velas en Popayán | Tablas y razones, cubos que se reparten |
| 05 | Funciones lineales | Camioneta en Buesaco | Recorridos, opciones que son gráficas, carretera de montaña |
| 06 | Probabilidad | Insectos del museo | Conteo de 60 piezas, espacio muestral reducido, fracciones |
| 07 | Conteo | Luces del festival en Quibdó | Todas las secuencias generadas por código, concierto de noche, consola |
| 08 | Razones trigonométricas | Palma del Cocora | Medidas en metros reales, ángulos, teodolito, niebla |
| 09 | Semejanza y escalas | Vitrales de Barichara | Porcentajes sucesivos (20 × 5), escala, redondeo hacia arriba |
| 10 | Promedio, mediana y moda | Audiolibros en Buenos Aires | Media ponderada: 22 columnas que se nivelan y balancín |

## Cómo se trabaja por partes (`motor3d/ayudas/`)
Cada video se escribe en cuatro partes dentro de `videos/NN/partes/`: `a.js` (cabecera, subtítulos, inglés, datos comprobados y tiempos de la voz), `b.js` (sets), `c.js` (reparto, actuación, cámara y `dibujar`) y `d.js` (zona de arriba, sonido y `finish`).

| Archivo | Para qué |
|---|---|
| `com3d.js` | Ayudas de la película: `G, en, B, Cy, TXT, cartel, letra, pill, etiq, une, mv, pool`. Se inserta en la marca `//@COM3D` |
| `comz.js` | Ayudas de la zona de arriba: `tira, sv, tx, rs, grupo, esc, carta, oH`. Se inserta en la marca `//@COMZ` |
| `junta.sh NN` | Une las partes en `video.js` y comprueba la sintaxis |
| `ver.sh NN hoja.jpg columnas ancho t1 t2 …` | Hoja de contacto con los cuadros pedidos |
| `par.py` | Parches que avisan si el texto viejo no aparece exactamente una vez |
| `huecos.py ts.json audio.wav` | Segmentos de voz y silencios de 80 ms o más |

## Lecciones por video
> Las lecciones que hablan de mover la película «a la vez que la gráfica de arriba» o de hacer los descartes con las mismas piezas quedaron reemplazadas por la regla de pantalla del 7-dic-2026.

### Lecciones (01 · cable aéreo)
- La película debe **demostrar** la matemática con cantidades exactas (1 persona = 20 pasajeros; nubes a 11 m = eje en 1.100) y moverse a la vez que la gráfica de arriba. Es lo que mejor quedó.
- Zona útil de la película: y 130 a 740 del lienzo de 945 (arriba desvanecido, abajo inglés, a veces en dos renglones). Objeto importante nunca debajo del inglés.
- Fondos: fotografiar la escena exterior (`foto()`), desenfocar y velar; usarla de telón en los demás sets (`fondoP`). Ocultar letreros en la foto.
- Pantallas y papeles: `color '#8f8f8f'` + `emissiveIntensity ≤ .3`; si no, el bloom los quema.
- La mano llega a ≈ 0,6 m del hombro: botones y palancas a esa distancia del personaje (z ≈ −1,1 si está en z = −1,62).
- Etiquetas `etiq().pon(texto, x, y, z, color, k, escala)`: la letra se ajusta sola al ancho.
- Planos generales de un paisaje: engrosar lo delgado (cable, cabinas ×1,9) con `FO.gr`.
- `extrude` con bisel sobresale 0,06: lo que va pegado a la cara se separa 0,05 más.
- Personajes: 2 por video bastan; que hagan algo con las manos en cada plano (oprimir, señalar, poner, bajar una palanca).

### Lecciones (02 · jarrones)
- `//@COM3D` y `//@COMZ` (ver `motor3d/ayudas/`) ahorran mucho: `02` es el mejor modelo para problemas de plata (columnas de monedas y discos a escala, `plata()` de barras arriba, tabla de datos con filas tenues que se encienden, opciones 2 × 2 con `OX`).
- Saturación `sat ≈ .96` en escenas cálidas: con 1.15 todo se vuelve naranja. Suelos y muros en tono piedra para que el objeto protagonista resalte.
- PointLight a menos de 1 m de un personaje lo quema: ponerla detrás de la cámara o a > 1,8 m.
- Personaje de espaldas a +z (ry = π): su derecha es +x. Revisar `Right` y `Left`.
- Contadores: redondear a múltiplos del precio para que nunca salgan cifras raras.
- Una cuadrícula ancha (20 × 12) se ve mejor en picado (y ≈ 7,5, z ≈ 7) que a ras.
- Contornos punteados con nombre tenue llenan la tarjeta mientras llega el dato (evita tarjetas vacías).
- Un personaje no debe entrar a medias por el borde en un retroceso: mejor corte.

### Lecciones (03 · sonda)
- `03` es el modelo para **gráficas cartesianas** (`graf()` con ejes del reto, `escal()` triángulo de avance y subida con escalones por unidad), **opciones de texto largo** (gráfica pequeña + 4 renglones de 99 px con letra de 35 px que se encienden con la voz) y para **mar, barco, lluvia y fondo marino**.
- Mar: malla con vértices más densos cerca del centro y color por vértice (cresta, mancha del río). Balanceo: en planos de cubierta el barco está quieto y rueda la cámara (`rotateZ`), así las manos siguen llegando a los objetos.
- `tira()` ya lleva `zIndex 4`: las escenas y tarjetas pueden empezar en y ≈ 190–210 sin tapar las tiras.
- Lluvia: saltar las gotas a menos de 2,4 m de la cámara.
- Colores por instancia: escoger tonos muy saturados y oscuros (#ff5f00, #0079a0), porque la luz los aclara.
- Un objeto del decorado que queda cortado en un plano (monitor, personaje de fondo) se oculta solo en ese plano.
- Personajes a los lados de una pantalla: x ≈ ±(media pantalla + 0,25), z 1,6 m delante, cámara a ≥ 4,7 m con fov 43.

### Lecciones (04 · velas)
- `04` es el modelo para **tablas de datos y razones** (tabla que se llena con la voz, `tabla(a, b, y, hh, vivo)`, filas con cociente, cubos de 1 unidad y cubo fijo que se corta en partes iguales).
- Los contadores de arriba, de la etiqueta y del aparato de la película salen de **una sola función** (`kW(t)`): así nunca muestran números distintos a la vez.
- Mesa de conteo: piezas grandes (molde 0,8 m, cubo 0,31 m), actores detrás sobre una tarima de 0,44 m y etiquetas **delante** de la mesa (z ≈ 1,15, y 0,1–0,6), nunca a la altura de las caras.
- Etiqueta en un plano cercano: escala ≈ 0,5–0,6; en el general, 0,74–0,9.
- Tarjetas que tardan en llenarse: poner las operaciones tenues (opacidad .2) desde el inicio.
- Portada: `P.foto` con cámara propia (PL después de `dibujar`) y sin etiquetas.
- Segunda tira: si tapa la primera fila de la tarjeta, reemplazar la primera tira en vez de sumar otra.

### Lecciones (05 · camioneta)
- `05` es el modelo para **recorridos** (carretera sobre terreno con `via(km)`, faroles por minuto, cintas por tramo con `setDrawRange`), **opciones que son gráficas** (`barO()` 2 × 2 con los ejes del reto y tablero 3D de barras) y cabina de vehículo.
- Cámara de seguimiento en vía curva: ponerla en otro punto de la misma vía (`via(km + 1)`), nunca prolongando la tangente (se mete en los arbustos).
- Vista del valle: exagerar camioneta, faroles y banderas (`gr: 2.2`), niebla de escena × .16 y bancos ≤ .16 de opacidad; si no, se lava.
- Bancos de niebla: opacidad según distancia a la cámara (`sm(9, 30, d)`).
- Piezas que pasan de acostadas a barra: caja [largo, alto, fondo] que gira 90° en z mientras cambia de tamaño; queda muy claro.
- Barras pegadas al tablero (fondo .46, casi tocándolo) para que la base coincida con el eje.

### Lecciones (06 · insectos)
- `06` es el modelo para **conteo y probabilidad**: 60 piezas en el mismo orden arriba (`los60`, `escS`, `marS`) y abajo (`IN`), con los que sobran volando a la vez; `fra()` fracción vertical en SVG, `fH()` fracción vertical en tiras; parejas con aro para simplificar; descartes = las mismas 60 con otro marco.
- Bandejas vistas desde arriba: cámara (±1, 7, 5,7), mira (0, 1,15, 0), fov 43; fondo de corcho (#b8935c), nunca crema (se quema). Etiquetas detrás de la bandeja (y 1,9, z −2,35), escala 1–1,15.
- Geometría reflejada con `scale(-1,1,1)`: corregir las normales o un lado sale negro.
- Color por vértice (`vertexColors`) × color por instancia: cuerpo de color y patas oscuras en una sola malla.
- Objetos que vuelan: inclinarlos hacia la cámara (rx ≈ .95) para que se vean las alas.
- Día soleado con fachada clara: sol ≤ 2,3, relleno .45, env .5 y muro #f0dfb6.
- `mirarA` hacia arriba: objetivo a y ≤ 2,7 y z ≥ 5; más alto, la cabeza da la espalda.

### Lecciones (07 · luces del festival)
- `07` es el modelo para **conteo con casos reales** (se generan las 360 secuencias por código, se validan y se muestran todas: `SEC`, muro LED de 5 paneles de 72 en `muro(t)`, `pan72`/`bloques()` arriba), para **conciertos de noche** (tarima, reflectores con haz `REF[i].pon(k, x, y, z, r)`, público de 300 con `PUB`, guirnaldas, confeti) y para **cabina con consola, portátil y palanca**.
- `Object.assign(FO, OFF0)` solo borra las banderas que están en OFF0: toda bandera nueva (`solo`, `atras`, `ped`) va en OFF0 con 0, o se queda pegada en el plano siguiente.
- De noche: suelo y tarima en violeta medio (#5a54a8) más una luz fija de escena (`L3` 26), telón detrás de los objetos, y cara del personaje 2.6 con luz blanca delante. Colores de cubos muy puros (#0036ff, #7a10e8) con emisión ≤ .5.
- Pantalla de fondo con texto: bajarla a .4 cuando lo importante está delante, y sin texto en los planos donde el borde la corta.
- Fotosensibilidad: fundidos ≥ .4 s, nada de alternar rojo y azul. Comprobación con ffmpeg + numpy (cambio de luminancia > 10 % en > 25 % del área): solo aparecieron los cortes de plano.
- Tiempos de enumeraciones: buscar los huecos de silencio del wav (RMS de 20 ms) para separar «cinco, cuatro y tres».

### Lecciones (08 · palma)
- `08` es el modelo para **trigonometría y medidas en metros reales**: `trig(v, E, xp, yg)` figura a escala arriba; abajo visuales `VA/VM.pon(k, r, h, x0)`, arcos `AA.pon(x, grados, r, k)`, triángulos traslúcidos, `regla(x, y0, L, c1, c2, w, z)` de piezas de 1 m y `cinta(x0, n, k, c1, c2, fila)` de láminas de 1 m. Teodolito (`teod`), palma de cera (`copa`, `gHoj`), niebla por altura (`KF`, `FH`), vacas y retícula (`RET`).
- Cotas en un plano general: dibujarlas debajo del suelo en el mismo plano z, con `depthTest: false` (si van más cerca de la cámara, dejan de coincidir con los objetos).
- Escena de ≈ 60 m de ancho: cámara a 61 m, fov 43, etiquetas EH con escala 3,9 y EG con 5–8.
- Cielo blanco de niebla + bloom lava la mitad de arriba: cielo azul en los planos de medida, niebla lejana baja (opacidad .3) y bloom ≤ .12.
- **Ojo con los nombres:** dentro de `armado`, una variable `tC`, `tA`… tapa los tiempos de la voz (salió un plano vacío). Usar `tcol` para colores temporales.
- √3 en SVG: `raiz(par, x, y, z, n, color)`; fracción: `fra()`.

### Lecciones (09 · vitrales)
- `09` es el modelo para **porcentajes sucesivos y escalas**: 100 piezas en 20 × 5 (`rej()` arriba, `mesa(t)` abajo): cada descuento es un rectángulo exacto (15 % = 3 columnas, 80 % del resto = 4 de 5 filas). Recta numérica para redondear hacia arriba, pilas de láminas de 0,1 (`laminas`), plano que crece × 40 hasta la ventana, interior de piedra con haces de vitral (`HAZ` prisma + mancha en el piso).
- Actores detrás de una mesa gigante: `pon()` los escala × 1,55 en ese set; si no, se ven diminutos.
- Cámara a centímetros de un papel: `near` .02 y `enMano` .04.
- Hace de luz de color delante de un panel: bajarlos a .22 en los planos cercanos (ensucian los colores).
- Operación en una fila dentro de la tarjeta (1040 px): números de 86 px en x 150, 298, 418, 552 y resultado en 790.
- `motor3d/ayudas/huecos.py` imprime los segmentos y los silencios ≥ 80 ms del audio.

### Lecciones (10 · audiolibros)
- `10` es el modelo para **media ponderada y nivelar**: 22 columnas de bloques de 1 minuto (`columnas(t)` abajo, `cols()` arriba con una raya por minuto). La media es nivelar: los 50 bloques por encima de 21 vuelan a las columnas bajas y los 14 que sobran se reparten (`SOB`). Balancín (`balancin(t)`) con el apoyo en la media.
- Barba rubia + pelo corto rubio tapan toda la cara: con pelo rubio, sin barba.
- Un set de gráfica gigante necesita actores a los lados (x ±4,4, escala × 1,28) y al menos tres encuadres: general (`col`), lado derecho (`der`) y lado izquierdo (`izq`). Un solo encuadre se ve estático.
- Un actor fuera de cuadro pero pegado a la cámara asoma el pelo: no ponerlo en ese plano.
- Letreros cortos (18, 26, 216) en etiquetas estrechas `etiq(1.5, .8)`; textos de más de 14 letras en una ancha `etiq(6.4, .95)`.
- Pantalla que cambia con la voz dentro de la cámara lenta: comparar con `mtime(tRec)`, no con `tRec`.
- Enlazar dos movimientos de cámara: el segundo empieza con la posición, la mira y el fov exactos con que termina el primero.

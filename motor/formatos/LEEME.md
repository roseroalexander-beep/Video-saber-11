# Formatos de animación (Lemo-Opuscar), desde el Reto 12 (16-dic-2026)

Cada video escoge un formato para la película de abajo y otro para la matemática de arriba. Cada carpeta es el adaptador de un formato al motor: se carga en `index.html` después de `engine.js` y vive en su propio objeto, así que no choca con nada.

| Carpeta | Objeto | Para | Qué trae |
|---|---|---|---|
| `watercolor/acuarela.js` | `AQ` | película | papel de algodón, pincel con blanco seco, aguadas, lluvia y salpicaduras pintadas, niebla que borra, barrido de pincel entre planos, notas a mano, cámara con profundidad y personas pintadas con contorno de tinta cerrado, dos tonos de luz y pigmento |
| `midcentury-toon/toon50.js` | `T5` | película | Caricatura años 50: planos de color con banda de piso y horizonte con cortes, forma con cel corrido y tinta cerrada, sombra plana, chispas atómicas, estallidos con letrero, rayos de sol, medallones, llamadas redondas con línea guía, iris, cortina de color y viñeta roja del error. Personas: `AQ.persona` con `AQ.modo = 'cel'` (por eso se carga después de acuarela.js) |
| `pictogram-motion/pictos.js` | `PG` | matemática | Pictogramas: patrón de cuadrícula en cinco tonos pastel de un color con filas que se deslizan, lingote, campana y figura hechos de cápsulas y discos, títulos gruesos que suben de una máscara (Poppins Black), texto mono de esquina, marcador de avance y cifra que rueda hasta su valor |
| `isometric-picture-book/iso.js` | `ISO` | película | Gente isométrica: mundo en metros con ángulo fijo de 30° (la cámara solo se traslada y acerca), cajas y cilindros planos en tres tonos sin contorno ordenados por su huella, dibujo sobre el piso o las paredes en metros, palabras con serifa (Newsreader) pintadas en el piso letra por letra y en cualquier rumbo, personas de espaldas con pelo, ropa en dos tonos, brazos que celebran y piernas que caminan, público sentado que hace la ola, reflectores de noche y cielo en degradé |
| `blueprint/plano.js` | `BP` | matemática | Plano azul: hoja de cianotipo con vetas, fibras y pliegue (se pinta una vez), trazos blancos con punta encendida en orden de dibujante, cuatro grosores y líneas de eje, oculta y fantasma, letra de dibujante (Architects Daughter) que se escribe, raíz y flecha dibujadas a mano, cotas con flechas, globos numerados, rayado, proyección oblicua, cajetín y sello rojo del veredicto. Va bien de noche |
| `dataviz/datos.js` | `DV` | matemática | lienzo en la zona de arriba, trazo de lápiz con grano, lápiz rojo y azul, puntos que caen con onda, letra a mano que se escribe, llaves, aros abiertos y rejilla de puntos |

El código adaptado de los demos de Lemo-Opuscar es MIT y lleva el aviso de licencia en cada archivo. Las guías (`STYLE.md`) se leen en el repositorio de Lemo-Opuscar; aquí no se copian. Ejemplos completos: `ejemplos/reto12/01` (Acuarela + Datos en movimiento) `ejemplos/reto12/02` (Caricatura años 50 + Pictogramas) y `ejemplos/reto12/03` (Gente isométrica + Plano azul).

Personas: `AQ.persona` acepta `bigote` (color) además de peinado, ropa, edad y ánimo.

Fuentes: Caveat, IBM Plex Mono, Poppins Black, Alfa Slab One, Newsreader y Architects Daughter (OFL) las baja `motor/setup.sh`; en el `index.html` del video van sus `@font-face` y los `<script>` de los dos adaptadores.

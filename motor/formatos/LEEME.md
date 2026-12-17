# Formatos de animación (Lemo-Opuscar), desde el Reto 12 (16-dic-2026)

Cada video escoge un formato para la película de abajo y otro para la matemática de arriba. Cada carpeta es el adaptador de un formato al motor: se carga en `index.html` después de `engine.js` y vive en su propio objeto, así que no choca con nada.

| Carpeta | Objeto | Para | Qué trae |
|---|---|---|---|
| `watercolor/acuarela.js` | `AQ` | película | papel de algodón, pincel con blanco seco, aguadas, lluvia y salpicaduras pintadas, niebla que borra, barrido de pincel entre planos, notas a mano, cámara con profundidad y personas pintadas con contorno de tinta cerrado, dos tonos de luz y pigmento |
| `dataviz/datos.js` | `DV` | matemática | lienzo en la zona de arriba, trazo de lápiz con grano, lápiz rojo y azul, puntos que caen con onda, letra a mano que se escribe, llaves, aros abiertos y rejilla de puntos |

El código adaptado de los demos de Lemo-Opuscar es MIT y lleva el aviso de licencia en cada archivo. Las guías (`STYLE.md`) se leen en el repositorio de Lemo-Opuscar; aquí no se copian. Ejemplo completo: `ejemplos/reto12/01` (Acuarela + Datos en movimiento).

Fuentes: Caveat e IBM Plex Mono (OFL) las baja `motor/setup.sh`; en el `index.html` del video van sus `@font-face` y los `<script>` de los dos adaptadores.

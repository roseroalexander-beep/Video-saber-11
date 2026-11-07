# Reglas fijas de los videos AlexRMate

Estas reglas valen para todos los videos que se hagan con esta plantilla.

## Reglas de Alex
1. **Duración máxima: 3 minutos** (objetivo 2:40–2:50).
2. **Formato 2:3 vertical: 1080×1620 px, 30 fps.**
3. **Poco diálogo entre personajes y más contenido matemático en pantalla**, siempre con su contexto real (una situación cotidiana, en pesos colombianos).
4. **Guion de audio en texto corrido**, sin tablas ni tiempos, que trate del contenido del video y **abra con un gancho llamativo** (en la Misión 2: «¿Cuánto cuesta cada sushi?»).
5. **Voz de narración lo más natural posible.** La voz sintética usada antes le pareció artificial: en cada video hay que intentar mejorarla (ver «Mejorar la voz» en el README) y avisar honestamente si sigue sonando sintética.
6. **Entrega final: solo el MP4 con audio, uno por video.** Sin versión muda ni otros formatos.

## Reglas de estilo y de calidad (de la Misión 2)
- Cierre con el logo ALEXRMATE y la frase «Las matemáticas permiten descubrir lo que no conocemos.»
- Código de color fijo de la matemática: x #6EA8FF · y #FF5FA2 · términos independientes #FFD447 · diagonal principal #20D6D2 · diagonal secundaria #B68CFF · resultados #FFFDF5 con brillo dorado.
- Los personajes (Haru, Mika, Sensei Aoki) nunca tapan las ecuaciones ni se ponen debajo de ellas.
- Subtítulos sincronizados con la voz.
- Antes de renderizar, la matemática se valida en el navegador (`validar.js`); antes de entregar se recalcula aparte (`herramientas/qc.py`).
- Se revisan fotogramas clave del MP4 final, la duración y que exista pista de audio. **El audio no se puede escuchar en la sesión de producción: lo revisa Alex.**

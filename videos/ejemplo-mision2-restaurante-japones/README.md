# Ejemplo: Misión 2 · El restaurante japonés (Regla de Cramer 2×2)

Contenido del video que sirvió de modelo. Cada archivo y para qué sirve:

| Archivo | Qué contiene |
|---|---|
| `datos.json` | Datos de la misión: portada, sistema de ecuaciones, resultados esperados, cortes entre escenas, orden de escenas, velocidad de la voz. |
| `frases.py` | Narración frase por frase (id, texto para la voz con ortografía fonética, subtítulo, pausa). Es la entrada de la voz. |
| `guion.md` | Guion legible en texto corrido (se genera con `herramientas/frases_a_guion.py`). |
| `validar.js` | Comprobación matemática que corre en el navegador antes de renderizar. |
| `escenas/01_portada.js` | Portada: título, callejón lluvioso, Haru y Mika bajo el paraguas. |
| `escenas/02_restaurante.js` | Fondo del restaurante, mostrador, bandejas, cuentas y banderitas de precio. |
| `escenas/03_contexto.js` | Historia en el restaurante (pedido, cuentas, carta mojada). |
| `escenas/04_pizarra.js` | Pizarra: sistema, tabla, determinantes D, Dx, Dy, resultados y comprobación. |
| `escenas/05_cierre.js` | Vuelta al restaurante, IDEA CLAVE, postre y logo final. |

# Movimientos de personas reales
Película de 24 s (1080 × 945) con la familia de `humano/ejemplo_edades.json`, movida con captura de personas reales (`fuente/andar3d.js`).

```bash
python3 motor3d/humano/humano.py motor3d/humano/ejemplo_edades.json ejemplos/movimientos-reales/personas.js
```
Después se abre `index.html` y se llama `seek(t)`.

| Segundos | Plano | Para qué sirve de modelo |
|---|---|---|
| 0–5 | los cinco caminan | un clip distinto por persona, misma velocidad, fases distintas y miradas que se cruzan |
| 5–10,5 | Luna y Rosa de medio lado | cámara que acompaña; se ven los pasos, las manos y la cola de caballo |
| 10,5–17 | Sara explica y Andrés escucha | `quieto` con gestos de las manos, y quien escucha cambia el peso |
| 17–24 | la paloma | `manosCintura`, `reloj` para que la risa empiece a tiempo, y risa de cuerpo entero |

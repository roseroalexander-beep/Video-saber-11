# Cinco edades y un chiste
Película de 26,4 s (1080 × 945) con Luna (8), Mateo (15), Sara (24), Andrés (46) y Rosa (70).

```bash
python3 motor3d/humano/humano.py motor3d/humano/ejemplo_edades.json ejemplos/edades-humor/personas.js
```
Después se abre `index.html` y se llama `seek(t)`.

| Segundos | Plano | Para qué sirve de modelo |
|---|---|---|
| 0–5 | los cinco caminan por el parque | grupo que camina al mismo paso, cada uno a su edad |
| 5–14,6 | un retrato de 2,4 s por persona | `retrato(nombre, a, b, {…})`: dos emociones, un parpadeo y un cambio de mirada |
| 14,6–19,8 | Andrés posa de galán y una paloma se le para en la cabeza | el chiste: preparación, accidente, silencio y mirada a la cámara |
| 19,8–23 | Luna y Rosa se ríen | reacción: de la sorpresa a la risa, y se buscan con la mirada |
| 23–26,4 | siguen caminando, con la paloma puesta | remate |

En la música, la escena del silencio va con `capas: []` y `vacios`, y la reacción con la emoción `humor`.

# Video-saber-11
Preguntas en contexto para Saber 11, matemáticas.

---

# Plantilla de producción de videos AlexRMate

Estilo **«Kamishibai Graphite»**: títeres de papel animados con código, dibujo a grafito y acuarela, matemáticas con KaTeX, narración y música, en video vertical 2:3 (1080×1620, 30 fps, máximo 3 minutos). El video modelo es la **Misión 2 · El restaurante japonés** (Regla de Cramer 2×2).

## Estructura

```
plantilla/                    EL MOLDE (no cambia entre videos)
  reglas.md                   reglas fijas de Alex
  motor/                      motor de escenas, estilos, personajes (rig), fondos, subtítulos, fuentes, texturas, KaTeX
  audio/                      voz (gen_voice.py) y mezcla de audio (mix.py)
videos/
  ejemplo-mision2-restaurante-japones/   EL CONTENIDO de un video (guion, datos, escenas, validación)
herramientas/                 scripts: crear_video.py (todo el proceso), render.py, qc.py, etc.
```

Molde = lo que se reutiliza. Contenido = lo que cambia en cada video (guion y datos de la misión).

## Qué instalar (una vez)

- Python 3 con: `pip install numpy scipy soundfile pillow playwright kokoro-onnx`
- Google Chrome en `/usr/bin/google-chrome` (el render lo usa con Playwright)
- `ffmpeg` y `ffprobe`

## Archivos pesados que NO se suben a GitHub

| Archivo | Tamaño | De dónde obtenerlo |
|---|---|---|
| `kokoro-v1.0.onnx` (modelo de voz) | ~326 MB | https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx |
| `voices-v1.0.bin` (voces) | ~28 MB | https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin |

Guárdalos en una carpeta `modelos/` en la raíz del repositorio (ya está en `.gitignore`) o indica otra con `--modelos`. Los archivos con los que se comprobó esta plantilla tienen estas huellas SHA-256: `kokoro-v1.0.onnx` = `7d5df8ec…3636a6c5`, `voices-v1.0.bin` = `bca610b8…1fbf7d`.
Tampoco se suben los resultados intermedios (`_trabajo/`: fotogramas, wav, MP4), que se pueden regenerar.

## Cómo crear un video nuevo

1. **Copia el ejemplo:** `cp -r videos/ejemplo-mision2-restaurante-japones videos/mision3-<nombre>`
2. **Escribe el guion** en `videos/mision3-<nombre>/frases.py`: una lista de frases `(id, texto para la voz, subtítulo, pausa)`. Abre con un gancho, poco diálogo, más matemáticas. Máximo 3 minutos.
3. **Cambia los datos** en `datos.json`: título y portada, el sistema de ecuaciones, los resultados esperados (`esperado`, `intermedios`, `visibles_extra`), los `cortes` entre escenas (pares de ids de frases: la escena cambia entre ellas) y la lista `escenas`.
4. **Adapta las escenas** de `escenas/*.js` al nuevo contexto: personajes, fondo, objetos y las fórmulas de la pizarra (`04_pizarra.js`) y del cierre (`05_cierre.js`).
5. **Genera el video:**
   ```
   python3 herramientas/crear_video.py videos/mision3-<nombre> --modelos modelos
   ```
   Resultado: `_trabajo/mision3-<nombre>/salida/mision3-<nombre>.mp4`. Las etapas se pueden correr por separado con `--etapa voz|preparar|sfx|mezcla|fotogramas|mp4|qc`; con `--muestra 30` solo renderiza 1 de cada 30 fotogramas (prueba rápida). Para ver un instante: `python3 herramientas/muestra.py _trabajo/<video>/web salida 12.5 40`.
6. **Revisa** el reporte de `qc` (duración, formato, audio, matemáticas) y **escucha el audio**. Entrega solo el MP4.

> **Límite honesto:** la plantilla todavía NO está totalmente guiada por datos. `datos.json` controla la portada, la validación matemática, los cortes y la voz, pero los textos y fórmulas de las escenas 3–5 y de los personajes viven dentro de los `.js` de `escenas/`. Una misión nueva exige editarlos.

## Mejorar la voz
La voz usa Kokoro-ONNX (voz `em_alex`, velocidad 0,95; `datos.json > voz`). Es sintética y a Alex le pareció artificial. Opciones: probar otra voz (`VOZ=<nombre> python3 herramientas/crear_video.py …`; ver la lista de voces de Kokoro), ajustar velocidad y pausas, o reemplazar la narración por una grabación real. Cualquier cambio de voz debe revisarse a oído.

## Créditos y licencias
Kokoro-ONNX (MIT) y el modelo Kokoro (Apache 2.0); KaTeX (MIT); fuentes Orbitron, Poppins e Inter (SIL Open Font License).

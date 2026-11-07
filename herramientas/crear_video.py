#!/usr/bin/env python3
"""Genera un video AlexRMate a partir del molde (plantilla/) + el contenido de un video (videos/<nombre>/).

Uso:
  python3 herramientas/crear_video.py videos/<nombre> [--etapa todo|voz|preparar|sfx|mezcla|fotogramas|mp4|qc]
                                       [--modelos CARPETA_KOKORO] [--trabajadores 2] [--muestra N]

Etapas (en este orden):
  voz         narración con Kokoro-ONNX -> timing.js (tiempos de cada frase) + voice_track.wav
  preparar    ensambla el sitio web: motor + escenas del video + datos + tiempos
  sfx         abre el sitio, valida las matemáticas y exporta los efectos de sonido
  mezcla      voz + música + efectos -> mix.wav
  fotogramas  renderiza los JPEG con Chrome (2 procesos en paralelo)
  mp4         ffmpeg: fotogramas + audio -> MP4 final
  qc          control de calidad (ffprobe + recálculo independiente de las matemáticas)
Todo se escribe en _trabajo/<nombre>/ (no se sube a GitHub)."""
import argparse, json, math, os, shutil, subprocess, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
MOTOR = RAIZ / "plantilla" / "motor"
AUDIO = RAIZ / "plantilla" / "audio"
HERR = RAIZ / "herramientas"

def correr(cmd, cwd=None, env=None):
    print("$", " ".join(str(c) for c in cmd), flush=True)
    subprocess.run([str(c) for c in cmd], cwd=cwd, env=env, check=True)

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video"); ap.add_argument("--etapa", default="todo")
    ap.add_argument("--modelos", default=os.environ.get("KOKORO_DIR", str(RAIZ / "modelos")))
    ap.add_argument("--trabajadores", type=int, default=2)
    ap.add_argument("--muestra", type=int, default=1, help="renderiza solo cada N-ésimo fotograma (prueba rápida)")
    a = ap.parse_args()
    vdir = (RAIZ / a.video).resolve() if not Path(a.video).is_absolute() else Path(a.video)
    datos = json.load(open(vdir / "datos.json", encoding="utf-8"))
    nombre = vdir.name
    T = RAIZ / "_trabajo" / nombre
    A, WEB, FR, OUT = T / "audio", T / "web", T / "fotogramas", T / "salida"
    for d in (A, OUT): d.mkdir(parents=True, exist_ok=True)
    etapas = ["voz", "preparar", "sfx", "mezcla", "fotogramas", "mp4", "qc"] if a.etapa == "todo" else [a.etapa]

    for e in etapas:
        print(f"\n=== {e} ===", flush=True)
        if e == "voz":
            shutil.copy(vdir / "frases.py", A / "frases.py")
            env = dict(os.environ, KOKORO_DIR=a.modelos)
            correr([sys.executable, AUDIO / "gen_voice.py", datos["voz"]["velocidad"], datos["voz"]["escala_pausas"]], cwd=A, env=env)
        elif e == "preparar":
            if WEB.exists(): shutil.rmtree(WEB)
            shutil.copytree(MOTOR, WEB, ignore=shutil.ignore_patterns("gen_tex.py", "util_escenas.js", "index.html.bak"))
            shutil.copy(MOTOR / "index.html", WEB / "index.html")
            partes = [(MOTOR / "util_escenas.js").read_text(encoding="utf-8")]
            for f in datos["escenas"]: partes.append((vdir / "escenas" / f).read_text(encoding="utf-8"))
            (WEB / "scenes.js").write_text("\n".join(partes), encoding="utf-8")
            shutil.copy(vdir / "validar.js", WEB / "validar.js")
            shutil.copy(A / "timing.js", WEB / "timing.js")
            (WEB / "datos.js").write_text("window.DATOS=" + json.dumps(datos, ensure_ascii=False) + ";", encoding="utf-8")
            (WEB / "index.html").write_text((WEB / "index.html").read_text(encoding="utf-8").replace("<title>AlexRMate</title>", f"<title>{datos['titulo']}</title>"), encoding="utf-8")
            print("sitio listo en", WEB)
        elif e == "sfx":
            correr([sys.executable, HERR / "export_sfx.py", WEB, A / "sfx.json"])
        elif e == "mezcla":
            correr([sys.executable, AUDIO / "mix.py"], cwd=A)
        elif e == "fotogramas":
            dur = json.load(open(A / "sfx.json"))["dur"]; N = round(dur * 30)
            n = a.trabajadores; cortes = [round(N * i / n) for i in range(n + 1)]
            procs = [subprocess.Popen([sys.executable, str(HERR / "render.py"), str(cortes[i]), str(cortes[i + 1]), str(i), str(WEB), str(FR), str(a.muestra)]) for i in range(n)]
            if any(p.wait() != 0 for p in procs): sys.exit("falló el render")
            print("fotogramas:", len(list(FR.glob("f*.jpg"))), "de", N)
        elif e == "mp4":
            destino = OUT / f"{nombre}.mp4"
            correr(["ffmpeg", "-y", "-loglevel", "error", "-framerate", "30", "-i", FR / "f%05d.jpg", "-i", A / "mix.wav",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "26", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k",
                    "-shortest", "-movflags", "+faststart", destino])
            print("MP4:", destino)
        elif e == "qc":
            correr([sys.executable, HERR / "qc.py", vdir, OUT / f"{nombre}.mp4"])
        else:
            sys.exit("etapa desconocida: " + e)

if __name__ == "__main__":
    main()

"""Control de calidad de un MP4 AlexRMate.
Uso: python3 qc.py <carpeta_del_video> <archivo.mp4>
Comprueba: duración <= 180 s, 1080x1620, 30 fps, pista de audio, y recalcula las matemáticas (independiente del navegador).
NO puede escuchar el audio: la voz, la música y los efectos los debe revisar una persona."""
import json, subprocess, sys
from pathlib import Path
vdir=Path(sys.argv[1]); mp4=sys.argv[2]; fallos=[]
d=json.load(open(vdir/"datos.json",encoding="utf-8"))
s=d["sistema"]; D=s["a11"]*s["a22"]-s["a12"]*s["a21"]; Dx=s["b1"]*s["a22"]-s["a12"]*s["b2"]; Dy=s["a11"]*s["b2"]-s["b1"]*s["a21"]
x,y=Dx/D,Dy/D; got=dict(D=D,Dx=Dx,Dy=Dy,x=x,y=y)
for k,v in d["esperado"].items():
    if got[k]!=v: fallos.append(f"matemáticas: {k}={got[k]} (datos.json dice {v})")
if s["a11"]*x+s["a12"]*y!=s["b1"] or s["a21"]*x+s["a22"]*y!=s["b2"]: fallos.append("la solución no cumple las ecuaciones")
print("matemáticas recalculadas:",got)
info=json.loads(subprocess.run(["ffprobe","-v","error","-show_entries","format=duration:stream=codec_type,codec_name,width,height,r_frame_rate","-of","json",mp4],capture_output=True,text=True,check=True).stdout)
dur=float(info["format"]["duration"]); st=info["streams"]
v=[x for x in st if x["codec_type"]=="video"]; au=[x for x in st if x["codec_type"]=="audio"]
print(f"duración {dur:.1f} s")
if dur>180: fallos.append(f"dura {dur:.1f} s (máximo 180)")
if not v or (v[0]["width"],v[0]["height"])!=(1080,1620): fallos.append("formato distinto de 1080x1620")
if not v or v[0]["r_frame_rate"]!="30/1": fallos.append("no es 30 fps")
if not au: fallos.append("el MP4 no tiene audio")
print("\n".join("FALLO: "+f for f in fallos) if fallos else "QC automático: OK")
print("Recordatorio: el audio no se puede escuchar aquí; revisa a oído la naturalidad de la voz y el volumen de música/efectos.")
sys.exit(1 if fallos else 0)

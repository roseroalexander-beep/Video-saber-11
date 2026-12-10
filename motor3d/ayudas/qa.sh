#!/bin/bash
# qa.sh archivo.mp4 → /tmp/qa/h.jpg (hoja de 24 cuadros), volumen, y tramos en que la película queda quieta
rm -rf /tmp/qa; mkdir -p /tmp/qa; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
ffmpeg -v error -y -i "$1" -vf "fps=24/$D,scale=270:-1,tile=8x3" -frames:v 1 /tmp/qa/h.jpg; ffmpeg -i "$1" -af volumedetect -vn -f null - 2>&1 | grep -E "mean_v|max_v"
python3 -I - "$1" <<'P'
import subprocess,sys,numpy as np
r=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf','fps=5,scale=54:96,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(r,np.uint8).reshape(-1,96,54).astype(float); d=np.abs(np.diff(a[:,48:,:],axis=0)).mean((1,2)); print('quieta en',(np.where(d<.15)[0]/5)[:40]); f=np.abs(np.diff(a.mean((1,2)))); print('saltos de brillo',(np.where(f>25)[0]/5)[:20])
P

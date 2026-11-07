import sys, json, hashlib, os
import numpy as np, soundfile as sf
from scipy import signal
sys.path.insert(0,os.getcwd())  # frases.py del video (se copia al directorio de trabajo)
from frases import P
from kokoro_onnx import Kokoro
SPEED=float(sys.argv[1]) if len(sys.argv)>1 else 0.95
GAPSCALE=float(sys.argv[2]) if len(sys.argv)>2 else 1.0
START=1.2
SR=24000
KDIR=os.environ.get("KOKORO_DIR","modelos")  # carpeta con kokoro-v1.0.onnx y voices-v1.0.bin (no se suben al repositorio)
VOZ=os.environ.get("VOZ","em_alex")
k = Kokoro(os.path.join(KDIR,"kokoro-v1.0.onnx"),os.path.join(KDIR,"voices-v1.0.bin"))
os.makedirs('voice',exist_ok=True)
def trim(x,thr=0.012):
    a=np.abs(x); idx=np.where(a>thr)[0]
    if len(idx)==0: return x
    s=max(0,idx[0]-int(0.02*SR)); e=min(len(x),idx[-1]+int(0.05*SR))
    y=x[s:e].copy(); n=int(0.012*SR); y[:n]*=np.linspace(0,1,n); y[-n:]*=np.linspace(1,0,n); return y
segs={}
for pid,say,sub,gap in P:
    h=hashlib.md5(f"{say}|{SPEED}|{VOZ}".encode()).hexdigest()[:10]
    f=f"voice/{pid}_{h}.npy"
    if os.path.exists(f): x=np.load(f)
    else:
        x,sr=k.create(say,voice=VOZ,speed=SPEED,lang="es"); assert sr==SR
        x=trim(x.astype(np.float32)); np.save(f,x)
    segs[pid]=x
t=START; timing={}; chunks=[]; cur=0
total=int((START+sum(len(segs[p[0]])/SR+p[3]*GAPSCALE for p in P)+1)*SR)
out=np.zeros(total,np.float32)
for pid,say,sub,gap in P:
    x=segs[pid]; s=int(t*SR); out[s:s+len(x)]+=x
    timing[pid]={"s":round(t,3),"e":round(t+len(x)/SR,3),"gap":gap*GAPSCALE,"sub":sub}
    t+=len(x)/SR+gap*GAPSCALE
end=t
out=out[:int((end)*SR)]
# acabado de voz: pasa-altos, calidez, compresión suave, reverb de sala muy ligera
sos=signal.butter(2,70,'hp',fs=SR,output='sos'); v=signal.sosfilt(sos,out)
b,a=signal.iirfilter(2,[2800/(SR/2),4200/(SR/2)],btype='band',ftype='butter'); 
low=signal.sosfilt(signal.butter(2,220,'lp',fs=SR,output='sos'),v); v=v+0.18*low
pk=np.max(np.abs(v)); v=v/pk*0.9
env=np.sqrt(signal.sosfilt(signal.butter(1,12,'lp',fs=SR,output='sos'),v**2)+1e-9)
g=np.where(env>0.12,(0.12/env)**0.5,1.0); g=np.clip(g,0.5,1.0); v=v*g
rng=np.random.default_rng(3); n=int(0.35*SR); ir=rng.standard_normal(n)*np.exp(-np.arange(n)/(0.09*SR)); ir[0]=0
wet=signal.fftconvolve(v,ir*0.02)[:len(v)]
v=v+0.9*wet; v=v/np.max(np.abs(v))*0.92
sf.write('voice_track.wav',v,SR)
json.dump({"end":round(end,3),"p":timing},open('timing.json','w'),ensure_ascii=False,indent=1)
open('timing.js','w').write("window.TIMING="+json.dumps({"end":round(end,3),"p":timing},ensure_ascii=False)+";")
print("voz total",round(end,2),"s; speech", round(sum(len(s)/SR for s in segs.values()),1))
for sc,(a_,b_) in {"s1":("p1a","p1d"),"s2":("p2a","p2h"),"s3":("p3a","p3i"),"s4":("p4a","p4u"),"s5":("p5a","p5h"),"s6":("p6a","p6e")}.items():
    print(sc, timing[a_]["s"], timing[b_]["e"])

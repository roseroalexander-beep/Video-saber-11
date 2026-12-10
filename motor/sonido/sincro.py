"""Desfase entre la voz original y un MP4 (decodificando completo, sin saltos). Uso: sincro.py voz.wav video.mp4 [otro.mp4]"""
import subprocess,sys,numpy as np
from scipy.signal import butter,sosfilt
S=butter(3,[300,3000],'band',fs=8000,output='sos')
L=lambda f:sosfilt(S,np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','8000','-f','f32le','-'],capture_output=True).stdout,np.float32))
a=L(sys.argv[1])
for f in sys.argv[2:]:
    b=L(f); r=[]
    for s in range(6,int(min(len(a),len(b))/8000)-9,14):
        x,y=a[s*8000:(s+8)*8000],b[s*8000:(s+8)*8000]; n=len(x); c=np.fft.irfft(np.fft.rfft(y,2*n)*np.conj(np.fft.rfft(x,2*n))); i=int(np.argmax(c)); r.append(round((i if i<n else i-2*n)/8,1))
    print(f.split('/')[-1],len(a)/8000,len(b)/8000,'desfases en ms cada 14 s:',r)

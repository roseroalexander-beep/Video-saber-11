"""Niveles de cada capa frente a la voz. Uso: revisa_sonido.py videos/NN salida.png"""
import sys, json, subprocess, numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
d, o = sys.argv[1:3]; H = json.load(open(d+'/sonido.json')); SR = 8000
L = lambda f: np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32)
def niv(x,b=.2): n=int(b*SR); m=len(x)//n; return 20*np.log10(np.sqrt((x[:m*n].reshape(m,n)**2).mean(1))+1e-5)
v = np.load(d+'/voz.npy').astype(np.float32); v = v[:len(v)//441*441].reshape(-1,441); nv = np.array([20*np.log10(np.sqrt((v[i:i+20]**2).mean())+1e-5) for i in range(0,len(v)-19,20)])
C = {k: niv(L(f'{d}/capa_{k}.wav')) for k in ('cuerdas','pulso','ritmo','melodia','ambiente','pelicula','mate')}
fig, ax = plt.subplots(3,1,figsize=(20,13)); D = H['dur']
for q,a in enumerate(ax):
    lo,hi = q*D/3,(q+1)*D/3; a.fill_between(np.arange(len(nv))*.2,-80,nv,color='#ddd'); mus = 10*np.log10(sum(10**(C[k]/10) for k in ('cuerdas','pulso','ritmo','melodia')))
    for n,y,c in (('música',mus,'#c0392b'),('ambiente',C['ambiente'],'#27ae60'),('película',C['pelicula'],'#2980b9'),('matemática',C['mate'],'#e67e22')): a.plot(np.arange(len(y))*.2,y,label=n,color=c,lw=1.3)
    for e in H['musica']['escenas']: a.axvline(e['a'],color='#999',lw=.5); lo<=e['a']<hi and a.text(e['a']+.1,-7,e['emocion'],fontsize=8)
    a.set_xlim(lo,hi); a.set_ylim(-70,-4); a.grid(alpha=.2)
ax[0].legend(loc='lower right',ncol=4); plt.tight_layout(); plt.savefig(o,dpi=70)
f = 10*np.log10(sum(10**(c/10) for c in C.values())); n=min(len(f),len(nv)); s = (nv[:n]>-30)&(f[:n]>nv[:n]-9); print('momentos con fondo a menos de 9 dB de la voz:',[round(i*.2,1) for i in np.nonzero(s)[0]])
print('picos del fondo por encima de -20 dB:',[(round(i*.2,1),round(float(f[i]),1),max(C,key=lambda k:C[k][i])) for i in np.nonzero(f>-19)[0]])

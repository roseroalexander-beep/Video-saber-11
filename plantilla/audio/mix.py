import json, numpy as np, wave
from scipy import signal
SR=24000
rng=np.random.default_rng(77)
d=json.load(open('sfx.json'));DUR=d['dur'];N=int(SR*DUR)
w=wave.open('voice_track.wav');vn=w.getnframes();vsr=w.getframerate();v=np.frombuffer(w.readframes(vn),dtype=np.int16).astype(np.float32)/32768;w.close()
if w.getnchannels()==2:pass
assert vsr==SR,vsr
voice=np.zeros(N,np.float32);voice[:min(N,len(v))]=v[:N]
def add(buf,x,t,g=1.0):
    i=int(t*SR)
    if i>=len(buf):return
    j=min(len(buf),i+len(x));buf[i:j]+=x[:j-i]*g
def env(n,a=.005,r=.1):
    e=np.ones(n);na=max(1,int(a*SR));nr=max(1,int(r*SR));e[:na]=np.linspace(0,1,na);e[-nr:]*=np.linspace(1,0,nr);return e
def bp(x,lo,hi):
    b=signal.butter(2,[lo/(SR/2),hi/(SR/2)],'band',output='sos');return signal.sosfilt(b,x)
# ---------- SFX ----------
def s_paper(v):
    n=int(.55*SR);x=bp(rng.standard_normal(n),1500,7000);e=np.sin(np.linspace(0,np.pi,n))**1.5;x*=e*(1+.5*np.sin(np.linspace(0,40,n)));return x*.35
def s_pencil(v):
    L=min(1.2,.28*v+.1);n=int(L*SR);x=bp(rng.standard_normal(n),2500,7500);m=np.abs(np.sin(np.linspace(0,np.pi*max(2,L*10),n)))**.7;e=env(n,.03,.12);return x*m*e*.22
def s_whoosh(v):
    n=int(.7*SR);x=rng.standard_normal(n);out=np.zeros(n);ch=8
    for k in range(ch):
        a=k*n//ch;b=(k+1)*n//ch;fc=400+3500*np.sin(np.pi*(k+.5)/ch)**1.2;out[a:b]=bp(x[a:b],fc*.6,fc*1.4)
    return out*np.sin(np.linspace(0,np.pi,n))**2*.5
def s_pop(v):
    n=int(.12*SR);t=np.arange(n)/SR;f=700*np.exp(-t*25)+300;ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*np.exp(-t*30)*.45
def bell(f,L,dec,amp=1):
    n=int(L*SR);t=np.arange(n)/SR;x=np.zeros(n)
    for r,a in[(1,1),(2.0,.4),(2.76,.3),(4.1,.12)]:x+=a*np.sin(2*np.pi*f*r*t)*np.exp(-t*dec*r**.5)
    return x*amp*env(n,.003,.05)
def s_chime(v):
    o=np.zeros(int(1.4*SR));add(o,bell(1318.5,1.4,3.2),0,.22);add(o,bell(1760,1.2,3.5),0,.12);return o
def s_tick(v):
    n=int(.04*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*2400*t)*np.exp(-t*140)*.25
def s_result(v):
    o=np.zeros(int(1.8*SR));add(o,bell(784,1.2,3),0,.2);add(o,bell(1046.5,1.4,3),.12,.2);add(o,bell(1318.5,1.6,2.6),.26,.22);return o
def s_ding(v):return bell(1568,1.2,3.4)*.28
def s_logo(v):
    o=np.zeros(int(3.2*SR))
    for i,f in enumerate([523.25,659.25,783.99,1046.5]):add(o,bell(f,2.6,1.6),i*.16,.16)
    return o
def s_growl(v):
    n=int(1.5*SR);t=np.arange(n)/SR;f=62+22*np.sin(2*np.pi*3.1*t)+14*np.sin(2*np.pi*7.3*t);ph=2*np.pi*np.cumsum(f)/SR
    x=np.sign(np.sin(ph))*.5+np.sin(ph*2)*.3;x=signal.sosfilt(signal.butter(2,420/(SR/2),'low',output='sos'),x)
    am=(.55+.45*np.sin(2*np.pi*5.2*t))*np.sin(np.pi*np.clip(t/1.5,0,1))**.7;return x*am*.55
def s_step(v):
    n=int(.16*SR);t=np.arange(n)/SR;x=bp(rng.standard_normal(n),600,3200)*np.exp(-t*26)+np.sin(2*np.pi*150*t)*np.exp(-t*40)*.5;return x*.28*v
def s_noren(v):
    n=int(.9*SR);x=bp(rng.standard_normal(n),300,2600);e=np.sin(np.linspace(0,np.pi,n))**1.4*(1+.35*np.sin(np.linspace(0,26,n)));o=x*e*.32
    k=int(.05*SR);tt=np.arange(k)/SR;add(o,np.sin(2*np.pi*520*tt)*np.exp(-tt*90)*.3,.62);return o
def s_cheer(v):
    o=np.zeros(int(1.6*SR))
    for i,f in enumerate([784,987.77,1174.66,1567.98,1975.5]):add(o,bell(f,1.2,3.4),i*.07,.16)
    n=int(.9*SR);add(o,bp(rng.standard_normal(n),900,5200)*np.sin(np.linspace(0,np.pi,n))**2*.18,.05);return o
def s_clink(v):
    o=np.zeros(int(.6*SR));add(o,bell(2093,.6,9),0,.25);add(o,bell(3136,.4,12),0,.12);return o
def s_slice(v):
    n=int(.22*SR);t=np.arange(n)/SR;return bp(rng.standard_normal(n),2500,9000)*np.exp(-t*14)*(t>.005)*.28
def s_doorbell(v):
    o=np.zeros(int(1.6*SR));add(o,bell(1760,1.5,3),0,.22);add(o,bell(2349,1.3,3.4),.18,.16);return o
def s_rain(v):
    n=int(max(1,v)*SR);x=bp(rng.standard_normal(n),1800,8500)*.07+bp(rng.standard_normal(n),300,900)*.025
    return x*np.minimum(1,np.minimum(np.arange(n)/(1.2*SR),(n-np.arange(n))/(1.6*SR)))
FN=dict(paper=s_paper,pencil=s_pencil,whoosh=s_whoosh,pop=s_pop,chime=s_chime,tick=s_tick,result=s_result,ding=s_ding,logo=s_logo,growl=s_growl,step=s_step,noren=s_noren,cheer=s_cheer,clink=s_clink,slice=s_slice,doorbell=s_doorbell,rain=s_rain)
sfx=np.zeros(N,np.float32)
for e in d['sfx']:add(sfx,FN[e['type']](e['v']).astype(np.float32),e['t'],1.0 if e['type']!='pencil' else 1.0)
# ---------- Música ----------
def pluck(f,L=2.2):
    n=int(L*SR);p=int(SR/f);buf=rng.uniform(-1,1,p);buf=signal.lfilter([1],[1,-.3],buf)
    out=np.zeros(n);i=0;b=buf.copy()
    while i<n:
        k=min(p,n-i);out[i:i+k]=b[:k];nb=.5*(b+np.roll(b,1))*.9985;b=nb;i+=k
    return out*np.exp(-np.arange(n)/SR*1.1)
music=np.zeros(N,np.float32)
scale=[220.0,246.94,261.63,329.63,349.23,440.0,493.88,523.25,659.25]  # La menor tipo In/Hirajoshi
prog=[[110.0,164.81],[98.0,146.83],[87.31,130.81],[98.0,146.83]]  # pad
beat=60/68;t=0.5;bar=0
while t<DUR-1:
    pat=[0,3,5,3,7,5,3,2] if bar%2==0 else [2,5,7,5,8,7,5,3]
    for k,idx in enumerate(pat):
        if rng.random()<.78:add(music,pluck(scale[idx]*(1 if k%4 else 1)).astype(np.float32),t+k*beat/2,.22*(1.0 if k%2==0 else .7))
    chord=prog[bar%4]
    for f in chord:
        n=int(beat*4*SR*1.05);tt=np.arange(n)/SR;pad=(np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*2*tt)*.5)*env(n,1.2,1.5)*.07;add(music,pad.astype(np.float32),t)
    t+=beat*4;bar+=1
# reverb
ir=rng.standard_normal(int(1.6*SR))*np.exp(-np.arange(int(1.6*SR))/SR*3.2)*.12;ir[0]=1
music=signal.fftconvolve(music,ir)[:N].astype(np.float32)
# ducking
a=np.abs(voice);sm=signal.lfilter([1-.9993],[1,-.9993],a);sm=np.convolve(sm,np.ones(int(.25*SR))/int(.25*SR),'same')
act=np.clip(sm/0.06,0,1);duck=1-.55*act
music*=duck*.55
# fundido
fi=np.ones(N);fi[:int(2*SR)]=np.linspace(0,1,int(2*SR));fo=int(2.5*SR);fi[-fo:]=np.linspace(1,0,fo);music*=fi
music*=0.024/np.sqrt(np.mean(music**2));sfx*=0.65
mix=voice*1.0+music+sfx*.9
mix=np.tanh(mix*1.1)/1.0
pk=np.max(np.abs(mix));mix=mix/pk*.89
out=(mix*32767).astype(np.int16)
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes(out.tobytes());w.close()
print('ok',DUR,pk,np.sqrt(np.mean(voice**2)),np.sqrt(np.mean(music**2)),np.sqrt(np.mean(sfx**2)))

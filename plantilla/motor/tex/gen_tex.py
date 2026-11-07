import numpy as np
from PIL import Image
from scipy import ndimage as ndi
W,H=1080,1620
rng=np.random.default_rng(11)
def fbm(shape, scales, amps):
    out=np.zeros(shape,np.float32)
    for s,a in zip(scales,amps):
        n=rng.standard_normal(shape).astype(np.float32)
        out+=ndi.gaussian_filter(n,s)*a*s  # normalizar por escala
    return out
# papel
base=np.array([236,230,216],np.float32)
low=fbm((H,W),[60,25,10],[0.9,0.7,0.5]); low=low/np.abs(low).max()
fine=rng.standard_normal((H,W)).astype(np.float32)
fine=ndi.gaussian_filter(fine,0.8); fine/=np.abs(fine).max()
# fibras
fib=np.zeros((H,W),np.float32)
for _ in range(1800):
    x=rng.integers(0,W); y=rng.integers(0,H); L=rng.integers(8,40); a=rng.uniform(0,np.pi)
    for k in range(L):
        xx=int(x+np.cos(a)*k); yy=int(y+np.sin(a)*k+np.sin(k*0.4)*1.2)
        if 0<=xx<W and 0<=yy<H: fib[yy,xx]=rng.uniform(.3,1)
fib=ndi.gaussian_filter(fib,0.6)
img=base[None,None,:]+ (low*5)[...,None]+ (fine*4.5)[...,None] - (fib*9)[...,None]*np.array([1,1.1,1.5])[None,None,:]
# veladuras de humedad
img=np.clip(img,0,255).astype(np.uint8)
Image.fromarray(img).save('paper.png')
# diente del papel (tooth): motas claras que rompen el trazo; 3 variantes
for i in range(3):
    r=np.random.default_rng(100+i)
    n=ndi.gaussian_filter(r.standard_normal((H,W)).astype(np.float32),1.1)
    n=(n-n.mean())/n.std()
    a=np.clip((n-1.0)*0.35,0,0.2)          # motas de papel (claras)
    rgba=np.zeros((H,W,4),np.uint8); rgba[...,0]=240; rgba[...,1]=234; rgba[...,2]=220; rgba[...,3]=(a*255).astype(np.uint8)
    # granos oscuros muy finos (grafito suelto)
    d=r.random((H,W)); dm=(d>0.9985)
    rgba[dm,0]=60;rgba[dm,1]=58;rgba[dm,2]=56;rgba[dm,3]=70
    Image.fromarray(rgba).save(f'tooth{i}.png')
# viñeta de papel envejecido
yy,xx=np.mgrid[0:H,0:W]; r=np.sqrt(((xx-W/2)/(W*0.62))**2+((yy-H/2)/(H*0.62))**2)
v=np.clip((r-0.55)/0.7,0,1)**1.6
rgba=np.zeros((H,W,4),np.uint8); rgba[...,0]=38;rgba[...,1]=30;rgba[...,2]=22; rgba[...,3]=(v*120).astype(np.uint8)
Image.fromarray(rgba).save('vig.png')
print('ok')

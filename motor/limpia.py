# borra los cuadros JPG truncados (si un render se cortó a mitad de escritura). Solo mira los 40 más recientes: leer todos tarda mucho tras reiniciar el contenedor.
import sys,os
d=sys.argv[1]
if os.path.isdir(d):
    L=sorted((os.path.join(d,f) for f in os.listdir(d)),key=os.path.getmtime)[-40:]
    for p in L:
        try:
            with open(p,'rb') as h:
                h.seek(-2,2); ok=h.read()==b'\xff\xd9'
        except OSError: ok=False
        if not ok: os.remove(p); print('truncado',p)

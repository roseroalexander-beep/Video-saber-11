"""Parches seguros sobre las partes de un video: avisa si el texto viejo no aparece exactamente n veces.
Uso:  exec(open('motor3d/ayudas/par.py').read()); usa('10', 'c'); r(viejo, nuevo); fin()"""
_f = None; s = ''
def usa(nn, parte):
    global _f, s
    if _f: open(_f, 'w').write(s)
    _f = f'videos/{nn}/partes/{parte}.js'; s = open(_f).read()
def r(viejo, nuevo, n=1):
    global s
    if s.count(viejo) != n: print('NO', s.count(viejo), viejo[:110]); return
    s = s.replace(viejo, nuevo)
def fin():
    global _f
    open(_f, 'w').write(s); _f = None

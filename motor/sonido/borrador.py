#!/usr/bin/env python3
"""borrador.py DIR · Primera versión de la hoja de sonido a partir de las marcas sfx() del video (DIR/sfx.json). Después se afina a mano: emociones de cada escena, ambientes y sucesos."""
import sys, json
d = sys.argv[1]; C = json.load(open(d + '/sfx.json')); off = C['off']
PEL = dict(motor=('bus', .8), carrera=('carrera', .6), paso=('paso', .5), metal=('metal', .4), thud=('agarre', .6), tac=('tictac', .5), clavar=('agarre', .9), whoosh=('aire', .2), alarma=('enciende', .5), bip=('enciende', .6)); MAT = dict(tecla='dato', ding='parcial', campana='resultado', err='error', paper='aparece'); P, M, u = [], [], {}
for e in sorted(C['sfx'], key=lambda e: e['t']):
    t = round(e['t'] - off, 3)
    if t - u.get(e['k'], -9) < (.3 if e['k'] in MAT else .12): continue   # sin ráfagas
    u[e['k']] = t
    if e['k'] in PEL: k, v = PEL[e['k']]; P.append(dict(t=t, k=k, v=v))
    elif e['k'] in MAT: M.append(dict(t=t, k=MAT[e['k']], v=.8))
json.dump(dict(dur=C['dur'], off=off, musica=dict(nombre='PONER NOMBRE', paleta='andina', escenas=[dict(a=0, b=C['dur'], emocion='razona', fuerza=.5)], acentos=[]), ambientes=[], pelicula=P, mate=M, vacios=[]), open(d + '/sonido.json', 'w'), ensure_ascii=False, indent=1); print(len(P), 'sucesos,', len(M), 'sonidos de matemática. Falta: escenas con su emoción, ambientes y acentos.')

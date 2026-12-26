#!/usr/bin/env python3
"""movimiento.py videos/NN [--desde s] [--hasta s] → revisión de movimientos de la película 3D (pedido de Alex, 26-dic-2026).

Recorre el video cuadro a cuadro sin dibujar (≈ 30–60 s), lee el giro de cada hueso de cada personaje visible y avisa en español:
  · SALTO      un hueso cambia de golpe en un cuadro, mucho más que su ritmo de antes y de después (cambio de movimiento sin
               fundido, otro objetivo de la mano o de la mirada). La capa de inercia de pel.js funde casi todos; los que quedan
               suelen ser objetivos que se mueven solos o giros del cuerpo entero.
  · LATIGAZO   el brazo, el antebrazo, la cabeza o el tronco giran más rápido de lo que gira una persona, dos cuadros o más
               (un objetivo de la mano con Math.sin rápido, una cinemática inversa que se voltea, un giro de 360°).
  · TEMBLOR    un hueso cambia de dirección muchas veces por segundo (ruido, objetivos que tiemblan).
  · AGITACIÓN  alguien de pie mueve tronco y cabeza sin parar durante un segundo o más (un movimiento grabado inquieto o de baile
               donde la historia no lo pide).
Cada aviso dice el segundo, el personaje (nombre del reparto), la parte del cuerpo y qué revisar. Sale con código 1 si hay saltos o
latigazos, para usarlo antes del render completo.
"""
import sys, os, json, argparse, numpy as np
from playwright.sync_api import sync_playwright

HU = ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder', 'LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm', 'LeftHand', 'RightHand', 'LeftUpLeg', 'RightUpLeg']
PARTE = {'Hips': 'cadera', 'Spine': 'tronco', 'Spine1': 'tronco', 'Spine2': 'tronco', 'Neck': 'cuello', 'Head': 'cabeza', 'LeftShoulder': 'hombro izq.', 'RightShoulder': 'hombro der.',
         'LeftArm': 'brazo izq.', 'RightArm': 'brazo der.', 'LeftForeArm': 'antebrazo izq.', 'RightForeArm': 'antebrazo der.', 'LeftHand': 'mano izq.', 'RightHand': 'mano der.', 'LeftUpLeg': 'pierna izq.', 'RightUpLeg': 'pierna der.'}
UMBRAL = {'Hips': 4, 'Spine': 4, 'Spine1': 4, 'Spine2': 4, 'Neck': 5, 'Head': 5, 'LeftShoulder': 6, 'RightShoulder': 6, 'LeftArm': 8, 'RightArm': 8, 'LeftForeArm': 10, 'RightForeArm': 10, 'LeftHand': 12, 'RightHand': 12, 'LeftUpLeg': 10, 'RightUpLeg': 10}
LIMITE = {'Hips': 5, 'Spine': 5, 'Spine1': 5, 'Spine2': 5, 'Neck': 7, 'Head': 7, 'LeftArm': 15, 'RightArm': 15, 'LeftForeArm': 18, 'RightForeArm': 18, 'LeftHand': 20, 'RightHand': 20}
QUE = {'SALTO': 'cambio de golpe: fundir el cambio de movimiento o mover el objetivo de la mano o la mirada en ≥ 0,3 s',
       'LATIGAZO': 'giro más rápido que el de una persona: objetivo de la mano más lento (≤ 2 Hz y ≤ 2 cm al escribir), objetivos en el marco del cuerpo si el cuerpo gira',
       'TEMBLOR': 'el hueso tiembla: quitar el Math.sin rápido o el ruido del objetivo',
       'AGITACIÓN': 'tronco y cabeza inquietos sin motivo: movimiento grabado más tranquilo (de_pie, esperar_mayor) o una acción con propósito'}


def medir(d, desde, hasta):
    js = open(os.path.join(d, 'video.js')).read()
    if '__MED' not in js:
        clave = 'const ACT = [], POOLS = [], ESCENA = {};'
        if clave not in js:
            sys.exit('Este video no usa pel.js (no encuentro ACT): solo sirve para la Película 3D')
        open(os.path.join(d, 'video.js'), 'w').write(js.replace(clave, clave + ' window.__MED = { ACT, FO, P };', 1))
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox', '--allow-file-access-from-files', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
        pg = b.new_page(viewport={'width': 1080, 'height': 1920})
        pg.goto('file://' + os.path.abspath(d) + '/index.html'); pg.wait_for_function('window.READY === true', timeout=180000)
        r = pg.evaluate('''([HU, a, z]) => { const M = window.__MED, r0 = M.P.render; M.P.render = () => {}; const N = Math.floor(window.DUR * 30), Q = [], V = [], R = [], C = [], S = [], T = [];
          for (let i = Math.max(0, Math.round(a * 30)); i < Math.min(N, Math.round(z * 30)); i++) { const t = i / 30; window.seek(t); T.push(t); S.push(M.FO.set || ''); const c = M.P.cam.position; C.push([c.x, c.y, c.z]);
            const q = [], v = [], rr = []; M.ACT.forEach(p => { v.push(p.raiz.visible && p.raiz.position.y > -50 ? 1 : 0); rr.push([p.raiz.position.x, p.raiz.position.z]);
              HU.forEach(n => { const h = p.huesos[n]; q.push(h ? [h.quaternion.x, h.quaternion.y, h.quaternion.z, h.quaternion.w] : [0, 0, 0, 1]); }); });
            Q.push(q); V.push(v); R.push(rr); }
          M.P.render = r0; return { Q, V, R, C, S, T, n: M.ACT.length, nom: M.ACT.map((p, k) => p.clave || ('personaje ' + (k + 1))), grandes: [...(window.__INER_GRANDES || new Map()).values()] }; }''', [HU, desde, hasta])
        b.close()
    return r


def analizar(r):
    n, F = r['n'], len(r['T'])
    if F < 3 or n == 0:
        return []
    Q = np.array(r['Q'], np.float32).reshape(F, n, len(HU), 4); V = np.array(r['V'], bool); R = np.array(r['R'], np.float32); C = np.array(r['C'], np.float32); S = np.array(r['S']); T = np.array(r['T'])
    qi = Q[:-1] * np.array([-1, -1, -1, 1], np.float32); b_ = Q[1:]
    ax, ay, az, aw = np.moveaxis(qi, -1, 0); bx, by, bz, bw = np.moveaxis(b_, -1, 0)
    d = np.stack([aw*bx+ax*bw+ay*bz-az*by, aw*by-ax*bz+ay*bw+az*bx, aw*bz+ax*by-ay*bx+az*bw, aw*bw-ax*bx-ay*by-az*bz], -1)
    d *= np.sign(d[..., 3:4] + 1e-9); ang = 2 * np.arccos(np.clip(d[..., 3], -1, 1)); w = ang[..., None] * d[..., :3] / (np.linalg.norm(d[..., :3], axis=-1, keepdims=True) + 1e-9) * 30
    wm = np.linalg.norm(w, axis=-1)
    corte = (np.linalg.norm(C[1:] - C[:-1], axis=1) > .5) | (S[1:] != S[:-1])
    vel = np.linalg.norm(R[1:] - R[:-1], axis=-1) * 30
    ok = V[1:] & V[:-1] & ~corte[:, None] & (vel < 20)
    BI = {h: i for i, h in enumerate(HU)}; ev = []
    med = lambda L: float(np.median(L)) if len(L) else 0.0
    for a in range(n):
        for h, u in UMBRAL.items():
            x = wm[:, a, BI[h]]
            for f in np.where(ok[:, a] & (x > u))[0]:
                A = [x[k] for k in range(max(0, f - 6), f) if ok[k, a]]; B = [x[k] for k in range(f + 1, min(len(x), f + 7)) if ok[k, a]]
                if x[f] > 3 * max(med(A), med(B)):
                    ev.append([T[f + 1], a, h, x[f], 'SALTO'])
        for h, L in LIMITE.items():
            x = wm[:, a, BI[h]]; hi = ok[:, a] & (x > L)
            for f in np.where(hi[1:] & hi[:-1])[0]:
                ev.append([T[f + 1], a, h, x[f], 'LATIGAZO'])
        for h in ['Head', 'Neck', 'Spine2', 'LeftArm', 'RightArm', 'LeftForeArm', 'RightForeArm', 'LeftHand', 'RightHand']:
            ww = w[:, a, BI[h]]; m = wm[:, a, BI[h]]
            rev = (np.einsum('ij,ij->i', ww[1:], ww[:-1]) < 0) & (m[1:] > .6) & (m[:-1] > .6) & ok[1:, a] & ok[:-1, a]
            cs = np.convolve(rev.astype(float), np.ones(30), 'same')
            for f in np.where(cs >= 6)[0]:
                ev.append([T[f], a, h, cs[f], 'TEMBLOR'])
        act = (wm[:, a, BI['Spine2']] + wm[:, a, BI['Neck']] + wm[:, a, BI['Head']]) / 3
        sm = np.convolve(np.where(ok[:, a], act, 0), np.ones(30) / 30, 'same'); sv = np.convolve(np.where(ok[:, a], vel[:, a], 0), np.ones(30) / 30, 'same')
        for f in np.where((sm > 1.0) & (sv < .25) & ok[:, a])[0]:
            ev.append([T[f], a, 'Spine2', sm[f], 'AGITACIÓN'])
    # agrupar: un aviso por personaje, tipo y parte del cuerpo cada 0,5 s
    ev.sort(key=lambda e: (e[1], e[4], PARTE[e[2]], e[0])); out = []
    for e in ev:
        if out and out[-1][1] == e[1] and out[-1][4] == e[4] and PARTE[out[-1][2]] == PARTE[e[2]] and e[0] - out[-1][5] < .5:
            out[-1][5] = e[0]; out[-1][3] = max(out[-1][3], e[3]); continue
        out.append(e + [e[0]])
    return sorted(out, key=lambda e: e[0])


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('dir'); ap.add_argument('--desde', type=float, default=0); ap.add_argument('--hasta', type=float, default=1e9); ap.add_argument('--json')
    o = ap.parse_args(); r = medir(o.dir, o.desde, o.hasta); ev = analizar(r); nom = r['nom']
    from collections import Counter
    c = Counter(e[4] for e in ev)
    print(f'Movimientos · {os.path.basename(os.path.abspath(o.dir))} · {len(r["T"])} cuadros · ' + (', '.join(f'{k.lower()}: {v}' for k, v in c.items()) or 'sin avisos'))
    for e in ev:
        t0, t1 = e[0], e[5]; unidad = 'cambios/s' if e[4] == 'TEMBLOR' else 'rad/s'
        print(f'  {t0:6.2f}–{t1:6.2f} s  {e[4]:9s} {nom[e[1]]:>10s} · {PARTE[e[2]]:15s} ({e[3]:.1f} {unidad})')
    G = {}
    for g in sorted(r.get('grandes', []), key=lambda g: g['t']):
        k = (g['quien'], round(g['t'], 1))
        if k not in G: G[k] = g
    if G:
        print(f'  Cambios grandes fundidos por la inercia ({len(G)}): se ven suaves, pero ahí la historia pide una acción real')
        for (q, t), g in G.items():
            print(f'  {t:6.2f} s  CAMBIO GRANDE {q:>10s} · ' + ('otro lugar a más de 0,3 m' if g['que'] == 'lugar' else 'pose muy distinta de un cuadro al otro'))
    for k in c:
        print(f'  · {k.lower()}: {QUE[k]}')
    if G:
        print('  · cambio grande: reemplazar el cambio por un movimiento grabado que lo cuente (subir, sentarse, girarse, levantarse) o cortar a otro plano')
    if o.json:
        json.dump([{'t0': e[0], 't1': e[5], 'tipo': e[4], 'quien': nom[e[1]], 'parte': PARTE[e[2]], 'valor': round(float(e[3]), 2)} for e in ev], open(o.json, 'w'), ensure_ascii=False, indent=1)
    sys.exit(1 if c.get('SALTO') or c.get('LATIGAZO') else 0)


if __name__ == '__main__':
    main()

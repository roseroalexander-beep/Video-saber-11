#!/usr/bin/env python3
"""movimientos.py entrada.glb Xbot.glb salida.js → movimientos grabados para los personajes (los trae setup3d.sh con ara3d, MIT; captura de la base pública de Carnegie Mellon)
Guarda solo giros de huesos y la altura de la cadera, a 30 cuadros por segundo. El motor los suma a idle, walk, run… con nombre en español: sentarse, senalar, hablar_gestos…"""
import json, struct, sys, base64, numpy as np
CT = {5126: ('<f4', 1), 5122: ('<i2', 32767), 5120: ('i1', 127), 5121: ('u1', 255), 5123: ('<u2', 65535)}; NC = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}
limpio = lambda n: n.replace('mixamorig:', '').replace('mixamorig', '')
def qm(a, b): ax, ay, az, aw = np.moveaxis(a, -1, 0); bx, by, bz, bw = np.moveaxis(b, -1, 0); return np.stack([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz], -1)
inv = lambda q: q * np.array([-1, -1, -1, 1.])
def rot(q, v): u = q[..., :3]; t = 2 * np.cross(u, v); return v + q[..., 3:] * t + np.cross(u, t)
class Glb:
    def __init__(s, f):
        b = open(f, 'rb').read(); n = struct.unpack('<I', b[12:16])[0]; s.J = json.loads(b[20:20 + n]); s.B = b[28 + n:]; N = s.J['nodes']; s.nom = [limpio(q.get('name', str(i))) for i, q in enumerate(N)]; s.pa = [-1] * len(N)
        for i, q in enumerate(N):
            for c in q.get('children', []): s.pa[c] = i
        s.q = [np.array(q.get('rotation', [0, 0, 0, 1.]), float) for q in N]; s.t = [np.array(q.get('translation', [0, 0, 0.]), float) for q in N]; s.e = [float(np.mean(q.get('scale', [1, 1, 1.]))) for q in N]; s.or_ = []; v = set()
        def baja(i): s.or_.append(i); [baja(c) for c in N[i].get('children', [])]
        [baja(i) for i in range(len(N)) if s.pa[i] < 0]; s.ix = {n: i for i, n in enumerate(s.nom)}; s.W, s.P, s.E = s.mundo({}, {})
    def mundo(s, Q, T):
        """giro, posición y escala en el mundo de cada nudo; Q y T: giros y posiciones animados"""
        W, P, E = {}, {}, {}
        for i in s.or_:
            q, t = Q.get(i, s.q[i]), T.get(i, s.t[i]); p = s.pa[i]
            if p < 0: W[i], P[i], E[i] = q, t, s.e[i]
            else: W[i] = qm(*np.broadcast_arrays(W[p], q)); P[i] = P[p] + rot(W[p], E[p] * t); E[i] = E[p] * s.e[i]
        return W, P, E
    def acc(s, i):
        a = s.J['accessors'][i]; v = s.J['bufferViews'][a['bufferView']]; t, e = CT[a['componentType']]; k = NC[a['type']]; o = v.get('byteOffset', 0) + a.get('byteOffset', 0); d = np.dtype(t); st = v.get('byteStride', d.itemsize * k); R = np.ndarray((a['count'], k), d, s.B, o, (st, d.itemsize)).astype(float); return R / e if a.get('normalized') else R
A0, X0 = Glb(sys.argv[1]), Glb(sys.argv[2])          # A0: movimientos con los huesos de ara3d · X0: el esqueleto del motor en reposo
NOM = {'Talk with gestures': 'hablar_gestos', 'Phone call': 'telefono', 'Texting': 'chatear', 'Take a picture': 'foto', 'Lean on wall': 'recostado', 'Look around': 'mirar_alrededor', 'Sweep': 'barrer', 'Write on the board': 'escribir_tablero', 'Point at the board': 'senalar_tablero', 'Wave': 'saludar', 'Cheer': 'celebrar', 'Laugh': 'reir', 'Laugh hard': 'reir_fuerte', 'Talk': 'conversar', 'Cry': 'llorar', 'Clap': 'aplaudir', 'Point': 'senalar', 'Thumbs up': 'pulgar', 'Bow': 'venia', 'Dance (groove)': 'bailar', 'Dance (party bounce)': 'bailar_saltos', 'Pick up (ground)': 'recoger', 'Put down / drop (ground)': 'dejar', 'Use / press': 'oprimir', 'Open door': 'abrir_puerta', 'Push': 'empujar', 'Carry idle': 'cargar_quieto', 'Carry walk': 'cargar_caminar', 'Head-load idle': 'cabeza_quieto', 'Head-load walk': 'cabeza_caminar', 'Handshake': 'apreton', 'Sit down (chair)': 'sentarse', 'Sit idle (chair)': 'sentado', 'Stand up (chair)': 'pararse', 'Lie down': 'acostarse', 'Sleep': 'dormir', 'Turn left 45°': 'giro_izq45', 'Turn left 90°': 'giro_izq90', 'Turn right 45°': 'giro_der45', 'Turn right 90°': 'giro_der90', 'Full turn 360°': 'giro_completo', 'Idle': 'de_pie', 'Crouch idle': 'agachado', 'Walk': 'caminar', 'Slouch walk': 'caminar_cansado', 'Model walk (catwalk)': 'caminar_seguro', 'Run': 'correr', 'Walk backwards': 'caminar_atras', 'Strafe left': 'paso_izq', 'Strafe right': 'paso_der', 'Run leaning left': 'correr_izq', 'Run leaning right': 'correr_der', 'Stumble and recover': 'tropezar', 'Jump': 'saltar', 'Hit from front': 'golpe', 'Ride bicycle': 'bicicleta', 'Ride motorcycle': 'moto', 'Drive car': 'conducir', 'Sit (passenger)': 'pasajero', 'Paddle canoe': 'canoa', 'Row boat': 'remar', 'Climb ladder up': 'escalera_subir', 'Climb ladder down': 'escalera_bajar', 'Shoot (football)': 'patear', 'Pass (straight)': 'pase', 'Swim forward (front crawl)': 'nadar', 'Tread water': 'flotar', 'Ride horse (trot)': 'caballo', 'Drive pickup truck': 'conducir_camioneta'}
R = {}; enc = lambda a: base64.b64encode(a.tobytes()).decode(); hip = X0.ix['Hips']; fac = X0.P[hip][1] / A0.P[A0.ix['Hips']][1]
for A in A0.J['animations']:
    D = max(A0.acc(s['input']).max() for s in A['samplers']); m = max(2, int(round(D * 30)) + 1); T = np.linspace(0, D, m); Q, Tr = {}, {}
    for c in A['channels']:
        i = c['target']['node']; p = c['target']['path']; s = A['samplers'][c['sampler']]
        if p == 'scale' or (p == 'translation' and A0.nom[i] != 'Hips'): continue
        t, v = A0.acc(s['input'])[:, 0], A0.acc(s['output'])
        if p == 'rotation':
            for k in range(1, len(v)):
                if v[k] @ v[k - 1] < 0: v[k] *= -1
        q = np.stack([np.interp(T, t, v[:, k]) for k in range(v.shape[1])], 1)
        if p == 'rotation': Q[i] = q / np.linalg.norm(q, axis=1, keepdims=True)
        else: Tr[i] = q
    W, P, _ = A0.mundo(Q, Tr); G, H = {}, {}                                  # giro de cada hueso respecto a su reposo, llevado al otro esqueleto
    for i in X0.or_:
        n, p = X0.nom[i], X0.pa[i]; Wp = G[p] if p >= 0 else np.array([0, 0, 0, 1.]); a = A0.ix.get(n)
        if a is None or a not in Q: G[i] = qm(*np.broadcast_arrays(Wp, X0.q[i])); continue
        dl = qm(W[a], np.broadcast_to(inv(A0.W[a]), W[a].shape)); G[i] = qm(dl, np.broadcast_to(X0.W[i], dl.shape)); l = qm(inv(np.broadcast_to(Wp, G[i].shape)), G[i]); l /= np.linalg.norm(l, axis=1, keepdims=True)
        for k in range(1, m):
            if l[k] @ l[k - 1] < 0: l[k] *= -1
        H[n] = enc(np.round(l * 32767).astype('<i2'))
    ha = A0.ix['Hips']; pw = X0.P[hip] + (np.broadcast_to(P[ha], (m, 3)) - A0.P[ha]) * fac; p = X0.pa[hip]; cad = rot(np.broadcast_to(inv(X0.W[p]), (m, 4)), (pw - X0.P[p]) / X0.E[p])
    R[NOM.get(A['name'], A['name'])] = dict(d=round(float(D), 4), n=m, q=H, c=enc(cad.astype('<f4')))
open(sys.argv[3], 'w').write('window.P3D_MOV=' + json.dumps(R) + ';'); print(len(R), 'movimientos:', ', '.join(f"{k} {v['d']:.1f}s" for k, v in R.items()))

/* pel.js · armazón de la película 3D (Reto 6): se inserta en la marca //@PEL. Antes deben existir ATM, MW, CFG = { luces, umbral, bloom, far } e INK, CRE */
const armado = (async () => {
  await P3D.fuentes();
  const P = P3D.crearPelicula(MW, { atm: ATM, fov: 36 }), THREE = P.THREE, sc = P.sc, STD = P3D.STD, V3 = (x, y, z) => new THREE.Vector3(x, y, z), rnd = P3D.azar(83), C = c => new THREE.Color(c), PI = Math.PI;
  P.cam.far = CFG.far || 900; P.comp.passes.forEach(q => { if (q.threshold !== undefined) { q.threshold = CFG.umbral ?? .94; q.strength = CFG.bloom ?? .16; } });
  const act0 = P.actualizar; P.actualizar = t => { act0(t); P.lejos.position.set(P.cam.position.x, -1, P.cam.position.z); P.lejos.scale.setScalar(2.4); }; P.lejos.children.forEach(o => { if (o.geometry && o.geometry.type === 'ShapeGeometry') o.scale.y = CFG.montes ?? .55; if (CFG.valle && o.geometry && o.geometry.type === 'PlaneGeometry') { o.material.color.set(CFG.valle[0]); o.material.opacity = CFG.valle[1]; } });
  const LUZ = P3D.crearLuz(P, CFG.luces);
//@COM3D
  /* piezas y atajos */
  const sb = (t, t0, d = .45) => spring(cl((t - t0) / d) * 1.2, 13, .5), EnT = (t, a, b) => t >= a && t < b, K1 = (t, a, d = .45) => (t - a) / d;
  const barra = (pa, p, q, r, mat, n = 12) => { const a = V3(...p), d = V3(...q).sub(a), m = en(pa, Cy(r, r, d.length(), n), mat, 0, 0, 0); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  const luz = (pa, col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.7); l.position.set(x, y, z); pa.add(l); return l; };
  const lien = (w, hh, fn, rx = 1, ry = 1) => { const p = P3D.pantalla(w, hh); p.dib('x', fn); p.tex.wrapS = p.tex.wrapT = THREE.RepeatWrapping; p.tex.repeat.set(rx, ry); return p.tex; };
  /* madera con vetas (a lo largo de x), tablas de piso, baldosa, ladrillo */
  const tMadera = (c = '#c58a4e', o = '#7a4a24', sem = 3, rx = 1, ry = 1, tablas = 0) => lien(512, 512, g => { const r = P3D.azar(sem); g.fillStyle = c; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 150; i++) { const y = r() * 512, a = 3 + r() * 9; g.strokeStyle = o; g.globalAlpha = .05 + r() * .16; g.lineWidth = .8 + r() * 2.6; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * .0123 + i) * a * Math.sin(x / 512 * PI)); g.stroke(); } g.globalAlpha = 1; if (tablas) for (let i = 0; i < tablas; i++) { g.fillStyle = `rgba(${i % 2 ? '255,230,190' : '50,25,10'},.09)`; g.fillRect(0, i * 512 / tablas, 512, 512 / tablas); g.fillStyle = 'rgba(30,14,6,.6)'; g.fillRect(0, i * 512 / tablas, 512, 4); g.fillRect((i * 197) % 512, i * 512 / tablas, 4, 512 / tablas); } }, rx, ry);
  const tBaldosa = (c1, c2, j, n = 4, rx = 1, ry = 1) => lien(512, 512, g => { const r = P3D.azar(7), q = 512 / n; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { g.fillStyle = (i + k) % 2 ? c1 : c2; g.fillRect(i * q, k * q, q, q); g.fillStyle = `rgba(0,0,0,${r() * .07})`; g.fillRect(i * q, k * q, q, q); } g.strokeStyle = j; g.lineWidth = 5; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * q, 0); g.lineTo(i * q, 512); g.moveTo(0, i * q); g.lineTo(512, i * q); g.stroke(); } }, rx, ry);
  const suelo = (pa, w, d, mat, x = 0, z = 0, y = 0) => { const m = en(pa, new THREE.PlaneGeometry(w, d), mat, x, y, z, { s: false }); m.rotation.x = -PI / 2; return m; };
  /* polígono extruido con colores por cara (1 = color de la instancia) */
  const tinte = (g, k) => { const c = new Float32Array(g.attributes.position.count * 3); if (typeof k === 'function') { const n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < n.count; i++) { const v = k(n.getX(i), n.getY(i), n.getZ(i), p.getX(i), p.getY(i), p.getZ(i)); Array.isArray(v) ? c.set(v, i * 3) : c.fill(v, i * 3, i * 3 + 3); } } else Array.isArray(k) ? c.forEach((_, i) => c[i] = k[i % 3]) : c.fill(k); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
  const uneC = L => { const q = L.map(g => g.index ? g.toNonIndexed() : g), n = q.reduce((a, g) => a + g.attributes.position.count, 0), o = new THREE.BufferGeometry(); [['position', 3], ['normal', 3], ['color', 3]].forEach(([k, s]) => { const a = new Float32Array(n * s); let i = 0; q.forEach(g => { a.set(g.attributes[k].array, i); i += g.attributes[k].array.length; }); o.setAttribute(k, new THREE.BufferAttribute(a, s)); }); return o; };
  const bx = (a, b, c, x, y, z, k = 1, rx = 0, ry = 0, rz = 0) => { const g = B(a, b, c); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return tinte(g, k); }, cy = (r1, r2, h1, x, y, z, k = 1, rx = 0, rz = 0, n = 20) => { const g = Cy(r1, r2, h1, n); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return tinte(g, k); }, es = (r, x, y, z, k = 1, s = [1, 1, 1]) => { const g = new THREE.SphereGeometry(r, 18, 13); g.scale(...s); g.translate(x, y, z); return tinte(g, k); };
  const VC = (o = {}) => STD('#ffffff', Object.assign({ vertexColors: true, roughness: .55 }, o));
  /* actores: pon(per, x, z, ry, y, escala) en coordenadas del set actual; W(x, y, z) punto del mundo */
  const O = {}, SETS = {}, FO = {}, nuevoSet = (n, x) => { O[n] = x; return SETS[n] = G(x); };
  const W = (x, y, z) => V3(O[FO.set] + x, y, z), pon = (per, x, z, ry, y = 0, e = 1) => { per.raiz.visible = true; per.raiz.scale.setScalar(e * (per._e0 || 1)); per.raiz.position.set(O[FO.set] + x, y, z); per.raiz.rotation.set(0, ry, 0); }, cab = (p, x = 0, y = 0, z = 0) => P3D.huesoEn(p, 'Head').add(V3(x, y, z)), man = (per, l, p, k = 1, d) => { P3D.mano(per, l === 'D' ? 'Right' : 'Left', p, k); if (d) P3D.dedos(per, l === 'D' ? 'Right' : 'Left', d); };
  /* etiquetas: ET(i) saca la i-ésima; EP(i, texto, x, y, z, color, k, escala) en coordenadas del set */
  const EL = [[4.4, 1], [4.4, 1], [2.6, .8], [2.6, .8], [2.6, .8], [2.6, .8], [6.4, .95], [1.5, .8], [1.5, .8], [1.5, .8], [1.5, .8]].map(a => etiq(...a)), EP = (i, tx, x, y, z, f, k = 1, e = 1) => EL[i].pon(tx, O[FO.set] + x, y, z, f, k, e);
  /* planos: [t0, set, luz, posA, miraA, fovA, posB, miraB, fovB, { m, cara, near, t1 }] · coordenadas del set */
  let PLANOS = []; const PL = P.plano; function camara(t) { let i = 0; while (i < PLANOS.length - 1 && t >= PLANOS[i + 1][0]) i++; const [t0, set, l, pA, mA, fA, pB, mB, fB, o = {}] = PLANOS[i], t1 = o.t1 ?? (PLANOS[i + 1] ? PLANOS[i + 1][0] : VIDEO.dur + 1), q = (p, m, f) => ({ pos: [O[set] + p[0], p[1], p[2]], mira: [O[set] + m[0], m[1], m[2]], fov: f }), u0 = o.desde ?? t0; Object.assign(FO, { set, l, x: O[set] + (o.x ?? mA[0]), z: o.z ?? 0, mz: mA[2], m: o.m ?? 9, cara: o.cara ?? .65, near: o.near ?? .1, i }); PL(q(pA, mA, fA), q(pB || pA, mB || mA, fB || fA), U(u0, t1, t) * .45 + cl((t - u0) / (t1 - u0)) * .55); }
  const ACT = [], POOLS = [], ESCENA = {}; let mezclaLuz = null;
  /* inercia (26-dic-2026, pedido de Alex: personajes con control, sin movimientos en falso). Dentro de un plano ningún hueso salta de un
     cuadro al siguiente: se repasan sin dibujar los cuadros anteriores del plano (con memoria), se encuentran los cambios bruscos (otro
     movimiento grabado, el final de un bucle, otro objetivo de la mano o de la mirada, un salto de lugar corto) y la pose vieja se funde
     con la nueva en _inC.D s con una curva suave. Los objetos que el personaje tiene en la mano lo acompañan. Solo depende de t: cualquier
     cuadro se puede renderizar suelto. CFG._inercia = false lo apaga; CFG._inercia = { D: .5 } cambia la duración. */
  const _inC = Object.assign({ on: true, D: .4, W: .6, salto: .2, k: 3, raiz: .05, lejos: 1.5, mano: .35 }, typeof CFG._inercia === 'object' ? CFG._inercia : {}, CFG._inercia === false ? { on: false } : {}), _inMem = new Map();
  const _inPlano = t => { let i = 0; while (i < PLANOS.length - 1 && t >= PLANOS[i + 1][0]) i++; return i; };
  const _inFoto = () => ACT.map(p => { if (!p.raiz.visible || p.raiz.position.y < -50) return null; const H = p._hi || (p._hi = Object.keys(p.huesos).filter(n => p.huesos[n] && p.huesos[n].quaternion));
    return { q: H.map(n => p.huesos[n].quaternion.clone()), c: p.huesos.Hips ? p.huesos.Hips.position.clone() : null, p: p.raiz.position.clone(), r: p.raiz.quaternion.clone() }; });
  const _inPosar = tv => { const t = mtime(tv); ACT.forEach(p => p.raiz.visible = false); POOLS.forEach(p => p.ini()); camara(t); if (ESCENA[FO.set]) ESCENA[FO.set](t); POOLS.forEach(p => p.fin()); return _inFoto(); };
  const _inSuave = u => u >= 1 ? 0 : u <= 0 ? 1 : 1 - u * u * u * (u * (u * 6 - 15) + 10), _inQ = new THREE.Quaternion();
  const _inHist = tv => { const K = Math.round(tv * 30), n = Math.round(_inC.W * 30), pl = _inPlano(mtime(tv)), H = [], dame = (k, tk) => { let f = _inMem.get(K + k); if (!f) { f = _inPosar(tk); _inMem.set(K + k, f); } return f; };
    for (let k = n; k >= 1; k--) { const tk = tv - k / 30; if (tk < 0) continue; if (_inPlano(mtime(tk)) !== pl) { H.length = 0; continue; } H.push([tk, dame(-k, tk)]); }
    const F = []; for (let k = 1; k <= 6; k++) { const tk = tv + k / 30; if (tk > (window.DUR || 1e9) || _inPlano(mtime(tk)) !== pl) break; F.push([tk, dame(k, tk)]); }
    if (_inMem.size > 160) for (const key of [...(_inMem.keys())]) if (key < K - 70 || key > K + 70) _inMem.delete(key); return { H, F }; };
  /* cambios grandes que la inercia tuvo que fundir (otro lugar a más de 0,3 m o una pose muy distinta): se funden, pero la historia
     necesita ahí una acción real (subir, sentarse, voltearse). ayudas/movimiento.py los lista como CAMBIO GRANDE. */
  const _inGrandes = window.__INER_GRANDES = window.__INER_GRANDES || new Map(), _inAviso = (p, t, que) => _inGrandes.set((p.clave || '?') + '|' + Math.round(t * 10), { t, quien: p.clave || '?', que });
  const _inBrazo = /Shoulder|Arm|Hand/, _inTronco = /^(Hips|Spine\d?|Neck|Head)$/;
  function _inercia(tv, { H, F }, cur) { if (!H.length) return;
    ACT.forEach((p, a) => { const c = cur[a]; if (!c) return; const S = []; for (let j = H.length - 1; j >= 0; j--) { const f = H[j][1][a]; if (!f || f.q.length !== c.q.length) break; S.unshift([H[j][0], f]); } S.push([tv, c]); const ahora = S.length - 1;
      for (const [tk, fr] of F) { const f = fr[a]; if (!f || f.q.length !== c.q.length || f.p.distanceTo(S[S.length - 1][1].p) > _inC.lejos) break; S.push([tk, f]); }
      let i0 = 0; for (let j = ahora; j > 0; j--) if (S[j][1].p.distanceTo(S[j - 1][1].p) > _inC.lejos) { i0 = j; break; }
      if (ahora - i0 < 1) return; const nb = c.q.length, O = [], tB = []; let oP = null, tP = 0, oC = null, tC = 0, oR = null, tR = 0;
      const desde = (q, o, t0, ti) => { const d = q.clone(); if (o) d.premultiply(_inQ.identity().slerp(o, _inSuave((ti - t0) / _inC.D))); return d; };
      /* un salto es un cambio de un cuadro mucho mayor que el ritmo de ese hueso antes y después (mediana de 6 cuadros a cada lado):
         así un gesto rápido pero continuo (lanzar, saludar) no se frena, y un cambio de movimiento o de objetivo sí se funde */
      const med = L => { if (!L.length) return 0; const m = L.slice().sort((x, y) => x - y); return m[m.length >> 1]; };
      const serie = f => { const D = []; for (let j = i0 + 1; j < S.length; j++) D[j] = f(S[j - 1][1], S[j][1]); return D; };
      const brusco = (D, j, u) => { const d = D[j]; if (!(d > u)) return false; const A = [], B = []; for (let k = j - 6; k < j; k++) if (k > i0 && D[k] !== undefined) A.push(D[k]); for (let k = j + 1; k <= j + 6 && k < S.length; k++) if (D[k] !== undefined) B.push(D[k]);
        if (!A.length && !B.length) return d > 2 * u; return d > _inC.k * Math.max(med(A), med(B)); };
      const DQ = []; for (let b = 0; b < nb; b++) DQ[b] = serie((A, B) => A.q[b].angleTo(B.q[b]));
      const DP = serie((A, B) => A.p.distanceTo(B.p)), DC = serie((A, B) => A.c && B.c ? A.c.distanceTo(B.c) : 0), DR = serie((A, B) => A.r.angleTo(B.r));
      for (let j = i0 + 1; j <= ahora; j++) { const [ta, A] = S[j - 1], [tb, B] = S[j];
        for (let b = 0; b < nb; b++) if (brusco(DQ[b], j, _inTronco.test(p._hi[b]) ? _inC.salto * .5 : _inC.salto)) { O[b] = desde(A.q[b], O[b], tB[b], ta).multiply(B.q[b].clone().invert()); tB[b] = tb; if (DQ[b][j] > 1.2) _inAviso(p, tb, 'pose'); }
        if (brusco(DP, j, _inC.raiz)) { if (DP[j] > .3) _inAviso(p, tb, 'lugar'); const m = A.p.clone(); if (oP) m.addScaledVector(oP, _inSuave((ta - tP) / _inC.D)); oP = m.sub(B.p); tP = tb; }
        if (A.c && B.c && brusco(DC, j, _inC.raiz)) { const m = A.c.clone(); if (oC) m.addScaledVector(oC, _inSuave((ta - tC) / _inC.D)); oC = m.sub(B.c); tC = tb; }
        if (brusco(DR, j, _inC.salto)) { oR = desde(A.r, oR, tR, ta).multiply(B.r.clone().invert()); tR = tb; } }
      let brazo = false, cuerpo = false; const vivo = t0 => tv - t0 < _inC.D;
      O.forEach((o, b) => { if (o && vivo(tB[b])) { const n = p._hi[b]; if (_inBrazo.test(n)) brazo = true; else cuerpo = true; } });
      if (oP && vivo(tP) || oC && vivo(tC) || oR && vivo(tR)) cuerpo = true; if (!brazo && !cuerpo) return;
      p.raiz.updateMatrixWorld(true); const m0 = ['Left', 'Right'].map(l => p.huesos[l + 'Hand'] ? P3D.huesoEn(p, l + 'Hand') : null);
      O.forEach((o, b) => { if (o && vivo(tB[b])) p.huesos[p._hi[b]].quaternion.premultiply(_inQ.identity().slerp(o, _inSuave((tv - tB[b]) / _inC.D))); });
      if (oP && vivo(tP)) p.raiz.position.addScaledVector(oP, _inSuave((tv - tP) / _inC.D));
      if (oC && vivo(tC)) p.huesos.Hips.position.addScaledVector(oC, _inSuave((tv - tC) / _inC.D));
      if (oR && vivo(tR)) p.raiz.quaternion.premultiply(_inQ.identity().slerp(oR, _inSuave((tv - tR) / _inC.D)));
      p.raiz.updateMatrixWorld(true); const m1 = m0.map((h, i) => h ? P3D.huesoEn(p, ['Left', 'Right'][i] + 'Hand') : null);
      /* lo que tiene en la mano se mueve con la mano */
      const mov = m0.map((h, i) => h && m1[i].distanceTo(h) > .005 ? m1[i].clone().sub(h) : null); if (!mov[0] && !mov[1]) return;
      const quien = new Set(ACT.map(x => x.raiz)), w = V3(); [sc, SETS[FO.set]].forEach(g => g && g.children.forEach(o => { if (!o.visible || quien.has(o) || o === SETS[FO.set] || o.isLight || o.isCamera) return;
        o.getWorldPosition(w); let mejor = null, dm = _inC.mano; m0.forEach((h, i) => { if (h && mov[i]) { const d = w.distanceTo(h); if (d < dm) { dm = d; mejor = mov[i]; } } }); if (mejor) o.position.add(mejor); })); });
  }
  const dibujar = tv => { const _inH = _inC.on && ACT.length ? _inHist(tv) : []; const t = mtime(tv); ACT.forEach(p => p.raiz.visible = false); EL.forEach(e => e.m.visible = false); POOLS.forEach(p => p.ini()); camara(t); for (const k in SETS) SETS[k].visible = k === FO.set; if (ESCENA[FO.set]) ESCENA[FO.set](t); POOLS.forEach(p => p.fin()); if (_inC.on && ACT.length) { const cur = _inFoto(); _inMem.set(Math.round(tv * 30), cur); _inercia(tv, _inH, cur); } P.lejos.visible = (CFG.ext || ['X']).includes(FO.set); LUZ.mezcla(mezclaLuz ? mezclaLuz(t) : { [FO.l]: 1 }, FO.x, FO.z, FO.m); P.caraI = FO.cara; P.cam.near = FO.near; P.cam.updateProjectionMatrix(); P.enMano(t, FO.mano ?? .7); P.render(t); return tv; };

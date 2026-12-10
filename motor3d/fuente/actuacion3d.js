/* actuacion3d.js · Actuación y luz para la película 3D (Reto 4, dic-2026)
   1. Brazos y piernas con cinemática inversa: la mano llega exactamente al objeto (mano), el personaje se agacha con los pies
      quietos (agachar), sostiene una libreta con las dos manos (sostener) y mira hacia un punto (mirarA).
      Se llaman DESPUÉS de per.pose(t) y con el personaje ya colocado.
   2. Luz que cambia con la hora (crearLuz): mezcla estados (amanecer, día, noche…) de cielo, sol, niebla y relleno.
   3. Aire caliente (calor), pantallas y papeles con texto que cambia (pantalla), terreno erosionado (terreno), camioneta, cactus. */
import * as THREE from 'three';
import { toonNuevo } from './personaje3d.js';

const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lp = (a, b, k) => a + (b - a) * k;
const qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), UP = V3(0, 1, 0);
const STD = (color, op = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .85, metalness: 0 }, op));

/* ------------------------------ 1. actuación ------------------------------ */
export const huesoEn = (per, n) => { const b = per.huesos[n]; b.updateWorldMatrix(true, false); return V3().setFromMatrixPosition(b.matrixWorld); };
export const frenteDe = per => V3(Math.sin(per.raiz.rotation.y), 0, Math.cos(per.raiz.rotation.y));
export const derechaDe = per => V3(-Math.cos(per.raiz.rotation.y), 0, Math.sin(per.raiz.rotation.y));
/* orienta un hueso para que su hijo quede en la dirección dw (mundo); k = mezcla con la pose grabada */
export function apuntaW(per, nb, nh, dw, k = 1) { const b = per.huesos[nb]; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(qa);
  const d = dw.clone().applyQuaternion(qa.invert()).normalize();
  // gira lo mínimo desde la dirección actual (conserva el giro natural del hueso)
  const act = per.huesos[nh].position.clone().normalize().applyQuaternion(b.quaternion); qb.setFromUnitVectors(act, d).multiply(b.quaternion); b.quaternion.slerp(qb, k); b.updateMatrixWorld(true); }
export function cadena(per, n1, n2, n3, T, polo, k) { const S = huesoEn(per, n1), m = huesoEn(per, n2), f = huesoEn(per, n3), L1 = S.distanceTo(m), L2 = m.distanceTo(f);
  const D = T.clone().sub(S), d = cl(D.length(), .05, (L1 + L2) * .998), dir = D.normalize(), a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), hh = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const p = polo.clone().sub(dir.clone().multiplyScalar(polo.dot(dir))).normalize(), E = S.clone().addScaledVector(dir, a).addScaledVector(p, hh), F = S.clone().addScaledVector(dir, d);
  apuntaW(per, n1, n2, E.clone().sub(S), k); apuntaW(per, n2, n3, F.sub(E), k); }
/* mano (lado 'Right' | 'Left') en el punto T del mundo; el codo cae hacia abajo y un poco afuera */
export function mano(per, lado, T, k = 1, polo) { if (k <= 0) return; const s = lado === 'Right' ? 1 : -1; cadena(per, lado + 'Arm', lado + 'ForeArm', lado + 'Hand', T, polo || V3(0, -1, 0).addScaledVector(derechaDe(per), s * .55).addScaledVector(frenteDe(per), -.35), k); }
/* gira un hueso alrededor de un eje del mundo */
export function girarW(per, n, eje, ang) { const b = per.huesos[n]; b.parent.updateWorldMatrix(true, false); b.parent.getWorldQuaternion(qa); const e = eje.clone().applyQuaternion(qa.clone().invert()).normalize();
  b.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(e, ang)); b.updateMatrixWorld(true); }
/* se inclina hacia adelante desde la cintura (rad) */
export function inclinar(per, ang) { if (!ang) return; const r = derechaDe(per).negate(); girarW(per, 'Spine', r, ang * .5); girarW(per, 'Spine1', r, ang * .3); girarW(per, 'Spine2', r, ang * .2); }
/* se agacha «baja» metros con los pies quietos e inclina el tronco «inc» rad. k 0–1 */
export function agachar(per, k, baja = .5, inc = .5) { if (k <= 0) return; per.raiz.updateMatrixWorld(true);
  const pies = ['Left', 'Right'].map(s => ({ s, p: huesoEn(per, s + 'Foot'), q: per.huesos[s + 'Foot'].getWorldQuaternion(new THREE.Quaternion()) }));
  const H = per.huesos.Hips, w = huesoEn(per, 'Hips'); w.y -= baja * k; w.addScaledVector(frenteDe(per), -.16 * k); H.position.copy(H.parent.worldToLocal(w)); H.updateMatrixWorld(true);
  inclinar(per, inc * k); const f = frenteDe(per), r = derechaDe(per);
  pies.forEach(({ s, p, q }) => { cadena(per, s + 'UpLeg', s + 'Leg', s + 'Foot', p, f.clone().addScaledVector(r, s === 'Right' ? .35 : -.35), 1);
    const b = per.huesos[s + 'Foot']; b.parent.getWorldQuaternion(qa); b.quaternion.copy(qa.invert().multiply(q)); b.updateMatrixWorld(true); }); }
/* la cabeza mira hacia un punto del mundo (con límite natural) */
export function mirarA(per, T, k = 1) { if (k <= 0) return; const h = huesoEn(per, 'Head'), d = T.clone().sub(h), f = frenteDe(per), r = derechaDe(per);
  const yaw = cl(Math.atan2(d.dot(r), d.dot(f)), -1.0, 1.0) * k, pit = cl(Math.atan2(-d.y, Math.hypot(d.x, d.z)), -.5, .75) * k;
  girarW(per, 'Neck', UP, -yaw * .45); girarW(per, 'Head', UP, -yaw * .5); const ax = r.clone().applyAxisAngle(UP, -yaw).negate(); girarW(per, 'Neck', ax, pit * .35); girarW(per, 'Head', ax, pit * .45); if (per.ojosA) per.ojosA(T, 1); }
/* sostiene un papel con las dos manos a la altura del pecho; coloca «obj» entre las manos, inclinado hacia la cara. Devuelve el centro */
export function sostener(per, k, obj, o = {}) { if (k <= 0) { if (obj) obj.visible = false; return null; } const f = frenteDe(per), r = derechaDe(per), p = huesoEn(per, 'Spine2'), ad = o.adelante ?? .36, al = o.alto ?? -.02, an = (o.ancho ?? .42) / 2;
  const c = p.clone().addScaledVector(f, ad).add(V3(0, al, 0)); mano(per, 'Right', c.clone().addScaledVector(r, an).add(V3(0, -.04, 0)), k); mano(per, 'Left', c.clone().addScaledVector(r, -an).add(V3(0, -.04, 0)), k);
  if (obj) { obj.visible = k > .5; obj.position.copy(c).add(V3(0, o.sube ?? .06, 0)); obj.lookAt(huesoEn(per, 'Head').add(V3(0, .06, 0))); } return c; }

/* para los insertos de un papel o una pantalla vistos desde los ojos del personaje: deja solo los brazos */
export function soloBrazos(per, si) { ['Hips', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head', 'LeftShoulder', 'RightShoulder'].forEach(n => per.huesos[n].children.forEach(o => { if (!o.isBone) o.visible = !si; })); }

/* ------------------------------ 2. luz que cambia con la hora ------------------------------
   estados = { nombre: { cielo: [[k, color], …], sol: [color, fuerza, [dx, dy, dz]], hemi: [cielo, suelo, fuerza], niebla: [color, densidad], relleno, disco: [color, [x, y, z]], env } }
   L.mezcla({ dia: .7, amanecer: .3 }, centroX, centroZ, mitad) en cada cuadro, antes de P.render. Los cielos deben tener el mismo número de paradas. */
export function crearLuz(P, estados) {
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; P.sc.background = ct;
  const E = {}; for (const n in estados) { const e = estados[n]; E[n] = { c: e.cielo.map(([k, c]) => [k, new THREE.Color(c)]), s: new THREE.Color(e.sol[0]), sf: e.sol[1], sd: V3(...e.sol[2]).normalize(), h0: new THREE.Color(e.hemi[0]), h1: new THREE.Color(e.hemi[1]), hf: e.hemi[2], n: new THREE.Color(e.niebla[0]), nd: e.niebla[1], r: e.relleno ?? .6, d: new THREE.Color(e.disco ? e.disco[0] : '#fff'), dp: V3(...(e.disco ? e.disco[1] : [-60, 75, -70])), env: e.env ?? .55 }; }
  const hemi = P.sc.children.find(o => o.isHemisphereLight), dirs = P.sc.children.filter(o => o.isDirectionalLight), relleno = dirs.find(o => o !== P.sol && o !== P.cara);
  const disco = P.lejos.children.find(o => o.geometry && o.geometry.type === 'SphereGeometry'), rayos = P.lejos.children.find(o => o.isSprite && o.material.blending === THREE.AdditiveBlending);
  const sum = (W, f) => { let r = 0; for (const n in W) r += W[n] * f(E[n]); return r; }, sc3 = (W, f, o) => { o.setRGB(0, 0, 0); for (const n in W) { const c = f(E[n]); o.r += c.r * W[n]; o.g += c.g * W[n]; o.b += c.b * W[n]; } return o; }, sv3 = (W, f) => { const o = V3(); for (const n in W) o.addScaledVector(f(E[n]), W[n]); return o; };
  let key = ''; const tmp = new THREE.Color(), L = { sd: V3(0, 1, 0) };
  L.mezcla = (W, x = 0, z = 0, mitad = 16) => {
    let s = 0; for (const n in W) s += W[n]; for (const n in W) W[n] /= s;
    const kk = Object.entries(W).map(([n, v]) => n + v.toFixed(2)).join(); if (kk !== key) { key = kk; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256), N = E[Object.keys(W)[0]].c.length;
      for (let i = 0; i < N; i++) { sc3(W, e => e.c[i][1], tmp); gr.addColorStop(cl(sum(W, e => e.c[i][0])), '#' + tmp.getHexString()); } g.fillStyle = gr; g.fillRect(0, 0, 4, 256); ct.needsUpdate = true; }
    sc3(W, e => e.s, P.sol.color); P.sol.intensity = sum(W, e => e.sf); L.sd = sv3(W, e => e.sd).normalize(); if (L.sd.y < .12) { L.sd.y = .12; L.sd.normalize(); }
    const c = P.sol.shadow.camera, D = Math.max(40, mitad * 2.4); P.sol.target.position.set(x, 0, z); P.sol.position.set(x + L.sd.x * D, L.sd.y * D, z + L.sd.z * D);
    if (c.right !== mitad) { c.left = c.bottom = -mitad; c.right = c.top = mitad; c.near = 1; c.far = D * 2.2; c.updateProjectionMatrix(); P.sol.shadow.normalBias = mitad > 30 ? .12 : .03; }
    sc3(W, e => e.h0, hemi.color); sc3(W, e => e.h1, hemi.groundColor); hemi.intensity = sum(W, e => e.hf); sc3(W, e => e.n, P.sc.fog.color); P.sc.fog.density = sum(W, e => e.nd) * (L.niebla ?? 1);
    if (relleno) relleno.intensity = sum(W, e => e.r); P.sc.environmentIntensity = sum(W, e => e.env);
    if (disco) { const p = sv3(W, e => e.dp); disco.position.copy(p); sc3(W, e => e.d, disco.material.color); if (rayos) { rayos.position.copy(p); rayos.material.opacity = cl(P.sol.intensity / 3); } } };
  return L;
}

/* ------------------------------ 3. piezas ------------------------------ */
/* aire caliente: ondula la imagen en una franja (y0–y1 de 0 abajo a 1 arriba). c.fuerza(k), c.t(t) */
export function calor(P) { const SP = P.grade.constructor, ps = new SP({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uK: { value: 0 }, uB: { value: new THREE.Vector2(.25, .7) } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uK; uniform vec2 uB; varying vec2 vUv;
      void main(){ float m = smoothstep(uB.x - .12, uB.x + .08, vUv.y) * smoothstep(uB.y + .12, uB.y - .08, vUv.y) * uK;
        float w = sin(vUv.y * 70. - uT * 7.) * .6 + sin(vUv.y * 131. - uT * 11. + vUv.x * 9.) * .4 + sin(vUv.y * 37. - uT * 4. + vUv.x * 17.) * .5;
        gl_FragColor = texture2D(tDiffuse, vUv + vec2(w * .0024, w * .0011) * m); }` });
  P.comp.insertPass(ps, 1); return (t, k, b) => { ps.enabled = k > 0; ps.uniforms.uT.value = t; ps.uniforms.uK.value = k; if (b) ps.uniforms.uB.value.set(...b); }; }
/* lienzo con texto que cambia: p = pantalla(w, h); p.dib(clave, (g, w, h) => …) solo redibuja si cambia la clave; p.tex para el material */
export function pantalla(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; let k0 = null;
  return { tex, c, dib: (k, fn) => { if (k === k0) return; k0 = k; const g = c.getContext('2d'); g.save(); fn(g, w, h); g.restore(); tex.needsUpdate = true; } }; }
/* terreno: alt(x, z) → altura; color(x, y, z, pendiente) → THREE.Color */
export function terreno(P, { lado = 320, n = 220, alt, color, mapa, rug = .95, cx = 0, cz = 0 }) { const g = new THREE.PlaneGeometry(lado, lado, n, n); g.rotateX(-Math.PI / 2); g.translate(cx, 0, cz); const p = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { p.setY(i, alt(p.getX(i), p.getZ(i))); uv.setXY(i, p.getX(i) / 6, p.getZ(i) / 6); } g.computeVertexNormals(); const nn = g.attributes.normal, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const c = color(p.getX(i), p.getY(i), p.getZ(i), 1 - nn.getY(i)); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, STD('#ffffff', { vertexColors: true, map: mapa || null, roughness: rug })); m.receiveShadow = true; m.castShadow = true; P.sc.add(m); return m; }
/* ruido de valor con octavas (0–1) */
export function ruido(sem = 1) { const h = (x, z) => { const s = Math.sin(x * 127.1 + z * 311.7 + sem * 74.7) * 43758.5453; return s - Math.floor(s); }, sm = t => t * t * (3 - 2 * t);
  const v = (x, z) => { const i = Math.floor(x), j = Math.floor(z), u = sm(x - i), w = sm(z - j); return lp(lp(h(i, j), h(i + 1, j), u), lp(h(i, j + 1), h(i + 1, j + 1), u), w); };
  return (x, z, oct = 4) => { let a = .5, f = 1, r = 0, s = 0; for (let k = 0; k < oct; k++) { r += a * v(x * f, z * f); s += a; a *= .5; f *= 2.03; } return r / s; }; }
/* cactus candelabro (cardón) */
export function cactus(P, x, z, s = 1, y = 0, sem = 1) { const g = new THREE.Group(), r = (() => { let q = sem * 7919 + 13; return () => (q = (q * 16807) % 2147483647) / 2147483647; })(), mt = STD('#4f7a4a', { roughness: .8 }), mr = STD('#6a935a', { roughness: .8 });
  const tronco = (h, rad, px, py, pz) => { const n = 9, sh = new THREE.Shape(); for (let i = 0; i <= n * 4; i++) { const a = i / (n * 4) * Math.PI * 2, q = rad * (1 + .12 * Math.cos(a * n)); i ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q) : sh.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    const ge = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false }); ge.rotateX(-Math.PI / 2); const m = new THREE.Mesh(ge, mt); m.position.set(px, py, pz); m.castShadow = m.receiveShadow = true; g.add(m); const t = new THREE.Mesh(new THREE.SphereGeometry(rad * 1.02, 12, 8, 0, 7, 0, Math.PI / 2), mr); t.position.set(px, py + h, pz); t.castShadow = true; g.add(t); };
  const H = 2.6 + r() * 1.2; tronco(H, .2, 0, 0, 0); const nb = 2 + Math.floor(r() * 3);
  for (let k = 0; k < nb; k++) { const a = k / nb * 6.28 + r(), y0 = .7 + r() * .9, d = .5 + r() * .2, ax = Math.cos(a) * d, az = Math.sin(a) * d, b = new THREE.Mesh(new THREE.CylinderGeometry(.11, .11, d, 10), mt); b.position.set(ax / 2, y0, az / 2); b.rotation.z = Math.PI / 2; b.rotation.y = -a; b.castShadow = true; g.add(b); tronco(.8 + r() * 1.1, .13, ax, y0 - .1, az); }
  g.position.set(x, y, z); g.scale.setScalar(s); g.rotation.y = r() * 6; P.sc.add(g); return g; }
/* camioneta de platón (mira hacia +x). { color, franja, rotulo } → grupo con .rodar(dist), .vibrar(t, k), .luces(k) */
export function camioneta(P, o = {}) { const g = new THREE.Group(), cu = new THREE.Group(); g.add(cu); P.sc.add(g); const pint = STD(o.color || '#f1ece0', { roughness: .35, metalness: .15 }), neg = STD('#22242a', { roughness: .6 }), vid = STD('#1d2c36', { roughness: .08, metalness: .5 }), fr = STD(o.franja || '#b4501e', { roughness: .4 }), crom = STD('#b9bcc2', { roughness: .25, metalness: .9 });
  const M = (geo, mat, x, y, z, pa = cu) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; pa.add(m); return m; }, B = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  M(B(5.0, .5, 1.85), pint, 0, .82, 0); M(B(5.04, .14, 1.89), fr, 0, .82, 0); M(B(1.5, .42, 1.8), pint, 1.72, 1.22, 0);                                     // chasis, franja y capó
  { const sh = new THREE.Shape(); sh.moveTo(-.95, 0); sh.lineTo(1.05, 0); sh.lineTo(.62, .78); sh.lineTo(-.8, .78); sh.lineTo(-.95, 0); const ge = new THREE.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: false }); ge.translate(0, 0, -.85); M(ge, pint, .05, 1.06, 0);
    const v = new THREE.Shape(); v.moveTo(-.78, .1); v.lineTo(.86, .1); v.lineTo(.54, .68); v.lineTo(-.68, .68); v.lineTo(-.78, .1); const gv = new THREE.ExtrudeGeometry(v, { depth: 1.74, bevelEnabled: false }); gv.translate(0, 0, -.87); M(gv, vid, .05, 1.06, 0); M(B(.07, .62, 1.76), pint, -.05, 1.44, 0);
    const pb = M(B(.02, .74, 1.5), vid, .91, 1.46, 0); pb.rotation.z = .5; }
  M(B(1.75, .46, .08), pint, -1.6, 1.28, .88); M(B(1.75, .46, .08), pint, -1.6, 1.28, -.88); M(B(.08, .46, 1.8), pint, -2.45, 1.28, 0); M(B(1.7, .05, 1.7), neg, -1.6, 1.08, 0);                // platón
  M(B(.16, .24, 1.9), neg, 2.52, .68, 0); M(B(.16, .24, 1.9), neg, -2.54, .68, 0); M(B(.05, .26, 1.1), crom, 2.5, 1.12, 0);
  const lm = STD('#fff6d8', { emissive: '#ffe9b0', emissiveIntensity: 0 }), lr = STD('#8f1020', { emissive: '#ff2030', emissiveIntensity: 0 }); for (const z of [-.72, .72]) { M(B(.06, .2, .26), lm, 2.49, 1.14, z); M(B(.05, .24, .16), lr, -2.5, 1.14, z); }
  for (const z of [-1.0, 1.0]) M(B(.16, .14, .12), neg, .95, 1.5, z);
  if (o.rotulo) for (const s of [1, -1]) { const p = pantalla(1024, 200); p.dib('r', (c, w, h) => { c.clearRect(0, 0, w, h); c.fillStyle = o.rotuloColor || '#14213D'; c.font = '700 92px Poppins'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(o.rotulo, w / 2, h / 2 + 4, w - 20); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.62, .316), STD('#ffffff', { map: p.tex, transparent: true, roughness: .5 })); m.position.set(-1.6, 1.28, s * .925); if (s < 0) m.rotation.y = Math.PI; cu.add(m); }
  const R = .42, ru = [[1.62, .86], [1.62, -.86], [-1.62, .86], [-1.62, -.86]].map(([x, z]) => { const w = new THREE.Group(); w.position.set(x, R, z); g.add(w); const ll = new THREE.Mesh(new THREE.CylinderGeometry(R, R, .3, 24), neg); ll.rotation.x = Math.PI / 2; ll.castShadow = true; w.add(ll);
    const rn = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .32, 8), crom); rn.rotation.x = Math.PI / 2; w.add(rn); return w; });
  g.rodar = d => ru.forEach(w => w.rotation.z = -d / R); g.vibrar = (t, k) => { cu.position.y = k * (.012 * Math.sin(t * 61) + .007 * Math.sin(t * 97)); cu.rotation.x = k * .006 * Math.sin(t * 53); }; g.luces = k => { lm.emissiveIntensity = 2.2 * k; lr.emissiveIntensity = 1.2 * k; }; g.cuerpo = cu; return g; }
/* bocanadas (humo del escape, polvo): nubes suaves que nacen en fn(tb) → [x, y, z], duran «vida» s y suben/derivan con «vel» */
export function bocanadas(P, o) { const c = document.createElement('canvas'); c.width = c.height = 128; { const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.5, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); }
  const tx = new THREE.CanvasTexture(c), vida = o.vida || 1.4, N = Math.ceil(vida / (o.dt || .06)) + 1, L = [...Array(N)].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, color: o.color || '#d8b98c', transparent: true, depthWrite: false })); P.sc.add(s); return s; }), dt = o.dt || .06, h = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5; return x - Math.floor(x); };
  return (t, activo) => { const k0 = Math.floor(t / dt); L.forEach((s, i) => { const k = k0 - i, tb = k * dt, ed = (t - tb) / vida, on = ed >= 0 && ed < 1 && activo(tb); s.visible = on; if (!on) return; const p = o.fn(tb), v = o.vel || [0, .5, 0], r = o.disp ?? .3;
      s.position.set(p[0] + v[0] * ed * vida + (h(k) - .5) * r * (1 + ed * 2), p[1] + v[1] * ed * vida + h(k + 5) * r * .4, p[2] + v[2] * ed * vida + (h(k + 9) - .5) * r * (1 + ed * 2)); const z = (o.tam || .5) * (.5 + ed * 2.2) * (.8 + .4 * h(k + 3)); s.scale.set(z, z, 1); s.material.opacity = (o.op ?? .55) * (1 - ed) * Math.min(1, ed * 8); s.material.rotation = h(k + 7) * 6 + ed; }); }; }

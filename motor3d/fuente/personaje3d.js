/* personaje3d.js · Personajes 3D AlexRMate (motor3d, dic-2026)
   Cuerpo propio (pelo, piel, ropa y cara) montado sobre el esqueleto de un modelo con
   movimientos grabados (Xbot: walk, run, idle, agree, headShake, sad_pose, sneak_pose).
   El cuerpo original del modelo se oculta: solo se usan su esqueleto y sus animaciones.
   Así el pelo, la piel y la ropa salen del reparto y no cambian entre planos.
   Unidades dentro de los huesos: centímetros (la armadura viene a escala 0,01). */
import * as THREE from 'three';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

export const PELO = { negro: '#1c1412', castano: '#5a3424', castanoClaro: '#8a5a36', rubio: '#d9b062' };
export const PIEL = { clara: '#f2cdb0', media: '#ddb08a', triguena: '#c99068', morena: '#a26c4a', oscura: '#74472f' };
export const PEINADOS = ['corto', 'largo', 'cola', 'rizado'];

const grad = (() => { const d = new Uint8Array([70, 140, 205, 255]); const t = new THREE.DataTexture(d, 4, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t; })();
const mats = new Map();
/* modo de material: 'toon' (dibujo animado con contorno) o 'cine' (materiales físicos, sin contorno: estilo Grafito Cinemático Épico) */
let MODO = 'toon'; export function modoMaterial(m) { MODO = m; mats.clear(); } export const modo = () => MODO;
/* material por color; se reutiliza. En 'cine', rugosidad r (piel ≈ .5, pelo ≈ .42, tela ≈ .85) */
export function toon(color, r = .8) { const k = String(color instanceof THREE.Color ? '#' + color.getHexString() : color) + r; if (!mats.has(k)) mats.set(k, MODO === 'cine' ? new THREE.MeshStandardMaterial({ color, roughness: r, metalness: 0 }) : new THREE.MeshToonMaterial({ color, gradientMap: grad })); return mats.get(k); }
export function toonNuevo(op) { return MODO === 'cine' ? new THREE.MeshStandardMaterial(Object.assign({ roughness: .85, metalness: 0 }, op)) : new THREE.MeshToonMaterial(Object.assign({ gradientMap: grad }, op)); }
const lineaMat = new THREE.MeshBasicMaterial({ color: '#2a2030', side: THREE.BackSide });   // contorno: NUNCA cambiarle el lado (pinta todo de negro)
/* pieza con contorno (casco invertido) */
function pieza(geo, color, borde = 0.6, r) {
  const g = new THREE.Group(); const m = new THREE.Mesh(geo, toon(color, r ?? RUG.get(String(color)) ?? .85)); m.castShadow = true; m.receiveShadow = true; g.add(m);
  if (borde > 0 && MODO !== 'cine') { const o = new THREE.Mesh(geo, lineaMat); o.scale.setScalar(1 + borde / 10); g.add(o); }
  return g;
}
const Y = new THREE.Vector3(0, 1, 0);
const RUG = new Map();   // rugosidad por color (piel, pelo) en modo 'cine'
/* cápsula del hueso a su hijo (v en coordenadas del hueso, cm) */
function segmento(v, r0, r1, color, borde) {
  const L = v.length(), geo = new THREE.CylinderGeometry(r1, r0, L, 18, 1, false);
  const g = new THREE.Group(); const c = pieza(geo, color, borde); c.position.y = L / 2; g.add(c);
  [[0, r0], [L, r1]].forEach(([y, r]) => { const s = pieza(new THREE.SphereGeometry(r, 18, 12), color, borde); s.position.y = y; g.add(s); });
  g.quaternion.setFromUnitVectors(Y, v.clone().normalize()); return g;
}
const oscuro = (c, k) => new THREE.Color(c).multiplyScalar(k);

/* asp = { piel, pelo, peinado, cuerpo: 'h'|'m', camisa, pantalon, zapatos, mangaLarga, delantal, chaleco, bolso (mochila),
           barba, gafas, gorra, sombrero (ala ancha, con cinta), bata (color), estetoscopio, escala, semilla }   (piel y pelo con nombre de PIEL / PELO o en hex) */
export function crearPersonaje(gltf, asp) {
  if (!asp.pelo) throw new Error('personaje3d: falta el color de pelo (negro, castano, castanoClaro o rubio)');
  if (!asp.piel) throw new Error('personaje3d: falta el tono de piel (clara, media, triguena, morena u oscura)');
  const peinado = asp.peinado || 'corto'; if (!PEINADOS.includes(peinado)) throw new Error(`personaje3d: peinado «${peinado}»; usa ${PEINADOS.join(', ')}`);
  const raiz = SkeletonUtils.clone(gltf.scene);
  raiz.traverse(o => { if (o.isSkinnedMesh || o.isMesh) o.visible = false; });
  const B = {}; raiz.traverse(o => { if (o.isBone) B[o.name.replace('mixamorig', '')] = o; });
  raiz.updateMatrixWorld(true);
  const skin = PIEL[asp.piel] || asp.piel, hair = PELO[asp.pelo] || asp.pelo, cam = asp.camisa || '#4F86C6', pan = asp.pantalon || '#2b2d42', zap = asp.zapatos || '#f2f2f2';
  const m = asp.cuerpo === 'm', k = m ? .9 : 1; RUG.set(String(skin), .5); RUG.set(String(hair), .42);
  if (MODO === 'cine') {   // pelo con mechones (textura de hebras) en vez de casquete liso
    const c = document.createElement('canvas'); c.width = 128; c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 128, 256);
    let s = 7; const rr = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < 420; i++) { const x = rr() * 128, v = Math.round(120 + rr() * 135); g.strokeStyle = `rgba(${v},${v},${v},${.35 + rr() * .5})`; g.lineWidth = .6 + rr() * 1.8; g.beginPath(); g.moveTo(x, 0);
      for (let y = 0; y <= 256; y += 16) g.lineTo(x + Math.sin(y * .03 + i) * 3, y); g.stroke(); }
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(3, 1);
    mats.set(String(hair) + .42, new THREE.MeshStandardMaterial({ color: hair, map: tx, roughness: .42, metalness: 0 })); }
  const hijo = b => B[b].position.clone();
  const pega = (hueso, obj) => { B[hueso].add(obj); return obj; };
  // torso y cadera
  const cad = pieza(new THREE.SphereGeometry(1, 24, 16), pan); cad.scale.set(16.5 * k, 12, 12.5); cad.position.set(0, 2, 0); pega('Hips', cad);
  pega('Spine', segmento(hijo('Spine1'), 15 * k, 15 * k, cam));
  pega('Spine1', segmento(hijo('Spine2'), 15 * k, 16 * k, cam));
  const pecho = pieza(new THREE.SphereGeometry(1, 24, 16), cam); pecho.scale.set(19 * k, 16, 13.5 * k); pecho.position.copy(hijo('Neck')).multiplyScalar(.42); pega('Spine2', pecho);
  if (asp.delantal) { const d = pieza(new THREE.CylinderGeometry(16.2 * k, 17.5 * k, 46, 24, 1, true, -Math.PI * .32, Math.PI * .64), asp.delantal, 0);
    d.children[0].material = toonNuevo({ color: asp.delantal, side: THREE.DoubleSide }); d.position.set(0, 8, 0); pega('Spine', d); }
  if (asp.chaleco) { const v = pieza(new THREE.CylinderGeometry(17.2 * k, 16.6 * k, 34, 24, 1, true, Math.PI * .12, Math.PI * 1.76), asp.chaleco, 0);
    v.children[0].material = toonNuevo({ color: asp.chaleco, side: THREE.DoubleSide }); v.position.set(0, 14, 0); pega('Spine1', v); }
  pega('Neck', segmento(hijo('Head'), 5.5 * k, 5 * k, skin));
  if (asp.bata) {   // bata larga abierta adelante, con solapas; va con camisa del mismo color y mangaLarga
    const mb = toonNuevo({ color: asp.bata, side: THREE.DoubleSide }), f = pieza(new THREE.CylinderGeometry(17.4 * k, 23 * k, 52, 28, 1, true, Math.PI * .07, Math.PI * 1.86), asp.bata, 0); f.children[0].material = mb; f.scale.z = .84; f.position.set(0, -20, 0); pega('Hips', f);
    for (const x of [-1, 1]) { const so = pieza(new THREE.BoxGeometry(5, 24, 1), oscuro(asp.bata, .9), 0); so.position.set(x * 5.2 * k, 5, 13.4 * k); so.rotation.set(-.12, 0, x * .24); pega('Spine2', so); const bo = pieza(new THREE.BoxGeometry(9, 10, .8), oscuro(asp.bata, .93), 0); bo.position.set(x * 11 * k, -16, 15.5); bo.rotation.y = x * .5; pega('Hips', bo); } }
  if (asp.estetoscopio) { const me = toon('#20242c', .4), t1 = new THREE.Mesh(new THREE.TorusGeometry(9.5 * k, .9, 8, 26, Math.PI * 1.25), me); t1.rotation.set(1.25, 0, -Math.PI * .125 + Math.PI); t1.position.set(0, 14, 2); pega('Spine2', t1); const t2 = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 20, 8), me); t2.position.set(7.2 * k, 3, 14.6 * k); pega('Spine2', t2); const d = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.4, 1.4, 16), toon('#b9bec6', .25)); d.rotation.x = Math.PI / 2; d.position.set(7.2 * k, -7.5, 15 * k); pega('Spine2', d); }
  // brazos y piernas
  for (const s of ['Left', 'Right']) {
    pega(s + 'Shoulder', segmento(hijo(s + 'Arm'), 6.5 * k, 6.2 * k, cam));
    pega(s + 'Arm', segmento(hijo(s + 'ForeArm'), 6.2 * k, 5.4 * k, cam));
    pega(s + 'ForeArm', segmento(hijo(s + 'Hand'), 4.8 * k, 4 * k, asp.mangaLarga ? cam : skin));
    const mano = pieza(new THREE.SphereGeometry(1, 16, 12), skin); const hm = hijo(s + 'HandMiddle1'); mano.scale.set(4.2 * k, 6 * k, 2.6 * k);
    mano.position.copy(hm).multiplyScalar(.55); mano.quaternion.setFromUnitVectors(Y, hm.clone().normalize()); pega(s + 'Hand', mano);
    pega(s + 'UpLeg', segmento(hijo(s + 'Leg'), 9.2 * k, 7.4 * k, pan));
    pega(s + 'Leg', segmento(hijo(s + 'Foot'), 7.1 * k, 5.6 * k, pan));
    pega(s + 'Foot', segmento(hijo(s + 'ToeBase').multiplyScalar(1.25), 5.4 * k, 4.6 * k, zap));
  }
  // marco de la cabeza: x derecha, y arriba, z adelante (cm del hueso)
  const H = B.Head, top = hijo('HeadTop_End'), up = top.clone().normalize();
  const qW = new THREE.Quaternion(); H.getWorldQuaternion(qW); const fw = new THREE.Vector3(0, 0, 1).applyQuaternion(qW.clone().invert());
  fw.sub(up.clone().multiplyScalar(fw.dot(up))).normalize(); const rt = new THREE.Vector3().crossVectors(up, fw).normalize();
  const F = new THREE.Group(); F.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(rt, up, fw)); F.position.copy(up.clone().multiplyScalar(top.length() * .62)); H.add(F);
  const R = top.length() * .8;
  const cab = pieza(new THREE.SphereGeometry(1, 32, 24), skin); cab.scale.set(R * .9, R, R * .95); F.add(cab);
  const oreja = x => { const o = pieza(new THREE.SphereGeometry(1, 12, 10), skin, .3); o.scale.set(1.2, 2.6, 1.8); o.position.set(x * R * .9, -R * .08, -R * .05); F.add(o); }; oreja(1); oreja(-1);
  const nariz = pieza(new THREE.SphereGeometry(1, 12, 10), oscuro(skin, .93), .3); nariz.scale.set(1.6, 2.2, 1.8); nariz.position.set(0, -R * .12, R * .93); F.add(nariz);
  const ojos = [], cejas = [];
  for (const x of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(x * R * .34, R * .06, R * .8); F.add(e);
    const cine = MODO === 'cine', ro = cine ? R * .135 : R * .17;
    const b = new THREE.Mesh(new THREE.SphereGeometry(ro, 16, 12), toon('#f3ece2', .25)); b.scale.set(1, cine ? .95 : 1.15, .6); e.add(b);
    const ir = new THREE.Mesh(new THREE.SphereGeometry(ro * .6, 16, 12), cine ? new THREE.MeshStandardMaterial({ color: asp.ojos || '#4a2c18', roughness: .2 }) : new THREE.MeshBasicMaterial({ color: '#2a1a14' })); ir.position.z = ro * .5; ir.scale.set(1, 1.1, .5); e.add(ir);
    if (cine) { const pu = new THREE.Mesh(new THREE.SphereGeometry(ro * .3, 12, 10), new THREE.MeshBasicMaterial({ color: '#0d0806' })); pu.position.z = ro * .72; pu.scale.set(1, 1, .4); e.add(pu);
      const pa = new THREE.Mesh(new THREE.SphereGeometry(ro * 1.08, 16, 10, 0, Math.PI * 2, 0, Math.PI * .42), toon(skin, .5)); pa.rotation.x = -.35; pa.scale.set(1, cine ? .95 : 1.15, .7); e.add(pa); }
    const br = new THREE.Mesh(new THREE.SphereGeometry(R * .03, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff' })); br.position.set(R * .03, R * .04, R * .13); e.add(br);
    const ceja = new THREE.Mesh(new THREE.CapsuleGeometry(R * .035, R * .22, 4, 8), toon(oscuro(hair, .8))); ceja.rotation.z = Math.PI / 2 + x * .12; ceja.position.set(x * R * .34, R * .33, R * .83); F.add(ceja);
    ojos.push(e); cejas.push(ceja);
  }
  const bocaMat = MODO === 'cine' ? new THREE.MeshStandardMaterial({ color: '#7e3a33', roughness: .4 }) : new THREE.MeshBasicMaterial({ color: '#7a2a2a' });
  const boca = new THREE.Mesh(new THREE.TorusGeometry(R * .16, R * .035, 8, 20, Math.PI * .8), bocaMat); boca.rotation.z = Math.PI + Math.PI * .1; boca.position.set(0, -R * .36, R * .86); F.add(boca);
  const bocaO = new THREE.Mesh(new THREE.SphereGeometry(R * .1, 12, 10), bocaMat); bocaO.scale.set(1, .8, .4); bocaO.position.set(0, -R * .38, R * .86); bocaO.visible = false; F.add(bocaO);
  if (asp.barba) { const bb = pieza(new THREE.SphereGeometry(1, 24, 16, 0, Math.PI * 2, Math.PI * .5, Math.PI * .5), hair, .4); bb.scale.set(R * .92, R * .95, R * .97); bb.position.set(0, -R * .05, R * .02); F.add(bb);
    const bi = pieza(new THREE.CapsuleGeometry(R * .05, R * .3, 4, 8), hair, .2); bi.rotation.z = Math.PI / 2; bi.position.set(0, -R * .26, R * .9); F.add(bi); boca.position.z = R * .93; }
  if (asp.gafas) { const gm = toon('#2b2d42'); for (const x of [-1, 1]) { const g = new THREE.Mesh(new THREE.TorusGeometry(R * .2, R * .03, 6, 20), gm); g.position.set(x * R * .34, R * .06, R * .93); F.add(g); }
    const p = new THREE.Mesh(new THREE.CapsuleGeometry(R * .025, R * .16, 4, 6), gm); p.rotation.z = Math.PI / 2; p.position.set(0, R * .1, R * .96); F.add(p); }
  // pelo: casquete + según el peinado (todos los personajes tienen pelo)
  const cas = pieza(new THREE.SphereGeometry(1, 32, 20, 0, Math.PI * 2, 0, Math.PI * .56), hair); cas.scale.set(R * .96, R * 1.04, R * 1.0); cas.rotation.x = -.38; cas.position.set(0, R * .04, -R * .05); F.add(cas);
  const fleq = pieza(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * .5), hair, .4); fleq.scale.set(R * .9, R * (MODO === 'cine' ? .3 : .4), R * (MODO === 'cine' ? .42 : .5)); fleq.position.set(R * .12, R * .55, R * .52); fleq.rotation.set(.5, 0, -.25); F.add(fleq);
  if (peinado === 'largo') {
    const atras = pieza(new THREE.CapsuleGeometry(R * .62, R * 1.4, 6, 16), hair); atras.scale.set(1.25, 1, .55); atras.position.set(0, -R * .55, -R * .42); F.add(atras);
    for (const x of [-1, 1]) { const l = pieza(new THREE.CapsuleGeometry(R * .2, R * 1.1, 6, 12), hair, .4); l.position.set(x * R * .82, -R * .55, -R * .05); l.rotation.z = x * .08; F.add(l); }
  }
  if (asp.gorra || asp.sombrero) { fleq.visible = false; cas.scale.multiplyScalar(.97); }   // el flequillo se salía por la tela (manchas oscuras en la gorra)
  if (asp.sombrero) { const so = new THREE.Group(); so.position.set(0, R * .34, -R * .04); so.rotation.x = -.06; F.add(so);   // sombrero de campo de ala ancha (copa, cinta y ala)
    const co = pieza(new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI * .5), asp.sombrero); co.scale.set(R * 1.06, R * .98, R * 1.12); so.add(co);
    const al = pieza(new THREE.CylinderGeometry(R * 1.72, R * 1.82, R * .07, 36), asp.sombrero, .2); al.scale.z = 1.06; al.position.y = R * .03; so.add(al);
    const ci = pieza(new THREE.CylinderGeometry(R * 1.03, R * 1.09, R * .24, 32, 1, true), asp.cinta || '#C8102E', 0); ci.scale.z = 1.055; ci.position.y = R * .17; so.add(ci); }
  let cola = null;
  if (peinado === 'cola') { cola = new THREE.Group(); cola.position.set(0, R * .35, -R * .92); F.add(cola);
    const c = pieza(new THREE.CapsuleGeometry(R * .2, R * .9, 6, 12), hair, .4); c.position.y = -R * .55; cola.add(c);
    const liga = new THREE.Mesh(new THREE.TorusGeometry(R * .17, R * .05, 6, 14), toon(asp.liga || '#C8102E')); liga.rotation.x = Math.PI / 2; cola.add(liga); }
  if (peinado === 'rizado') {   // rizos: bolitas sobre el casquete y la nuca
    for (let i = 0; i < 46; i++) { const a = i * 2.399963, h = 1 - (i + .5) / 46 * 1.08; if (h < -.3) continue; const rr = Math.sqrt(Math.max(0, 1 - h * h));
      const p = new THREE.Vector3(Math.cos(a) * rr, h, Math.sin(a) * rr); if (p.z > .35 && p.y < .45) continue;
      const b = pieza(new THREE.IcosahedronGeometry(R * .2, 1), hair, .3); b.position.set(p.x * R, p.y * R * 1.02 + R * .08, p.z * R - R * .05); F.add(b); } }
  if (asp.gorra) { const g = pieza(new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI * .5), asp.gorra); g.scale.set(R * 1.02, R * .75, R * 1.04); g.position.set(0, R * .3, -R * .02); F.add(g);
    const v = pieza(new THREE.CylinderGeometry(R * .55, R * .55, R * .06, 20, 1, false, 0, Math.PI), oscuro(asp.gorra, .85), .3); v.position.set(0, R * .32, R * .62); v.rotation.y = -Math.PI / 2; v.scale.z = .8; F.add(v); }
  // mochila en la espalda
  if (asp.bolso) { const b = pieza(new THREE.BoxGeometry(24, 30, 11, 2, 2, 2), asp.bolso, .4); b.position.set(0, 6, -19 * k); pega('Spine1', b);
    const tapa = pieza(new THREE.SphereGeometry(1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), oscuro(asp.bolso, .85), .3); tapa.scale.set(12, 6, 5.5); tapa.position.set(0, 21, -19 * k); pega('Spine1', tapa);
    for (const x of [-1, 1]) { const c = pieza(new THREE.BoxGeometry(2.4, 26, .8), oscuro(asp.bolso, .8), 0); c.position.set(x * 8.5, 11, 15); pega('Spine1', c); } }
  if (asp.escala) raiz.scale.multiplyScalar(asp.escala);
  // animaciones deterministas: tramos [nombre, t0, t1, fundido, velocidad]
  const mixer = new THREE.AnimationMixer(raiz), acc = {};
  gltf.animations.forEach(c => { const a = mixer.clipAction(c); a.play(); a.setEffectiveWeight(0); acc[c.name] = a; });
  const P = { raiz, huesos: B, cabeza: F, ojos, mixer, acc, tramos: [], habla: [], gestos: [], asp };
  /* pose del cuadro t: mezcla de movimientos + parpadeo + boca que habla (tramos P.habla = [[t0, t1], …]) + cejas (P.gestos = [[t0, t1, 'sorpresa'|'enojo'|'preocupacion'], …]) */
  let limpia = null;
  P.pose = t => {
    const w = {}; for (const n in acc) w[n] = 0;
    for (const [n, a, b, f = .3, v = 1] of P.tramos) { if (!acc[n]) throw new Error('personaje3d: no existe el movimiento ' + n); const wi = Math.min(1, Math.max(0, (t - a + f) / f)) * Math.min(1, Math.max(0, (b - t + f) / f)); if (wi > 0) { w[n] = Math.max(w[n], wi); acc[n]._lt = (t - a + f) * v; } }
    let s = 0; for (const n in w) s += w[n]; if (s < .02) { w.idle = 1; s = 1; acc.idle._lt = t; }   // hueco entre tramos: idle (sin peso, el personaje desaparecía)
    for (const n in acc) { const a = acc[n], d = a.getClip().duration; a.setEffectiveWeight(w[n] / s); if (w[n] > 0) a.time = ((a._lt % d) + d) % d; }
    // la cinemática inversa (agachar, mano, mirarA) cambia huesos después del mezclador, y este no los reescribe si la pose no cambió
    // (pausa, sad_pose): se restaura la pose limpia anterior antes de mezclar; si no, el cambio se acumula y el cuerpo se hunde
    if (limpia) limpia.forEach(([b, p, q]) => { b.position.copy(p); b.quaternion.copy(q); });
    mixer.update(0);
    if (!limpia) limpia = Object.values(B).map(b => [b, new THREE.Vector3(), new THREE.Quaternion()]); limpia.forEach(([b, p, q]) => { p.copy(b.position); q.copy(b.quaternion); });
    const bl = ((t + (asp.semilla || 0)) % 3.4) < .12; ojos.forEach(e => e.scale.y = bl ? .12 : 1);
    const hb = P.habla.some(([a, b]) => t >= a && t < b) && Math.sin(t * 22) > 0; boca.visible = !hb; bocaO.visible = hb;
    const g = (P.gestos.find(([a, b]) => t >= a && t < b) || [])[2]; const dy = g === 'sorpresa' ? R * .08 : g === 'enojo' ? -R * .05 : 0, rz = g === 'enojo' ? .35 : g === 'preocupacion' ? -.3 : 0;
    cejas.forEach((c, i) => { c.position.y = R * .33 + dy; c.rotation.z = Math.PI / 2 + (i ? 1 : -1) * (.12 + rz); });
    if (cola) cola.rotation.x = .25 + .18 * Math.sin(t * 9);
  };
  return P;
}

/* velocidad de avance (m/s) que corresponde a un movimiento, medida con el pie apoyado: si el personaje
   avanza a esta velocidad (× la velocidad de reproducción), los pies no patinan */
export function medirVelocidad(P, clip) {
  const B = P.huesos, d = P.acc[clip].getClip().duration, N = 240, L = [], Rr = [], v = new THREE.Vector3(), tr = P.tramos, mz = P.mezcla; P.mezcla = null;
  const p0 = P.raiz.position.clone(), r0 = P.raiz.rotation.clone(); P.raiz.position.set(0, 0, 0); P.raiz.rotation.set(0, 0, 0);
  for (let i = 0; i <= N; i++) { P.tramos = [[clip, -10, 99, .001]]; P.pose(10 + d * i / N); P.raiz.updateMatrixWorld(true);
    B.LeftToeBase.getWorldPosition(v); L.push([v.y, v.z]); B.RightToeBase.getWorldPosition(v); Rr.push([v.y, v.z]); }
  const vel = []; for (let i = 1; i <= N; i++) { const f = L[i][0] < Rr[i][0] ? L : Rr; vel.push(-(f[i][1] - f[i - 1][1]) / (d / N)); }
  vel.sort((x, y) => x - y); P.tramos = tr; P.mezcla = mz; P.raiz.position.copy(p0); P.raiz.rotation.copy(r0);
  return vel[Math.floor(vel.length * .5)];
}

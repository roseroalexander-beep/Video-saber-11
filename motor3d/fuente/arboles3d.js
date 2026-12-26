/* arboles3d.js · Árboles de clima templado con hojas y corteza reales (25-dic-2026, pedido de Alex: más detalle en la película)
   Los genera EZ-Tree (@dgreenheck/ez-tree, licencia MIT, Dan Greenheck), que trae sus propias texturas de hojas y corteza.
   Complementa a plantas3d.js (urapán, eucalipto, ciprés, arrayán, guayacán): aquí van las especies de otros climas.

   P3D.arb.arbol({ especie, alto, semilla, tinte, hojas }) → Group con la base en y = 0 y el alto en metros
     especie: roble, fresno, alamo, pino (también roble_chico, roble_grande, fresno_chico…) y arbusto, arbusto2, arbusto3
     tinte: color que multiplica las hojas ('#ffd27a' otoño, '#c8f0a0' primavera); hojas: 0–1, fracción de hojas (menos hojas = más liviano)
     Los árboles con la misma especie, semilla, tinte y hojas comparten geometría: repetirlos casi no cuesta.
     El grupo trae userData.hojas y userData.tronco (materiales, para cambiar el color con las estaciones) y userData.tri (triángulos).
   P3D.arb.tronco(A, y) → { x, z, r }: centro y radio del tronco a la altura y (para poner cintas, letreros o insectos encima)
   P3D.arb.viento(t, fuerza = .12) mece las hojas; se llama una vez por cuadro con el tiempo del video (determinista)
   P3D.arb.listos() → promesa que se cumple cuando las texturas de los árboles creados ya cargaron (ponerla en window.ESPERAR)
   P3D.arb.lejanos(P, { especie, semilla, alto, hojas }, sitios, estados) → un solo objeto con todos los árboles lejanos de esa especie
     como fotos del árbol real que siempre miran a la cámara (casi no cuestan al renderizar). sitios: [[x, z, escala]]
     estados (opcional): [{ tinte, sinHojas }] → I.userData.estado(k) cambia la foto (estaciones); sin estados, una sola foto
   P3D.arb.hdri(P, nombre, intensidad) cambia la luz ambiental por la de una foto real de 360° (CC0, Poly Haven vía @pmndrs/assets):
     bosque, parque, ciudad, atardecer, amanecer, noche, cielo, taller. El fondo sigue siendo el cielo del motor. */
import * as THREE from 'three';
import { Tree } from '@dgreenheck/ez-tree';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { silueta } from './plantas3d.js';
import hForest from '@pmndrs/assets/hdri/forest.exr.js';
import hPark from '@pmndrs/assets/hdri/park.exr.js';
import hCity from '@pmndrs/assets/hdri/city.exr.js';
import hSunset from '@pmndrs/assets/hdri/sunset.exr.js';
import hDawn from '@pmndrs/assets/hdri/dawn.exr.js';
import hNight from '@pmndrs/assets/hdri/night.exr.js';
import hSky from '@pmndrs/assets/hdri/sky.exr.js';
import hWorkshop from '@pmndrs/assets/hdri/workshop.exr.js';

const ESP = { roble: 'Oak Medium', roble_chico: 'Oak Small', roble_grande: 'Oak Large', fresno: 'Ash Medium', fresno_chico: 'Ash Small', fresno_grande: 'Ash Large',
  alamo: 'Aspen Medium', alamo_chico: 'Aspen Small', alamo_grande: 'Aspen Large', pino: 'Pine Medium', pino_chico: 'Pine Small', pino_grande: 'Pine Large',
  arbusto: 'Bush 1', arbusto2: 'Bush 2', arbusto3: 'Bush 3' };
export const ESPECIES = Object.keys(ESP);
const MEM = {}, HOJAS = new Set(), MATS = new Set();

export function arbol(o = {}) {
  const pre = ESP[o.especie || 'roble'] || o.especie, sem = o.semilla ?? 1, k = [pre, sem, o.tinte || '', o.hojas ?? 1].join('|');
  let B = MEM[k];
  if (!B) {
    const t = new Tree(); t.loadPreset(pre); t.options.seed = sem;
    if (o.tinte) t.options.leaves.tint = new THREE.Color(o.tinte).getHex();
    if (o.hojas != null && o.hojas < 1) t.options.leaves.count = Math.max(0, Math.round(t.options.leaves.count * o.hojas));
    t.generate(); t.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(t), pos = t.branchesMesh.geometry.attributes.position;
    B = MEM[k] = { t, h: bb.max.y - bb.min.y, y0: bb.min.y, tri: t.triangleCount, pos };
    HOJAS.add(t.leavesMesh.material); MATS.add(t.leavesMesh.material); MATS.add(t.branchesMesh.material);
  }
  const s = (o.alto || 10) / B.h, G = new THREE.Group(), g = new THREE.Group(); g.scale.setScalar(s); g.position.y = -B.y0 * s; G.add(g);
  for (const m of [B.t.branchesMesh, B.t.leavesMesh]) { const q = new THREE.Mesh(m.geometry, m.material); q.castShadow = true; q.receiveShadow = true; g.add(q); }
  G.userData = { hojas: B.t.leavesMesh.material, tronco: B.t.branchesMesh.material, tri: B.tri, escala: s, base: B };
  return G;
}

/* centro y radio del tronco a la altura y (en metros, coordenadas del grupo). Sube desde la base siguiendo el tronco:
   en cada altura toma los vértices cercanos al centro anterior, así no lo confunden las ramas */
export function tronco(A, y) {
  const U = A.userData, B = U.base, s = U.escala, P = B.pos, T = B.tabla || (B.tabla = []), paso = .1 / s;
  if (!T.length) { let c = [0, 0], r = 1e9;
    for (let k = 0; k < 400; k++) { const yl = B.y0 + (k + .5) * paso, sel = [];
      for (let i = 0; i < P.count; i++) { if (Math.abs(P.getY(i) - yl) > paso * .8) continue; const x = P.getX(i), z = P.getZ(i), d = Math.hypot(x - c[0], z - c[1]); if (d < r * 1.6 + paso * 2) sel.push([x, z]); }
      if (!sel.length) break; const cx = sel.reduce((a, p) => a + p[0], 0) / sel.length, cz = sel.reduce((a, p) => a + p[1], 0) / sel.length;
      const rr = sel.reduce((a, p) => a + Math.hypot(p[0] - cx, p[1] - cz), 0) / sel.length; c = [cx, cz]; r = rr; T.push([cx, cz, rr]); } }
  const k = Math.max(0, Math.min(T.length - 1, Math.round(y / .1 - .5))), q = T[k] || [0, 0, .2 / s];
  return { x: q[0] * s, z: q[1] * s, r: q[2] * s };
}

export function viento(t, f = .12) {
  HOJAS.forEach(m => { const sh = m.userData.shader; if (!sh) return; sh.uniforms.uTime.value = t; sh.uniforms.uWindStrength.value.set(f, 0, f); });
}

export function listos() {
  const ok = () => [...MATS].every(m => ['map', 'normalMap', 'aoMap', 'roughnessMap'].every(k => !m[k] || (m[k].image && (m[k].image.complete !== false) && (m[k].image.width || m[k].image.naturalWidth))));
  return new Promise(res => { const mira = () => ok() ? (MATS.forEach(m => ['map', 'normalMap', 'aoMap', 'roughnessMap'].forEach(k => m[k] && (m[k].needsUpdate = true))), res()) : setTimeout(mira, 30); mira(); });
}

export function lejanos(P, o, sitios, estados = [{}]) {
  const A = arbol(o), U = A.userData, mh = U.hojas, c0 = mh.color.clone(), v0 = mh.visible, fotos = [];
  for (const e of estados) { mh.color.set(e.tinte || '#ffffff'); mh.visible = !e.sinHojas; fotos.push(silueta(P.r, { g: A }, 384)); }
  mh.color.copy(c0); mh.visible = v0;
  const f0 = fotos[0], I = new THREE.InstancedMesh(f0.geo, f0.mat, sitios.length), Ob = new THREE.Object3D();
  sitios.forEach(([x, z, k = 1], i) => { Ob.position.set(x, 0, z); Ob.scale.setScalar(k); Ob.rotation.set(0, (i * 2.399) % 6.283, 0); Ob.updateMatrix(); I.setMatrixAt(i, Ob.matrix); });
  I.receiveShadow = true; I.castShadow = false; I.frustumCulled = false;
  I.userData.estado = k => { const f = fotos[Math.max(0, Math.min(fotos.length - 1, k))]; if (I.material.map !== f.mat.map) I.material.map = f.mat.map; };
  return I;
}

const HDR = { bosque: hForest, parque: hPark, ciudad: hCity, atardecer: hSunset, amanecer: hDawn, noche: hNight, cielo: hSky, taller: hWorkshop };
export function hdri(P, nombre = 'parque', intensidad) {
  const src = HDR[nombre]; if (!src) throw new Error('hdri: no existe ' + nombre + ' (hay: ' + Object.keys(HDR).join(', ') + ')');
  const bin = atob(src.slice(src.indexOf(',') + 1)), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const L = new EXRLoader(); L.setDataType(THREE.HalfFloatType); const d = L.parse(u.buffer);
  const tex = new THREE.DataTexture(d.data, d.width, d.height, d.format, d.type); tex.colorSpace = THREE.LinearSRGBColorSpace; tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.minFilter = tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false; tex.flipY = false; tex.needsUpdate = true;
  const pm = new THREE.PMREMGenerator(P.r); P.sc.environment = pm.fromEquirectangular(tex).texture; pm.dispose(); tex.dispose();
  if (intensidad != null) P.sc.environmentIntensity = intensidad;
  return P.sc.environment;
}

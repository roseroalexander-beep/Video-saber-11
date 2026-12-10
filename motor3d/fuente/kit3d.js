/* kit3d.js · Película 3D AlexRMate dentro del motor (dic-2026)
   crearPelicula(contenedor) pone un lienzo WebGL de 1010×720 dentro de #movieW (la película sin marco del motor v3)
   y devuelve P = { r, sc, cam, sol, M, plano, render, foto, enfocarSol }.
   Kit de escenario: suelo, calle, casa, filaCasas, tienda, arbol, montanas, poste, letrero, reloj, etiqueta, polvo, aves.
   Movimiento: trayecto (avance sin patinar), pasos (sonido de los pies). Todo es determinista con t.
   Con { atm: 'mediodia' | 'nublado' | 'atardecer' | 'noche' } la película pasa al estilo Grafito Cinemático (cine3d.js):
   materiales físicos con textura (estuco, teja, empedrado), cielo y luz del momento del día, faroles y ventanas que se encienden. */
import * as THREE from 'three';
import { toon, toonNuevo } from './personaje3d.js';
import { crearPeliculaCine } from './cine3d.js';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
export const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export function azar(semilla = 11) { let s = semilla; return () => (s = (s * 16807) % 2147483647) / 2147483647; }

/* texto sobre lienzo → textura (letreros, avisos, etiquetas) */
export function texto(txt, w, h, fondo, color, px, fuente = 'Poppins') {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  if (fondo) { g.fillStyle = fondo; g.fillRect(0, 0, w, h); }
  g.fillStyle = color; g.font = `700 ${px}px ${fuente}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, w / 2, h / 2 + 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

/* op: { cielo: [arriba, medio, horizonte, abajo], niebla: [color, cerca, lejos], sol: color, solI, cieloLuz, sueloLuz, hemiI, fov } */
export function crearPelicula(contenedor, op = {}) {
  if (op.atm) return crearPeliculaCine(contenedor, op);   // estilo Grafito Cinemático según el momento del día
  const W = 1010, H = 720, r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
  r.setPixelRatio(1); r.setSize(W, H); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap; r.outputColorSpace = THREE.SRGBColorSpace;
  r.domElement.style.cssText = 'position:absolute;left:0;top:0;width:1010px;height:720px';
  contenedor.appendChild(r.domElement);
  const sc = new THREE.Scene();
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; { const c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 256), C = op.cielo || ['#e9f2f4', '#d7eaf5', '#fbe6c8', '#f7d9b0'];
    C.forEach((col, i) => g.addColorStop(i / (C.length - 1), col)); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }
  const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; sc.background = ct;
  const N = op.niebla || ['#f3e3cb', 30, 95]; sc.fog = new THREE.Fog(N[0], N[1], N[2]);
  const cam = new THREE.PerspectiveCamera(op.fov || 34, W / H, .1, 400);
  sc.add(new THREE.HemisphereLight(op.cieloLuz || '#eef5f8', op.sueloLuz || '#b9c99a', op.hemiI ?? 1.35));
  const sol = new THREE.DirectionalLight(op.sol || '#ffe2b5', op.solI ?? 2.7); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048);
  sol.shadow.bias = -.0004; sol.shadow.normalBias = .03; Object.assign(sol.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 70 }); sc.add(sol, sol.target);
  const dirSol = new THREE.Vector3(...(op.dirSol || [-9, 13, 8]));
  const M = (geo, color, x = 0, y = 0, z = 0, sombra = true) => { const m = new THREE.Mesh(geo, color.isMaterial ? color : toon(color)); m.position.set(x, y, z); m.castShadow = sombra; m.receiveShadow = true; sc.add(m); return m; };
  const P = { W, H, r, sc, cam, sol, M, THREE };
  /* la luz del sol sigue a la acción para que las sombras salgan nítidas donde mira la cámara */
  P.enfocarSol = (x, z = 0) => { sol.target.position.set(x, 0, z); sol.position.set(x + dirSol.x, dirSol.y, z + dirSol.z); };
  /* plano de cámara: de A a B con u (0–1, ya suavizado). A/B = { pos: [x,y,z], mira: [x,y,z], fov } */
  P.plano = (A, B, u) => { const L = (a, b) => a.map((v, i) => lerp(v, b[i], u)); cam.position.set(...L(A.pos, B.pos)); cam.lookAt(...L(A.mira, B.mira)); cam.fov = lerp(A.fov || 34, B.fov || A.fov || 34, u); cam.updateProjectionMatrix(); };
  /* cámara en mano muy leve (no más de 2 cm) */
  P.enMano = (t, k = 1) => { cam.position.x += Math.sin(t * 1.7) * .02 * k; cam.position.y += Math.sin(t * 2.3 + 1) * .015 * k; };
  P.render = () => r.render(sc, cam);
  /* foto para la portada: fija la escena con fn() y devuelve la imagen (dataURL) */
  P.foto = fn => { fn(); r.render(sc, cam); return r.domElement.toDataURL('image/jpeg', .92); };
  return P;
}

/* ------------------------------ escenario ------------------------------ */
export function suelo(P, color) { const m = P.M(new THREE.PlaneGeometry(500, 500), P.cine ? toonNuevo({ color: color || '#3d3a26', roughness: .95 }) : (color || '#b6cf8e'), 0, 0, 0, false); m.rotation.x = -Math.PI / 2; return m; }
/* calle a lo largo de x: { z, ancho, color, juntas, anden: {z, color} } */
export function calle(P, o = {}) {
  const z = o.z ?? .1, a = o.ancho ?? 6.4;
  if (P.cine) { const T = P.tex;   // empedrado; mojado (charcos que reflejan) solo si la atmósfera lo pide
    P.M(new THREE.PlaneGeometry(160, a), toonNuevo({ color: '#ffffff', map: T.piedra, ...(P.A.humedo ? { roughnessMap: T.charcos, roughness: 1 } : { roughness: .94 }), metalness: .05 }), 10, .02, z, false).rotation.x = -Math.PI / 2;
    if (o.anden !== false) P.M(new THREE.BoxGeometry(160, .18, 1.3), toonNuevo({ color: (o.anden && o.anden.color) || '#6e6a62', roughness: .7 }), 10, .09, (o.anden && o.anden.z) ?? z - a / 2 - .65, false);
    return; }
  P.M(new THREE.BoxGeometry(160, .04, a), o.color || '#d9ccb5', 10, .02, z, false);
  if (o.juntas !== false) for (let i = 0; i < 54; i++) P.M(new THREE.BoxGeometry(.06, .05, a - .2), o.juntas || '#cdbfa6', -70 + i * 3, .045, z, false);
  if (o.anden !== false) P.M(new THREE.BoxGeometry(160, .18, 1.3), (o.anden && o.anden.color) || '#ece4d4', 10, .09, (o.anden && o.anden.z) ?? z - a / 2 - .65, false);
}
const techoGeo = (w, d, h) => { const s = new THREE.Shape(); s.moveTo(-d / 2 - .35, 0); s.lineTo(0, h); s.lineTo(d / 2 + .35, 0); s.lineTo(-d / 2 - .35, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: w + .5, bevelEnabled: false }); g.translate(0, 0, -(w + .5) / 2); g.rotateY(Math.PI / 2); return g; };
/* casa de pueblo con zócalo, puerta, ventanas con postigos y techo de teja: { x, z, ancho, alto, fondo, muro, zocalo, puerta, techo, ventanas } */
export function casa(P, o) {
  const { x, z = -6.1 } = o, w = o.ancho || 4.5, h = o.alto || 3.2, d = o.fondo || 4, fr = z + d / 2;
  if (P.cine) { const T = P.tex, k = o.k ?? Math.abs(Math.round(x * 7)), pu = o.puerta || '#1e5e58';
    P.vLuz = P.vLuz || toonNuevo({ color: '#2a1a0e', emissive: '#ffb767', emissiveIntensity: P.A.ventanas, roughness: .2 }); P.vOsc = P.vOsc || toonNuevo({ color: '#1b2a30', roughness: .15, metalness: .4 });
    P.M(new THREE.BoxGeometry(w, h, d), toonNuevo({ color: o.muro || '#e9e1d2', map: T.estuco }), x, h / 2, z);
    P.M(new THREE.BoxGeometry(w + .04, .7, d + .04), toonNuevo({ color: o.zocalo || '#1e5e58', roughness: .6 }), x, .35, z);
    P.M(techoGeo(w, d, 1.3), toonNuevo({ color: '#ffffff', map: T.teja }), x, h, z);
    P.M(new THREE.BoxGeometry(1.1, 2.15, .1), toonNuevo({ color: pu, roughness: .55 }), x - w * .18, 1.08, fr + .02);
    for (const q of (o.ventanas || [.2, .72])) { if (w < 4 && q > .5) continue; const wx = x - w / 2 + w * q + .9, on = P.A.ventanas > 0 && (k + q * 10) % 3 < 1.4;   // unas ventanas encendidas, otras no
      P.M(new THREE.BoxGeometry(1.0, 1.15, .08), on ? P.vLuz : P.vOsc, wx, 1.75, fr + .03, false); P.M(new THREE.BoxGeometry(1.25, .14, .2), toonNuevo({ color: '#d8cfc0' }), wx, 1.12, fr + .08);
      P.M(new THREE.BoxGeometry(.18, 1.25, .12), toonNuevo({ color: pu, roughness: .55 }), wx - .62, 1.75, fr + .06); P.M(new THREE.BoxGeometry(.18, 1.25, .12), toonNuevo({ color: pu, roughness: .55 }), wx + .62, 1.75, fr + .06); }
    return; }
  P.M(new THREE.BoxGeometry(w, h, d), o.muro || '#f7f3ea', x, h / 2, z);
  P.M(new THREE.BoxGeometry(w + .04, .7, d + .04), o.zocalo || '#2f7d6d', x, .35, z);
  P.M(techoGeo(w, d, 1.3), o.techo || '#c65b3e', x, h, z);
  P.M(new THREE.BoxGeometry(1.1, 2.15, .1), o.puerta || '#2f7d6d', x - w * .18, 1.08, fr + .02);
  for (const k of (o.ventanas || [.2, .72])) { if (w < 4 && k > .5) continue; const wx = x - w / 2 + w * k + .9;
    P.M(new THREE.BoxGeometry(1.0, 1.15, .08), '#5f8fb0', wx, 1.75, fr + .03); P.M(new THREE.BoxGeometry(1.25, .14, .2), '#f6f1e7', wx, 1.12, fr + .08);
    P.M(new THREE.BoxGeometry(.18, 1.25, .12), o.puerta || '#2f7d6d', wx - .62, 1.75, fr + .06); P.M(new THREE.BoxGeometry(.18, 1.25, .12), o.puerta || '#2f7d6d', wx + .62, 1.75, fr + .06); }
}
/* fila de casas de colores entre desde y hasta (x); paleta = [[muro, zócalo, puerta], …] */
export function filaCasas(P, o = {}) {
  const pal = o.paleta || (P.cine ? [['#e9e1d2', '#1e5e58', '#8f2a1c'], ['#e2cf9e', '#2d4f7a', '#1e5e58'], ['#c9d6d8', '#8f2a1c', '#5a3c6e'], ['#dcbfae', '#1e5e58', '#9b6326'], ['#d3d9c3', '#5a3c6e', '#1e5e58'], ['#e9e1d2', '#9b6326', '#2d4f7a']]   // colores de pueblo gastados por el sol
    : [['#f7f3ea', '#2f7d6d', '#2f7d6d'], ['#f6e7b8', '#3d6fa8', '#3d6fa8'], ['#dcebf2', '#c8553d', '#8a3b2e'], ['#f4d8cc', '#2f7d6d', '#1f6f5a'], ['#eaf2dc', '#7a4e9a', '#5b4a8a'], ['#f7f3ea', '#d08a2e', '#a0522d']]);
  let x = o.desde ?? -30, i = 0; while (x < (o.hasta ?? 15)) { const w = 4 + (i % 3) * 1.1, h = 3 + (i % 2) * .5, c = pal[i % pal.length];
    casa(P, { x: x + w / 2, z: o.z ?? -6.1, ancho: w, alto: h, muro: c[0], zocalo: c[1], puerta: c[2], techo: o.techo, k: i }); x += w + .25; i++; }
}
/* local con aviso y persiana metálica: { x, z, ancho, alto, muro, zocalo, aviso, avisoColor, avisoTexto } → { persiana, puertaX, frente } */
export function tienda(P, o) {
  const { x, z = -6.1 } = o, w = o.ancho || 6.4, h = o.alto || 3.8, d = 4, fr = z + d / 2;
  if (P.cine) { const T = P.tex, A = P.A;
    P.M(new THREE.BoxGeometry(w, h, d), toonNuevo({ color: o.muro || '#efe6d6', map: T.estuco }), x, h / 2, z); P.M(new THREE.BoxGeometry(w + .04, .7, d + .04), toonNuevo({ color: o.zocalo || '#7d0d1c', roughness: .55 }), x, .35, z);
    P.M(techoGeo(w, d, 1.4), toonNuevo({ color: '#ffffff', map: T.teja }), x, h, z);
    P.M(new THREE.BoxGeometry(2.4, 2.5, .12), toonNuevo({ color: '#1a0f08', emissive: '#ff9a45', emissiveIntensity: .55 * A.tienda }), x - .6, 1.25, fr, false);   // interior encendido
    const persiana = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.5, .08), toonNuevo({ color: '#ffffff', map: T.lamas, metalness: .7, roughness: .35 })); persiana.castShadow = true; persiana.position.set(x - .6, 3.55, fr + .05); P.sc.add(persiana);
    P.M(new THREE.BoxGeometry(2.7, .22, .3), toonNuevo({ color: '#4b5058', metalness: .6, roughness: .4 }), x - .6, 2.62, fr + .1);
    if (A.tienda > 0) { const l = new THREE.PointLight('#ffa255', 8 * A.tienda, 9, 2); l.position.set(x - .6, 1.6, fr + .9); P.sc.add(l); }
    if (o.aviso !== false) { const col = o.avisoColor || '#7d0d1c', mr = toonNuevo({ color: col, roughness: .5 }), tx = o.avisoTexto || 'TIENDA';
      const a = new THREE.Mesh(new THREE.BoxGeometry(4.6, .75, .1), [mr, mr, mr, mr, toonNuevo({ color: '#ffffff', map: texto(tx, 1024, 168, col, '#ffe3b0', 96), emissive: '#ffffff', emissiveMap: texto(tx, 1024, 168, '#000000', '#ffb15c', 96), emissiveIntensity: .35 + .55 * A.tienda }), mr]);
      a.position.set(x, 3.05, fr + .18); a.castShadow = true; P.sc.add(a); }
    return { persiana: k => persiana.position.y = 3.55 - 2.3 * k, puertaX: x - .6, frente: fr, x, z }; }
  P.M(new THREE.BoxGeometry(w, h, d), o.muro || '#fbf6ec', x, h / 2, z); P.M(new THREE.BoxGeometry(w + .04, .7, d + .04), o.zocalo || '#C8102E', x, .35, z); P.M(techoGeo(w, d, 1.4), o.techo || '#b64e34', x, h, z);
  P.M(new THREE.BoxGeometry(2.4, 2.5, .12), '#2a2330', x - .6, 1.25, fr);
  const pc = document.createElement('canvas'); pc.width = 64; pc.height = 256; const c = pc.getContext('2d');
  for (let y = 0; y < 256; y += 16) { c.fillStyle = '#b9bec6'; c.fillRect(0, y, 64, 10); c.fillStyle = '#8f96a1'; c.fillRect(0, y + 10, 64, 6); }
  const tx = new THREE.CanvasTexture(pc); tx.colorSpace = THREE.SRGBColorSpace;
  const persiana = new THREE.Mesh(new THREE.BoxGeometry(2.4, 2.5, .08), toonNuevo({ map: tx })); persiana.castShadow = true; persiana.position.set(x - .6, 3.55, fr + .05); P.sc.add(persiana);
  P.M(new THREE.BoxGeometry(2.7, .22, .3), '#6b7280', x - .6, 2.62, fr + .1);
  if (o.aviso !== false) { const col = o.avisoColor || '#C8102E', mt = toon(col);
    const a = new THREE.Mesh(new THREE.BoxGeometry(4.6, .75, .1), [mt, mt, mt, mt, toonNuevo({ map: texto(o.avisoTexto || 'TIENDA', 1024, 168, col, '#fff6e5', 96) }), mt]);
    a.position.set(x, 3.05, fr + .18); a.castShadow = true; P.sc.add(a); }   // el aviso va 0,18 por delante: si queda a la misma profundidad que la persiana, parpadean (z-fighting)
  /* persiana: 0 = arriba (abierta), 1 = cerrada */
  return { persiana: k => persiana.position.y = 3.55 - 2.3 * k, puertaX: x - .6, frente: fr, x, z };
}
export function arbol(P, x, z, s = 1) { if (P.cine) { P.M(new THREE.CylinderGeometry(.14 * s, .2 * s, 1.6 * s, 8), toonNuevo({ color: '#4a3320' }), x, .8 * s, z); P.M(new THREE.IcosahedronGeometry(1.15 * s, 1), toonNuevo({ color: '#3f5a2e', flatShading: true, roughness: .9 }), x, 2.2 * s, z); return; }
  P.M(new THREE.CylinderGeometry(.14 * s, .2 * s, 1.6 * s, 8), '#7a5236', x, .8 * s, z); P.M(new THREE.IcosahedronGeometry(1.15 * s, 1), toonNuevo({ color: '#5d8f4e', flatShading: true }), x, 2.2 * s, z); }
export function montanas(P, o = {}) { if (P.cine) return;   // en modo cine las cordilleras en capas ya vienen con la atmósfera
  const rnd = azar(o.semilla || 5), C = o.colores || ['#8fb3a8', '#7fa79a', '#9dbcb5'];
  for (let k = 0; k < (o.n || 14); k++) { const m = new THREE.Mesh(new THREE.ConeGeometry(16 + rnd() * 12, 12 + rnd() * 10, 7), toonNuevo({ color: C[k % C.length], flatShading: true }));
    m.position.set(-90 + k * 15 + rnd() * 6, 4, (o.z ?? -55) - rnd() * 20); P.sc.add(m); } }
export function poste(P, x, z) { if (P.cine) { const A = P.A;   // farol: se enciende de verdad al atardecer y de noche
    P.M(new THREE.CylinderGeometry(.08, .1, 4.2, 10), toonNuevo({ color: '#22201d', metalness: .6, roughness: .45 }), x, 2.1, z); P.M(new THREE.BoxGeometry(.1, .1, .5), toonNuevo({ color: '#22201d', metalness: .6, roughness: .45 }), x, 4.3, z + .15);
    P.M(new THREE.SphereGeometry(.2, 14, 10), toonNuevo({ color: '#d8d2c4', emissive: '#ffc27a', emissiveIntensity: A.faroles * .55 }), x, 4.2, z + .25, false);
    if (A.faroles > 0) { const l = new THREE.PointLight('#ffb067', A.faroles, 10, 2); l.position.set(x, 4.0, z + .4); P.sc.add(l); } return; }
  P.M(new THREE.CylinderGeometry(.08, .1, 4.2, 10), '#3d405b', x, 2.1, z); P.M(new THREE.SphereGeometry(.22, 12, 10), '#fff1c1', x, 4.25, z + .25); P.M(new THREE.BoxGeometry(.1, .1, .5), '#3d405b', x, 4.3, z + .15); }
/* letrero con poste: { texto, x, z, ancho, alto, color } (que se lea: ancho ≥ 3 y letra grande) */
export function letrero(P, o) { const w = o.ancho || 3.4, h = o.alto || .9, col = o.color || (P.cine ? '#0f4f58' : '#2f7d6d'), mt = toon(col);
  if (P.cine) { P.M(new THREE.CylinderGeometry(.08, .08, 2.7, 10), toonNuevo({ color: '#3a3a3a', metalness: .7, roughness: .4 }), o.x - w / 2 + .1, 1.35, o.z - .05);
    const hh = Math.round(512 * h / w), m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .08), [mt, mt, mt, mt, toonNuevo({ color: '#ffffff', map: texto(o.texto, 512, hh, col, '#ffe3b0', o.px || 58), emissive: '#ffffff', emissiveMap: texto(o.texto, 512, hh, '#000', '#7fdbe4', o.px || 58), emissiveIntensity: .2 + .4 * P.A.tienda }), mt]);
    m.position.set(o.x, 2.3, o.z); m.castShadow = true; P.sc.add(m); return m; }
  P.M(new THREE.CylinderGeometry(.08, .08, 2.7, 10), '#5b5f6b', o.x - w / 2 + .1, 1.35, o.z - .05);
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, .08), [mt, mt, mt, mt, toonNuevo({ map: texto(o.texto, 512, Math.round(512 * h / w), col, '#fff6e5', o.px || 58) }), mt]);
  m.position.set(o.x, 2.3, o.z); m.castShadow = true; P.sc.add(m); return m; }
/* reloj de pared: plano con UV normales delante de un aro (la tapa de un cilindro gira la imagen) → dibuja(minutos, segundos, hora) 
   En cine la cara es iluminada (con luz propia la vuelve un disco blanco el bloom) */
export function reloj(P, o) { const c0 = document.createElement('canvas'); c0.width = c0.height = 256; const tx = new THREE.CanvasTexture(c0); tx.colorSpace = THREE.SRGBColorSpace;
  const aro = P.M(new THREE.CylinderGeometry(o.r + .06, o.r + .06, .1, 40), P.cine ? toonNuevo({ color: '#2b2620', metalness: .8, roughness: .3 }) : '#2b2d42', o.x, o.y, o.z - .03); aro.rotation.x = Math.PI / 2;
  const cara = new THREE.Mesh(new THREE.CircleGeometry(o.r, 48), P.cine ? toonNuevo({ color: '#ffffff', map: tx, roughness: .5 }) : new THREE.MeshBasicMaterial({ map: tx })); cara.position.set(o.x, o.y, o.z + .03); P.sc.add(cara);
  return (min, seg, hora = 5) => { const c = c0.getContext('2d'); c.save(); c.translate(128, 128);
    c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, 124, 0, 7); c.fill(); c.strokeStyle = '#2b2d42'; c.lineWidth = 8; c.stroke();
    for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; c.lineWidth = k % 3 ? 4 : 9; c.beginPath(); c.moveTo(Math.sin(a) * 100, -Math.cos(a) * 100); c.lineTo(Math.sin(a) * 116, -Math.cos(a) * 116); c.stroke(); }
    const mano = (a, L, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.sin(a) * L, -Math.cos(a) * L); c.stroke(); };
    mano((hora + min / 60) / 12 * Math.PI * 2, 62, 11, '#2b2d42'); mano(min / 60 * Math.PI * 2, 96, 7, '#2b2d42'); mano(seg / 60 * Math.PI * 2, 104, 3, '#C8102E');
    c.fillStyle = '#C8102E'; c.beginPath(); c.arc(0, 0, 8, 0, 7); c.fill(); c.restore(); tx.needsUpdate = true; }; }
/* etiqueta flotante (dato que baja de la zona matemática): sprite siempre de frente a la cámara */
export function etiqueta(P, txt, color = '#C8102E') { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: texto(txt, 512, 200, color, '#fff6e5', 120), transparent: true, fog: false })); s.scale.set(1.15, .45, 1); P.sc.add(s); return s; }
/* polvo de la carrera: n bolitas que nacen cada dt desde t0 detrás de los pies (xFn(t)) */
export function polvo(P, o) { const L = [...Array(o.n || 30)].map((_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(.16, 10, 8), toonNuevo({ color: o.color || (P.cine ? '#b58e62' : '#e3d2b4'), transparent: true })); P.sc.add(m); return { m, tb: o.t0 + k * (o.dt || .12), z: (k % 2 ? .18 : -.12) }; });
  return t => L.forEach(p => { const age = t - p.tb, on = age > 0 && age < .7 && t < (o.t1 ?? 1e9); p.m.visible = on; if (!on) return;
    p.m.position.set(o.xFn(p.tb) - (o.dir || 1) * (.3 + age * .6), .12 + age * .5, (o.z ?? 0) + p.z); p.m.scale.setScalar(.6 + age * 2.2); p.m.material.opacity = .75 * (1 - age / .7); }); }
export function aves(P, n = 5) { const L = [...Array(n)].map(() => { const g = new THREE.Group(); for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(.5, .04, .12), toon('#3d405b')); a.position.x = s * .22; a.rotation.z = s * .4; g.add(a); } P.sc.add(g); return g; });
  return t => L.forEach((b, k) => { b.position.set(-18 + ((t * 2.2 + k * 3.1) % 40) + k, 9 + k * .7 + Math.sin(t * 2 + k) * .3, -14 - k * 2); b.children.forEach((w, j) => w.rotation.z = (j ? 1 : -1) * (.2 + .5 * Math.abs(Math.sin(t * 9 + k)))); }); }

/* ------------------------------ movimiento ------------------------------ */
/* trayecto: avance a lo largo de un eje con cambios de velocidad suaves. cambios = [[t, v, rampa], …] (v en m/s).
   Las velocidades salen de medirVelocidad × la velocidad de reproducción del movimiento, para que los pies no patinen. */
export function trayecto(x0, cambios, dur = 200) {
  const T = []; let x = x0, v = 0;
  const vAt = t => { let vv = 0; for (const [tc, vc, ra = .4] of cambios) { if (t < tc) break; vv = t < tc + ra ? lerp(vv, vc, (t - tc) / ra) : vc; } return vv; };
  for (let k = 0; k <= dur * 120; k++) { const t = k / 120; v = vAt(t); T.push([x, v]); x += v / 120; }
  const at = (t, i) => T[clamp(Math.round(t * 120), 0, T.length - 1)][i];
  return { x: t => at(t, 0), v: t => at(t, 1) };
}
/* tiempos de los pasos de un personaje (para sfx('paso', t) del motor): el pie toca el suelo y el personaje avanza */
export function pasos(per, colocar, t0, t1) {
  const v = new THREE.Vector3(), out = []; let prev = [1, 1], last = -9;
  for (let k = Math.round(t0 * 120); k <= t1 * 120; k++) { const t = k / 120, vel = colocar(t); per.pose(t); per.raiz.updateMatrixWorld(true);
    ['LeftToeBase', 'RightToeBase'].forEach((n, i) => { per.huesos[n].getWorldPosition(v); const gap = vel < 2 ? .45 : .24;
      if (prev[i] > .07 && v.y <= .07 && vel > .2 && t - last >= gap) { out.push([+t.toFixed(3), vel]); last = t; } prev[i] = v.y; }); }
  return out;
}

/* cine3d.js · Estilo «Grafito Cinemático» AlexRMate para la película 3D (dic-2026)
   La película se adapta al lugar y al momento del día (pedido de Alex, 5-dic-2026: «no necesariamente el cielo debe ser oscuro»).
   Atmósferas: mediodia · nublado (color selectivo) · atardecer · noche. Cada una fija:
     cielo, sol (color, fuerza y dirección), disco del sol o luna con rayos, nubes, cordilleras en capas, niebla de valle,
     faroles, ventanas y tienda encendidas, calle seca o mojada, polvo en el aire y el grado de color (grafito).
   Uso: P3D.crearPelicula(cont, { atm: 'atardecer' })  → materiales físicos (modo 'cine'), sombras largas, bloom y grado.
   La zona de arriba también cambia con el momento del día: P3D.zona(atm) → { fondo, css } para buildStage y VIDEO.css,
   P3D.decorarZona(BG, atm) (estrellas, vetas de nube, trazos de grafito) y P3D.pinceladas(ST, …) (arcos en las 4 esquinas: desactivados desde el 6-dic-2026). */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { modoMaterial, toon } from './personaje3d.js';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k;
const ease = x => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const azar = (semilla = 11) => { let s = semilla; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

/* ------------------------------ atmósferas ------------------------------
   sol: [color, fuerza, dirección desde la acción]   disco: [color, tamaño, posición lejana, con rayos] (luna: sin rayos)
   grado: sh/hi = tono de sombras/luces · mix · sat · sel (color selectivo: solo rojos, naranjas y dorados) · hatch (trazos de grafito)
          clar (microdetalle) · vig (viñeta: suave de día para que la película no parezca un recuadro sobre fondo claro) */
export const ATM = {
  atardecer: { cielo: [[0, '#5d7a93'], [.3, '#a9a39a'], [.55, '#f0b46a'], [.7, '#ffd47e'], [.77, '#f59a45'], [1, '#7a4a2c']],
    sol: ['#ffb459', 3.4, [-16, 5, -5]], disco: ['#fff0c2', 3.2, [-100, 17, -22], true], relleno: ['#8fb4cc', .7], hemi: ['#f2c08a', '#4a3828', .95], niebla: ['#e8b277', .011], expo: 1.12,
    faroles: 2.5, ventanas: .7, tienda: .7, estrellas: false, nubes: ['#ffd9a8', '#b47a5c', 9], valle: '#f3c48a', polvo: .9, humedo: false, montes: ['#6d5f55', '#8a7766', '#a8907a'],
    grado: { sh: [.88, .93, 1.05], hi: [1.1, .98, .84], mix: .45, sat: 1.12, sel: 0, hatch: .1, clar: .5, vig: .7 } },
  mediodia: { cielo: [[0, '#3c76a6'], [.45, '#78acd4'], [.7, '#cfe3ee'], [.78, '#eef2f2'], [1, '#8a8a7a']],
    sol: ['#fff4e0', 3.6, [-6, 15, 6]], disco: ['#fffbe8', 2.6, [-60, 75, -70], true], relleno: ['#9cc4e0', .9], hemi: ['#cfe3f2', '#5a5040', 1.35], niebla: ['#c9dbe4', .007], expo: 1.02,
    faroles: 0, ventanas: 0, tienda: .25, estrellas: false, nubes: ['#ffffff', '#9aa8b5', 8], valle: '#e3edf2', polvo: .35, humedo: false, montes: ['#4f6a5c', '#6d8578', '#93a59c'],
    grado: { sh: [.9, 1, 1.06], hi: [1.04, 1, .95], mix: .35, sat: 1.06, sel: 0, hatch: .12, clar: .55, vig: .92 } },
  nublado: { cielo: [[0, '#5e6366'], [.5, '#8d9295'], [.75, '#b9bcbd'], [1, '#6a6a64']],
    sol: ['#e9edf0', 1.5, [-4, 12, 6]], disco: null, relleno: ['#c7d2d8', 1.0], hemi: ['#c9ced2', '#4a4a44', 1.7], niebla: ['#9da3a6', .028], expo: 1.1,
    faroles: 0, ventanas: .3, tienda: .4, estrellas: false, nubes: ['#d0d4d6', '#6f7478', 14], valle: '#c4c8ca', polvo: 0, humedo: true, montes: ['#4a4e4f', '#666b6c', '#8a8e8f'],
    grado: { sh: [.96, 1, 1.03], hi: [1.02, 1, .98], mix: .3, sat: .95, sel: .85, hatch: .16, clar: .7, vig: .88 } },
  noche: { cielo: [[0, '#05080d'], [.45, '#0d1622'], [.72, '#1d2a38'], [1, '#141414']],
    sol: ['#9fb8ff', .9, [8, 14, -6]], disco: ['#f2f0e6', 2.6, [-80, 38, -60], false], relleno: ['#3b6f9a', .5], hemi: ['#2a3a55', '#141210', .35], niebla: ['#1a2230', .02], expo: 1.0,
    faroles: 11, ventanas: 2.0, tienda: 1.6, estrellas: true, nubes: ['#3a4658', '#151b24', 5], valle: '#3a4656', polvo: .5, humedo: true, montes: ['#151c22', '#1d262d', '#2a343b'],
    grado: { sh: [.75, .95, 1.15], hi: [1.12, .98, .8], mix: .5, sat: 1.0, sel: 0, hatch: .12, clar: .5, vig: .55 } },
};
/* atmósfera por nombre o propia: { base: 'atardecer', …cambios } */
export function atmosfera(a = 'atardecer') { if (typeof a === 'string') { if (!ATM[a]) throw new Error('P3D: atmósfera desconocida ' + a + ' (mediodia, nublado, atardecer, noche)'); return Object.assign({ nombre: a }, ATM[a]); }
  const b = ATM[a.base || 'atardecer']; return Object.assign({ nombre: a.base || 'atardecer' }, b, a, { grado: Object.assign({}, b.grado, a.grado || {}) }); }

/* ------------------------------ texturas procedurales (una sola vez) ------------------------------ */
let TEX = null;
function lienzo(w, h, fn) { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }
export function texturas() {
  if (TEX) return TEX; const rnd = azar(31);
  const estuco = lienzo(256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${90 + rnd() * 60},${80 + rnd() * 50},${70 + rnd() * 40},${rnd() * .09})`; const s = 1 + rnd() * 14; g.fillRect(rnd() * w, rnd() * h, s, s * (.5 + rnd())); }
    for (let i = 0; i < 9; i++) { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(60,45,30,0)'); gr.addColorStop(1, 'rgba(60,45,30,.14)'); g.fillStyle = gr; g.fillRect(rnd() * w, h * .3, 6 + rnd() * 20, h); } });
  estuco.colorSpace = THREE.SRGBColorSpace;
  const piedra = lienzo(512, 512, (g, w, h) => { g.fillStyle = '#2b2520'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = -((y / 32) % 2) * 24; x < w; x += 48) {
    const v = 70 + rnd() * 45; g.fillStyle = `rgb(${v + 18},${v + 8},${v - 6})`; g.beginPath(); g.roundRect(x + 3 + rnd() * 3, y + 3 + rnd() * 3, 40 + rnd() * 4, 25 + rnd() * 3, 9); g.fill(); } });
  piedra.colorSpace = THREE.SRGBColorSpace; piedra.repeat.set(30, 1.6);
  const charcos = lienzo(512, 512, (g, w, h) => { g.fillStyle = '#cfcfcf'; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const gr = g.createRadialGradient(0, 0, 0, 0, 0, 60 + rnd() * 90), x = rnd() * w, y = rnd() * h;
    gr.addColorStop(0, 'rgba(25,25,25,.95)'); gr.addColorStop(1, 'rgba(25,25,25,0)'); g.save(); g.translate(x, y); g.scale(2.2, 1); g.fillStyle = gr; g.fillRect(-160, -160, 320, 320); g.restore(); } });
  charcos.repeat.set(30, 1.6);
  const teja = lienzo(128, 128, (g, w, h) => { for (let y = 0; y < h; y += 16) { g.fillStyle = y % 32 ? '#9c4a2c' : '#8a3f26'; g.fillRect(0, y, w, 16); g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, y + 13, w, 3); for (let x = 0; x < w; x += 16) g.fillRect(x + (y % 32 ? 8 : 0), y, 2, 16); } });
  teja.colorSpace = THREE.SRGBColorSpace;
  const lamas = lienzo(64, 256, (g) => { for (let y = 0; y < 256; y += 16) { g.fillStyle = '#9aa0a8'; g.fillRect(0, y, 64, 10); g.fillStyle = '#5f6670'; g.fillRect(0, y + 10, 64, 6); } }); lamas.colorSpace = THREE.SRGBColorSpace;
  return TEX = { estuco, piedra, charcos, teja, lamas };
}
/* material físico (modo cine) */
export const STD = (color, op = {}) => new THREE.MeshStandardMaterial(Object.assign({ color, roughness: .85, metalness: 0 }, op));

/* ------------------------------ grado de color (grafito) ------------------------------ */
function pasoGrado(G, W, H) {
  return new ShaderPass({ uniforms: { tDiffuse: { value: null }, uT: { value: 0 }, uSh: { value: new THREE.Vector3(...G.sh) }, uHi: { value: new THREE.Vector3(...G.hi) },
      uMix: { value: G.mix }, uSat: { value: G.sat }, uSel: { value: G.sel }, uHatch: { value: G.hatch }, uClar: { value: G.clar }, uVig: { value: G.vig }, uRes: { value: new THREE.Vector2(W, H) }, uAb: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform float uT, uMix, uSat, uSel, uHatch, uClar, uVig, uAb; uniform vec3 uSh, uHi; uniform vec2 uRes; varying vec2 vUv;
    void main(){ vec2 d = vUv - .5, px = vUv * uRes, e = 2. / uRes; float ca = .006 * uAb * dot(d, d);
      vec3 c = vec3(texture2D(tDiffuse, vUv + d * ca).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - d * ca).b);
      vec3 bl = (texture2D(tDiffuse, vUv + vec2(e.x, 0.)).rgb + texture2D(tDiffuse, vUv - vec2(e.x, 0.)).rgb + texture2D(tDiffuse, vUv + vec2(0., e.y)).rgb + texture2D(tDiffuse, vUv - vec2(0., e.y)).rgb) * .25;
      c += (c - bl) * uClar;
      float l = dot(c, vec3(.299, .587, .114));
      c = mix(c, c * mix(uSh, uHi, smoothstep(.12, .7, l)), uMix * 1.4);
      float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b)), cro = mx - mn;
      float calido = smoothstep(.12, .3, cro) * step(c.b, c.g + .02) * step(c.g, c.r + .02);
      c = mix(vec3(l), c, uSat * mix(1. - uSel, 1.15, calido));
      c = (c - .5) * 1.1 + .5;
      float n0 = fract(sin(dot(floor(px / 3.), vec2(12.9898, 78.233))) * 43758.5453);
      float h1 = smoothstep(.16, .0, abs(fract((px.x + px.y) / 5.) - .5)) * smoothstep(.5, .15, l), h2 = smoothstep(.16, .0, abs(fract((px.x - px.y) / 6.) - .5)) * smoothstep(.28, .05, l);
      c *= 1. - uHatch * (h1 + h2) * (.6 + .4 * n0);
      float v = smoothstep(.9, .3, length(d * vec2(1., .8))); c *= mix(uVig, 1., v);
      float n = fract(sin(dot(px + uT * 37.3, vec2(12.9898, 78.233))) * 43758.5453); c += (n - .5) * .04;
      gl_FragColor = vec4(c, 1.); }` });
}

/* ------------------------------ película en modo cine ------------------------------ */
export function crearPeliculaCine(contenedor, op = {}) {
  modoMaterial('cine');                                   // antes de crear cualquier material (personajes y escenario)
  const A = atmosfera(op.atm), rnd = azar(op.semilla || 11);
  /* película a sangre (formato fijo desde el 6-dic-2026, pedido de Alex): todo el ancho, desde debajo de la matemática (y = 975)
     hasta el borde inferior, solo con desvanecido arriba y sin arcos de pincel. { sangre: false } vuelve al cuadro viejo de 1010 × 720. */
  const sangre = op.sangre !== false, W = op.ancho || (sangre ? 1080 : 1010), H = op.alto || (sangre ? 945 : 720);
  if (sangre) { const m = 'linear-gradient(to bottom,transparent 0,#000 130px,#000 100%)';
    Object.assign(contenedor.style, { left: '0px', top: (1920 - H) + 'px', width: W + 'px', height: H + 'px', webkitMaskImage: m, maskImage: m });
    const v = document.createElement('div'); v.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:240px;z-index:2;pointer-events:none;background:linear-gradient(to top,rgba(28,18,10,.5),rgba(28,18,10,0))';
    contenedor.appendChild(v); }   // el inglés se lee sobre la película
  /* los encuadres se escriben como si el cuadro fuera de 1010 × 720: el campo vertical crece para conservar el ancho */
  const fovAncho = f => sangre ? 2 * Math.atan(Math.tan(f * Math.PI / 360) * (1010 / 720) / (W / H)) * 180 / Math.PI : f;
  const r = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true });   // al lienzo solo llega un cuadro completo del postproceso: el suavizado ahí no cambia la imagen y cuesta
  r.setPixelRatio(op.escala || 1); r.setSize(W, H);   // { escala: 1.6, muestras: 4 }: fotos grandes y bordes suaves (simulacros)
  r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = A.expo; r.outputColorSpace = THREE.SRGBColorSpace;
  r.domElement.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px`; contenedor.appendChild(r.domElement);
  const sc = new THREE.Scene();
  const cv = document.createElement('canvas'); cv.width = 4; cv.height = 256; { const c = cv.getContext('2d'), g = c.createLinearGradient(0, 0, 0, 256); A.cielo.forEach(([k, col]) => g.addColorStop(k, col)); c.fillStyle = g; c.fillRect(0, 0, 4, 256); }
  const ct = new THREE.CanvasTexture(cv); ct.colorSpace = THREE.SRGBColorSpace; sc.background = ct; sc.fog = new THREE.FogExp2(A.niebla[0], A.niebla[1]);
  { const es = new THREE.Scene(), g = new THREE.SphereGeometry(50, 32, 16), cols = [], pos = g.attributes.position, cA = new THREE.Color(A.cielo[1][1]), cH = new THREE.Color(A.cielo[A.cielo.length - 2][1]), cS = new THREE.Color(A.hemi[1]);
    for (let i = 0; i < pos.count; i++) { const y = pos.getY(i) / 50, c = y > .25 ? cA : y > -.05 ? cH : cS; cols.push(c.r, c.g, c.b); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); es.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    sc.environment = new THREE.PMREMGenerator(r).fromScene(es, .04).texture; sc.environmentIntensity = .55; }
  const cam = new THREE.PerspectiveCamera(fovAncho(op.fov || 34), W / H, .1, 400);
  sc.add(new THREE.HemisphereLight(A.hemi[0], A.hemi[1], A.hemi[2]));
  const sol = new THREE.DirectionalLight(A.sol[0], A.sol[1]); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0004; sol.shadow.normalBias = .03;
  Object.assign(sol.shadow.camera, { left: -16, right: 16, top: 16, bottom: -16, near: 1, far: 80 }); sc.add(sol, sol.target);
  const relleno = new THREE.DirectionalLight(A.relleno[0], A.relleno[1]); relleno.position.set(10, 7, 12); sc.add(relleno);
  const cara = new THREE.DirectionalLight('#ffd9b0', .8); sc.add(cara, cara.target);   // luz suave desde la cámara para leer las caras
  const M = (geo, color, x = 0, y = 0, z = 0, sombra = true) => { const m = new THREE.Mesh(geo, color.isMaterial ? color : toon(color)); m.position.set(x, y, z); m.castShadow = sombra; m.receiveShadow = true; sc.add(m); return m; };

  /* lo lejano sigue a la cámara (cordilleras, sol, nubes, niebla de valle, estrellas): se ve hacia el fondo (−z) y hacia los lados (±x) */
  const lejos = new THREE.Group(); sc.add(lejos);
  [[-42, 16, A.montes[0], 5], [-62, 24, A.montes[1], 9], [-88, 34, A.montes[2], 13]].forEach(([z, alto, col, sem]) => [0, 1, 2].forEach(frente => {
    const sh = new THREE.Shape(); sh.moveTo(-220, -5);
    for (let x = -220; x <= 220; x += 2) sh.lineTo(x, alto * (.5 + .25 * Math.sin(x * .021 + sem + frente) + .12 * Math.sin(x * .067 + sem * 2) + .09 * Math.abs(Math.sin(x * .19 + sem)) + .04 * Math.sin(x * .53 + sem) + .02 * Math.sin(x * 1.7)));
    sh.lineTo(220, -5); const geo = new THREE.ShapeGeometry(sh), pos = geo.attributes.position, cc = [], c0 = new THREE.Color(col), cf = new THREE.Color(A.valle);
    for (let i = 0; i < pos.count; i++) { const k = clamp(1 - pos.getY(i) / (alto * .8)); const c = c0.clone().lerp(cf, k * .55); cc.push(c.r, c.g, c.b); }   // bruma en la base
    geo.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3)); const m = new THREE.Mesh(geo, STD('#ffffff', { roughness: 1, vertexColors: true }));
    if (frente === 1) { m.rotation.y = Math.PI / 2; m.position.set(z * 1.25, 0, 0); } else if (frente === 2) { m.rotation.y = -Math.PI / 2; m.position.set(-z * 1.25, 0, 0); } else m.position.set(0, 0, z); lejos.add(m); }));
  const lienzoA = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  let disco = null, rayos = null;
  if (A.disco) { const [col, tam, p, conRayos] = A.disco;
    disco = new THREE.Mesh(new THREE.SphereGeometry(tam, 24, 16), new THREE.MeshBasicMaterial({ color: col, fog: false })); disco.position.set(...p); lejos.add(disco);
    if (conRayos) { rayos = new THREE.Sprite(new THREE.SpriteMaterial({ fog: false, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: lienzoA(512, 512, (g) => { g.translate(256, 256);
      const rg = g.createRadialGradient(0, 0, 0, 0, 0, 256); rg.addColorStop(0, 'rgba(255,236,190,.85)'); rg.addColorStop(.1, 'rgba(255,200,120,.32)'); rg.addColorStop(1, 'rgba(255,170,80,0)'); g.fillStyle = rg; g.fillRect(-256, -256, 512, 512);
      for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2 + (i % 3) * .05, L = 150 + (i % 4) * 30; g.save(); g.rotate(a); const lg = g.createLinearGradient(0, 0, L, 0); lg.addColorStop(0, 'rgba(255,230,170,.42)'); lg.addColorStop(1, 'rgba(255,200,120,0)');
        g.fillStyle = lg; g.beginPath(); g.moveTo(0, -2.5); g.lineTo(L, -.4); g.lineTo(L, .4); g.lineTo(0, 2.5); g.fill(); g.restore(); } }) })); rayos.position.copy(disco.position); lejos.add(rayos); } }
  const nubeTex = (top, bot, sem) => lienzoA(512, 256, (g) => { const rr = azar(sem); g.filter = 'blur(7px)';
    for (let i = 0; i < 90; i++) { const x = 30 + rr() * 452, y = 128 + (rr() - .5) * 50 - Math.sin((x - 30) / 452 * Math.PI) * 26, rad = 14 + rr() * 34;
      const gr = g.createRadialGradient(x, y - rad * .35, 0, x, y, rad); gr.addColorStop(0, top); gr.addColorStop(.55, bot); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.globalAlpha = .22 + rr() * .2; g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rad * 1.8, rad, 0, 0, 7); g.fill(); }
    g.filter = 'blur(10px)'; g.globalCompositeOperation = 'source-atop'; const sb = g.createLinearGradient(0, 80, 0, 200); sb.addColorStop(0, 'rgba(0,0,0,0)'); sb.addColorStop(1, bot); g.globalAlpha = .5; g.fillStyle = sb; g.fillRect(0, 0, 512, 256); });
  const nubes = [...Array(A.nubes[2])].map((_, k) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: nubeTex(A.nubes[0], A.nubes[1], 7 + k * 13), transparent: true, depthWrite: false, fog: false, opacity: .9 }));
    const sz = 36 + rnd() * 34, a = Math.PI * (.95 + .6 * k / A.nubes[2]) + rnd() * .1, R = 105 + rnd() * 25; sp.scale.set(sz * 1.5, sz * .38, 1); sp.userData = [R * Math.cos(a), 18 + rnd() * 20, R * Math.sin(a)]; lejos.add(sp); return sp; });
  const nieblaT = lienzoA(512, 128, (g) => { for (let i = 0; i < 60; i++) { const x = rnd() * 512, y = 64 + (rnd() - .5) * 50, rad = 30 + rnd() * 50, gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x - rad, y - rad, rad * 2, rad * 2); } });
  nieblaT.wrapS = THREE.RepeatWrapping;
  const valles = [[-50, 4], [-74, 7], [-96, 10]].flatMap(([z, y], k) => [0, 1, 2].map(frente => { const m = new THREE.Mesh(new THREE.PlaneGeometry(320, 18), new THREE.MeshBasicMaterial({ map: nieblaT.clone(), color: A.valle, transparent: true, depthWrite: false, opacity: A.estrellas ? .35 : .75 }));
    if (frente === 1) { m.rotation.y = Math.PI / 2; m.position.set(z * 1.25, y, 0); } else if (frente === 2) { m.rotation.y = -Math.PI / 2; m.position.set(-z * 1.25, y, 0); } else m.position.set(0, y, z); m.userData = k; lejos.add(m); return m; }));
  if (A.estrellas) { const g = new THREE.BufferGeometry(), p = []; for (let i = 0; i < 1400; i++) { const a = rnd() * Math.PI * 2, e = .12 + rnd() * 1.3; p.push(160 * Math.cos(e) * Math.cos(a), 160 * Math.sin(e), 160 * Math.cos(e) * Math.sin(a)); }
    g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); lejos.add(new THREE.Points(g, new THREE.PointsMaterial({ color: '#dfe8ff', size: .35, fog: false }))); }
  /* polvo en el aire (motas que brillan con la luz); ninguna pegada al lente */
  const pSpr = lienzoA(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,220,170,1)'); gr.addColorStop(1, 'rgba(255,220,170,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const NP = A.polvo > 0 ? 500 : 0, pg = new THREE.BufferGeometry(), pp = new Float32Array(Math.max(1, NP) * 3), base = [...Array(NP)].map(() => [rnd() * 14 - 7, rnd() * 4 + .2, rnd() * 6 - 3, rnd() * 6.28]);
  pg.setAttribute('position', new THREE.BufferAttribute(pp, 3));
  if (NP) sc.add(new THREE.Points(pg, new THREE.PointsMaterial({ map: pSpr, size: .05, transparent: true, opacity: .8 * A.polvo, depthWrite: false, blending: THREE.AdditiveBlending, color: '#ffcf96' })));

  const comp = op.muestras ? new EffectComposer(r, new THREE.WebGLRenderTarget(W * (op.escala || 1), H * (op.escala || 1), { type: THREE.HalfFloatType, samples: op.muestras })) : new EffectComposer(r); comp.addPass(new RenderPass(sc, cam));
  comp.addPass(new UnrealBloomPass(new THREE.Vector2(W, H), .55, .55, .8)); comp.addPass(new OutputPass());
  const grade = pasoGrado(A.grado, W, H); comp.addPass(grade);

  const P = { W, H, r, sc, cam, sol, cara, M, THREE, A, cine: true, tex: texturas(), lejos, comp, grade, caraI: .8 };
  P.enfocarSol = (x, z = 0) => { sol.target.position.set(x, 0, z); sol.position.set(x + A.sol[2][0], A.sol[2][1], z + A.sol[2][2]); };
  P.plano = (Aa, B, u) => { const L = (a, b) => a.map((v, i) => lerp(v, b[i], u)); cam.position.set(...L(Aa.pos, B.pos)); cam.lookAt(...L(Aa.mira, B.mira)); cam.fov = fovAncho(lerp(Aa.fov || 34, B.fov || Aa.fov || 34, u)); cam.updateProjectionMatrix(); };
  P.fovAncho = fovAncho;
  P.enMano = (t, k = 1) => { cam.position.x += Math.sin(t * 1.7) * .02 * k; cam.position.y += Math.sin(t * 2.3 + 1) * .015 * k; };
  const dir = new THREE.Vector3();
  P.actualizar = (t = 0) => {
    lejos.position.set(cam.position.x, 0, 0);
    if (rayos) { const k = A.disco[1] * 6 * (1 + .03 * Math.sin(t * 1.3)); rayos.scale.set(k, k, 1); rayos.material.rotation = t * .02; }
    nubes.forEach(n => n.position.set(n.userData[0] + t * .25, n.userData[1], n.userData[2] + t * .1)); valles.forEach(m => { m.material.map.offset.x = t * .004 * (m.userData + 1); });
    const cx = cam.position.x;
    for (let i = 0; i < NP; i++) { const b = base[i]; let x = cx + b[0] + Math.sin(t * .3 + b[3]) * .4, y = b[1] + ((t * .08 + b[3]) % 1) * .6, z = b[2] + Math.cos(t * .25 + b[3]) * .3;
      const dx = x - cam.position.x, dy = y - cam.position.y, dz = z - cam.position.z; if (dx * dx + dy * dy + dz * dz < 2.2) y = -50; pp[i * 3] = x; pp[i * 3 + 1] = y; pp[i * 3 + 2] = z; }
    pg.attributes.position.needsUpdate = true;
    cam.getWorldDirection(dir); cara.position.copy(cam.position).add(new THREE.Vector3(.8, 1.2, .5)); cara.target.position.copy(cam.position).addScaledVector(dir, 3); cara.intensity = P.caraI;
    grade.uniforms.uT.value = t;
  };
  P.render = (t = 0) => { P.actualizar(t); comp.render(); };
  P.foto = fn => { const t = fn(); P.render(typeof t === 'number' ? t : 0); return r.domElement.toDataURL('image/jpeg', .92); };
  return P;
}

/* ------------------------------ zona de arriba según el momento del día ------------------------------
   fondo: para buildStage (continúa el cielo de la película) · css: para VIDEO.css (tiras de papel legibles sobre ese fondo) */
export const ZONA = {
  mediodia: { fondo: 'radial-gradient(ellipse 60% 26% at 16% 6%,rgba(255,251,232,.9),transparent 70%),radial-gradient(ellipse 70% 40% at 90% 60%,rgba(19,116,130,.10),transparent 70%),linear-gradient(180deg,#9fc2da 0%,#c7dce8 26%,#e6ece9 58%,#dfe3dc 100%)',
    css: { '--ink': '#14213D', '--inkrgb': '20,33,61', '--shadow': '20,33,61', '--cream': '#fff6e5', '--data': '#137482', '--hi': '#FCA311' }, trazo: 'rgba(40,46,52,.07)', bg0: '#9fc2da', bg1: '#e6ece9' },
  nublado: { fondo: 'radial-gradient(ellipse 80% 30% at 50% 0%,rgba(235,237,238,.55),transparent 70%),linear-gradient(180deg,#9aa0a3 0%,#b9bdbf 30%,#d4d6d5 62%,#cbcdcb 100%)',
    css: { '--ink': '#1b1b1b', '--inkrgb': '27,27,27', '--shadow': '0,0,0', '--cream': '#f4f2ec', '--data': '#b4500f', '--hi': '#C8102E' }, trazo: 'rgba(30,30,30,.09)', bg0: '#9aa0a3', bg1: '#d4d6d5' },
  atardecer: { fondo: 'radial-gradient(ellipse 70% 30% at 85% 47%,rgba(240,160,80,.35),transparent 70%),radial-gradient(ellipse 60% 25% at 12% 8%,rgba(120,140,190,.25),transparent 70%),linear-gradient(180deg,#232b40 0%,#363a52 32%,#56424c 54%,#8a5845 80%,#b8774b 100%)',
    css: { '--ink': '#2a1d18', '--inkrgb': '26,18,14', '--shadow': '8,5,4', '--cream': '#fff3e0', '--data': '#137482', '--hi': '#E7B270' }, trazo: 'rgba(255,220,180,.05)', bg0: '#363a52', bg1: '#b8774b' },
  noche: { fondo: 'radial-gradient(ellipse 40% 20% at 84% 8%,rgba(200,215,255,.18),transparent 70%),radial-gradient(ellipse 60% 40% at 10% 62%,rgba(19,116,130,.22),transparent 70%),linear-gradient(180deg,#05080e 0%,#0b111b 40%,#131c28 75%,#1a2430 100%)',
    css: { '--ink': '#0f1720', '--inkrgb': '8,12,18', '--shadow': '0,0,0', '--cream': '#f2ede1', '--data': '#137482', '--hi': '#E7C99F' }, trazo: 'rgba(200,215,255,.04)', bg0: '#0b111b', bg1: '#1a2430' },
};
export function zona(a = 'atardecer') { const n = typeof a === 'string' ? a : (a.base || 'atardecer'); const z = ZONA[n]; if (!z) throw new Error('P3D: zona desconocida ' + n); return Object.assign({ nombre: n }, z, { css: Object.assign({}, z.css) }); }
/* textura de la zona de arriba (dentro de #bg): trazos de grafito cruzados; estrellas de noche; vetas de nube iluminadas al atardecer */
export function decorarZona(BG, a = 'atardecer') {
  const Z = zona(a), c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none'; BG.appendChild(c);
  const g = c.getContext('2d'), rr = azar(77); g.strokeStyle = Z.trazo; g.lineWidth = 1.2;
  for (let i = 0; i < 1700; i++) { const x = rr() * 1080, y = rr() * 1920, L = 14 + rr() * 30, an = rr() < .5 ? .78 : 2.36; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(an) * L, y + Math.sin(an) * L); g.stroke(); }
  if (Z.nombre === 'noche') for (let i = 0; i < 260; i++) { const x = rr() * 1080, y = rr() * 980, r = rr() < .9 ? .8 + rr() * .9 : 1.8 + rr(); g.fillStyle = `rgba(225,232,255,${.25 + rr() * .6})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  if (Z.nombre === 'atardecer') { g.filter = 'blur(9px)'; for (let i = 0; i < 7; i++) { const y = 560 + rr() * 380, x = rr() * 900 - 100, w = 260 + rr() * 380; g.fillStyle = `rgba(255,${150 + Math.round(rr() * 50)},90,${.10 + rr() * .1})`; g.beginPath(); g.ellipse(x + w / 2, y, w / 2, 10 + rr() * 12, -.03, 0, 7); g.fill(); } g.filter = 'none'; }
  return c;
}

/* ------------------------------ pinceladas de marca: arcos curvos solo en las 4 esquinas ------------------------------
   (como en las imágenes de referencia de Alex; NO franjas diagonales arriba y abajo: no le gustan)
   Evitan el encabezado (y < 112) y los subtítulos en inglés. Se dibujan desde «desde» (después de la portada) hasta «hasta». */
export function pincelada(ctx, P0, Cc, P1, ancho, color, sem, hasta = 1, seco = .3) {
  const r = azar(sem);
  const B = u => [(1 - u) * (1 - u) * P0[0] + 2 * (1 - u) * u * Cc[0] + u * u * P1[0], (1 - u) * (1 - u) * P0[1] + 2 * (1 - u) * u * Cc[1] + u * u * P1[1]];
  const D = u => [2 * (1 - u) * (Cc[0] - P0[0]) + 2 * u * (P1[0] - Cc[0]), 2 * (1 - u) * (Cc[1] - P0[1]) + 2 * u * (P1[1] - Cc[1])];
  const N = Math.round(ancho * 1.5); ctx.lineCap = 'round';
  for (let i = 0; i < N; i++) { const o = (i / (N - 1) - .5) * ancho * (1 + .2 * (r() - .5)), w = .8 + r() * 2.8, a0 = r() * .1, a1 = Math.min(hasta, 1 - r() * seco);
    if (a1 <= a0) continue; ctx.strokeStyle = color; ctx.globalAlpha = .4 + r() * .55; ctx.lineWidth = w; ctx.beginPath();
    for (let k = 0; k <= 40; k++) { const u = a0 + (a1 - a0) * k / 40, p = B(u), d = D(u), L = Math.hypot(d[0], d[1]) || 1, ta = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), .35);
      const off = o * ta + Math.sin(u * 11 + i) * ancho * .03, px = p[0] - d[1] / L * off, py = p[1] + d[0] / L * off;
      if (k && r() < .035) { ctx.stroke(); ctx.beginPath(); ctx.moveTo(px, py); } else k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke(); }
  ctx.globalAlpha = 1;
}
export const ARCOS = [ // [P0, control, P1, ancho, color, semilla, aparece (s después de «desde»)]
  [[-20, 360], [4, 150], [190, 112], 40, '#C8102E', 3, .05], [[-20, 410], [26, 170], [235, 128], 11, '#E7C99F', 7, .2], [[-20, 300], [-4, 135], [125, 108], 16, '#8f0b20', 5, .1],
  [[1100, 350], [1078, 150], [900, 112], 30, '#D18F4B', 11, .12], [[1100, 400], [1058, 175], [860, 128], 11, '#4cc3cf', 13, .25],
  [[-20, 1600], [2, 1890], [240, 1935], 34, '#D18F4B', 17, .18], [[-20, 1660], [34, 1868], [310, 1945], 12, '#137482', 19, .3],
  [[1100, 1590], [1078, 1888], [850, 1935], 42, '#C8102E', 23, .1], [[1100, 1540], [1060, 1860], [790, 1945], 14, '#4cc3cf', 29, .22], [[1100, 1650], [1090, 1895], [925, 1940], 11, '#E7C99F', 31, .3],
];
export function pinceladas(ST, o = {}) {
  if (!o.forzar) return () => {};   // 6-dic-2026: Alex no quiere arcos de pincel (parecen un marco y quitan espacio); solo con { forzar: true }
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1920; c.style.cssText = 'position:absolute;left:0;top:0;z-index:45;pointer-events:none'; ST.appendChild(c);
  const g = c.getContext('2d'), desde = o.desde ?? 5, hasta = o.hasta ?? 1e9, arcos = o.arcos || ARCOS; let ultimo = -1;
  return t => { c.style.opacity = t > hasta ? Math.max(0, 1 - (t - hasta) / .5) : 1;           // se van al final (cierre)
    const k = Math.round(clamp((t - desde) / 1.2) * 60); if (k === ultimo) return; ultimo = k;   // solo se redibuja mientras aparecen
    g.clearRect(0, 0, 1080, 1920); if (t < desde) return;
    for (const [P0, Cc, P1, w, col, s, a] of arcos) { const p = ease((t - desde - a) / .6); if (p > 0) pincelada(g, P0, Cc, P1, w, col, s, p); } };
}

/* ------------------------------ estilo «Ilustración semirrealista» (15-dic-2026, elegido por Alex de las Muestras 6–8) ------------------------------
   Personajes y escenarios detallados del motor, pintados como la ilustración de referencia de Alex: sombras frías, luces cálidas,
   bandas de luz suaves, trazo fino en los bordes y grano de pincel. La hora del día se respeta: el cielo y la luz son los de la atmósfera base.
   Uso:  const ATM = P3D.atmIlustracion('mediodia');   // o 'nublado', 'atardecer', 'noche'
         …crearPelicula(cont, { atm: ATM })  y después  P3D.pasoIlustracion(P)  (va antes de la salida de color; una sola vez). */
const ILU_MEDIODIA = { base: 'mediodia', cielo: [[0, '#6fa4cf'], [.42, '#a9cbe4'], [.7, '#e1ecf1'], [1, '#f5efe4']], sol: ['#fff0d8', 3.4, [9, 12, 14]], disco: ['#fffbe8', 2.8, [60, 55, 85], true], relleno: ['#cfe4f4', .9],
  hemi: ['#dbe8f4', '#8a7464', 1.45], niebla: ['#dfe9ee', .003], expo: .9, polvo: .4, nubes: ['#ffffff', '#b9c6d8', 9],
  grado: { sh: [.88, .96, 1.1], hi: [1.02, 1.0, .97], mix: .4, sat: 1.14, sel: 0, hatch: 0, clar: .35, vig: .96 } };
export function atmIlustracion(base = 'mediodia', cambios = {}) {
  if (!ATM[base]) throw new Error('P3D: atmósfera desconocida ' + base + ' (mediodia, nublado, atardecer, noche)');
  const b = ATM[base], noche = base === 'noche';
  const a = base === 'mediodia' ? JSON.parse(JSON.stringify(ILU_MEDIODIA)) : { base, expo: b.expo * .92, niebla: [b.niebla[0], b.niebla[1] * .6],
    grado: { sh: noche ? [.8, .95, 1.15] : [.88, .96, 1.1], hi: noche ? [1.1, 1, .86] : [1.03, 1, .95], mix: .4, sat: b.grado.sat * 1.06, sel: 0, hatch: 0, clar: .35, vig: Math.max(b.grado.vig, noche ? .6 : .9) } };
  const todo = JSON.parse(JSON.stringify(b));   // la atmósfera completa (cielo, sol, luces…), para poder leer ATM.cielo, ATM.sol, etc. en el video
  return Object.assign(todo, a, cambios, { base, grado: Object.assign({}, b.grado, a.grado, cambios.grado || {}) });
}
/* pasada de ilustración. op: bandas (4) · mezcla de bandas (.5) · frio (sombras azuladas, .65) · calido (luces cálidas, .5) · linea (trazo, .7) · grano (.025) */
export function pasoIlustracion(P, op = {}) {
  if (P.ilustracion) return P.ilustracion;
  const o = Object.assign({ bandas: 4, mezcla: .5, frio: .65, calido: .5, linea: .7, grano: .025 }, op);
  const mat = new THREE.ShaderMaterial({ uniforms: { tDiffuse: { value: null }, uRes: { value: new THREE.Vector2(P.W, P.H) }, uB: { value: o.bandas }, uM: { value: o.mezcla }, uF: { value: o.frio }, uC: { value: o.calido }, uL: { value: o.linea }, uG: { value: o.grano } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `uniform sampler2D tDiffuse; uniform vec2 uRes; uniform float uB, uM, uF, uC, uL, uG; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      vec3 sr(vec2 uv){ vec3 c = texture2D(tDiffuse, uv).rgb; c = c / (1. + c * .18); return pow(max(c, 0.), vec3(1. / 2.2)); }
      float lu(vec3 c){ return dot(c, vec3(.299, .587, .114)); }
      void main(){ vec2 e = 1.5 / uRes; vec3 s = sr(vUv); float L = lu(s);
        float q = floor(L * uB) / uB, f = fract(L * uB), Lq = q + smoothstep(.3, .7, f) / uB, Ln = mix(L, Lq, uM);
        vec3 c = s * (Ln / max(L, 1e-3));
        c = mix(c, c * vec3(.8, .92, 1.06) + vec3(.0, .015, .04), smoothstep(.55, .12, Ln) * uF);
        c = mix(c, c * vec3(1.03, 1.0, .97), smoothstep(.55, .95, Ln) * uC);
        float tl = lu(sr(vUv + vec2(-e.x, e.y))), tr = lu(sr(vUv + e)), bl = lu(sr(vUv - e)), br = lu(sr(vUv + vec2(e.x, -e.y)));
        float gx = tr + br - tl - bl, gy = tl + tr - bl - br, ed = smoothstep(.13, .34, length(vec2(gx, gy)));
        c = mix(c, c * .45 + vec3(.07, .045, .05), ed * uL);
        c *= 1. - uG * .6 + uG * vn(vUv * uRes * vec2(.18, .5));
        c = pow(max(c, 0.), vec3(2.2)); c = c / max(1. - c * .18, .05);
        gl_FragColor = vec4(c, 1.); }` });
  const qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), qm = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); qm.frustumCulled = false; qs.add(qm);
  const paso = { enabled: true, needsSwap: true, clear: false, renderToScreen: false, mat, setSize() {}, dispose() {}, render(r, w, rd) { mat.uniforms.tDiffuse.value = rd.texture; r.setRenderTarget(this.renderToScreen ? null : w); r.render(qs, qc); } };
  const io = P.comp.passes.findIndex(p => p.isOutputPass); P.comp.passes.splice(io < 0 ? P.comp.passes.length : io, 0, paso);
  return P.ilustracion = paso;
}

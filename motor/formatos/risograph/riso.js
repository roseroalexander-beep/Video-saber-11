/* =====================================================================
   motor/formatos/risograph/riso.js · Formato «Risografía» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en RS.

   El compositor de impresión (sombreador WebGL2: placas, semitono, grano, registro corrido, golpes de registro, reflejo en el agua)
   y las herramientas de dibujo por placas (tinta, sobreimpresión, halo de papel, extremidades, IK de dos huesos) están adaptados
   del demo «risograph» de Lemo-Opuscar (riso.js y draw.js) — licencia MIT:
     Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab (Lemo-Opuscar, https://github.com/lemomo-ai/lemo-opuscar)
     Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
     (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
     publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
     subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or
     substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.
   Lo demás (cámara del mundo, personas de frente con gestos, utilería deportiva) es del motor AlexRMate.

   Cómo se usa: se dibuja cada cuadro en un lienzo de placas (R = tinta 1, G = tinta 2, B = tinta 3; 0 = sin tinta, 1 = sólido) con
   RS.tinta(a, b, c); dibujar normal tapa (reserva), RS.sobre(fn) suma tinta (sobreimpresión); RS.capa(fn) deja un halo de papel
   alrededor de las personas. RS.imprime({...}) lo pasa al sombreador, que imprime las tres tintas sobre papel tibio.
   ===================================================================== */
const RS = (() => {
  const W = 1080, H = 770;
  const TINTAS = { azul: [0, 120, 191], amarillo: [255, 232, 0], rosa: [255, 72, 176], teal: [0, 131, 138], naranja: [255, 116, 119], federal: [61, 85, 136], rojo: [255, 102, 94], girasol: [255, 181, 17] };
  const PAPEL = [246, 241, 230];
  const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;

  const FS = `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform vec2 uOff[3];      // per-plate offset (px)
uniform float uRot[3];     // per-plate slight rotation (rad, about the frame centre)
uniform float uAng[3];     // screen angle
uniform vec3 uInk[3];
uniform vec3 uPaper;
uniform float uSeed;       // changes once per "printed sheet" (12fps steps = boiling ink grain)
uniform float uBoil;       // share of ink grain that boils 0..1
uniform float uSheet;      // sheet-level variation (ink streaks / density): changes only on shot cuts, to avoid full-screen flicker
uniform float uPeriod;     // halftone dot period px
uniform float uGate[3];    // whether this plate is on the machine yet 0..1
uniform float uSweep[3];   // inking reveal: the x (px) this plate has advanced to from left to right; >= uRes.x+200 means fully revealed
uniform float uGrain;      // ink grain strength
uniform float uWaterY;     // water line (px, canvas coordinates); <0 means no water
uniform float uWaterAmp;   // reflection sway amplitude (px)
uniform float uWaterT;
uniform float uWaterSep;   // plate misregistration inside the reflection (0..1)
uniform float uRefl;       // reflection strength
uniform float uWaterB;     // lower edge of the water (px)
out vec4 o;

float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float h21s(vec2 p, float s){ return h21(p + s * 17.13); }
float vn(vec2 p, float s){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3. - 2. * f);
  float a = h21s(i, s), b = h21s(i + vec2(1, 0), s), c = h21s(i + vec2(0, 1), s), d = h21s(i + vec2(1, 1), s);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
vec2 rot(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }

float dens(int i, vec2 px){
  vec2 q = rot(px - uRes * .5, uRot[i]) + uRes * .5 - uOff[i];
  float d = texture(uTex, q / uRes)[i];
  if (uWaterY > 0. && q.y > uWaterY && q.y < uWaterB) {
    // reflection: flip about the water line, each plate sways on a sine with a different phase → the colours separate in the reflection
    float fi = float(i);
    float yy = 2. * uWaterY - q.y;
    float depth = (q.y - uWaterY);
    float w = sin(q.y * .09 + uWaterT * 2.3 + fi * 2.1) * (1. + depth * .012) + sin(q.y * .031 - uWaterT * 1.3 + fi) * .6;
    float sep = uWaterSep * (fi - 1.) * 14.;
    vec2 rq = vec2(q.x + w * uWaterAmp + sep, yy);
    float r = rq.y > 0. ? texture(uTex, rq / uRes)[i] : 0.;
    // horizontal breaks in the water (thin paper-white gaps in the ripples)
    float gap = step(.72, vn(vec2(q.x * .012, q.y * .35) + uWaterT * vec2(.8, 0), 3.));
    r *= uRefl * (1. - gap * .85);
    d = 1. - (1. - d) * (1. - r);
  }
  return d;
}

void main(){
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  // paper: warm white + fibres
  float fib = vn(px * vec2(.9, .25), 7.) * .5 + vn(px * .05, 9.) * .5;
  vec3 col = uPaper * (.975 + .03 * fib);
  for (int i = 0; i < 3; i++) {
    if (uGate[i] <= 0.001) continue;
    vec2 q = rot(px - uRes * .5, uRot[i]) + uRes * .5 - uOff[i];
    float d = dens(i, px);
    // inking reveal: inked area = x < uSweep (advances from left to right), with a slightly denser ink band at the advancing edge
    float reveal = 1. - smoothstep(-5., 5., px.x - uSweep[i]);
    float band = exp(-pow((px.x - uSweep[i]) / 22., 2.));
    if (d < .002 && band < .01) continue;
    // halftone dots: in this plate's coordinates (shift together with the misregistration)
    vec2 g = rot(q, uAng[i]) / uPeriod;
    float spot = 1. - (cos(6.2831853 * g.x) + cos(6.2831853 * g.y) + 2.) * .25; // 0..1
    // ink grain and rough plate edges
    // ink grain: the static part follows the paper (one sheet per shot), the boiling part changes once per printed sheet, with a small amplitude (uBoil)
    float n1 = mix(h21s(floor(q * .9), uSheet + float(i) * 3.1), h21s(floor(q * .9), uSeed + float(i) * 3.1), uBoil);
    float n2 = vn(q * .33, uSheet * .7 + float(i));
    float thr = spot + (n1 - .5) * .16 * uGrain + (n2 - .5) * .12;
    float dd = d * 1.06;
    float cov = smoothstep(thr - .07, thr + .07, dd);
    cov = max(cov, smoothstep(.9, 1., d) * .96);   // solid
    // white pinholes (paper showing through solids)
    float sp = h21s(floor(q * .55), uSheet * 1.3 + float(i) * 7.7 + floor(uSeed * uBoil * 2.) * 0.);
    cov *= 1. - step(.955 - .03 * uGrain, sp) * .75 * smoothstep(.4, 1., d);
    // uneven ink: streaks along the paper-feed direction (vertical) + large density patches + an overall density per sheet
    float streak = vn(vec2(q.x * .025, q.y * .0022), 11. + float(i) + uSheet * .37);
    float blot = vn(q * .004, 5. + float(i) * 2. + uSheet * .13);
    float k = .80 + .14 * streak + .08 * blot;
    k = clamp(k, 0., 1.);
    float c = clamp(cov * k * reveal + band * .45 * smoothstep(0., .25, d), 0., 1.) * uGate[i];
    col *= mix(vec3(1.), uInk[i], c);
  }
  o = vec4(col, 1.);
}`;
  let print = null, salida = null;
  function hacer(out) {
    const gl = out.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false, alpha: false });
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; };
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    const u = {}; for (const n of ['uTex', 'uRes', 'uOff', 'uRot', 'uAng', 'uInk', 'uPaper', 'uSeed', 'uBoil', 'uSheet', 'uPeriod', 'uGate', 'uSweep', 'uGrain', 'uWaterY', 'uWaterAmp', 'uWaterT', 'uWaterSep', 'uRefl', 'uWaterB']) u[n] = gl.getUniformLocation(pr, n);
    gl.viewport(0, 0, W, H);
    return function (plate, o = {}) {
      gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, plate);
      gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uRes, W, H);
      gl.uniform2fv(u.uOff, (o.off || [[0, 0], [0, 0], [0, 0]]).flat()); gl.uniform1fv(u.uRot, o.rot || [0, .0005, -.0004]); gl.uniform1fv(u.uAng, o.ang || [0.2618, 0, 1.309]);
      gl.uniform3fv(u.uInk, (o.inks || [TINTAS.azul, TINTAS.amarillo, TINTAS.rosa]).map(c => c.map(v => v / 255)).flat()); gl.uniform3fv(u.uPaper, (o.paper || PAPEL).map(v => v / 255));
      gl.uniform1f(u.uSeed, o.seed ?? 0); gl.uniform1f(u.uSheet, o.sheet ?? 0); gl.uniform1f(u.uBoil, o.boil ?? .35); gl.uniform1f(u.uPeriod, o.period ?? 6);
      gl.uniform1fv(u.uGate, o.gate || [1, 1, 1]); gl.uniform1fv(u.uSweep, o.sweep || [1e5, 1e5, 1e5]); gl.uniform1f(u.uGrain, o.grain ?? .6);
      const w = o.agua || null; gl.uniform1f(u.uWaterY, w ? w.y : -1); gl.uniform1f(u.uWaterAmp, w ? w.amp : 0); gl.uniform1f(u.uWaterT, w ? w.t : 0); gl.uniform1f(u.uWaterSep, w ? w.sep : 0); gl.uniform1f(u.uRefl, w ? w.refl : 0); gl.uniform1f(u.uWaterB, w ? (w.b ?? 1e5) : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3); };
  }
  /* el lienzo de placas y el de impresión (dentro de #movieW) */
  const plate = document.createElement('canvas'); plate.width = W; plate.height = H;
  const G0 = plate.getContext('2d', { alpha: false }); let g = G0;
  function pelicula() { const MW = document.getElementById('movieW'); salida = document.createElement('canvas'); salida.width = W; salida.height = H; salida.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(salida, MW.firstChild); print = hacer(salida); return salida; }
  const c255 = v => Math.round(Math.max(0, Math.min(1, v)) * 255);
  const tinta = (a = 0, b = 0, c = 0) => `rgb(${c255(a)},${c255(b)},${c255(c)})`;
  const T = c => Array.isArray(c) ? tinta(...c) : c;
  const cam = { x: 540, y: 385, s: 1 };
  function usar(c) { Object.assign(cam, c); g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, H / 2 - cam.y * cam.s); }
  const aPant = (x, y) => [W / 2 + (x - cam.x) * cam.s, H / 2 + (y - cam.y) * cam.s];
  function limpia(c = [0, 0, 0]) { g.globalCompositeOperation = 'source-over'; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = T(c); g.fillRect(0, 0, W, H); g.restore(); }
  function sobre(fn) { const o = g.globalCompositeOperation; g.globalCompositeOperation = 'lighter'; fn(); g.globalCompositeOperation = o; }
  const capaC = document.createElement('canvas'); capaC.width = W; capaC.height = H; const LG = capaC.getContext('2d');
  function capa(fn, halo = 5) { LG.setTransform(1, 0, 0, 1, 0, 0); LG.globalCompositeOperation = 'source-over'; LG.clearRect(0, 0, W, H); const prev = g; LG.setTransform(prev.getTransform()); g = LG; try { fn(); } finally { g = prev; }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); if (halo > 0) { g.filter = 'brightness(0)'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; g.drawImage(capaC, Math.cos(a) * halo, Math.sin(a) * halo); } g.filter = 'none'; } g.drawImage(capaC, 0, 0); g.restore(); }
  function relleno(c) { g.fillStyle = T(c); g.fill(); }
  function circulo(x, y, r, c) { g.beginPath(); g.arc(x, y, Math.max(.01, r), 0, Math.PI * 2); relleno(c); }
  function elipse(x, y, rx, ry, rot, c) { g.beginPath(); g.ellipse(x, y, Math.max(.01, rx), Math.max(.01, ry), rot, 0, Math.PI * 2); relleno(c); }
  function rect(x, y, w, h, c) { g.fillStyle = T(c); g.fillRect(x, y, w, h); }
  function rrect(x, y, w, h, r, c) { g.beginPath(); g.roundRect(x, y, w, h, r); relleno(c); }
  function poli(P, c) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.closePath(); relleno(c); }
  function mancha(P, c) { const n = P.length, m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; g.beginPath(); let s = m(P[n - 1], P[0]); g.moveTo(s[0], s[1]); for (let i = 0; i < n; i++) { const q = m(P[i], P[(i + 1) % n]); g.quadraticCurveTo(P[i][0], P[i][1], q[0], q[1]); } g.closePath(); relleno(c); }
  function linea(P, w, c, cap = 'round') { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length; i++) g.lineTo(P[i][0], P[i][1]); g.lineWidth = w; g.lineCap = cap; g.lineJoin = 'round'; g.strokeStyle = T(c); g.stroke(); }
  function curva(P, w, c) { g.beginPath(); g.moveTo(P[0][0], P[0][1]); for (let i = 1; i < P.length - 1; i++) { const q = [(P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2]; g.quadraticCurveTo(P[i][0], P[i][1], q[0], q[1]); } g.lineTo(...P[P.length - 1]); g.lineWidth = w; g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = T(c); g.stroke(); }
  function ik(a, t, l1, l2, bend = 1) { const dx = t[0] - a[0], dy = t[1] - a[1]; let d = Math.hypot(dx, dy); const dmax = l1 + l2 - .01; if (d > dmax) d = dmax; const base = Math.atan2(dy, dx), cosA = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), A = Math.acos(Math.max(-1, Math.min(1, cosA))) * bend;
    return [[a[0] + Math.cos(base + A) * l1, a[1] + Math.sin(base + A) * l1], [a[0] + Math.cos(base) * d, a[1] + Math.sin(base) * d]]; }
  function texto(s, x, y, font, c, align = 'left') { g.font = font; g.fillStyle = T(c); g.textAlign = align; g.textBaseline = 'alphabetic'; g.fillText(s, x, y); }
  /* registro corrido fijo por plano, con golpes en los acentos (≈ 10 px que se apagan en 0,25 s con un leve rebote) */
  function registro(plano, t, golpes = []) { const R = i => (hash(plano * 7.3 + i) - .5) * 4; let k = 0; for (const tg of golpes) { const u = t - tg; if (u >= 0 && u < .6) k += Math.exp(-u * 12) * Math.cos(u * 30) * 11; }
    return [[R(1) + k * .2, R(2)], [R(3) + k, R(4) - k * .6], [R(5) - k * .7, R(6) + k * .8]]; }
  function imprime(o = {}) { print(plate, o); }
  /* ---------- personas de frente (pies en 0,0; alto 100 unidades) ---------- */
  // c: {piel:[a,b,c], pelo, top, short, gorra, bigote, canas, bandera}; p: {brazos:[[ángulo hombro, codo] izq, der], piernas, cara, t, salto}
  function persona(x, y, h, c, p = {}) {
    const u = h / 100; g.save(); g.translate(x, y - (p.salto || 0) * u); g.scale(u, u);
    const piel = c.piel, top = c.top || null, piernaCol = c.piernas || piel;
    const B = p.brazos || [[12, 8], [12, 8]], r = d => d * Math.PI / 180;
    // ángulo del brazo desde la vertical hacia abajo (0 = colgando, 90 = horizontal hacia afuera, 180 = arriba); el codo suma al antebrazo
    const brazo = (lado, [a1, a2]) => { const sh = [lado * 12.5, -74], e = [sh[0] + lado * Math.sin(r(a1)) * 15, sh[1] + Math.cos(r(a1)) * 15], an = a1 + a2, m = [e[0] + lado * Math.sin(r(an)) * 14, e[1] + Math.cos(r(an)) * 14];
      linea([sh, e], 7.5, c.manga && top ? top : piel); linea([e, m], 6.5, piel); circulo(m[0], m[1], 3.6, piel); return m; };
    // piernas
    const pa = p.piernas || [0, 0];
    linea([[-6, -44], [-7 - pa[0], -22], [-7 - pa[0] * 1.4, -3]], 8.5, piernaCol); linea([[6, -44], [7 + pa[1], -22], [7 + pa[1] * 1.4, -3]], 8.5, piernaCol);
    if (c.zapato) { elipse(-8 - pa[0] * 1.4, -1.5, 5.5, 2.6, 0, c.zapato); elipse(8 + pa[1] * 1.4, -1.5, 5.5, 2.6, 0, c.zapato); }
    if (c.short) poli([[-12, -50], [12, -50], [13, -36], [1, -36], [0, -40], [-1, -36], [-13, -36]], c.short);
    // torso
    if (top) mancha([[-13, -77], [13, -77], [12, -60], [11, -46], [-11, -46], [-12, -60]], top); else mancha([[-13, -77], [13, -77], [11, -60], [9, -48], [-9, -48], [-11, -60]], piel);
    if (c.slip) poli([[-10, -50], [10, -50], [8, -42], [0, -38], [-8, -42]], c.slip);
    const mI = brazo(-1, B[0]), mD = brazo(1, B[1]);
    // bandera sobre los hombros: amarillo, azul y rojo (rojo = amarillo + rosa)
    if (c.bandera) { const ph = (p.t || 0) * 6; const ond = k => Math.sin(ph + k) * 2.5; poli([[-15, -76], [15, -76], [18 + ond(1), -54], [-18 + ond(0), -54]], [0, 1, 0]); poli([[-17 + ond(0) * .8, -60], [17 + ond(1) * .8, -60], [18 + ond(1), -54], [-18 + ond(0), -54]], [1, 0, 0]); poli([[-18 + ond(0), -54], [18 + ond(1), -54], [18.4 + ond(1), -50], [-18.4 + ond(0), -50]], [0, 1, 1]); }
    // cuello y cabeza
    rect(-3.5, -82, 7, 6, piel); elipse(0, -91, 9.5, 11, 0, piel);
    if (c.pelo) { g.beginPath(); g.moveTo(-9.8, -90); g.bezierCurveTo(-11, -104, 11, -104, 9.8, -90); g.bezierCurveTo(8, -96, -8, -96, -9.8, -90); relleno(c.pelo); if (c.peloLados) { rect(-10, -94, 2.4, 7, c.pelo); rect(7.6, -94, 2.4, 7, c.pelo); } }
    if (c.gorra) { g.beginPath(); g.moveTo(-10.5, -94); g.bezierCurveTo(-10, -106, 10, -106, 10.5, -94); g.closePath(); relleno(c.gorra); elipse(0, -94, 13, 2.4, 0, c.gorra); }
    if (c.gorroNado) { g.beginPath(); g.moveTo(-10, -91); g.bezierCurveTo(-11, -106, 11, -106, 10, -91); g.closePath(); relleno(c.gorroNado); }
    // de espaldas: la nuca cubierta de pelo, sin cara
    if (p.cara === 'nuca') { elipse(0, -92, 9.9, 11.2, 0, c.pelo || [.85, .85, .85]); if (p.sostiene) p.sostiene(mI, mD); g.restore(); return { mI: [x + mI[0] * u, y + (mI[1] - (p.salto || 0)) * u], mD: [x + mD[0] * u, y + (mD[1] - (p.salto || 0)) * u] }; }
    // cara: ojos, cejas, boca (tinta oscura = las tres placas)
    const osc = [.85, .85, .85], cara = p.cara || 'neutra';
    const ojo = cara === 'sorpresa' || cara === 'grita' ? 1.6 : 1.1;
    if (cara === 'cierra' || cara === 'feliz') { linea([[-5.4, -91], [-2.6, -91.6], [-1.6, -91]], .9, osc); linea([[1.6, -91], [2.6, -91.6], [5.4, -91]], .9, osc); }
    else { elipse(-3.8, -91, ojo * .8, ojo, 0, osc); elipse(3.8, -91, ojo * .8, ojo, 0, osc); }
    const cj = cara === 'enojo' ? [[-6, -95.5], [-2, -94.2], [2, -94.2], [6, -95.5]] : cara === 'preocupa' ? [[-6, -94.2], [-2, -95.6], [2, -95.6], [6, -94.2]] : cara === 'sorpresa' || cara === 'grita' ? [[-6, -96.6], [-2, -96.8], [2, -96.8], [6, -96.6]] : [[-6, -95.4], [-2, -95.8], [2, -95.8], [6, -95.4]];
    linea([cj[0], cj[1]], 1, c.pelo || osc); linea([cj[2], cj[3]], 1, c.pelo || osc);
    if (c.bigote) linea([[-4, -85.6], [0, -86.4], [4, -85.6]], 1.8, c.bigote);
    if (cara === 'grita' || cara === 'sorpresa') elipse(0, -84.2, 2.4, cara === 'grita' ? 2.6 : 1.8, 0, osc);
    else if (cara === 'feliz' || cara === 'sonrie') { g.beginPath(); g.arc(0, -86, 3.4, .2, Math.PI - .2); g.lineWidth = .9; g.strokeStyle = T(osc); g.stroke(); }
    else if (cara === 'preocupa') { g.beginPath(); g.arc(0, -82.6, 2.6, Math.PI + .5, -.5); g.lineWidth = .9; g.strokeStyle = T(osc); g.stroke(); }
    else linea([[-2.2, -84.6], [2.2, -84.6]], .9, osc);
    if (p.sostiene) p.sostiene(mI, mD);
    g.restore();
    return { mI: [x + mI[0] * u, y + (mI[1] - (p.salto || 0)) * u], mD: [x + mD[0] * u, y + (mD[1] - (p.salto || 0)) * u] };
  }
  return { W, H, TINTAS, PAPEL, cam, usar, aPant, pelicula, tinta, limpia, sobre, capa, circulo, elipse, rect, rrect, poli, mancha, linea, curva, ik, texto, registro, imprime, persona, get g() { return g; }, plate };
})();

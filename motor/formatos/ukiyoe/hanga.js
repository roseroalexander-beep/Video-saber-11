/* =====================================================================
   motor/formatos/ukiyoe/hanga.js · Formato «Grabado ukiyo-e» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en UK.

   Partes adaptadas del demo «ukiyoe» de Lemo-Opuscar (print.js: papel washi, fibras, motas, veta de madera, frotado del baren,
   curvas suavizadas, línea tallada de ancho variable, bokashi por pixel, bandas de niebla y sello) — licencia MIT:
     Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab (Lemo-Opuscar, https://github.com/lemomo-ai/lemo-opuscar)
     Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
     (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
     publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
     subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or
     substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.
   Lo demás (cámara del mundo, personas de perfil con caras y gestos, cartelas en letras latinas) es del motor AlexRMate.

   Rasgos: cada plano es un grabado: papel que siempre se ve, colores planos impresos de tablas distintas y un poco corridos
   de registro, línea negra tallada encima, cielos y aguas con bokashi, niebla en bandas largas, campos en franjas paralelas
   inclinadas, sello rojo. Sin sombreado de volumen: la profundidad sale de capas apiladas y encuadres audaces.
   Las personas y la naturaleza se mueven a 8 cuadros por segundo; la cámara se mueve suave.
   ===================================================================== */
const UK = (() => {
  const W = 1080, H = 770, TAU = Math.PI * 2;
  const PAL = { papel: '#eee2c6', papelD: '#e2d3b0', sumi: '#231f1c', sumiL: '#4a4540', gris: '#8b8a80', grisL: '#b3b0a2',
    prus: '#1d3a66', azul: '#4d6f98', cielo: '#8db0c6', cieloL: '#bcd0d6', beni: '#b8412f', beniL: '#e3a08a', ocre: '#cf9f4a', ocreL: '#e2c27e',
    verde: '#8aa152', verdeD: '#50703c', verdeL: '#b5c07a', pino: '#3e5a3a', te: '#5f7d3a', teL: '#93ad5e', madera: '#8a6a48', maderaD: '#5e4631', maderaL: '#b08d63',
    yeso: '#dfd2b2', blanco: '#f6efdc', piel: '#d9b28c' };
  /* azar y ruido (deterministas) */
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const h1 = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const vnoise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(h1(i), h1(i + 1), u); };
  const ss = t => { t = clamp(t); return t * t * (3 - 2 * t); };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const hexv = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16));
  const rgba = (s, a) => { const [r, g2, b] = hexv(s); return `rgba(${r},${g2},${b},${a})`; };
  function field(w, h, cell, seed) {
    const R = mulberry(seed), gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2, gg = new Float32Array(gw * gh);
    for (let i = 0; i < gg.length; i++) gg[i] = R();
    const f = new Float32Array(w * h);
    for (let y = 0; y < h; y++) { const fy = y / cell, iy = fy | 0, ty = fy - iy, sy = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < w; x++) { const fx = x / cell, ix = fx | 0, tx = fx - ix, sx = tx * tx * (3 - 2 * tx), o = iy * gw + ix;
        const a = gg[o], b = gg[o + 1], c = gg[o + gw], d = gg[o + gw + 1]; f[y * w + x] = (a + (b - a) * sx) + ((c + (d - c) * sx) - (a + (b - a) * sx)) * sy; } }
    return f;
  }
  function fbm(w, h, cells, seed, wts) { const out = new Float32Array(w * h); let tot = 0; cells.forEach((c, k) => { const wt = wts ? wts[k] : 1 / (k + 1); tot += wt; const f = field(w, h, c, seed + k * 17); for (let i = 0; i < out.length; i++) out[i] += f[i] * wt; }); for (let i = 0; i < out.length; i++) out[i] /= tot; return out; }
  function fibras(x, n, col, a, lw, seed, len = 60) { const R = mulberry(seed); x.strokeStyle = col; x.lineCap = 'round';
    for (let i = 0; i < n; i++) { let px = R() * W, py = R() * H, ang = R() * TAU; const L = len * (.3 + R()); x.globalAlpha = a * (.4 + R() * .6); x.lineWidth = lw * (.5 + R()); x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < 5; s++) { ang += (R() - .5) * .9; px += Math.cos(ang) * L / 5; py += Math.sin(ang) * L / 5; x.lineTo(px, py); } x.stroke(); } x.globalAlpha = 1; }
  /* texturas del papel y de la impresión (una vez, al tamaño de la película) */
  const TX = {};
  function texturas() {
    if (TX.papel) return;
    { const c = mk(W, H), x = c.getContext('2d'), w = 270, h = 193, m = fbm(w, h, [60, 20, 6], 11), sm = mk(w, h), sx = sm.getContext('2d'), id = sx.createImageData(w, h), [r, g2, b] = hexv(PAL.papel);
      for (let i = 0; i < w * h; i++) { const v = (m[i] - .5) * 24; id.data[i * 4] = r + v; id.data[i * 4 + 1] = g2 + v * .95; id.data[i * 4 + 2] = b + v * .8; id.data[i * 4 + 3] = 255; }
      sx.putImageData(id, 0, 0); x.imageSmoothingQuality = 'high'; x.drawImage(sm, 0, 0, W, H);
      fibras(x, 3000, '#fbf6e9', .3, 1, 7); fibras(x, 900, '#c7b893', .16, .8, 8); fibras(x, 90, '#f9f3e3', .35, 1.6, 9, 140); TX.papel = c; }
    { const c = mk(W, H), x = c.getContext('2d'); fibras(x, 1700, '#f4ead4', .1, .8, 21); fibras(x, 60, '#f4ead4', .14, 1.3, 22, 160); TX.fibra = c; }
    { const w = 540, h = 385, m = fbm(w, h, [40, 11], 31), R = mulberry(32), c = mk(w, h), x = c.getContext('2d'), id = x.createImageData(w, h), [r, g2, b] = hexv(PAL.papel);
      for (let i = 0; i < w * h; i++) { const p = .02 + .3 * Math.pow(m[i], 3.5); if (R() < p) { id.data[i * 4] = r; id.data[i * 4 + 1] = g2; id.data[i * 4 + 2] = b; id.data[i * 4 + 3] = 70 + R() * 110; } }
      x.putImageData(id, 0, 0); TX.mota = c; }
    { const w = 540, h = 385, m = fbm(w, h, [80, 24, 7], 41, [1, .45, .2]), c = mk(w, h), x = c.getContext('2d'), id = x.createImageData(w, h);
      for (let y = 0; y < h; y++) for (let X = 0; X < w; X++) { const i = y * w + X; let u = y * .07 + m[i] * 9 + Math.sin(X * .0042) * 1.4; const f = u - Math.floor(u), d = Math.abs(f - .5) * 2, li = d > .8 ? Math.pow((d - .8) / .2, 1.6) : 0, band = .5 + .5 * Math.sin(u * .9);
        id.data[i * 4] = 24; id.data[i * 4 + 1] = 20; id.data[i * 4 + 2] = 30; id.data[i * 4 + 3] = (li * .85 + band * .28) * 255; }
      x.putImageData(id, 0, 0); TX.veta = c; }
    { const c = mk(W, H), x = c.getContext('2d'), R = mulberry(61); x.filter = 'blur(6px)'; x.lineCap = 'round';
      for (let i = 0; i < 160; i++) { const cx = R() * W, cy = R() * H, r = 30 + R() * 120, a0 = R() * TAU; x.strokeStyle = rgba(PAL.papel, .05 + R() * .12); x.lineWidth = 10 + R() * 30; x.beginPath(); x.arc(cx, cy, r, a0, a0 + 1 + R() * 3.5); x.stroke(); }
      x.filter = 'none'; TX.baren = c; }
  }
  /* ---------- cámara del mundo ---------- */
  const cam = { x: 540, y: 385, s: 1 }; let g = null;
  function usar(ctx, c) { texturas(); g = ctx; Object.assign(cam, c); mundo(); }
  function mundo() { g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, H / 2 - cam.y * cam.s); }
  const pant = () => g.setTransform(1, 0, 0, 1, 0, 0);
  const lw = px => px * Math.pow(cam.s, .4) / cam.s;   // grosor de línea en el mundo: crece poco con el acercamiento
  const ocho = t => Math.floor(t * 8) / 8;               // personas y naturaleza a 8 cuadros por segundo
  function papel() { pant(); g.drawImage(TX.papel, 0, 0); mundo(); }
  /* acabado de impresión sobre todo el cuadro: veta, frotado del baren, motas y fibras del papel */
  function acabado(o = {}) { pant(); g.save(); g.globalCompositeOperation = 'multiply'; g.globalAlpha = o.veta ?? .11; g.drawImage(TX.veta, 0, 0, W, H); g.globalCompositeOperation = 'source-over';
    g.globalAlpha = o.baren ?? .55; g.drawImage(TX.baren, 0, 0); g.globalAlpha = o.mota ?? .32; g.drawImage(TX.mota, 0, 0, W, H); g.globalAlpha = 1; g.drawImage(TX.fibra, 0, 0); g.restore(); mundo(); }
  /* ---------- trazos ---------- */
  function suave(x, p, closed = false) { const n = p.length; if (n < 2) return;
    if (!closed) { x.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) x.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); x.lineTo(p[n - 1][0], p[n - 1][1]); }
    else { const m = i => [(p[i % n][0] + p[(i + 1) % n][0]) / 2, (p[i % n][1] + p[(i + 1) % n][1]) / 2]; const s0 = m(n - 1); x.moveTo(s0[0], s0[1]); for (let i = 0; i < n; i++) { const e = m(i); x.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } x.closePath(); } }
  function recto(x, p, closed = true) { x.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length; i++) x.lineTo(p[i][0], p[i][1]); if (closed) x.closePath(); }
  function denso(p, per = 6, closed = false) { const n = p.length, out = [], N = closed ? n : n - 1, P = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
    for (let i = 0; i < N; i++) { const a = P(i - 1), b = P(i), c = P(i + 1), d = P(i + 2);
      for (let s = 0; s < per; s++) { const t = s / per, t2 = t * t, t3 = t2 * t; out.push([.5 * (2 * b[0] + (-a[0] + c[0]) * t + (2 * a[0] - 5 * b[0] + 4 * c[0] - d[0]) * t2 + (-a[0] + 3 * b[0] - 3 * c[0] + d[0]) * t3), .5 * (2 * b[1] + (-a[1] + c[1]) * t + (2 * a[1] - 5 * b[1] + 4 * c[1] - d[1]) * t2 + (-a[1] + 3 * b[1] - 3 * c[1] + d[1]) * t3)]); } }
    if (!closed) out.push(p[n - 1]); return out; }
  /* línea tallada: trazo relleno de ancho variable, afinado en las puntas (w en px de pantalla) */
  function tallar(pts, w, o = {}) { const p = denso(pts, o.per || 6, !!o.closed), n = p.length; if (n < 2) return; const ww0 = lw(w), taper = o.taper || [.25, .25], seed = o.seed || 1, jit = o.jit ?? .25;
    const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const tot = L[n - 1] || 1, A = [], B = [];
    for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d; const u = L[i] / tot;
      let prof = 1; if (!o.closed) { if (u < taper[0]) prof = Math.sin(u / taper[0] * Math.PI / 2); if (u > 1 - taper[1]) prof = Math.min(prof, Math.sin((1 - u) / taper[1] * Math.PI / 2)); }
      const ww = ww0 * .5 * (.25 + .75 * prof) * (1 + jit * (vnoise(L[i] * .035 / Math.max(.4, cam.s) + seed * 13.1) - .5) * 2); A.push([p[i][0] - dy * ww, p[i][1] + dx * ww]); B.push([p[i][0] + dy * ww, p[i][1] - dx * ww]); }
    g.fillStyle = o.col || PAL.sumi; g.beginPath(); g.moveTo(A[0][0], A[0][1]); for (let i = 1; i < n; i++) g.lineTo(A[i][0], A[i][1]); for (let i = n - 1; i >= 0; i--) g.lineTo(B[i][0], B[i][1]); g.closePath(); g.fill(); }
  function linea(pts, w = 2.6, o = {}) { g.strokeStyle = o.col || PAL.sumi; g.lineWidth = lw(w); g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); (o.recta ? recto : suave)(g, pts, !!o.closed); if (o.recta && !o.closed) {} g.stroke(); }
  /* registro corrido: cada color se imprime de su propia tabla, 1,5–2,5 px fuera de la línea negra */
  const reg = col => { let s = 0; for (const ch of col) s += ch.charCodeAt(0); const a = s * 2.399; return [Math.cos(a) * 1.9 / cam.s, Math.sin(a) * 1.6 / cam.s]; };
  /* forma: color plano (corrido de registro) + línea negra (o tallada, o ninguna) */
  function forma(pts, col, o = {}) { const [dx, dy] = o.reg === false ? [0, 0] : reg(col);
    if (col) { g.save(); g.translate(dx, dy); g.beginPath(); (o.recta ? recto : suave)(g, pts, true); g.fillStyle = col; g.globalAlpha = o.a ?? 1; g.fill(); g.restore(); }
    if (o.lw === 0) return; if (o.tallar) tallar(pts, o.lw || 3, { closed: true, seed: o.seed, col: o.colL }); else linea(pts, o.lw || 2.4, { closed: true, recta: o.recta, col: o.colL }); }
  const rect = (x, y, w, h, col, o = {}) => forma([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, Object.assign({ recta: true }, o));
  function elipse(cx, cy, rx, ry, col, o = {}) { const n = 28; forma(Array.from({ length: n }, (_, i) => [cx + Math.cos(i / n * TAU) * rx, cy + Math.sin(i / n * TAU) * ry]), col, o); }
  /* bokashi: degradado frotado a mano, con el borde que ondula por columna (se arma una vez y se guarda) */
  const BK = {};
  function bokashi(clave, w, h, col, a0, a1, o = {}) { if (BK[clave]) return BK[clave]; const c = mk(w, h), x = c.getContext('2d'), id = x.createImageData(w, h), d = id.data, A = hexv(col), B = hexv(o.col2 || col), rough = o.rough ?? 22, seed = o.seed ?? 3, y0 = o.y0 ?? 0, y1 = o.y1 ?? h;
    for (let i = 0; i < w; i++) { const off = (vnoise(i * .006 + seed) - .5) * 2 * rough + (vnoise(i * .03 + seed * 5) - .5) * rough * .35;
      for (let j = 0; j < h; j++) { let u = (j - (y0 + off)) / (y1 - y0); u = u < 0 ? 0 : u > 1 ? 1 : u; const a = a0 + (a1 - a0) * u, k = (j * w + i) * 4; d[k] = A[0] + (B[0] - A[0]) * u; d[k + 1] = A[1] + (B[1] - A[1]) * u; d[k + 2] = A[2] + (B[2] - A[2]) * u; d[k + 3] = a * 255; } }
    x.putImageData(id, 0, 0); return BK[clave] = c; }
  /* niebla en banda larga de puntas redondas (suyari-gasumi) */
  function niebla(cx, cy, w, h, col = PAL.papel, a = 1) { g.save(); const gr = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0); gr.addColorStop(0, rgba(col, 0)); gr.addColorStop(.12, rgba(col, a)); gr.addColorStop(.88, rgba(col, a)); gr.addColorStop(1, rgba(col, 0));
    g.fillStyle = gr; g.beginPath(); g.moveTo(cx - w / 2 + h / 2, cy - h / 2); g.lineTo(cx + w / 2 - h / 2, cy - h / 2); g.arc(cx + w / 2 - h / 2, cy, h / 2, -Math.PI / 2, Math.PI / 2); g.lineTo(cx - w / 2 + h / 2, cy + h / 2); g.arc(cx - w / 2 + h / 2, cy, h / 2, Math.PI / 2, Math.PI * 1.5); g.fill(); g.restore(); }
  /* vapor: cintas que suben y se enroscan (a 8 cps) */
  function vapor(x, y, alto, t, fuerza = 1, o = {}) { if (fuerza <= 0) return; const tt = ocho(t);
    for (let k = 0; k < 3; k++) { const ph = (tt * .5 + k / 3) % 1, pts = []; for (let i = 0; i <= 8; i++) { const u = i / 8; pts.push([x + (k - 1) * 6 * (o.ancho || 1) + Math.sin(u * 5 + tt * 2 + k * 2) * 9 * u * (o.ancho || 1), y - u * alto * (.55 + .45 * ph)]); }
      g.save(); g.globalAlpha = fuerza * (1 - ph * .6); linea(pts, 3, { col: o.col || '#8f8b80' }); g.restore(); } }
  /* ---------- sello y cartela ---------- */
  const SC = {};
  function sello(txt, cx, cy, size, p, o = {}) { if (p <= 0) return; const key = txt + size; let c = SC[key];
    if (!c) { const pad = 6, R = mulberry(txt.length * 7 + size); c = mk(size + pad * 2, size + pad * 2); const x = c.getContext('2d'); x.fillStyle = PAL.beni; x.beginPath(); recto(x, [[pad + R() * 2, pad + R() * 2], [pad + size - R() * 2, pad + R() * 2.5], [pad + size - R() * 2, pad + size - R() * 2], [pad + R() * 2.5, pad + size - R() * 2]]); x.fill();
      x.globalCompositeOperation = 'destination-out'; x.fillStyle = '#000'; x.textAlign = 'center'; x.textBaseline = 'middle'; const L = txt.split('\n'); let fs = size * (L.length > 1 ? .36 : .5); x.font = `700 ${fs}px 'Shippori Mincho'`; const mw = Math.max(...L.map(l => x.measureText(l).width)); if (mw > size * .8) { fs *= size * .8 / mw; x.font = `700 ${fs}px 'Shippori Mincho'`; }
      L.forEach((l, i) => x.fillText(l, pad + size / 2, pad + size / 2 + (i - (L.length - 1) / 2) * size * .4));
      for (let i = 0; i < size * 1.6; i++) { x.globalAlpha = .2 + R() * .6; x.beginPath(); const ed = R() < .5, px = ed ? pad + (R() < .5 ? R() * 4 : size - R() * 4) : pad + R() * size, py = ed ? pad + R() * size : pad + (R() < .5 ? R() * 4 : size - R() * 4); x.arc(px, py, .5 + R() * 1.8, 0, TAU); x.fill(); }
      SC[key] = c; }
    const s = p < 1 ? lerp(1.35, 1, ss(clamp(p / .55))) : 1; g.save(); g.globalAlpha = clamp(p / .35) * .93; g.translate(cx, cy); g.rotate(o.rot || 0); g.scale(s, s); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore(); }
  /* cartela vertical: tira crema con doble filete, letras apiladas (palabra corta en mayúsculas) */
  function cartela(cx, y0, txt, size = 34, o = {}) { const L = [...txt], h = L.length * size * 1.05 + 24, w = size * 1.5; g.save(); g.fillStyle = o.fondo || '#f3e7c6'; g.fillRect(cx - w / 2, y0, w, h); g.strokeStyle = PAL.sumi; g.lineWidth = lw(3); g.strokeRect(cx - w / 2, y0, w, h); g.lineWidth = lw(1.2); g.strokeRect(cx - w / 2 + lw(5), y0 + lw(5), w - lw(10), h - lw(10));
    g.fillStyle = PAL.sumi; g.font = `700 ${size}px 'Shippori Mincho'`; g.textAlign = 'center'; g.textBaseline = 'middle'; L.forEach((ch, i) => g.fillText(ch, cx, y0 + 12 + size * .55 + i * size * 1.05)); g.restore(); return { w, h }; }
  /* ---------- personas de perfil (suelas en 0,0; alto 100 unidades; mira a +x con dir = 1) ---------- */
  const ANG = { reposo: [10, 12], sirve: [62, -18], taza: [48, 70], sorbo: [58, 128], senala: [158, 8], pasa: [80, 4], sello: [34, -34], cadera: [-26, 96], arriba: [170, 0], abanica: [40, 120], frente: [36, 40] };
  function brazo(o, pose, lejos, piel, manga, k, fase) { const [a1, a2] = ANG[pose] || ANG.reposo, sh = [lejos ? -1.5 : 1.5, -78], r = d => d * Math.PI / 180, ag = (a1 + (fase || 0)), el = [sh[0] + Math.sin(r(ag)) * 15, sh[1] + Math.cos(r(ag)) * 15], an2 = ag + a2,
      ma = [el[0] + Math.sin(r(an2)) * 14, el[1] + Math.cos(r(an2)) * 14], col = lejos ? mixc(manga, '#2a2420', .25) : manga;
    const tubo = (P, ws) => { const A = [], B = []; for (let i = 0; i < P.length; i++) { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)]; let dx = b[0] - a[0], dy = b[1] - a[1]; const d = Math.hypot(dx, dy) || 1; dx /= d; dy /= d; A.push([P[i][0] - dy * ws[i] / 2, P[i][1] + dx * ws[i] / 2]); B.push([P[i][0] + dy * ws[i] / 2, P[i][1] - dx * ws[i] / 2]); } return A.concat(B.reverse()); };
    forma(tubo([sh, el, ma], [6.2, 5.2, 4.2]), col, { lw: 1.6 * k, recta: true });
    forma([[ma[0] - 2.2, ma[1] - 1.4], [ma[0] + 2.6, ma[1] - 1.8], [ma[0] + 3.4, ma[1] + 1.6], [ma[0] - .6, ma[1] + 2.8]], lejos ? mixc(piel, '#5a3f2c', .2) : piel, { lw: 1.2 * k });
    return ma; }
  function persona(x, y, h, c, p = {}) {
    const u = h / 100, dir = p.dir || 1, t = ocho(p.t || 0), k = 1 / Math.max(.5, u * cam.s) * 1.25, piel = c.piel || PAL.piel, camina = p.camina ? Math.sin(t * 9) : 0;
    g.save(); g.translate(x, y); g.scale(u * dir, u); g.lineJoin = 'round'; g.lineCap = 'round';
    const L = (dx, a) => { const hip = [dx, -48], kn = [dx + a * 6, -25], an = [dx + a * 3, -1.5]; forma([[hip[0] - 4.4, hip[1]], [hip[0] + 4.4, hip[1]], [kn[0] + 3.6, kn[1]], [an[0] + 3, an[1]], [an[0] - 3, an[1]], [kn[0] - 3.8, kn[1]]], c.pantalon || '#3a3f55', { lw: 1.6 * k, recta: true }); forma([[an[0] - 3.4, -2.6], [an[0] + 6.4, -2.2], [an[0] + 7, .4], [an[0] - 3.4, .4]], c.zapato || '#2a2420', { lw: 1.2 * k, recta: true }); };
    if (!p.sentado) { L(-1.5, -camina); L(1.5, camina); } else { forma([[-6, -48], [12, -48], [14, -40], [-4, -38]], c.pantalon || '#3a3f55', { lw: 1.6 * k, recta: true }); forma([[10, -46], [15, -46], [14, -22], [9, -22]], c.pantalon || '#3a3f55', { lw: 1.6 * k, recta: true }); }
    if (c.canasto) { forma([[-15, -78], [-6.5, -79], [-6, -56], [-14, -55]], PAL.ocre, { lw: 1.4 * k, recta: true }); for (let i = 1; i < 4; i++) linea([[-15 + i * .1, -78 + i * 5.7], [-6.3, -79 + i * 5.7]], .8 * k, { recta: true }); }
    const mano2 = brazo(null, p.brazoL || 'reposo', true, piel, c.camisa, k, camina * -10);
    // cuerpo: camisa y, si lleva, delantal blanco de papel
    const TOR = [[-6.5, -79], [6.6, -80], [8, -66], [7.6, -48], [-7.4, -48], [-8, -66]]; forma(TOR, c.camisa, { lw: 1.8 * k });
    if (c.patron) { g.save(); g.beginPath(); suave(g, TOR, true); g.clip(); g.fillStyle = c.patronCol || rgba(PAL.blanco, .85); g.strokeStyle = c.patronCol || rgba(PAL.blanco, .5);
      if (c.patron === 'puntos') { for (let yy = -80; yy < -46; yy += 3.2) for (let xx = -9 + ((yy / 3.2) % 2 ? 1.6 : 0); xx < 9; xx += 3.2) { g.beginPath(); g.arc(xx, yy, .55, 0, TAU); g.fill(); } }
      else { g.lineWidth = .7; for (let xx = -9; xx < 9; xx += 2.4) { g.beginPath(); g.moveTo(xx, -82); g.lineTo(xx + .6, -46); g.stroke(); } } g.restore(); }
    if (c.falda) forma([[-8, -50], [7.8, -50], [10.5, -26], [-10, -26]], c.falda, { lw: 1.6 * k, recta: true });
    if (c.delantal) forma([[1.5, -76], [7.8, -73], [9.5, -48], [10, -30], [2.8, -30], [1, -50]], PAL.blanco, { lw: 1.5 * k, reg: false });
    if (c.cuello) linea([[3.5, -80], [6.2, -76.6], [7.4, -79.6]], 1.4 * k);
    // cuello y cabeza de perfil
    forma([[1.2, -80], [5.6, -80.6], [5.8, -78], [1.4, -77.2]], piel, { lw: 0 });
    const cab = p.cabeza || 0; g.save(); g.translate(2, -80); g.rotate(cab); g.translate(-2, 80);
    forma([[-3.5, -79.5], [-6.5, -83], [-7.4, -87.5], [-6, -92.8], [-2, -96], [3, -96.2], [6.6, -93.4], [7.6, -89.8], [8, -88], [8.6, -86.6], [10, -84.5], [8.8, -83.6], [9, -82.5], [8.3, -81.8], [8.8, -81], [8.2, -79.4], [5.6, -78], [2.4, -77.8]], piel, { recta: true, lw: 1.5 * k });
    const ex = p.cara || 'neutra';
    if (ex === 'quemado') { g.fillStyle = rgba(PAL.beni, .55); g.beginPath(); g.ellipse(5.2, -83.2, 2.6, 1.8, 0, 0, TAU); g.fill(); }
    g.strokeStyle = PAL.sumi; g.lineWidth = .7 * k * 1.2; g.lineCap = 'round';
    const ojo = ex === 'quemado' || ex === 'sorpresa' ? 'abierto' : ex === 'sonrie' ? 'arco' : ex === 'cierra' ? 'cerrado' : 'normal';
    if (ojo === 'arco') { g.beginPath(); g.moveTo(5.4, -87.1); g.quadraticCurveTo(6.4, -88.1, 7.4, -87.2); g.stroke(); }
    else if (ojo === 'cerrado') { g.beginPath(); g.moveTo(5.4, -87.2); g.quadraticCurveTo(6.4, -86.6, 7.4, -87.2); g.stroke(); }
    else { g.beginPath(); g.moveTo(5.2, -87.3); g.quadraticCurveTo(6.4, -88.2, 7.6, -87.4); g.stroke(); g.fillStyle = PAL.sumi; g.beginPath(); g.arc(6.9, -87.2, ojo === 'abierto' ? .7 : .55, 0, TAU); g.fill(); if (ojo === 'abierto') { g.beginPath(); g.moveTo(5.4, -86.7); g.quadraticCurveTo(6.4, -86.1, 7.5, -86.8); g.stroke(); } }
    const ceja = ex === 'duda' ? [[5, -89.2], [7.8, -90.6]] : ex === 'orgullo' ? [[5, -89.6], [7.8, -89.2]] : ex === 'quemado' || ex === 'sorpresa' ? [[5, -90.2], [7.8, -90.4]] : [[5, -89.3], [7.8, -89.5]];
    g.beginPath(); g.moveTo(...ceja[0]); g.lineTo(...ceja[1]); g.stroke();
    if (c.arrugas) { g.lineWidth = .35 * k; g.beginPath(); g.moveTo(8.2, -85.4); g.quadraticCurveTo(7.4, -84.2, 7.8, -82.8); g.stroke(); g.beginPath(); g.moveTo(4.3, -86.6); g.lineTo(3.4, -86); g.stroke(); g.lineWidth = .7 * k * 1.2; }
    if (ex === 'quemado') { forma([[8.4, -81.9], [11.4, -81.4], [11.8, -80.4], [8.6, -80.6]], PAL.beni, { lw: .9 * k, recta: true }); }
    else if (ex === 'sonrie' || ex === 'orgullo') { g.beginPath(); g.moveTo(7.2, -82); g.quadraticCurveTo(8, -81.2, 8.6, -81.9); g.stroke(); }
    else if (ex === 'sopla') { g.beginPath(); g.arc(9, -81.8, .6, 0, TAU); g.stroke(); }
    else { g.beginPath(); g.moveTo(7.2, -81.8); g.lineTo(8.4, -81.8); g.stroke(); }
    g.beginPath(); g.moveTo(1, -86.8); g.quadraticCurveTo(-.6, -85.4, .8, -83.8); g.stroke();   // oreja
    // pelo (siempre con pelo, el mismo en todos los planos)
    const pelo = c.pelo || '#1d1714';
    if (c.peinado === 'mono') { forma([[-7.8, -85.5], [-7, -93], [-2.2, -97.2], [3.8, -97.2], [7.4, -94], [8, -90.4], [5.2, -92.4], [1.4, -92.8], [-1.6, -90.2], [-3.4, -86.2], [-5.2, -83]], pelo, { recta: true, lw: 1.4 * k });
      elipse(-8.8, -91.8, 3.7, 3.5, pelo, { lw: 1.4 * k }); if (c.canas) linea([[-5.8, -93.4], [-1.6, -95.8], [3.6, -95.6]], 1.6 * k, { col: c.canas }); }
    else { forma([[-7.2, -84], [-7, -92.8], [-2.6, -97.4], [1, -98.2], [4.2, -97.2], [7.6, -94.6], [8.2, -91.6], [6, -92.8], [3, -93.6], [0, -92.6], [-2, -89.2], [-3.8, -85.2], [-5.6, -82.6]], pelo, { recta: true, lw: 1.4 * k }); }
    if (c.sombrero) { elipse(1, -95.5, 14, 2.6, c.sombrero, { lw: 1.2 * k }); forma([[-6.5, -96], [-5.2, -102.5], [6.4, -102.5], [7.8, -96]], c.sombrero, { lw: 1.2 * k, recta: true }); forma([[-6.1, -98.2], [7.3, -98.2], [7.5, -96.6], [-6.3, -96.6]], c.cinta || PAL.prus, { lw: 0, recta: true }); }
    g.restore();
    // gotas (sudor o lágrimas) en el gesto de quemado
    if (ex === 'quemado') for (let i = 0; i < 3; i++) { const ph = (t * 1.5 + i / 3) % 1; forma([[11 + i * 2.4 + ph * 3, -95 + ph * 6], [12.2 + i * 2.4 + ph * 3, -92.4 + ph * 6], [11 + i * 2.4 + ph * 3, -91.4 + ph * 6], [9.8 + i * 2.4 + ph * 3, -92.4 + ph * 6]], PAL.cieloL, { lw: .9 * k }); }
    const mano = brazo(null, p.brazo || 'reposo', false, piel, c.camisa, k, camina * 10);
    if (p.sostiene) { g.save(); g.translate(mano[0], mano[1]); p.sostiene(g, k); g.restore(); }
    g.restore();
    const M = (q) => [x + q[0] * u * dir, y + q[1] * u]; return { mano: M(mano), mano2: M(mano2), cabeza: M([3, -88]) };
  }
  return { W, H, PAL, TX, cam, mulberry, h1, vnoise, ss, ocho, mk, rgba, usar, mundo, pant, lw, papel, acabado, suave, recto, denso, tallar, linea, forma, rect, elipse, bokashi, niebla, vapor, sello, cartela, persona,
    get g() { return g; } };
})();

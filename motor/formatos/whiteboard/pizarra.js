/* =====================================================================
   motor/formatos/whiteboard/pizarra.js · Formato «Pizarra explicativa» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en PZ. Escrito con palabras y código propios a partir de la guía del formato.

   Rasgos: una sola pizarra blanca brillante donde todo se escribe en vivo con marcador, trazo a trazo, sin manos: el
   marcador flota con su sombra y se va del cuadro entre frases. La tinta se multiplica (los cruces oscurecen), tiembla
   un poco a lo largo del trazo, se encharca donde empieza y los círculos se pasan de largo al cerrar. Tres colores con
   significado fijo: azul noche (cosas y estructura), verde azulado (medidas y proceso) y morado (lo que importa). La
   pizarra es un mapa: cada idea vive en su zona y la cámara viaja entre zonas, nunca corta; al final retrocede hasta
   ver la pizarra entera.
   ===================================================================== */
const PZ = (() => {
  const W = 1080, Y0 = 110, H = 850, INK = { noche: '#1f2a44', agua: '#1f8a8a', morado: '#7a4fb3', gris: '#9aa1ad' };
  let g = null, cam = { x: 0, y: 0, s: 1 }, B = { w: 3000, h: 2000 }, FANT = null, PUNTA = null;
  const hsh = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const vn = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hsh(i), hsh(i + 1), u) * 2 - 1; };
  function lienzo(Z, tam) { if (tam) B = tam; const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  function fantasmas() { if (FANT) return FANT; const c = document.createElement('canvas'); c.width = B.w / 2; c.height = B.h / 2; const x = c.getContext('2d'); x.scale(.5, .5); x.lineCap = 'round';
    for (let i = 0; i < 46; i++) { x.globalAlpha = .05 + hsh(i * 3.1) * .05; x.strokeStyle = hsh(i * 7.7) < .35 ? '#8fb4d8' : '#8a8f99'; x.lineWidth = 5 + hsh(i) * 6; x.beginPath(); const cx = hsh(i * 1.3) * B.w, cy = hsh(i * 9.9) * B.h;
      if (i % 3 === 0) { x.arc(cx, cy, 40 + hsh(i * 2) * 80, 0, 6.6); } else { x.moveTo(cx, cy); for (let k = 0; k < 5; k++) x.lineTo(cx + (k + 1) * 50, cy + (hsh(i * 5 + k) - .5) * 60); } x.stroke(); }
    x.globalAlpha = .07; x.fillStyle = '#8a8f99'; x.font = '700 80px Caveat'; ['y = mx + b', 'A = πr²', 'sen²+cos²=1', 'f(x)', '%', 'Δt'].forEach((w, i) => x.fillText(w, hsh(i * 4.4) * B.w, hsh(i * 6.6) * B.h)); FANT = c; return c; }
  const pon = () => g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, Y0 + H / 2 - cam.y * cam.s);
  const aP = (x, y) => [W / 2 + (x - cam.x) * cam.s, Y0 + H / 2 + (y - cam.y) * cam.s];
  function usar(ctx, c) { g = ctx; cam = Object.assign({ x: B.w / 2, y: B.h / 2, s: .5 }, c); PUNTA = null; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 960); pon(); }
  function pizarra() { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#c9c3b8'; g.fillRect(0, Y0, W, H); g.restore();
    g.save(); g.fillStyle = 'rgba(40,36,30,.3)'; g.fillRect(-24, 14, B.w + 70, B.h + 50); const q = g.createLinearGradient(0, 0, B.w, B.h); q.addColorStop(0, '#fbfaf6'); q.addColorStop(1, '#efede6'); g.fillStyle = q; g.fillRect(0, 0, B.w, B.h); g.drawImage(fantasmas(), 0, 0, B.w, B.h);
    const f = 36; g.fillStyle = '#b4b8bd'; g.fillRect(-f, -f, B.w + 2 * f, f); g.fillRect(-f, B.h, B.w + 2 * f, f); g.fillRect(-f, 0, f, B.h); g.fillRect(B.w, 0, f, B.h); g.restore(); }
  /* brillo de ventana: franja diagonal que se mueve a 0,35 de la cámara */
  function brillo() { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.beginPath(); g.rect(0, Y0, W, H); g.clip(); const sx = W * .7 - (cam.x * cam.s * .35) % (W * 2.2); g.translate(sx, Y0 + H * .4); g.rotate(-.5);
    const sg = g.createLinearGradient(-260, 0, 260, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(.5, 'rgba(255,255,255,.14)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = sg; g.fillRect(-260, -1600, 520, 3200); g.restore(); pon(); }
  /* trazo de marcador: remuestreado, con temblor de la mano a lo largo de la normal, rampa de presión, charco al inicio;
     avance con curva lenta-rápida-lenta; si o.cierra, el trazo se pasa un poco del punto de partida */
  const vel = u => u - Math.sin(2 * Math.PI * u) / (2 * Math.PI) * .8;
  function trazo(P, color = 'noche', lw = 9, p = 1, o = {}) { if (p <= 0) return null; const seed = o.seed ?? (P[0][0] * .37 + P[0][1] * .11), R = [];
    for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L / (lw * .8))); for (let k = 0; k < n; k++) R.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
    R.push(P[P.length - 1]); if (o.cierra) for (let k = 1; k < Math.min(8, R.length); k++) R.push(R[k]);
    let s = 0; const Q = R.map((q, i) => { const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; if (i) s += Math.hypot(q[0] - R[i - 1][0], q[1] - R[i - 1][1]); const w = vn(s * .006 + seed) * lw * .45 + vn(s * .05 + seed * 3) * lw * .12; return [q[0] - dy / d * w, q[1] + dx / d * w]; });
    const n = Math.max(2, Math.round(Q.length * clamp(vel(clamp(p))))), col = INK[color] || color; g.save(); g.globalCompositeOperation = 'multiply'; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = o.alpha ?? .94;
    if (o.raya) g.setLineDash(o.raya); g.lineWidth = lw; g.beginPath(); for (let i = 0; i < n; i++) i ? g.lineTo(...Q[i]) : g.moveTo(...Q[i]); g.stroke(); g.setLineDash([]);
    g.globalAlpha = (o.alpha ?? .94) * .5; g.fillStyle = col; g.beginPath(); g.arc(Q[0][0], Q[0][1], lw * .62, 0, 7); g.fill(); g.restore();
    const tip = Q[n - 1]; if (p < 1) PUNTA = { tip, col }; return tip; }
  function flecha(P, color, lw, p) { const tip = trazo(P, color, lw, p); if (!tip || p < 1) return; const a = P[P.length - 2], b = P[P.length - 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]); trazo([[b[0] - Math.cos(ang - .45) * lw * 3.4, b[1] - Math.sin(ang - .45) * lw * 3.4], b, [b[0] - Math.cos(ang + .45) * lw * 3.4, b[1] - Math.sin(ang + .45) * lw * 3.4]], color, lw, 1); }
  function circulo(x, y, rx, ry, color = 'morado', p = 1, lw = 8) { const P = []; for (let k = 0; k <= 36; k++) { const a = -2.4 + k / 36 * Math.PI * 2; P.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } trazo(P, color, lw, p, { cierra: true }); }
  function tacha(x0, y0, x1, y1, p = 1, color = 'morado') { trazo([[x0, (y0 + y1) / 2 + 6], [x1, (y0 + y1) / 2 - 8]], color, 8, p); }
  /* letra a mano (Caveat) revelada glifo a glifo, con inclinación y renglón irregular */
  const LAY = {};
  function letra(txt, x, y, size, color = 'noche', p = 1, o = {}) { if (p <= 0) return 0; const key = txt + '|' + size; g.save(); g.font = `700 ${size}px Caveat`;
    if (!LAY[key]) { let xx = 0; const Gs = []; let i = 0; for (const ch of txt) { const w = g.measureText(ch).width; Gs.push({ ch, x: xx, w, rot: (hsh(i * 3.7 + size) - .5) * .06, dy: (hsh(i * 9.1 + size) - .5) * size * .05, sp: ch === ' ' }); xx += w; i++; } LAY[key] = { Gs, ancho: xx }; }
    const { Gs, ancho } = LAY[key], x0 = o.align === 'center' ? x - ancho / 2 : o.align === 'right' ? x - ancho : x, n = Gs.filter(q => !q.sp).length, col = INK[color] || color; let idx = 0, tip = null;
    g.globalCompositeOperation = 'multiply'; g.textBaseline = 'alphabetic'; g.translate(x0, y); if (o.rot) g.rotate(o.rot);
    for (const q of Gs) { if (q.sp) continue; const ci = clamp(p * n - idx); idx++; if (ci <= 0) break; g.save(); g.translate(q.x + q.w / 2, q.dy); g.rotate(q.rot); g.translate(-q.w / 2, 0);
      if (ci < 1) { const k = lerp(-size * .1, q.w + size * .5, ci); g.beginPath(); g.rect(-size, -size * 1.3, k + size, size * 1.8); g.clip(); tip = [x0 + q.x + Math.min(q.w, k), y - size * .3]; }
      g.globalAlpha = .94; g.fillStyle = col; g.fillText(q.ch, 0, 0); g.restore(); }
    g.restore(); if (tip && !o.rot) PUNTA = { tip, col }; return ancho; }
  /* borrador: banda ancha que se lleva el 90 % de lo que pasa (queda un fantasma); se dibuja encima con el color de la pizarra */
  function borra(x0, y0, x1, y1, p = 1) { if (p <= 0) return; g.save(); g.globalAlpha = .9; g.fillStyle = '#f7f6f1'; g.fillRect(x0, y0, (x1 - x0) * clamp(p), y1 - y0); g.restore(); if (p < 1) { const ex = x0 + (x1 - x0) * p; g.save(); g.fillStyle = 'rgba(30,28,24,.25)'; g.fillRect(ex - 40 + 14, (y0 + y1) / 2 - 50 + 18, 120, 100); g.fillStyle = '#2b2e33'; g.fillRect(ex - 40, (y0 + y1) / 2 - 50, 120, 70); g.fillStyle = '#d9d6cf'; g.fillRect(ex - 40, (y0 + y1) / 2 + 20, 120, 30); g.restore(); } }
  /* el marcador flota sobre la punta del trazo que se está dibujando, con su sombra (sin mano) */
  function marcador(t) { if (!PUNTA) return; const [x, y] = PUNTA.tip, a = -.75 + Math.sin(t * 7) * .05, L = 260, r = 20; g.save(); g.translate(x, y); g.rotate(a);
    g.save(); g.translate(30, 34); g.fillStyle = 'rgba(30,28,24,.18)'; g.beginPath(); g.roundRect(8, -r, L, r * 2, r * .5); g.fill(); g.restore();
    g.fillStyle = PUNTA.col; g.beginPath(); g.moveTo(0, 0); g.lineTo(18, -9); g.lineTo(18, 9); g.closePath(); g.fill();
    const q = g.createLinearGradient(0, -r, 0, r); q.addColorStop(0, '#ffffff'); q.addColorStop(.5, '#e6e6e3'); q.addColorStop(1, '#a9aaa8'); g.fillStyle = q; g.beginPath(); g.roundRect(18, -r * .8, L * .7, r * 1.6, r * .4); g.fill();
    g.fillStyle = PUNTA.col; g.fillRect(18 + L * .25, -r * .55, L * .18, r * 1.1); g.beginPath(); g.roundRect(18 + L * .7, -r, L * .3, r * 2, r * .4); g.fill(); g.restore(); }
  function fin(t) { brillo(); marcador(t); g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, Y0); g.restore(); }
  return { INK, lienzo, usar, pizarra, trazo, flecha, circulo, tacha, letra, borra, marcador, fin, aP, pon, get g() { return g; }, get cam() { return cam; } };
})();

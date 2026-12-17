/* =====================================================================
   motor/formatos/sketchnote/notas.js · Formato «Notas visuales» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en SN. Escrito con palabras y código propios a partir de la guía del formato.

   Rasgos: una sola página de notas visuales en papel de puntos, dibujada mientras se mira: un estilógrafo negro que
   escribe y dibuja (trazo remuestreado con temblor en tres senos, doble pasada, peso que varía, figuras cerradas que se
   pasan del punto de inicio), un marcador gris para volumen y sombra (siempre abajo a la derecha) y un único marcador
   amarillo para lo que importa y para las piezas de estructura (pancartas numeradas, flechas gordas). Las formas que
   van encima se rellenan primero de papel. Nada aparece de golpe: contorno → papel → marcador → sombra → rótulo.
   La cámara recorre la página y al final retrocede hasta verla entera como un póster.
   ===================================================================== */
const SN = (() => {
  const W = 1080, Y0 = 110, H = 850, TINTA = '#1E1E22', NOTA = '#5B5852', PAPEL = '#FBFAF6', GR = ['rgba(100,100,110,.16)', 'rgba(80,80,92,.28)', 'rgba(52,52,64,.45)'], AM = 'rgba(255,205,40,.80)', AMO = '#F5AA00';
  let g = null, cam = { x: 0, y: 0, s: 1 }, B = { w: 2400, h: 1800 }, hervor = 0;
  const hsh = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  function lienzo(Z, tam) { if (tam) B = tam; const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  const pon = () => g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, Y0 + H / 2 - cam.y * cam.s);
  function usar(ctx, c, t) { g = ctx; cam = Object.assign({ x: B.w / 2, y: B.h / 2, s: .45 }, c); hervor = Math.floor(t * 12) % 3; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 960);
    g.fillStyle = '#e9e5dc'; g.fillRect(0, Y0, W, H); pon(); g.fillStyle = PAPEL; g.fillRect(-400, -400, B.w + 800, B.h + 800);
    const x0 = Math.max(-400, cam.x - W / 2 / cam.s), x1 = Math.min(B.w + 400, cam.x + W / 2 / cam.s), y0 = Math.max(-400, cam.y - H / 2 / cam.s), y1 = Math.min(B.h + 400, cam.y + H / 2 / cam.s);
    if (cam.s > .3) { g.fillStyle = 'rgba(150,140,125,.55)'; const p = 26, r = 1.3; for (let y = Math.floor(y0 / p) * p; y < y1; y += p) for (let x = Math.floor(x0 / p) * p; x < x1; x += p) g.fillRect(x - r / 2, y - r / 2, r, r); } }
  /* estilógrafo: remuestreo cada 3 px, temblor de tres senos (hierve en ciclo de 3), doble pasada, peso por tramos; p = avance */
  function linea(P, p = 1, o = {}) { if (p <= 0) return null; const seed = o.seed ?? (P[0][0] * .13 + P[0][1] * .07), R = [];
    for (let i = 1; i < P.length; i++) { const [x0, y0] = P[i - 1], [x1, y1] = P[i], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L / 3)); for (let k = 0; k < n; k++) R.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); } R.push(P[P.length - 1]);
    if (o.cierra) for (let k = 1; k < Math.min(6, R.length); k++) R.push(R[k]);
    const ph = hervor * .5; let s = 0; const Q = (amp, sh) => R.map((q, i) => { const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; if (i) s += 3; const w = amp * (Math.sin(s * .013 + seed + ph) * 1.1 + Math.sin(s * .07 + seed * 2 + ph * 1.7) * .5 + Math.sin(s * .41 + seed * 3) * .25) + sh; return [q[0] - dy / d * w, q[1] + dx / d * w]; });
    const n = Math.max(2, Math.round(R.length * clamp(p))), lw = o.lw || 3.4, col = o.col || TINTA;
    const traza = (A, w, al) => { g.save(); g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round'; g.globalAlpha = al; for (let i = 0; i < n - 1; i += 8) { g.lineWidth = w * (.85 + .3 * hsh(i * .37 + seed)); g.beginPath(); g.moveTo(...A[i]); for (let k = i + 1; k <= Math.min(n - 1, i + 8); k++) g.lineTo(...A[k]); g.stroke(); } g.restore(); };
    s = 0; const A1 = Q(1.2, 0); s = 0; const A2 = Q(1.8, .6); traza(A1, lw, .95); traza(A2, lw * .6, .5); return A1[n - 1]; }
  /* marcador: dentro de la forma, trazos anchos y algo curvos en un ángulo, en multiplicar, con borde de tinta encharcada */
  function marcador(path, col = AM, p = 1, o = {}) { if (p <= 0) return; const [x0, y0, x1, y1] = o.caja || [0, 0, B.w, B.h], ang = o.ang ?? -.35, w = o.ancho || 26, L = Math.hypot(x1 - x0, y1 - y0);
    g.save(); g.clip(path); g.globalCompositeOperation = 'multiply'; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; const n = Math.ceil(L / (w * .8)), m = Math.ceil(n * clamp(p)), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    for (let k = 0; k < m; k++) { const off = -L / 2 + k * w * .8, ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux; g.beginPath(); g.moveTo(cx + nx * off - ux * L / 2, cy + ny * off - uy * L / 2); g.quadraticCurveTo(cx + nx * (off + 6), cy + ny * (off + 6), cx + nx * off + ux * L / 2, cy + ny * off + uy * L / 2); g.stroke(); }
    if (p >= 1) { g.lineWidth = 2.5; g.globalAlpha = .45; g.stroke(path); } g.restore(); }
  /* sombra: la forma menos ella misma corrida (abajo a la derecha), en gris medio */
  function sombra(path, p = 1, d = 9) { if (p <= 0) return; g.save(); g.translate(d, d); const inv = new Path2D(); inv.addPath(path); g.restore(); const q = new Path2D(); q.addPath(path, new DOMMatrix().translate(d, d)); const r = new Path2D(); r.addPath(q); r.rect(-1e5, -1e5, 2e5, 2e5); const c = new Path2D(); c.addPath(path); c.rect(-1e5, -1e5, 2e5, 2e5);
    g.save(); g.clip(q); g.clip(c, 'evenodd'); marcador(q, GR[1], p, { ang: .6, ancho: 18 }); g.restore(); }
  const papel = path => { g.save(); g.fillStyle = PAPEL; g.fill(path); g.restore(); };
  /* caja redondeada: contorno → papel → sombra; devuelve el path */
  function caja(x, y, w, h, p = 1, o = {}) { const r = o.r ?? 18, P = []; for (const [cx2, cy2, a0] of [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + h - r, 0], [x + r, y + h - r, Math.PI / 2], [x + r, y + r, Math.PI]]) for (let k = 0; k <= 6; k++) { const a = a0 + k / 6 * Math.PI / 2; P.push([cx2 + Math.cos(a) * r, cy2 + Math.sin(a) * r]); }
    const path = new Path2D(); P.forEach((q, i) => i ? path.lineTo(...q) : path.moveTo(...q)); path.closePath(); if (p <= 0) return path;
    if (p > .5) { papel(path); sombra(path, (p - .5) * 2); if (o.relleno) marcador(path, o.relleno, (p - .5) * 2, { caja: [x, y, x + w, y + h] }); } linea(P.concat([P[0]]), clamp(p * 2), { cierra: true, seed: x + y }); return path; }
  /* pancarta con colas (para títulos y pasos numerados), relleno de papel y una pasada de amarillo */
  function pancarta(x, y, w, h, p = 1, o = {}) { const cola = h * .55, P = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]], tL = [[x - cola * 1.3, y + h * .3], [x, y + h * .3], [x, y + h * 1.2], [x - cola * 1.3, y + h * 1.2], [x - cola * .7, y + h * .75]], tR = tL.map(([a, b]) => [2 * x + w - a, b]);
    const mk = A => { const q = new Path2D(); A.forEach((v, i) => i ? q.lineTo(...v) : q.moveTo(...v)); q.closePath(); return q; }, pc = mk(P);
    if (p > .3) { for (const T of [tL, tR]) { const q = mk(T); papel(q); marcador(q, GR[1], clamp((p - .3) * 3), { caja: [x - cola * 2, y, x + w + cola * 2, y + h * 1.3] }); } papel(pc); if (o.amarillo !== false) marcador(pc, AM, clamp((p - .5) * 2), { caja: [x, y, x + w, y + h] }); }
    for (const T of [tL, tR]) linea(T.concat([T[0]]), clamp(p * 2 - .2), { lw: 3 }); linea(P.concat([P[0]]), clamp(p * 2), { cierra: true }); }
  /* flecha gorda: contorno y amarillo */
  function flechaGorda(a, b, p = 1, o = {}) { if (p <= 0) return; const w = o.ancho || 26, dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux, hl = w * 1.6, E = [a[0] + ux * d * clamp(p), a[1] + uy * d * clamp(p)], B0 = [E[0] - ux * hl, E[1] - uy * hl];
    const P = [[a[0] + nx * w / 2, a[1] + ny * w / 2], [B0[0] + nx * w / 2, B0[1] + ny * w / 2], [B0[0] + nx * w, B0[1] + ny * w], E, [B0[0] - nx * w, B0[1] - ny * w], [B0[0] - nx * w / 2, B0[1] - ny * w / 2], [a[0] - nx * w / 2, a[1] - ny * w / 2]];
    const path = new Path2D(); P.forEach((q, i) => i ? path.lineTo(...q) : path.moveTo(...q)); path.closePath(); papel(path); marcador(path, AM, 1, { caja: [Math.min(a[0], b[0]) - w * 2, Math.min(a[1], b[1]) - w * 2, Math.max(a[0], b[0]) + w * 2, Math.max(a[1], b[1]) + w * 2] }); linea(P.concat([P[0]]), 1, { lw: 3 }); }
  /* letras a mano: Kalam (títulos y palabras clave) o Patrick Hand (notas), glifo a glifo con inclinación y vaivén fijos */
  const LAY = {};
  function letra(txt, x, y, size, p = 1, o = {}) { if (p <= 0) return 0; const f = o.nota ? 'PatrickHand' : 'Kalam', peso = o.nota ? 400 : 700, key = txt + '|' + size + f; g.save(); g.font = `${peso} ${size}px ${f}`;
    if (!LAY[key]) { let xx = 0; const Gs = []; let i = 0; for (const ch of txt) { const w = g.measureText(ch).width; Gs.push({ ch, x: xx, w, rot: (hsh(i * 3.7 + size) - .5) * .07, dy: (hsh(i * 9.1 + size) - .5) * size * .06, sp: ch === ' ' }); xx += w; i++; } LAY[key] = { Gs, ancho: xx }; }
    const { Gs, ancho } = LAY[key], x0 = o.align === 'center' ? x - ancho / 2 : o.align === 'right' ? x - ancho : x, n = Gs.filter(q => !q.sp).length; let idx = 0;
    if (o.swash && p > .3) { const q = new Path2D(); q.rect(x0 - 10, y - size * .45, (ancho + 20) * clamp((p - .3) / .7), size * .55); marcador(q, AM, 1, { caja: [x0 - 20, y - size, x0 + ancho + 20, y + size * .3], ancho: 22 }); }
    g.textBaseline = 'alphabetic'; g.translate(x0, y);
    for (const q of Gs) { if (q.sp) continue; const ci = clamp(p * n - idx); idx++; if (ci <= 0) break; g.save(); g.translate(q.x + q.w / 2, q.dy); g.rotate(q.rot); g.translate(-q.w / 2, 0);
      if (ci < 1) { g.beginPath(); g.moveTo(-size, -size * 1.2); g.lineTo(-size + (q.w + size * 2) * ci, -size * 1.2); g.lineTo(-size * 1.6 + (q.w + size * 2) * ci, size * .4); g.lineTo(-size, size * .4); g.closePath(); g.clip(); }
      g.fillStyle = o.col || (o.nota ? NOTA : TINTA); g.fillText(q.ch, 0, 0); g.restore(); }
    g.restore(); return ancho; }
  /* lazo amarillo oscuro alrededor de lo que importa */
  function lazo(x, y, rx, ry, p = 1) { const P = []; for (let k = 0; k <= 30; k++) { const a = -2.3 + k / 30 * Math.PI * 2.1; P.push([x + Math.cos(a) * rx, y + Math.sin(a) * ry]); } linea(P, p, { col: AMO, lw: 5, cierra: true }); }
  function tacha(x0, y0, x1, y1, p = 1) { linea([[x0, y0], [x1, y1]], p, { lw: 4.5 }); }
  /* cigarra dibujada a pluma (cuerpo, alas con venas, ojos) */
  function cigarra(x, y, s = 1, p = 1, o = {}) { const S = (a, b) => [x + a * s, y + b * s]; const cuerpo = new Path2D(); cuerpo.ellipse(x, y, 16 * s, 34 * s, 0, 0, Math.PI * 2);
    if (p > .4) { papel(cuerpo); marcador(cuerpo, GR[2], clamp((p - .4) * 2), { caja: [x - 20 * s, y - 40 * s, x + 20 * s, y + 40 * s], ancho: 10 }); }
    for (const sx of [-1, 1]) { const ala = [S(sx * 6, -18), S(sx * 44, 6), S(sx * 40, 40), S(sx * 10, 30)]; if (o.amarillo && p > .6) { const q = new Path2D(); ala.forEach((v, i) => i ? q.lineTo(...v) : q.moveTo(...v)); q.closePath(); marcador(q, AM, clamp((p - .6) * 3), { caja: [x - 50 * s, y - 30 * s, x + 50 * s, y + 50 * s], ancho: 12 }); } linea(ala.concat([ala[0]]), clamp(p * 2), { lw: 2.6 }); linea([S(sx * 8, -10), S(sx * 34, 24)], clamp(p * 2 - .5), { lw: 1.6 }); }
    const E = []; for (let k = 0; k <= 24; k++) { const a = k / 24 * Math.PI * 2; E.push(S(Math.cos(a) * 16, Math.sin(a) * 34)); } linea(E, clamp(p * 2), { cierra: true, lw: 3 });
    for (const sx of [-1, 1]) { const q = new Path2D(); q.arc(x + sx * 10 * s, y - 30 * s, 5 * s, 0, Math.PI * 2); g.save(); g.fillStyle = p > .8 ? '#C8323A' : 'transparent'; g.fill(q); g.restore(); } }
  function fin() { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, Y0); g.restore(); }
  return { TINTA, NOTA, PAPEL, GR, AM, AMO, lienzo, usar, pon, linea, marcador, sombra, caja, pancarta, flechaGorda, letra, lazo, tacha, cigarra, fin, get g() { return g; }, get cam() { return cam; } };
})();

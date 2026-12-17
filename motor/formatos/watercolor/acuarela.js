/* =====================================================================
   motor/formatos/watercolor/acuarela.js · Formato «Acuarela» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en el objeto AQ (no choca con los nombres de los videos).

   Qué da:
   - Papel de algodón cálido (AQ.papel) y pincel con cerdas que dejan blanco seco (AQ.mk, AQ.trazo, AQ.lista, AQ.sprite).
   - Aguadas con borde que se acumula (AQ.aguada), lluvia pintada (AQ.lluvia), niebla color papel (AQ.niebla).
   - Lienzo de la película a todo el ancho dentro de #movieW (AQ.lienzo) y cámara con profundidad (AQ.capa).
   - Personas pintadas con contorno de tinta cerrado y dos tonos de luz (AQ.persona), para que nada se vea a medio hacer.
   - Barrido de pincel entre planos (AQ.barrido) y notas a mano con línea guía (AQ.nota).

   El pincel (mk, drawS, drawList, sprite, clump, edgeOf) está adaptado del demo «Watercolor Brush» de Lemo-Opuscar
   (styles/watercolor/demo/engine.js), publicado con esta licencia:

   MIT License
   Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab (Lemomo)
   Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
   documentation files (the "Software"), to deal in the Software without restriction, including without limitation the
   rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit
   persons to whom the Software is furnished to do so, subject to the following conditions:
   The above copyright notice and this permission notice shall be included in all copies or substantial portions of the
   Software.
   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE
   WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
   COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
   OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
   ===================================================================== */
const AQ = (() => {
  const W = 1080, H = 770;
  /* ---------- azar con semilla (todo determinista: sirve con varios procesos de render) ---------- */
  function mulberry(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  let RNG = mulberry(20261216);
  const rnd = (a = 0, b = 1) => a + (b - a) * RNG();
  const pick = a => a[Math.floor(RNG() * a.length)];
  function conSemilla(seed, fn) { const keep = RNG; RNG = mulberry(seed); try { return fn(); } finally { RNG = keep; } }
  const vnoise = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
  const rgba = (hx, a) => { const c = hex2(hx); return `rgba(${c[0]},${c[1]},${c[2]},${clamp(a).toFixed(3)})`; };
  const osc = (hx, k) => mixc(hx, '#1d140f', k), clr = (hx, k) => mixc(hx, '#fff8ea', k);
  /* ---------- curvas ---------- */
  function qcurve(x0, y0, x1, y1, bend = 0, n = 12) {
    const mx = (x0 + x1) / 2, my = (y0 + y1) / 2, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
    const cx = mx - dy / L * bend, cy = my + dx / L * bend, out = [];
    for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1]); }
    return out;
  }
  const polar = (x, y, a, len, bend = 0, n = 8) => qcurve(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len, bend, n);
  /* ---------- un trazo de pincel: línea central + perfil de ancho + cerdas que se cortan (blanco seco) ---------- */
  function mk(pts, w, col, o = {}) {
    const n = pts.length, ws = [], nx = [], ny = [];
    const seed = rnd(0, 1000), rough = o.rough ?? .22, prof = o.prof || 'brush';
    for (let i = 0; i < n; i++) {
      const s = i / (n - 1); let f;
      if (prof === 'leaf') f = Math.pow(Math.sin(Math.PI * (s * .94 + .03)), .7);
      else if (prof === 'even') f = Math.min(1, s / .06 + .35) * Math.min(1, (1 - s) / .08 + .4);
      else if (prof === 'tip') f = Math.pow(1 - s * .92, .85) * Math.min(1, s / .05 + .6);
      else if (prof === 'trunk') f = (1 - s * .62) * (1 + Math.max(0, .06 - s) * 9);
      else f = Math.min(1, s / .1 + .3) * Math.pow(1 - s * .85, .6);
      ws.push(Math.max(.5, w * f * (1 + rough * (vnoise(seed + i * .9) * 2 - 1))));
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      nx.push(-dy / L); ny.push(dx / L);
    }
    const nb = o.nb ?? (w >= 6 ? Math.min(9, Math.max(3, Math.round(w / 3.2))) : 0);
    let br = null;
    if (nb > 0) {
      br = [];
      for (let j = 0; j < nb; j++) {
        const dash = []; for (let k = 0; k < 6; k++) dash.push(k % 2 ? rnd(1, w * .5 + 3) : rnd(18, 90));
        br.push({ off: rnd(-.46, .46), bw: Math.max(.7, w / nb * rnd(.6, 1.3)), a: rnd(.3, .85), end: rnd(.72, 1), dash });
      }
    }
    return { pts, ws, nx, ny, col, a: o.a ?? .92, rib: o.rib ?? (nb ? .62 : .92), br };
  }
  function drawS(c, s, p = 1, col = null, am = 1) {
    if (p <= 0) return;
    const P = s.pts, n = P.length, m = (n - 1) * clamp(p), k = Math.floor(m), f = m - k, cc = col || s.col;
    const cnt = f > .001 && k < n - 1 ? k + 2 : k + 1;
    const X = i => i <= k ? P[i][0] : lerp(P[k][0], P[k + 1][0], f), Y = i => i <= k ? P[i][1] : lerp(P[k][1], P[k + 1][1], f);
    c.beginPath();
    for (let i = 0; i < cnt; i++) { const j = Math.min(i, n - 1), hw = s.ws[j] / 2 * (p < 1 && i === cnt - 1 ? .5 : 1); const x = X(i) + s.nx[j] * hw, y = Y(i) + s.ny[j] * hw; i ? c.lineTo(x, y) : c.moveTo(x, y); }
    for (let i = cnt - 1; i >= 0; i--) { const j = Math.min(i, n - 1), hw = s.ws[j] / 2 * (p < 1 && i === cnt - 1 ? .5 : 1); c.lineTo(X(i) - s.nx[j] * hw, Y(i) - s.ny[j] * hw); }
    c.closePath(); c.fillStyle = rgba(cc, s.a * s.rib * am); c.fill();
    if (s.br) {
      c.lineCap = 'round'; c.lineJoin = 'round';
      for (const b of s.br) {
        const e = Math.min(m, (n - 1) * b.end), kk = Math.floor(e); if (kk < 1) continue;
        c.beginPath();
        for (let i = 0; i <= kk; i++) { const hw = s.ws[i] * b.off, x = P[i][0] + s.nx[i] * hw, y = P[i][1] + s.ny[i] * hw; i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.setLineDash(b.dash); c.lineWidth = b.bw; c.strokeStyle = rgba(cc, s.a * b.a * am); c.stroke();
      }
      c.setLineDash([]);
    }
  }
  function drawList(c, L, p = 1, col = null, am = 1) {
    const N = L.length; if (!N) return;
    if (p >= 1) { for (const s of L) drawS(c, s, 1, col, am); return; }
    const dur = Math.min(.5, Math.max(.12, 4 / N));
    for (let j = 0; j < N; j++) { const t0 = j / N * (1 - dur); drawS(c, L[j], (p - t0) / dur, col, am); }
  }
  function clump(S, cx, cy, r, n, cols, o = {}) {
    for (let i = 0; i < n; i++) {
      const a = rnd(0, Math.PI * 2), rr = r * Math.sqrt(rnd());
      const x = cx + Math.cos(a) * rr * (o.sx ?? 1.25), y = cy + Math.sin(a) * rr * (o.sy ?? .8);
      const d = o.dir !== undefined ? o.dir + rnd(-(o.spread ?? .6), o.spread ?? .6) : rnd(0, Math.PI * 2);
      const len = rnd(o.l0 ?? 10, o.l1 ?? 22), w = rnd(o.w0 ?? 6, o.w1 ?? 12);
      S.push(mk(qcurve(x, y, x + Math.cos(d) * len, y + Math.sin(d) * len, rnd(-3, 3), 5), w, pick(cols), { prof: 'leaf', nb: w > 9 ? 3 : 0, a: rnd(o.a0 ?? .72, o.a1 ?? .95), rough: .3 }));
    }
  }
  function edgeOf(s, side, w, col, a = .85) {
    const pts = s.pts.map((p, i) => [p[0] + s.nx[i] * s.ws[i] * .47 * side, p[1] + s.ny[i] * s.ws[i] * .47 * side]);
    return mk(pts, w, col, { prof: 'even', nb: 0, a, rough: .35 });
  }
  /* ---------- aguada: el mismo polígono en 3 pasadas con vértices movidos (el borde se oscurece donde no coinciden) ---------- */
  function aguada(c, poly, col, a = .5, pasadas = 3, mov = 4) {
    for (let k = 0; k < pasadas; k++) {
      c.beginPath();
      poly.forEach(([x, y], i) => { const X = x + rnd(-mov, mov), Y = y + rnd(-mov, mov); i ? c.lineTo(X, Y) : c.moveTo(X, Y); });
      c.closePath(); c.fillStyle = rgba(col, a / pasadas * 1.35); c.fill();
    }
  }
  /* banda ondulada de aguada (cielo, monte, agua): borde superior con ruido */
  function banda(c, x0, x1, yTop, yBot, col, a, amp = 18, fr = .006, seed = 1) {
    const P = []; for (let x = x0; x <= x1; x += 14) P.push([x, yTop + (vnoise(x * fr + seed) - .5) * 2 * amp + (vnoise(x * fr * 3.3 + seed * 7) - .5) * amp * .5]);
    P.push([x1, yBot], [x0, yBot]); aguada(c, P, col, a, 3, 3);
  }
  /* ---------- lienzos ---------- */
  function lienzo(w = W, h = H) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; return cv; }
  function hacer(w, h, seed, fn) { const cv = lienzo(w, h); conSemilla(seed, () => fn(cv.getContext('2d'), cv)); return cv; }
  /* papel de algodón: base cálida, manchas suaves, fibras y grano */
  function papel(w = W, h = H, base = '#f4ead8', seed = 7) {
    return hacer(w, h, seed, c => {
      c.fillStyle = base; c.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const x = rnd(0, w), y = rnd(0, h), r = rnd(80, 260), g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(rnd() < .5 ? '#ffffff' : '#c9b28a', rnd(.03, .07))); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); }
      c.lineCap = 'round';
      for (let i = 0; i < 2200; i++) { const x = rnd(0, w), y = rnd(0, h), a = rnd(0, 6.28), l = rnd(3, 12); c.strokeStyle = rgba(rnd() < .5 ? '#8a7350' : '#ffffff', rnd(.04, .11)); c.lineWidth = rnd(.4, 1); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a + 1) * l * .5, y + Math.sin(a + 1) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); }
      const im = c.getImageData(0, 0, w, h), d = im.data;
      for (let i = 0; i < d.length; i += 4) { const g = (RNG() - .5) * 9; d[i] += g; d[i + 1] += g; d[i + 2] += g; }
      c.putImageData(im, 0, 0);
    });
  }
  /* grano del papel encima de todo (multiplica): une personajes y fondos en una sola hoja */
  let GRANO = null;
  function grano(c, a = .5) {
    if (!GRANO) GRANO = hacer(W, H, 99, g => { const im = g.createImageData(W, H), d = im.data; for (let i = 0; i < d.length; i += 4) { const v = 236 + (RNG() - .5) * 34; d[i] = v; d[i + 1] = v - 3; d[i + 2] = v - 9; d[i + 3] = 255; } g.putImageData(im, 0, 0); });
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'multiply'; c.globalAlpha = a; c.drawImage(GRANO, 0, 0); c.restore();
  }
  /* lienzo de la película dentro de #movieW (1080 × 770, a todo el ancho) */
  function pelicula() {
    const MW = document.getElementById('movieW'), cv = lienzo();
    cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px';
    MW.insertBefore(cv, MW.firstChild);
    return cv.getContext('2d');
  }
  /* cámara: cam = {x, y, z} es el punto del mundo en el centro del cuadro; f < 1 = capa lejana (se mueve menos) */
  /* el mundo se dibuja pensado para la cámara de referencia (540, 385, z = 1); una capa con f < 1 se mueve y se acerca menos */
  const REF = { x: 540, y: 385 };
  function capa(c, cam, f, fn) { const z = 1 + (cam.z - 1) * f; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-(REF.x + (cam.x - REF.x) * f), -(REF.y + (cam.y - REF.y) * f)); fn(c); c.restore(); }
  /* ---------- lluvia pintada (determinista con t) ---------- */
  function lluvia(c, t, o = {}) {
    const n = o.n ?? 170, ang = o.ang ?? .18, v = o.v ?? 1250, len = o.len ?? 34, col = o.col || '#6f8798', a = o.a ?? .45, x0 = o.x0 ?? -60, x1 = o.x1 ?? W + 60, y0 = o.y0 ?? -40, y1 = o.y1 ?? H + 40;
    if (a <= 0) return;
    c.save(); c.lineCap = 'round';
    for (let i = 0; i < n; i++) {
      const hx = hash(i * 3.71 + (o.seed || 0)), hy = hash(i * 7.13 + 2), hv = .75 + .5 * hash(i * 1.9 + 5);
      const yy = y0 + ((hy * (y1 - y0) + t * v * hv) % (y1 - y0)), xx = x0 + hx * (x1 - x0) - (yy - y0) * Math.tan(ang) * .2;
      c.strokeStyle = rgba(col, a * (.45 + .55 * hash(i * 5.3))); c.lineWidth = .9 + 1.3 * hash(i * 2.2);
      c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx - Math.sin(ang) * len * hv, yy - Math.cos(ang) * len * hv); c.stroke();
    }
    c.restore();
  }
  /* gotas que rebotan en charcos o en un techo: anillos en y fijos */
  function salpicas(c, t, xs, y, o = {}) {
    c.save(); c.strokeStyle = rgba(o.col || '#5f7a8c', o.a ?? .5); c.lineWidth = 1.4;
    xs.forEach((x, i) => { const per = .55 + .4 * hash(i * 3.3), ph = ((t + hash(i) * per) % per) / per, r = 3 + ph * (o.r || 16);
      c.globalAlpha = 1 - ph; c.beginPath(); c.ellipse(x, y + (hash(i * 1.7) - .5) * (o.dy || 20), r, r * .32, 0, 0, Math.PI * 2); c.stroke(); });
    c.restore();
  }
  /* niebla color papel con borde ondulado que sube (borra) */
  function niebla(c, p, col = '#f4ead8') {
    if (p <= 0) return; c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    const y = H - p * (H + 120); c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 20) c.lineTo(x, y + Math.sin(x * .012 + p * 4) * 26 + Math.sin(x * .031) * 10); c.lineTo(W, H); c.closePath();
    c.fillStyle = col; c.globalAlpha = .96; c.fill(); c.restore();
  }
  /* barrido de pincel entre planos: dibuja el plano nuevo dentro de una franja de borde ondulado que avanza */
  function barrido(c, p, dibujar, dir = 1) {
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0);
    const e = inOut(clamp(p)), X = dir > 0 ? -90 + e * (W + 180) : W + 90 - e * (W + 180);
    c.beginPath();
    if (dir > 0) { c.moveTo(-10, -10); for (let y = -10; y <= H + 10; y += 18) c.lineTo(X + Math.sin(y * .02 + 1.3) * 34 + Math.sin(y * .067) * 14, y); c.lineTo(-10, H + 10); }
    else { c.moveTo(W + 10, -10); for (let y = -10; y <= H + 10; y += 18) c.lineTo(X + Math.sin(y * .02 + 1.3) * 34 + Math.sin(y * .067) * 14, y); c.lineTo(W + 10, H + 10); }
    c.closePath(); c.clip(); dibujar(); c.restore();
    // borde húmedo del pincel
    c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.strokeStyle = 'rgba(120,96,70,.16)'; c.lineWidth = 10; c.beginPath();
    for (let y = -10; y <= H + 10; y += 18) { const x = X + Math.sin(y * .02 + 1.3) * 34 + Math.sin(y * .067) * 14; y < 0 ? c.moveTo(x, y) : c.lineTo(x, y); }
    if (p > .02 && p < .98) c.stroke(); c.restore();
  }
  /* nota a mano con línea guía (capa de anotación de la acuarela): se escribe de izquierda a derecha */
  function nota(c, txt, x, y, p, o = {}) {
    if (p <= 0) return; c.save();
    c.font = `${o.peso || 700} ${o.tam || 40}px Caveat, Poppins`; const w = c.measureText(txt).width;
    if (o.a) { const k = clamp(p * 1.6); c.strokeStyle = rgba(o.col || '#2b2320', .75); c.lineWidth = 2; c.beginPath(); c.moveTo(x + (o.desde || 0), y + 8); c.quadraticCurveTo((x + o.a[0]) / 2, Math.min(y, o.a[1]) - 30, lerp(x, o.a[0], k), lerp(y + 8, o.a[1], k)); c.stroke(); }
    c.beginPath(); c.rect(x - 10, y - (o.tam || 40), (w + 20) * clamp(p * 1.25), (o.tam || 40) * 1.6); c.clip();
    c.lineWidth = 7; c.strokeStyle = 'rgba(244,234,216,.85)'; c.lineJoin = 'round'; c.strokeText(txt, x, y);
    c.fillStyle = o.col || '#2b2320'; c.fillText(txt, x, y); c.restore();
  }

  /* =====================================================================
     PERSONA PINTADA · pies en (x, y); mira a la derecha (face = 1) en vista de tres cuartos.
     Cada pieza: color base + sombra en un segundo tono del lado contrario a la luz + borde que se acumula + contorno de tinta cerrado.
     cfg: {piel, pelo, peinado:'trenzas'|'corto'|'mono'|'calvo', camisa, mangas, pantalon, zapato, alto (1 = adulto 340 px), seed,
           capucha (color), chaleco, falda (color), delantal, gafas, barba}
     st: {x, y, sc, face, d, moving, crouch, manoR:[dx,dy], manoL:[dx,dy] (desde el hombro), mood (0 neutro, 1 alegre, -1 preocupado,
          2 sorpresa, 3 orgullo), mira (-1..1 inclina la cabeza), habla (0..1), sostiene: (c, ang) => dibujo en la mano delantera}
     ===================================================================== */
  const TINTA = '#2a1f1b';
  /* pigmento: manchas y granulado de la acuarela dentro de cada pieza (se multiplica sobre el color) */
  let PIG = null;
  function pigmento(c) {
    if (!PIG) { const cv = hacer(256, 256, 77, g => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 70; i++) { const x = rnd(0, 256), y = rnd(0, 256), r = rnd(14, 60), gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(120,95,70,${rnd(.05, .16)})`); gr.addColorStop(1, 'rgba(120,95,70,0)'); g.fillStyle = gr; for (const dx of [-256, 0, 256]) for (const dy of [-256, 0, 256]) { g.save(); g.translate(dx, dy); g.fillRect(x - r, y - r, 2 * r, 2 * r); g.restore(); } }
      const im = g.getImageData(0, 0, 256, 256), d = im.data; for (let i = 0; i < d.length; i += 4) { const v = (RNG() - .5) * 26; d[i] += v; d[i + 1] += v; d[i + 2] += v; } g.putImageData(im, 0, 0); }); PIG = c.createPattern(cv, 'repeat'); }
    return PIG;
  }
  /* AQ.modo = 'cel' (formato Caricatura años 50): color plano corrido unos px del contorno, sombra plana dura, tinta cerrada */
  const CEL = { dx: 3, dy: 3, tinta: '#2b2420' };
  function piezaCel(c, ruta, col, o) {
    c.save(); c.save(); c.translate(CEL.dx, CEL.dy); ruta(); c.fillStyle = col; c.fill();
    const b = o.caja || [-60, -60, 120, 120]; ruta(); c.clip(); c.fillStyle = osc(col, .22); c.beginPath();
    c.moveTo(b[0] - 30, b[1] + b[3] * .28); c.lineTo(b[0] + b[2] * .42, b[1] + b[3] + 30); c.lineTo(b[0] - 30, b[1] + b[3] + 30); c.closePath(); c.fill(); c.restore();
    ruta(); c.lineWidth = (o.lw ?? 2.6) * 1.3; c.strokeStyle = CEL.tinta; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); c.restore();
  }
  function pieza(c, ruta, col, o = {}) {
    if (API.modo === 'cel') return piezaCel(c, ruta, col, o);
    c.save(); ruta(); c.fillStyle = col; c.fill();
    c.save(); c.globalCompositeOperation = 'multiply'; c.globalAlpha = .55; c.fillStyle = pigmento(c); c.fill(); c.restore();
    // segundo tono: sombra del lado contrario a la luz (la luz viene de arriba a la derecha)
    c.save(); ruta(); c.clip(); const b = o.caja || [-60, -60, 120, 120];
    const g = c.createLinearGradient(b[0] + b[2], b[1], b[0], b[1] + b[3]); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.55, 'rgba(0,0,0,0)'); g.addColorStop(.56, rgba(osc(col, .45), .42)); g.addColorStop(1, rgba(osc(col, .55), .5));
    c.fillStyle = g; c.fillRect(b[0] - 20, b[1] - 20, b[2] + 40, b[3] + 40);
    ruta(); c.lineWidth = 7; c.strokeStyle = rgba(osc(col, .35), .28); c.stroke();
    c.restore();
    ruta(); c.lineWidth = o.lw ?? 2.6; c.strokeStyle = TINTA; c.lineJoin = 'round'; c.stroke();
    c.restore();
  }
  function capsula(c, ax, ay, bx, by, wa, wb) {
    const a = Math.atan2(by - ay, bx - ax), n = a + Math.PI / 2;
    c.beginPath();
    c.moveTo(ax + Math.cos(n) * wa / 2, ay + Math.sin(n) * wa / 2);
    c.lineTo(bx + Math.cos(n) * wb / 2, by + Math.sin(n) * wb / 2);
    c.arc(bx, by, wb / 2, n, n - Math.PI, true);
    c.lineTo(ax - Math.cos(n) * wa / 2, ay - Math.sin(n) * wa / 2);
    c.arc(ax, ay, wa / 2, n + Math.PI, n, true);
    c.closePath();
  }
  function ik(sx, sy, tx, ty, l1, l2, bend) {
    let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); const mx = l1 + l2 - .5;
    if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; } if (d < 1) d = 1;
    const a = Math.atan2(dy, dx), b = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)) * bend;
    return [sx + Math.cos(a + b) * l1, sy + Math.sin(a + b) * l1, sx + dx, sy + dy];
  }
  function persona(cfg) {
    const K = cfg.alto || 1, seed = cfg.seed || 1;
    const L1 = 80 * K, L2 = 76 * K, A1 = 60 * K, A2 = 56 * K, hipY0 = -156 * K, shY0 = -272 * K, headR = 27 * (K < .9 ? 1.08 : 1);
    return function (c, st, t) {
      st = Object.assign({ x: 0, y: 0, sc: 1, face: 1, d: 0, moving: false, crouch: 0, mood: 0, mira: 0, habla: 0 }, st);
      c.save(); c.translate(st.x, st.y); c.scale(st.sc * st.face, st.sc);
      // sombra de contacto (aguada)
      c.fillStyle = 'rgba(60,45,35,.22)'; c.beginPath(); c.ellipse(4, 2, 46 * K, 9 * K, 0, 0, Math.PI * 2); c.fill();
      const S = 30 * K, n = st.d / S, j = Math.floor(n), u = n - j, mv = st.moving, step = j % 2 === 0;
      let fA, fB; const plant = k => k * S - st.d, lift = Math.sin(Math.PI * minJerk(u)) * 12 * K;
      const kA = step ? j : j - 1, kB = step ? j - 1 : j;
      if (mv) { if (step) { fA = [plant(kA), 0]; fB = [lerp(plant(kB), plant(kB + 2), minJerk(u)), -lift]; } else { fB = [plant(kB), 0]; fA = [lerp(plant(kA), plant(kA + 2), minJerk(u)), -lift]; } fA[0] += S / 2; fB[0] += S / 2; }
      else { fA = [12 * K, 0]; fB = [-10 * K, 0]; }
      const bob = mv ? -Math.abs(Math.sin(Math.PI * u)) * 5 * K : 0, cr = st.crouch * 26 * K, br = Math.sin(t * 2 * Math.PI / 3.8 + seed) * 1.5 * K;
      const hipY = hipY0 + bob + cr, shY = shY0 + bob + cr * .9 + br * .3, lean = (cfg.encorvado || 0) * 10;
      const pierna = (pie, col, zap, atras) => {
        const [kx, ky, ex, ey] = ik(atras ? -6 * K : 6 * K, hipY, pie[0], pie[1] - 10 * K, L1, L2, -1);
        const hx = atras ? -6 * K : 6 * K, bx = [Math.min(hx, kx, ex) - 20, hipY - 10, 80, -hipY + 10];
        if (cfg.falda && !cfg.faldaLarga) { /* pierna con media */ }
        pieza(c, () => capsula(c, hx, hipY, kx, ky, 30 * K, 24 * K), col, { caja: bx });
        pieza(c, () => capsula(c, kx, ky, ex, ey, 24 * K, 18 * K), cfg.botas ? zap : col, { caja: bx });
        // zapato o bota
        pieza(c, () => { c.beginPath(); c.moveTo(ex - 10 * K, ey - (cfg.botas ? 30 : 6) * K); c.lineTo(ex + 8 * K, ey - (cfg.botas ? 30 : 6) * K); c.quadraticCurveTo(ex + 14 * K, ey, ex + 26 * K, ey + 5 * K); c.lineTo(ex + 26 * K, ey + 10 * K); c.lineTo(ex - 12 * K, ey + 10 * K); c.closePath(); }, zap, { caja: [ex - 20, ey - 40, 60, 60], lw: 2.2 });
      };
      const brazo = (hombro, mano, col, atras) => {
        const tgt = mano ? [hombro[0] + mano[0] * K, hombro[1] + mano[1] * K] : [hombro[0] + (atras ? -4 : 8) * K - (mv ? Math.sin(Math.PI * n) * 18 * K * (atras ? -1 : 1) : 0), hombro[1] + 108 * K];
        const [ax, ay, ex, ey] = ik(hombro[0], hombro[1], tgt[0], tgt[1], A1, A2, 1);
        const bx = [Math.min(hombro[0], ax, ex) - 20, Math.min(hombro[1], ay, ey) - 20, 90, 160];
        pieza(c, () => capsula(c, hombro[0], hombro[1], ax, ay, 24 * K, 20 * K), col, { caja: bx });
        pieza(c, () => capsula(c, ax, ay, ex, ey, 20 * K, 16 * K), cfg.mangaCorta ? cfg.piel : col, { caja: bx });
        pieza(c, () => { c.beginPath(); c.ellipse(ex + 2 * K, ey + 3 * K, 9 * K, 11 * K, Math.atan2(ey - ay, ex - ax) - Math.PI / 2, 0, Math.PI * 2); }, cfg.piel, { caja: [ex - 12, ey - 12, 26, 30], lw: 2 });
        return [ex, ey, Math.atan2(ey - ay, ex - ax)];
      };
      c.translate(lean * .3, 0);
      // atrás: brazo y pierna lejanos
      const hB = [-14 * K, shY + 14 * K], hF = [12 * K, shY + 14 * K];
      brazo(hB, st.manoL, osc(cfg.mangas || cfg.camisa, .12), true);
      if (cfg.trenzas !== false && cfg.peinado === 'trenzas') { /* las trenzas van detrás de la cabeza (se dibujan con la cabeza) */ }
      pierna(fB, osc(cfg.pantalon, .1), osc(cfg.zapato, .1), true);
      // torso
      const tw = 34 * K, tb = cfg.falda ? 40 * K : 30 * K;
      const torso = () => { c.beginPath(); c.moveTo(-tw, shY + 8 * K); c.quadraticCurveTo(0, shY - 10 * K, tw, shY + 8 * K); c.lineTo(tw + 4 * K, hipY + 18 * K); c.quadraticCurveTo(0, hipY + 28 * K, -tw - 4 * K, hipY + 18 * K); c.closePath(); };
      if (cfg.falda) pieza(c, () => { c.beginPath(); c.moveTo(-tb * .9, hipY - 6 * K); c.lineTo(tb * .9, hipY - 6 * K); c.lineTo(tb * 1.3, hipY + (cfg.faldaLarga ? 120 : 70) * K); c.quadraticCurveTo(0, hipY + (cfg.faldaLarga ? 130 : 80) * K, -tb * 1.3, hipY + (cfg.faldaLarga ? 120 : 70) * K); c.closePath(); }, cfg.falda, { caja: [-60, hipY - 10, 120, 140] });
      pierna(fA, cfg.pantalon, cfg.zapato, false);
      pieza(c, torso, cfg.camisa, { caja: [-tw - 6, shY - 12, 2 * tw + 12, hipY - shY + 40] });
      if (cfg.falda && cfg.faldaLarga) pieza(c, () => { c.beginPath(); c.moveTo(-tb, hipY - 4 * K); c.lineTo(tb, hipY - 4 * K); c.lineTo(tb * 1.35, hipY + 126 * K); c.quadraticCurveTo(0, hipY + 136 * K, -tb * 1.35, hipY + 126 * K); c.closePath(); }, cfg.falda, { caja: [-60, hipY - 10, 120, 150] });
      if (cfg.delantal) pieza(c, () => { c.beginPath(); c.moveTo(-18 * K, shY + 30 * K); c.lineTo(22 * K, shY + 30 * K); c.lineTo(30 * K, hipY + 70 * K); c.lineTo(-24 * K, hipY + 70 * K); c.closePath(); }, cfg.delantal, { caja: [-30, shY, 60, 200], lw: 2 });
      // detalles de la prenda (cierre, bolsillo, estampado)
      c.save(); c.strokeStyle = rgba(osc(cfg.camisa, .5), .55); c.lineWidth = 2;
      if (cfg.cierre) { c.beginPath(); c.moveTo(8 * K, shY + 2 * K); c.lineTo(10 * K, hipY + 20 * K); c.stroke(); c.strokeRect(14 * K, hipY - 30 * K, 16 * K, 18 * K); }
      if (cfg.franja) { c.fillStyle = cfg.franja; c.globalAlpha = .9; c.fillRect(-tw + 2, shY + 44 * K, 2 * tw - 4, 12 * K); }
      if (cfg.puntos) { c.fillStyle = cfg.puntos; for (let i = 0; i < 18; i++) { c.beginPath(); c.arc(-tw + 8 + hash(i * 3.1 + seed) * (2 * tw - 16), shY + 14 + hash(i * 7.7 + seed) * (hipY - shY + 6), 3.2 * K, 0, 6.3); c.fill(); } }
      if (cfg.carnet) { c.strokeStyle = cfg.carnet; c.lineWidth = 2.4; c.beginPath(); c.moveTo(-8 * K, shY + 4 * K); c.lineTo(2 * K, shY + 50 * K); c.lineTo(14 * K, shY + 4 * K); c.stroke(); c.fillStyle = '#fffaf0'; c.fillRect(-6 * K, shY + 48 * K, 18 * K, 24 * K); c.strokeStyle = TINTA; c.lineWidth = 1.5; c.strokeRect(-6 * K, shY + 48 * K, 18 * K, 24 * K); c.fillStyle = cfg.carnet; c.fillRect(-4 * K, shY + 52 * K, 14 * K, 5 * K); }
      c.restore();
      if (cfg.capucha) pieza(c, () => { c.beginPath(); c.moveTo(-30 * K, shY + 6 * K); c.quadraticCurveTo(-48 * K, shY - 6 * K, -36 * K, shY - 24 * K); c.quadraticCurveTo(-10 * K, shY - 8 * K, -6 * K, shY + 10 * K); c.closePath(); }, cfg.capucha, { caja: [-50, shY - 30, 50, 50], lw: 2.2 });
      // cabeza
      const hx = 4 * K + lean, hy = shY - 34 * K;
      c.save(); c.translate(hx, hy); c.rotate(st.mira * .14 + Math.sin(t * 1.3 + seed) * .012 + (cfg.encorvado || 0) * .12);
      const R = headR * (cfg.cabeza || 1);
      pieza(c, () => { c.beginPath(); c.rect(-9 * K, 8, 18 * K, 30 * K); }, osc(cfg.piel, .08), { caja: [-12, 0, 24, 40], lw: 2 });
      // pelo de atrás (trenzas, moño, cola)
      if (cfg.peinado === 'trenzas') for (const dx of [-14, -4]) {
        const sw = Math.sin(t * 2.2 + dx + seed) * 4 + (mv ? Math.sin(Math.PI * n) * 5 : 0);
        c.save(); c.strokeStyle = TINTA; c.lineWidth = 2;
        for (let k = 0; k < 7; k++) { const yy = R * .2 + k * 13 * K, xx = dx * K - 8 - k * 1.5 + sw * k / 7; pieza(c, () => { c.beginPath(); c.ellipse(xx, yy, 7 * K, 8 * K, .2, 0, Math.PI * 2); }, cfg.pelo, { caja: [xx - 8, yy - 9, 16, 18], lw: 1.6 }); }
        c.restore();
      }
      if (cfg.peinado === 'mono') pieza(c, () => { c.beginPath(); c.arc(-R * .78, -R * .62, R * .48, 0, Math.PI * 2); }, cfg.pelo, { caja: [-R * 1.3, -R * 1.2, R, R], lw: 2.2 });
      pieza(c, () => { c.beginPath(); c.ellipse(0, -2, R * .96, R * 1.12, 0, 0, Math.PI * 2); }, cfg.piel, { caja: [-R, -R * 1.2, 2 * R, 2.3 * R] });
      // oreja
      pieza(c, () => { c.beginPath(); c.ellipse(-R * .28, R * .02, R * .18, R * .26, 0, 0, Math.PI * 2); }, osc(cfg.piel, .1), { caja: [-R * .5, -R * .3, R * .4, R * .6], lw: 1.8 });
      // pelo de arriba
      const pelo = () => {
        c.beginPath();
        if (cfg.peinado === 'corto') { c.moveTo(-R * .98, R * .05); c.bezierCurveTo(-R * 1.15, -R * 1.2, R * .6, -R * 1.55, R * 1.0, -R * .45); c.quadraticCurveTo(R * .5, -R * .62, R * .05, -R * .58); c.quadraticCurveTo(-R * .45, -R * .5, -R * .55, R * .05); c.closePath(); }
        else if (cfg.peinado === 'calvo') { c.moveTo(-R * .96, R * .1); c.quadraticCurveTo(-R * 1.05, -R * .3, -R * .7, -R * .5); c.lineTo(-R * .5, -R * .2); c.quadraticCurveTo(-R * .6, R * .1, -R * .5, R * .2); c.closePath(); }
        else { c.moveTo(-R * 1.0, R * .25); c.bezierCurveTo(-R * 1.18, -R * 1.25, R * .75, -R * 1.5, R * 1.02, -R * .42); c.quadraticCurveTo(R * .62, -R * .74, R * .1, -R * .7); c.quadraticCurveTo(-R * .45, -R * .55, -R * .52, R * .25); c.closePath(); }
      };
      pieza(c, pelo, cfg.pelo, { caja: [-R * 1.2, -R * 1.5, 2.4 * R, 1.8 * R] });
      if (cfg.peinado === 'trenzas' || cfg.peinado === 'corto') { c.save(); pelo(); c.clip(); c.strokeStyle = rgba(clr(cfg.pelo, .35), .55); c.lineWidth = 1.6; for (let k = -3; k <= 4; k++) { c.beginPath(); c.moveTo(k * R * .25, -R * 1.4); c.quadraticCurveTo(k * R * .25 - R * .3, -R * .5, k * R * .22 - R * .5, R * .2); c.stroke(); } c.restore(); }
      // cara (tres cuartos hacia la derecha)
      const m = st.mood, bl = (() => { const per = 3.3 + seed * .41, ph = (t + seed * 1.7) % per; return ph < .13 ? .12 : 1; })();
      const ex = R * .42, ey = -R * .08;
      c.save(); c.fillStyle = '#fbf6ec'; c.beginPath(); c.ellipse(ex, ey, R * .17, R * .12 * bl, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = cfg.iris || '#3b2416'; c.beginPath(); c.arc(ex + R * .04, ey + R * .01, R * .095 * Math.max(.3, bl), 0, Math.PI * 2); c.fill();
      c.fillStyle = '#120c0a'; c.beginPath(); c.arc(ex + R * .045, ey + R * .01, R * .05 * Math.max(.3, bl), 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,.85)'; c.beginPath(); c.arc(ex + R * .08, ey - R * .03, R * .025, 0, Math.PI * 2); c.fill();
      c.strokeStyle = TINTA; c.lineWidth = 2.2; c.beginPath(); c.ellipse(ex, ey, R * .18, R * .13 * bl, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      // ojo lejano (escorzado)
      c.fillStyle = '#fbf6ec'; c.beginPath(); c.ellipse(ex + R * .42, ey, R * .08, R * .11 * bl, 0, 0, Math.PI * 2); c.fill();
      c.fillStyle = cfg.iris || '#3b2416'; c.beginPath(); c.arc(ex + R * .44, ey + R * .01, R * .06 * Math.max(.3, bl), 0, Math.PI * 2); c.fill();
      c.strokeStyle = TINTA; c.lineWidth = 1.8; c.beginPath(); c.ellipse(ex + R * .42, ey, R * .09, R * .12 * bl, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      // cejas según el ánimo
      const cy0 = ey - R * .26, cejaCol = cfg.peinado === 'mono' && cfg.canas ? '#8e8780' : '#1d1512';
      c.strokeStyle = cejaCol; c.lineWidth = 3.2; c.lineCap = 'round'; c.beginPath();
      if (m === -1) { c.moveTo(ex - R * .2, cy0 + 2); c.quadraticCurveTo(ex, cy0 - 3, ex + R * .2, cy0 - 5); }
      else if (m === 2) { c.moveTo(ex - R * .2, cy0 - 4); c.quadraticCurveTo(ex, cy0 - 12, ex + R * .2, cy0 - 6); }
      else if (m === 4) { c.moveTo(ex - R * .2, cy0 - 6); c.quadraticCurveTo(ex, cy0 - 4, ex + R * .2, cy0 + 2); }   // escéptica: una ceja arriba
      else { c.moveTo(ex - R * .2, cy0); c.quadraticCurveTo(ex, cy0 - 5, ex + R * .2, cy0 - 2); }
      c.stroke();
      // nariz de perfil y fosa
      c.strokeStyle = rgba(osc(cfg.piel, .5), .9); c.lineWidth = 2.2; c.beginPath(); c.moveTo(R * .78, -R * .12); c.quadraticCurveTo(R * 1.02, R * .2, R * .82, R * .3); c.quadraticCurveTo(R * .74, R * .33, R * .7, R * .28); c.stroke();
      if (cfg.bigote) { c.save(); c.fillStyle = cfg.bigote; c.strokeStyle = TINTA; c.lineWidth = 1.6; c.beginPath(); c.moveTo(R * .36, R * .44); c.quadraticCurveTo(R * .6, R * .3, R * .86, R * .42); c.quadraticCurveTo(R * .9, R * .55, R * .74, R * .5); c.quadraticCurveTo(R * .6, R * .44, R * .46, R * .52); c.quadraticCurveTo(R * .34, R * .54, R * .36, R * .44); c.closePath(); c.fill(); c.stroke(); c.restore(); }
      // boca (habla: se abre por sílabas)
      const ab = st.habla > 0 ? (.25 + .75 * Math.abs(Math.sin(t * 13 + seed))) * st.habla : 0, my = R * .55, mx = R * .58;
      c.fillStyle = '#7a3a33'; c.strokeStyle = osc(cfg.labios || '#9a5248', .4); c.lineWidth = 2;
      c.beginPath();
      if (m === 1 || m === 3) { c.moveTo(mx - R * .2, my - 2); c.quadraticCurveTo(mx, my + R * .18 + ab * 6, mx + R * .2, my - 4); c.quadraticCurveTo(mx, my + 2, mx - R * .2, my - 2); c.fill(); c.stroke(); }
      else if (m === 2) { c.ellipse(mx, my + 2, R * .08, R * .12, 0, 0, Math.PI * 2); c.fill(); c.stroke(); }
      else if (m === -1) { c.moveTo(mx - R * .18, my + 3); c.quadraticCurveTo(mx, my - 3 - ab * 4, mx + R * .18, my + 3); c.stroke(); }
      else { c.moveTo(mx - R * .18, my); c.quadraticCurveTo(mx, my + 2 + ab * 8, mx + R * .18, my - 1); if (ab > .05) { c.quadraticCurveTo(mx, my - 1, mx - R * .18, my); c.fill(); } c.stroke(); }
      // rubor y arrugas (edad)
      if (cfg.arrugas) { c.strokeStyle = rgba(osc(cfg.piel, .45), .5); c.lineWidth = 1.4; c.beginPath(); c.moveTo(ex + R * .22, ey + R * .14); c.quadraticCurveTo(ex + R * .3, ey + R * .24, ex + R * .2, ey + R * .34); c.moveTo(mx - R * .3, my - R * .2); c.quadraticCurveTo(mx - R * .34, my, mx - R * .26, my + R * .1); c.stroke(); }
      if (cfg.gafas) { c.strokeStyle = TINTA; c.lineWidth = 2; c.beginPath(); c.ellipse(ex, ey, R * .24, R * .19, 0, 0, Math.PI * 2); c.moveTo(ex + R * .24, ey); c.lineTo(ex + R * .34, ey); c.moveTo(ex - R * .24, ey); c.lineTo(-R * .3, -R * .05); c.stroke(); }
      c.fillStyle = 'rgba(200,90,80,.14)'; c.beginPath(); c.arc(ex + R * .05, ey + R * .34, R * .16, 0, Math.PI * 2); c.fill();
      c.restore();
      c.restore();
      // brazo delantero y lo que sostiene
      const [mx2, my2, ang] = brazo(hF, st.manoR, cfg.mangas || cfg.camisa, false);
      if (st.sostiene) { c.save(); c.translate(mx2, my2); st.sostiene(c, ang, t); c.restore(); }
      c.restore();
    };
  }
  /* camina por tramos: [[t0, t1, x0, x1], …] → {x, d, moving, face} (igual que walker del motor) */
  const paso = walker;
  const API = { W, H, mulberry, conSemilla, rnd, pick, vnoise, rgba, osc, clr, qcurve, polar, mk, trazo: drawS, lista: drawList, clump, edgeOf, aguada, banda,
    lienzo, hacer, papel, grano, pelicula, capa, lluvia, salpicas, niebla, barrido, nota, pieza, capsula, persona, paso, TINTA, CEL, modo: 'acuarela' };
  return API;
})();

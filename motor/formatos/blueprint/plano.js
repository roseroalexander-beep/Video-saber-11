/* =====================================================================
   motor/formatos/blueprint/plano.js · Formato «Plano azul» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en BP. Escrito con palabras propias a partir de la guía del formato (sin WebGL:
   la hoja cianotipo se pinta una vez en un lienzo y las líneas se dibujan con Canvas 2D).

   Rasgos: una hoja de cianotipo (dos azules de Prusia desiguales, vetas, fibras, pliegues, bordes desteñidos) sobre la que todo se
   dibuja en blanco azulado, en orden de dibujante (ejes → contornos → detalle → cotas → globos → rótulos), con una punta que brilla
   en la cabeza del trazo; letra de dibujante (Architects Daughter) que se escribe de izquierda a derecha; cuatro grosores; líneas de
   eje, ocultas y fantasma; un solo color que no es azul: el sello rojo del veredicto. Solo de noche (la guía AlexRMate pide fondos claros).
   ===================================================================== */
const BP = (() => {
  const B1 = '#18336B', B2 = '#2A58A6', L = '#E7F0F9', ROJO = '#C8102E';
  const PESO = { contorno: 3.4, detalle: 2.2, fina: 1.4, pelo: 1 };
  function lienzo(Z, alto = 960) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = alto; cv.style.cssText = `position:absolute;left:0;top:0;width:1080px;height:${alto}px`; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  /* la hoja: se pinta una vez (determinista) */
  let HOJA = null;
  function hoja(w = 1080, h = 960, seed = 3) {
    if (HOJA) return HOJA; const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d');
    let s = seed; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const gr = g.createLinearGradient(0, 0, w * .3, h); gr.addColorStop(0, '#1d3d7c'); gr.addColorStop(.5, '#24498f'); gr.addColorStop(1, '#1b3a76'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 160; i++) { const x = r() * w, y = r() * h, rr = 40 + r() * 180, c = g.createRadialGradient(x, y, 0, x, y, rr); const claro = r() < .5; c.addColorStop(0, claro ? 'rgba(60,110,190,.18)' : 'rgba(12,30,70,.2)'); c.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = c; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); }
    for (let i = 0; i < 28; i++) { const y = r() * h; g.fillStyle = `rgba(${r() < .5 ? '90,140,210' : '10,25,60'},${.05 + r() * .05})`; g.fillRect(0, y, w, 2 + r() * 10); }   // vetas de la capa
    g.lineCap = 'round'; for (let i = 0; i < 1600; i++) { const x = r() * w, y = r() * h, a = r() * 6.28, l = 3 + r() * 10; g.strokeStyle = `rgba(200,220,245,${.03 + r() * .06})`; g.lineWidth = .5 + r() * .8; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    for (const fx of [w * .5]) { g.fillStyle = 'rgba(190,215,245,.07)'; g.fillRect(fx - 1, 0, 2, h); g.fillStyle = 'rgba(8,20,50,.18)'; g.fillRect(fx + 1, 0, 3, h); }   // pliegue
    const e = g.createLinearGradient(0, 0, 0, h); e.addColorStop(0, 'rgba(120,170,230,.16)'); e.addColorStop(.08, 'rgba(0,0,0,0)'); e.addColorStop(.92, 'rgba(0,0,0,0)'); e.addColorStop(1, 'rgba(120,170,230,.12)'); g.fillStyle = e; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(220,235,250,${.1 + r() * .25})`; g.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5); }   // motas
    HOJA = cv; return cv;
  }
  /* longitud acumulada de una polilínea */
  function largo(P) { const Lc = [0]; for (let i = 1; i < P.length; i++) Lc.push(Lc[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return Lc; }
  const TIPO = { eje: [26, 6, 4, 6], oculta: [9, 7], fantasma: [26, 6, 4, 6, 4, 6] };
  /* trazo que se dibuja con su punta encendida; p 0..1 por longitud */
  function trazo(g, P, p = 1, o = {}) {
    if (p <= 0 || P.length < 2) return null; const Lc = largo(P), fin = Lc[Lc.length - 1] * clamp(p);
    g.save(); g.strokeStyle = o.col || L; g.lineWidth = PESO[o.peso || 'detalle'] || o.peso || 2; g.lineCap = 'round'; g.lineJoin = 'round'; g.shadowColor = 'rgba(220,235,255,.55)'; g.shadowBlur = 2.5; g.globalAlpha = o.a ?? .96;
    if (o.tipo) g.setLineDash(TIPO[o.tipo]);
    g.beginPath(); g.moveTo(...P[0]); let cab = P[0];
    for (let i = 1; i < P.length; i++) { if (Lc[i] <= fin) { g.lineTo(...P[i]); cab = P[i]; } else { const k = (fin - Lc[i - 1]) / (Lc[i] - Lc[i - 1]); cab = [lerp(P[i - 1][0], P[i][0], k), lerp(P[i - 1][1], P[i][1], k)]; g.lineTo(...cab); break; } }
    g.stroke(); g.restore();
    if (p < 1 && o.punta !== false) punta(g, cab[0], cab[1]);
    return cab;
  }
  function punta(g, x, y) { g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, 16); gr.addColorStop(0, 'rgba(255,255,255,.95)'); gr.addColorStop(.3, 'rgba(200,230,255,.5)'); gr.addColorStop(1, 'rgba(200,230,255,0)'); g.fillStyle = gr; g.fillRect(x - 16, y - 16, 32, 32); g.restore(); }
  const seg = (a, b, n = 2) => Array.from({ length: n }, (_, i) => [lerp(a[0], b[0], i / (n - 1)), lerp(a[1], b[1], i / (n - 1))]);
  const circ = (x, y, r, a0 = 0, a1 = 6.2832, n = 40) => Array.from({ length: n + 1 }, (_, i) => [x + Math.cos(a0 + (a1 - a0) * i / n) * r, y + Math.sin(a0 + (a1 - a0) * i / n) * r]);
  /* letra de dibujante que se escribe de izquierda a derecha, con la punta encendida en la cabeza */
  function letra(g, txt, x, y, tam, p = 1, o = {}) {
    if (p <= 0) return 0; g.save(); g.font = `${tam}px 'Architects Daughter'`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const w = g.measureText(txt).width, x0 = o.centro ? x - w / 2 : o.der ? x - w : x; g.beginPath(); g.rect(x0 - 6, y - tam * 1.2, (w + 12) * clamp(p), tam * 1.7); g.clip();
    g.fillStyle = o.col || L; g.shadowColor = 'rgba(220,235,255,.5)'; g.shadowBlur = 2; g.globalAlpha = o.a ?? 1; g.fillText(txt, x0, y); g.restore();
    if (p < 1) punta(g, x0 + w * clamp(p), y - tam * .3); return w;
  }
  /* cota entre a y b con líneas de extensión y flechas; el rótulo va en el medio */
  function cota(g, a, b, off, txt, p = 1, o = {}) {
    if (p <= 0) return; const dx = b[0] - a[0], dy = b[1] - a[1], L0 = Math.hypot(dx, dy) || 1, nx = -dy / L0 * off, ny = dx / L0 * off;
    const A = [a[0] + nx, a[1] + ny], Bb = [b[0] + nx, b[1] + ny], q1 = clamp(p * 2), q2 = clamp(p * 2 - 1);
    trazo(g, seg(a, [A[0] + nx * .15, A[1] + ny * .15]), q1, { peso: 'pelo' }); trazo(g, seg(b, [Bb[0] + nx * .15, Bb[1] + ny * .15]), q1, { peso: 'pelo' });
    trazo(g, seg(A, Bb, 30), q2, { peso: 'fina', punta: false });
    if (q2 >= 1) { const ux = dx / L0, uy = dy / L0; for (const [P0, s] of [[A, 1], [Bb, -1]]) { g.save(); g.fillStyle = L; g.beginPath(); g.moveTo(...P0); g.lineTo(P0[0] + s * ux * 14 - uy * 5, P0[1] + s * uy * 14 + ux * 5); g.lineTo(P0[0] + s * ux * 14 + uy * 5, P0[1] + s * uy * 14 - ux * 5); g.closePath(); g.fill(); g.restore(); }
      if (txt) { const mx = (A[0] + Bb[0]) / 2 + (o.dx || 0), my = (A[1] + Bb[1]) / 2 + (o.dy || 0); g.save(); g.font = `${o.tam || 34}px 'Architects Daughter'`; const w = g.measureText(txt).width; g.fillStyle = 'rgba(30,64,130,.92)'; g.fillRect(mx - w / 2 - 8, my - (o.tam || 34) * .75, w + 16, (o.tam || 34) * 1.05); g.restore(); letra(g, txt, mx, my + (o.tam || 34) * .2, o.tam || 34, clamp(p * 2 - 1.2) * 1.25, { centro: true, col: o.col }); } }
  }
  /* globo numerado con su línea guía */
  function globo(g, x, y, num, hacia, p = 1, r = 24) { if (p <= 0) return; if (hacia) trazo(g, seg(hacia, [x + (hacia[0] - x) * r / Math.hypot(hacia[0] - x, hacia[1] - y), y + (hacia[1] - y) * r / Math.hypot(hacia[0] - x, hacia[1] - y)], 20), clamp(p * 2), { peso: 'pelo' });
    trazo(g, circ(x, y, r), clamp(p * 2 - .6), { peso: 'fina' }); if (p > .8) letra(g, String(num), x, y + r * .42, r * 1.15, clamp((p - .8) * 5), { centro: true }); }
  /* rayado a 45° dentro de un polígono */
  function rayado(g, poly, p = 1, paso = 12) { if (p <= 0) return; g.save(); g.beginPath(); poly.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.clip(); g.strokeStyle = L; g.globalAlpha = .55; g.lineWidth = 1;
    const xs = poly.map(q => q[0]), ys = poly.map(q => q[1]), x0 = Math.min(...xs) - 400, x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    for (let x = x0; x < x0 + (x1 - x0 + 400) * clamp(p); x += paso) { g.beginPath(); g.moveTo(x, y1); g.lineTo(x + (y1 - y0), y0); g.stroke(); } g.restore(); }
  /* proyección oblicua (caballera): x a la derecha, y en diagonal hacia atrás, z hacia arriba */
  const oblicua = (O, s, ang = Math.PI * .82, f = .55) => (x, y, z) => [O[0] + x * s + Math.cos(ang) * y * s * f, O[1] - z * s - Math.sin(ang) * y * s * f];
  /* bloque de título (cajetín) con campos */
  function cajetin(g, x, y, w, campos, p = 1, o = {}) { if (p <= 0) return; const hf = o.hf || 40, tk = o.tk || 16, tv = o.tv || 22; trazo(g, [[x, y], [x + w, y], [x + w, y + hf * campos.length], [x, y + hf * campos.length], [x, y]], p, { peso: 'detalle' });
    campos.forEach(([k, v], i) => { if (i) trazo(g, seg([x, y + i * hf], [x + w, y + i * hf]), clamp(p * 1.5 - .3), { peso: 'pelo', punta: false }); g.save(); g.font = `500 ${tk}px 'IBM Plex Mono'`; g.fillStyle = L; g.globalAlpha = .7 * clamp(p * 2 - 1); g.fillText(k, x + 12, y + i * hf + tk + 4); g.restore(); letra(g, v, x + 12, y + (i + 1) * hf - hf * .16, tv, clamp((p * 2 - 1.1) / .9)); }); }
  /* sello de goma rojo (el único color que no es azul): cae, rebota y deja la tinta irregular */
  function sello(g, txt, x, y, p, o = {}) { if (p <= 0) return; const k = p < 1 ? 1.5 - .5 * backOut(clamp(p)) : 1; g.save(); g.translate(x, y); g.rotate(o.rot ?? -.12); g.scale(k, k); g.globalAlpha = .9 * clamp(p * 3);
    g.font = `${o.tam || 64}px 'Poppins Black'`; const w = g.measureText(txt).width, hh = (o.tam || 64) * 1.25; g.strokeStyle = ROJO; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2 - 24, -hh / 2 - 6, w + 48, hh + 12, 12); g.stroke(); g.lineWidth = 2.5; g.beginPath(); g.roundRect(-w / 2 - 14, -hh / 2 + 4, w + 28, hh - 8, 8); g.stroke();
    g.fillStyle = ROJO; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, 4); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(0,0,0,${.25 + .4 * hash(i * 3.1)})`; g.fillRect((hash(i) - .5) * (w + 40), (hash(i * 7.7) - .5) * hh, 2 + 4 * hash(i * 1.3), 2 + 3 * hash(i * 2.9)); } g.restore(); }
  /* raíz dibujada a mano (la letra de dibujante no trae «√»): signo + barra que se tiende sobre el radicando; devuelve el ancho */
  function raiz(g, txt, x, y, tam, p = 1, o = {}) {
    if (p <= 0) return 0; g.save(); g.font = `${tam}px 'Architects Daughter'`; const w = g.measureText(txt).width; g.restore();
    const R = [[x, y - .36 * tam], [x + .12 * tam, y - .44 * tam], [x + .3 * tam, y + .06 * tam], [x + .52 * tam, y - .98 * tam], [x + .68 * tam + w + .08 * tam, y - .98 * tam]];
    trazo(g, R, clamp(p * 1.6), { peso: o.peso || 'detalle', col: o.col }); letra(g, txt, x + .68 * tam, y, tam, clamp(p * 1.6 - .6), { col: o.col });
    return .68 * tam + w + .14 * tam;
  }
  /* flecha de dibujante (la letra no trae «→») */
  function flecha(g, x, y, len, p = 1) { if (p <= 0) return; const P = [[x, y], [x + len, y]]; trazo(g, P, p, { peso: 'detalle' }); if (p >= 1) trazo(g, [[x + len - 14, y - 9], [x + len, y], [x + len - 14, y + 9]], 1, { peso: 'detalle', punta: false }); }
  /* una línea de texto con piezas: cadenas, {raiz: '…'} y {flecha: n}; escribe pieza tras pieza */
  function renglon(g, piezas, x, y, tam, p = 1, o = {}) {
    let xx = x; const n = piezas.length;
    piezas.forEach((q, i) => { const pi = clamp(p * n - i); if (typeof q === 'string') { g.save(); g.font = `${tam}px 'Architects Daughter'`; const w = g.measureText(q).width; g.restore(); letra(g, q, xx, y, tam, pi, { col: o.col }); xx += w; }
      else if (q.raiz) xx += raiz(g, q.raiz, xx, y, tam, pi, o); else if (q.flecha) { flecha(g, xx + 8, y - tam * .32, q.flecha, pi); xx += q.flecha + 22; } });
    return xx - x;
  }
  return { raiz, flecha, renglon, B1, B2, L, ROJO, PESO, lienzo, hoja, trazo, punta, seg, circ, letra, cota, globo, rayado, oblicua, cajetin, sello };
})();

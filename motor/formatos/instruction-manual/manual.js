/* =====================================================================
   motor/formatos/instruction-manual/manual.js · Formato «Manual de armado» para la matemática de arriba (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en IM. Escrito con palabras propias a partir de la guía del formato.

   Rasgos: la matemática es una hoja de un manual de instrucciones impreso: papel blanco hueso con fibras, dibujo de línea negra
   en isométrico verdadero (ejes a 120°, aristas horizontales a 30°, verticales verticales; nada se achica con la distancia),
   piezas blancas en tres valores planos (arriba la más clara), sin degradados ni sombras proyectadas. El amarillo significa
   «lo nuevo en este paso» y vuelve a blanco cuando la pieza queda puesta. Los signos del manual explican: número de paso
   grande, caja de piezas con cantidades, guías punteadas, flechas planas sobre los planos isométricos, lupa, recuadro de
   «sí / no» con ✓ azul y ✗ rojo (los únicos colores de veredicto). Las piezas viajan por su guía en línea recta y se asientan.
   ===================================================================== */
const IM = (() => {
  const P = { papel: '#F4F1EA', tinta: '#1E1D1B', blanco: ['#FFFFFF', '#ECE8DF', '#DCD7CC'], nuevo: ['#F7D35A', '#F2C230', '#DEAA1F'], gris: ['#CFCBC2', '#9C988F', '#6B6862'], metal: ['#D9D7D1', '#BDBAB3', '#A3A099'], rojo: '#D23A2E', azul: '#2C66AC', espejo: ['#cfe3ea', '#b7d2dc', '#9fc0cc'] };
  const C30 = Math.cos(Math.PI / 6), S30 = Math.sin(Math.PI / 6);
  let V = { cx: 540, cy: 600, s: 1 }, g = null, lw = 2.6;
  function lienzo(Z) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 960; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:960px'; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  function usar(ctx, v) { g = ctx; V = Object.assign({ cx: 540, cy: 600, s: 1 }, v); lw = 2.6 * clamp(Math.pow(V.s / 1.6, .55), .8, 1.5); }
  /* mundo en centímetros, y hacia arriba → pantalla isométrica */
  const pt = (x, y, z) => [V.cx + (x - z) * C30 * V.s, V.cy + ((x + z) * S30 - y) * V.s];
  function papel(t) { g.fillStyle = P.papel; g.fillRect(0, 110, 1080, 850); g.save(); g.globalAlpha = .07; g.strokeStyle = '#8a8070'; g.lineWidth = .8;
    for (let i = 0; i < 260; i++) { const x = hash(i * 3.1) * 1080, y = 110 + hash(i * 7.7) * 850, a = hash(i * 1.3) * 6.3, l = 6 + hash(i * 9.1) * 14; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a) * l * .5 + 3, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); } g.restore(); }
  function poli(S, fill, o = {}) { g.beginPath(); S.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (o.linea !== false) { g.lineWidth = o.lw || lw; g.strokeStyle = P.tinta; g.lineJoin = 'round'; g.stroke(); } }
  const poli3 = (pts, fill, o) => poli(pts.map(p => pt(...p)), fill, o);
  /* caja isométrica: caras visibles arriba (+y), frente izquierdo (+z) y frente derecho (+x); tres valores */
  function caja(x, y, z, w, h, d, cols = P.blanco) { poli3([[x, y, z + d], [x + w, y, z + d], [x + w, y + h, z + d], [x, y + h, z + d]], cols[1]); poli3([[x + w, y, z], [x + w, y, z + d], [x + w, y + h, z + d], [x + w, y + h, z]], cols[2]); poli3([[x, y + h, z], [x + w, y + h, z], [x + w, y + h, z + d], [x, y + h, z + d]], cols[0]); }
  /* disco (espejo) de radio r: plano vertical que mira a +z ('xy'), girado un ángulo de inclinación (rad) en su plano y de giro sobre el eje vertical */
  function disco(cx, cy, cz, r, o = {}) { const n = 48, inc = o.inc || 0, giro = o.giro || 0, Q = [];
    for (let k = 0; k < n; k++) { const a = k / n * Math.PI * 2; let u = Math.cos(a) * r, v = Math.sin(a) * r; const u2 = u * Math.cos(inc) - v * Math.sin(inc), v2 = u * Math.sin(inc) + v * Math.cos(inc); Q.push([cx + u2 * Math.cos(giro), cy + v2, cz - u2 * Math.sin(giro)]); }
    poli3(Q, o.fill || P.espejo[0]); if (o.marco !== false) { g.save(); g.lineWidth = lw * 2.2; g.strokeStyle = o.marcoCol || '#C9A44A'; g.beginPath(); Q.map(p => pt(...p)).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.stroke(); g.restore(); poli3(Q, null); }
    if (o.brillo) { const a = pt(cx - r * .45, cy + r * .2, cz), b = pt(cx - r * .05, cy + r * .6, cz); g.save(); g.strokeStyle = '#ffffff'; g.lineWidth = lw * 2; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.restore(); } }
  function linea3(a, b, o = {}) { const A = pt(...a), B = pt(...b); g.save(); g.strokeStyle = o.col || P.tinta; g.lineWidth = o.lw || lw; g.lineCap = 'round'; if (o.punteada) g.setLineDash([2, 9]); if (o.raya) g.setLineDash([14, 8]);
    const p = o.p ?? 1; g.beginPath(); g.moveTo(...A); g.lineTo(lerp(A[0], B[0], p), lerp(A[1], B[1], p)); g.stroke(); g.restore(); }
  /* flecha plana en pantalla (gorda, rellena, con contorno), de a a b */
  function flecha(a, b, w = 26, col = '#ffffff', p = 1) { if (p <= 0) return; const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, nx = -uy, ny = ux, L = d * clamp(p), hl = Math.min(w * 1.4, L * .5), E = [a[0] + ux * L, a[1] + uy * L], B0 = [E[0] - ux * hl, E[1] - uy * hl];
    poli([[a[0] + nx * w / 2, a[1] + ny * w / 2], [B0[0] + nx * w / 2, B0[1] + ny * w / 2], [B0[0] + nx * w, B0[1] + ny * w], E, [B0[0] - nx * w, B0[1] - ny * w], [B0[0] - nx * w / 2, B0[1] - ny * w / 2], [a[0] - nx * w / 2, a[1] - ny * w / 2]], col); }
  /* flecha de giro: arco con punta */
  function giro(cx, cy, r, a0, a1, col = '#ffffff', p = 1) { if (p <= 0) return; const a = lerp(a0, a1, clamp(p)); g.save(); g.lineWidth = 16; g.strokeStyle = P.tinta; g.beginPath(); g.arc(cx, cy, r, a0, a); g.stroke(); g.lineWidth = 10; g.strokeStyle = col; g.stroke(); g.restore();
    const e = [cx + Math.cos(a) * r, cy + Math.sin(a) * r], tx = -Math.sin(a) * Math.sign(a1 - a0), ty = Math.cos(a) * Math.sign(a1 - a0); poli([[e[0] + tx * 22, e[1] + ty * 22], [e[0] - ty * 18, e[1] + tx * 18], [e[0] + ty * 18, e[1] - tx * 18]], col); }
  function texto(txt, x, y, size, o = {}) { g.save(); g.font = `${o.peso || 700} ${size}px Inter`; g.fillStyle = o.col || P.tinta; g.textAlign = o.align || 'left'; g.textBaseline = 'alphabetic'; if (o.fondo) { const w = g.measureText(txt).width, x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x; g.fillStyle = P.papel; g.fillRect(x0 - 8, y - size * .85, w + 16, size * 1.1); g.fillStyle = o.col || P.tinta; } g.fillText(txt, x, y); g.restore(); }
  /* número de paso grande, arriba a la izquierda */
  function paso(n, x, y, p = 1) { if (p <= 0) return; g.save(); g.globalAlpha = clamp(p * 2); texto(String(n), x, y, 140, { peso: 800 }); g.restore(); }
  /* caja de piezas: marco fino con esquina, contenido y cantidad */
  function piezas(x, y, w, h, cant, fn, p = 1) { if (p <= 0) return; g.save(); g.globalAlpha = clamp(p * 2); g.fillStyle = '#fbfaf6'; g.fillRect(x, y, w, h); g.lineWidth = 2.6; g.strokeStyle = P.tinta; g.strokeRect(x, y, w, h); fn && fn(); texto(cant, x + 14, y + h - 16, 40, { peso: 700 }); g.restore(); }
  /* lupa: círculo con aro grueso y una línea al punto que amplía */
  function lupa(cx, cy, r, hacia, fn, p = 1) { if (p <= 0) return; const k = backOut(clamp(p)); g.save(); if (hacia) { g.strokeStyle = P.tinta; g.lineWidth = 2.6; g.setLineDash([2, 8]); g.beginPath(); g.moveTo(...hacia); g.lineTo(cx, cy); g.stroke(); g.setLineDash([]); }
    g.beginPath(); g.arc(cx, cy, r * k, 0, 7); g.fillStyle = P.papel; g.fill(); g.save(); g.clip(); fn && fn(); g.restore(); g.lineWidth = 8; g.strokeStyle = P.tinta; g.stroke(); g.restore(); }
  /* verdicto: ✓ azul o ✗ rojo en un círculo */
  function verdicto(ok, x, y, r = 40, p = 1) { if (p <= 0) return; const k = backOut(clamp(p)); g.save(); g.translate(x, y); g.scale(k, k); g.beginPath(); g.arc(0, 0, r, 0, 7); g.fillStyle = ok ? P.azul : P.rojo; g.fill(); g.lineWidth = 3; g.strokeStyle = P.tinta; g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = r * .22; g.lineCap = 'round'; g.beginPath();
    if (ok) { g.moveTo(-r * .45, 0); g.lineTo(-r * .1, r * .35); g.lineTo(r * .5, -r * .35); } else { g.moveTo(-r * .4, -r * .4); g.lineTo(r * .4, r * .4); g.moveTo(r * .4, -r * .4); g.lineTo(-r * .4, r * .4); } g.stroke(); g.restore(); }
  /* recuadro de «sí / no» */
  function recuadro(x, y, w, h, ok, p = 1, fn) { if (p <= 0) return; g.save(); g.globalAlpha = clamp(p * 2); g.fillStyle = '#fbfaf6'; g.fillRect(x, y, w, h); g.lineWidth = 3; g.strokeStyle = ok ? P.azul : P.rojo; g.strokeRect(x, y, w, h); fn && fn(); g.restore(); verdicto(ok, x + w - 34, y + 34, 26, p); }
  return { P, pt, lienzo, usar, papel, poli, poli3, caja, disco, linea3, flecha, giro, texto, paso, piezas, lupa, verdicto, recuadro, get g() { return g; }, get lw() { return lw; } };
})();

/* efectos2d.js · Efectos de anime dibujados con código sobre la película (2D y 3D):
   líneas de velocidad y de enfoque, onomatopeyas, destellos, gota de sudor, signos, notas. Todo depende solo de t. */
const FX = (() => {
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const hs = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const sp = (p, w = 14, z = .45) => { if (p <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * p) * (Math.cos(wd * p) + (z * w / wd) * Math.sin(wd * p)); };
  /* líneas de enfoque radiales (el centro queda limpio); cambian cada 2 cuadros, como en el anime */
  function enfoque(g, W, H, cx, cy, k, t, o = {}) {
    if (k <= 0) return; const n = o.n || 120, r0 = (o.r0 || .32) * Math.min(W, H), R = Math.hypot(W, H), sem = Math.floor(t * 15) * 31.7;
    g.save(); g.globalAlpha = cl(k) * (o.alfa ?? .85); g.fillStyle = o.color || '#ffffff';
    for (let i = 0; i < n; i++) { const a = (i + hs(i + sem) * .8) / n * Math.PI * 2, ri = r0 * (1 + hs(i * 3.1 + sem) * .9), w = (o.ancho || .012) * (.4 + hs(i * 7.3 + sem));
      g.beginPath(); g.moveTo(cx + Math.cos(a) * ri, cy + Math.sin(a) * ri); g.lineTo(cx + Math.cos(a - w) * R, cy + Math.sin(a - w) * R); g.lineTo(cx + Math.cos(a + w) * R, cy + Math.sin(a + w) * R); g.closePath(); g.fill(); }
    g.restore();
  }
  /* líneas de velocidad paralelas (dirección ang) */
  function velocidad(g, W, H, ang, k, t, o = {}) {
    if (k <= 0) return; const sem = Math.floor(t * 15) * 13.1, n = o.n || 46; g.save(); g.globalAlpha = cl(k) * (o.alfa ?? .7); g.strokeStyle = o.color || '#ffffff'; g.lineCap = 'round';
    const dx = Math.cos(ang), dy = Math.sin(ang);
    for (let i = 0; i < n; i++) { const u = hs(i + sem), v = hs(i * 5.7 + sem), L = (.15 + .35 * hs(i * 2.3 + sem)) * W, x = u * W * 1.4 - W * .2, y = v * H;
      g.lineWidth = 1.5 + 4 * hs(i * 9.1 + sem); g.beginPath(); g.moveTo(x, y); g.lineTo(x + dx * L, y + dy * L); g.stroke(); }
    g.restore();
  }
  /* onomatopeya con borde grueso: aparece con resorte, tiembla y sale */
  function onomatopeya(g, txt, x, y, t, a, b, o = {}) {
    if (t < a || t > b + .25) return; const p = cl((t - a) / .28), e = sp(p * 1.3, 13, .38), q = cl((t - b) / .25);
    const s = (o.size || 120) * (.3 + .7 * e) * (1 + .3 * q), rot = (o.rot || -.12) + Math.sin(t * 40) * .015 * (1 - p);
    g.save(); g.translate(x + Math.sin(t * 57) * 3 * (1 - p), y + Math.cos(t * 49) * 3 * (1 - p)); g.rotate(rot); g.globalAlpha = 1 - q;
    g.font = `${o.peso || 900} ${s}px ${o.fuente || 'Poppins'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    if (o.inclina) g.transform(1, 0, o.inclina, 1, 0, 0);
    g.lineWidth = s * .22; g.strokeStyle = o.sombra || '#1d1020'; g.strokeText(txt, s * .05, s * .07);
    g.lineWidth = s * .16; g.strokeStyle = o.borde || '#1d1020'; g.strokeText(txt, 0, 0);
    if (o.relleno2) { const gr = g.createLinearGradient(0, -s / 2, 0, s / 2); gr.addColorStop(0, o.relleno); gr.addColorStop(1, o.relleno2); g.fillStyle = gr; } else g.fillStyle = o.relleno || '#ffe14a';
    g.fillText(txt, 0, 0); if (o.brillo !== false) { g.globalAlpha *= .55; g.lineWidth = s * .03; g.strokeStyle = '#ffffff'; g.strokeText(txt, -s * .02, -s * .03); }
    g.restore();
  }
  /* destello de cuatro puntas */
  function destello(g, x, y, s, rot = 0, col = '#ffffff', alfa = 1) {
    if (s <= 0) return; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = alfa; g.fillStyle = col; g.beginPath();
    for (let i = 0; i < 8; i++) { const r = i % 2 ? s * .16 : s, a = i * Math.PI / 4; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill();
    g.globalAlpha = alfa * .5; g.beginPath(); g.arc(0, 0, s * .28, 0, 7); g.fill(); g.restore();
  }
  function gota(g, x, y, s, o = {}) { g.save(); g.translate(x, y); g.fillStyle = o.color || '#8fd8ff'; g.strokeStyle = o.borde || '#1d3a60'; g.lineWidth = s * .12;
    g.beginPath(); g.moveTo(0, -s); g.bezierCurveTo(s * .55, -s * .2, s * .62, s * .55, 0, s * .62); g.bezierCurveTo(-s * .62, s * .55, -s * .55, -s * .2, 0, -s); g.fill(); g.stroke();
    g.fillStyle = '#ffffff'; g.beginPath(); g.ellipse(-s * .18, s * .12, s * .1, s * .18, .3, 0, 7); g.fill(); g.restore(); }
  function signo(g, txt, x, y, s, t, a, o = {}) { if (t < a) return; const e = sp(cl((t - a) / .3) * 1.2, 14, .4); g.save(); g.translate(x, y - 20 * (1 - e)); g.scale(e, e); g.rotate(o.rot || .12);
    g.font = `900 ${s}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = s * .2; g.strokeStyle = o.borde || '#1d1020'; g.strokeText(txt, 0, 0); g.fillStyle = o.color || '#ff4a5a'; g.fillText(txt, 0, 0); g.restore(); }
  function notas(g, x, y, t, a, o = {}) { if (t < a || t > a + 1.6) return; const k = (t - a) / 1.6; g.save(); g.globalAlpha = 1 - k * k;
    ['♪', '♫'].forEach((n, i) => { const u = cl(k * 1.3 - i * .25); g.font = `900 ${(o.s || 56) * (1 - i * .15)}px Poppins`; g.lineWidth = 8; g.strokeStyle = '#1d1020'; g.fillStyle = o.color || '#ffd23a';
      const xx = x + i * 46 + Math.sin(t * 6 + i) * 10, yy = y - u * 90 - i * 20; g.strokeText(n, xx, yy); g.fillText(n, xx, yy); }); g.restore(); }
  /* cuadro de impacto: destello que se cierra en un círculo */
  function anillo(g, x, y, r, k, col = '#ffffff', w = 10) { if (k <= 0 || k >= 1) return; g.save(); g.globalAlpha = 1 - k; g.strokeStyle = col; g.lineWidth = w * (1 - k); g.beginPath(); g.arc(x, y, r * (.3 + k), 0, 7); g.stroke(); g.restore(); }
  /* motas de luz en el aire (círculos suaves que suben despacio) */
  function motas(g, W, H, t, o = {}) { g.save(); for (let i = 0; i < (o.n || 14); i++) { const x = (hs(i * 3.3) * W + Math.sin(t * .6 + i) * 30 + t * 12 * (hs(i) - .3)) % W, y = (hs(i * 7.7) * H * .75 - t * (6 + 10 * hs(i * 1.9)) + H * 4) % (H * .8), r = 4 + 9 * hs(i * 5.1);
      const a = (.12 + .22 * hs(i * 9.2)) * (.6 + .4 * Math.sin(t * 2 + i)); const gr = g.createRadialGradient(x, y, 0, x, y, r * 2.2); gr.addColorStop(0, o.color || '#fffbe6'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 2.2, 0, 7); g.fill(); } g.restore(); }
  /* raya de estela (de x,y hacia atrás en el ángulo a) */
  function raya(g, x, y, a, L, col, w) { const gr = g.createLinearGradient(x, y, x + Math.cos(a) * L, y - Math.sin(a) * L); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.save(); g.strokeStyle = gr; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y - Math.sin(a) * L); g.stroke(); g.restore(); }
  return { motas, raya, enfoque, velocidad, onomatopeya, destello, gota, signo, notas, anillo, hs, sp, cl };
})();

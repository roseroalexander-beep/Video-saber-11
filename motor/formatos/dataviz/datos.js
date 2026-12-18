/* =====================================================================
   motor/formatos/dataviz/datos.js · Formato «Datos en movimiento» para la matemática de arriba (Reto 12, dic-2026)
   La gráfica es la película de arriba: cada marca es un dato real, cae con un golpe y una onda, la dibuja un lápiz
   rojo y azul, y las notas a mano se clavan a los datos. Todo en un lienzo dentro de la zona de arriba (DV.lienzo(Z)).
   Se carga después de engine.js. Todo vive en DV.

   pencilStroke, ringPath y bracketPath están adaptados del demo «Data Storytelling» de Lemo-Opuscar
   (styles/dataviz/demo/engine.js), publicado con esta licencia:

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
const DV = (() => {
  const P = { tinta: '#2B2723', suave: '#6E665C', regla: '#d9cfbf', azul: '#2F5D8A', rojo: '#A8283A', grafito: '#3A3733', madera: '#E3C79C', maderaO: '#C9A774' };
  const vn = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
  function lienzo(Z, alto = 960) { const cv = document.createElement('canvas'); cv.width = 1080; cv.height = alto; cv.style.cssText = `position:absolute;left:0;top:0;width:1080px;height:${alto}px`; Z.insertBefore(cv, Z.firstChild); return cv.getContext('2d'); }
  function remuestrea(pts, step = 3) {
    const out = [pts[0]], L = [0]; let acc = 0;
    for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], d = Math.hypot(bx - ax, by - ay), n = Math.max(1, Math.ceil(d / step));
      for (let k = 1; k <= n; k++) { out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]); acc += d / n; L.push(acc); } }
    return { pts: out, len: L, total: acc };
  }
  /* trazo de lápiz: temblor bajo, grano de grafito, dos pasadas; devuelve la punta (para poner el lápiz ahí) */
  function lapiz(g, pts, o = {}) {
    const { color = P.grafito, width = 3, progress = 1, seed = 1, wobble = .5, passes = 2, alpha = .95, grain = .35 } = o;
    if (progress <= 0 || pts.length < 2) return null;
    const R = remuestrea(pts, 2.5), n = R.pts.length, end = R.total * clamp(progress);
    const P2 = R.pts.map((p, i) => { const a = R.pts[Math.max(0, i - 1)], b = R.pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, w = (vn(R.len[i] * .02 + seed * 13.1) - .5) * 2 * wobble * width; return [p[0] - dy / l * w, p[1] + dx / l * w]; });
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = color; let tip = P2[0];
    for (let pass = 0; pass < passes; pass++) {
      const off = pass ? (hash(seed + pass) - .5) * width * .5 : 0;
      for (let i = 1; i < n; i++) {
        if (R.len[i - 1] > end) break;
        const f = R.len[i] / Math.max(1, R.total), tp = Math.min(1, f * 8, (1 - f) * 8 + .35), gr = 1 - grain * hash(i * 1.7 + seed * 31 + pass * 7);
        g.globalAlpha = alpha * gr * (pass ? .45 : 1); g.lineWidth = width * (.75 + .25 * tp) * (pass ? .6 : 1);
        let [bx, by] = P2[i]; if (R.len[i] > end) { const [ax, ay] = P2[i - 1], k = (end - R.len[i - 1]) / (R.len[i] - R.len[i - 1]); bx = ax + (bx - ax) * k; by = ay + (by - ay) * k; }
        g.beginPath(); g.moveTo(P2[i - 1][0] + off, P2[i - 1][1] + off); g.lineTo(bx + off, by + off); g.stroke(); tip = [bx, by];
      }
    }
    g.restore(); return tip;
  }
  const linea = (a, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);
  const cuad = (a, c, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; });
  /* aro abierto a mano alrededor de una marca */
  function aro(x, y, r, seed = 1, vueltas = 1.12, a0 = -2.2) { const out = []; for (let i = 0; i <= 48; i++) { const t = i / 48, a = a0 + t * vueltas * Math.PI * 2, rr = r * (1 + .08 * Math.sin(t * 5 + seed) + t * .06); out.push([x + Math.cos(a) * rr * 1.08, y + Math.sin(a) * rr]); } return out; }
  /* llave vertical (de y0 a y1, en x) */
  function llaveV(x, y0, y1, w = 16) { const m = (y0 + y1) / 2; return [[x - w, y0], ...cuad([x - w, y0], [x, y0], [x, y0 + w], 6).slice(1), [x, m - w], ...cuad([x, m - w], [x, m], [x + w, m], 6).slice(1), ...cuad([x + w, m], [x, m], [x, m + w], 6).slice(1), [x, y1 - w], ...cuad([x, y1 - w], [x, y1], [x - w, y1], 6).slice(1)]; }
  /* letra a mano (Caveat) que se escribe de izquierda a derecha, con halo color papel */
  function mano(g, txt, x, y, p, o = {}) {
    if (p <= 0) return 0; const tam = o.tam || 44; g.save(); g.font = `${o.peso || 700} ${tam}px Caveat`; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
    const w = g.measureText(txt).width, x0 = o.centro ? x - w / 2 : o.der ? x - w : x;
    g.beginPath(); g.rect(x0 - 12, y - tam * 1.2, (w + 24) * clamp(p * 1.15), tam * 1.7); g.clip();
    g.lineJoin = 'round'; g.lineWidth = 8; g.strokeStyle = o.halo || 'rgba(250,244,230,.9)'; g.strokeText(txt, x0, y);
    g.globalAlpha = o.a ?? 1; g.fillStyle = o.col || P.tinta; g.fillText(txt, x0, y); g.restore(); return w;
  }
  /* texto tipográfico (ejes, etiquetas, cifras) */
  function tipo(g, txt, x, y, o = {}) { g.save(); g.globalAlpha = o.a ?? 1; g.font = `${o.peso || 500} ${o.tam || 26}px ${o.fuente || "'IBM Plex Mono', monospace"}`; g.textAlign = o.al || 'center'; g.textBaseline = o.base || 'alphabetic'; g.fillStyle = o.col || P.tinta;
    if (o.halo) { g.lineWidth = 7; g.lineJoin = 'round'; g.strokeStyle = o.halo; g.strokeText(txt, x, y); } g.fillText(txt, x, y); g.restore(); }
  /* punto de dato: cae con un golpe (pop) y deja una onda fina */
  function punto(g, x, y, r, t, t0, col = P.rojo) {
    if (t < t0) return; const k = clamp((t - t0) / .22), sc = k < 1 ? 1.5 - .5 * backOut(k) : 1, on = clamp((t - t0) / .6);
    if (on < 1) { g.save(); g.globalAlpha = (1 - on) * .7; g.strokeStyle = col; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r + on * 26, 0, 6.3); g.stroke(); g.restore(); }
    g.save(); g.fillStyle = col; g.strokeStyle = P.tinta; g.lineWidth = 2.2; g.beginPath(); g.arc(x, y, r * sc, 0, 6.3); g.fill(); g.stroke(); g.restore();
  }
  /* el lápiz rojo y azul: solo la punta, entrando desde abajo a la derecha; sombra que se aleja al levantarlo */
  function lapizCuerpo(g, x, y, o = {}) {
    const alza = o.alza || 0, ang = o.ang ?? -2.25, lead = o.punta === 'azul' ? P.azul : P.rojo, len = 330;
    g.save();
    g.save(); g.translate(x + 10 + alza * 1.4, y + 14 + alza * 1.8); g.rotate(ang + Math.PI); g.globalAlpha = .16 - alza * .003; g.fillStyle = '#3c2a1a'; g.fillRect(14, -9, len, 18); g.restore();
    g.translate(x, y - alza); g.rotate(ang + Math.PI);
    g.fillStyle = P.madera; g.beginPath(); g.moveTo(0, 0); g.lineTo(26, -9); g.lineTo(26, 9); g.closePath(); g.fill(); g.strokeStyle = P.maderaO; g.lineWidth = 1.2; g.stroke();
    g.fillStyle = lead; g.beginPath(); g.moveTo(0, 0); g.lineTo(8, -2.8); g.lineTo(8, 2.8); g.closePath(); g.fill();
    g.fillStyle = o.punta === 'azul' ? P.azul : P.rojo; g.fillRect(26, -9, len * .5, 18);
    g.fillStyle = o.punta === 'azul' ? P.rojo : P.azul; g.fillRect(26 + len * .5, -9, len * .5, 18);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(26, -9, len, 5); g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(26, 4, len, 5);
    g.restore();
  }
  /* rejilla de puntos de papel cuadriculado (muy suave) */
  function rejilla(g, x0, y0, x1, y1, paso = 24, a = .35) { g.save(); g.fillStyle = `rgba(150,135,110,${a})`; for (let x = x0; x <= x1; x += paso) for (let y = y0; y <= y1; y += paso) g.fillRect(x - 1, y - 1, 2, 2); g.restore(); }
  return { P, lienzo, lapiz, linea, cuad, aro, llaveV, mano, tipo, punto, lapizCuerpo, rejilla, remuestrea };
})();

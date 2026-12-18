/* =====================================================================
   motor/formatos/isometric-picture-book/iso.js · Formato «Gente isométrica» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en ISO. Escrito con palabras propias a partir de la guía del formato.

   Mundo en metros: x baja a la derecha, y baja a la izquierda, z sube (ejes a 30°). La cámara solo se traslada y acerca:
   ISO.cam = {x, y, z, k} (k = píxeles por metro; el punto (x, y, z) queda en el centro del cuadro). Sólidos planos en tres tonos
   (techo aclarado hacia el papel, cara +y el color, cara +x oscurecida hacia sombra cálida), sin contornos ni brillos.
   Se ordenan por su huella en el piso (x + y). Personas de espaldas como carteles anclados a sus pies (pelo oscuro, ropa en dos
   tonos, piernas que caminan). Palabras con serifa pintadas en el piso, letra por letra.
   ===================================================================== */
const ISO = (() => {
  const W = 1080, H = 770, C30 = Math.cos(Math.PI / 6), S30 = Math.sin(Math.PI / 6);
  const cam = { x: 0, y: 0, z: 0, k: 12 };
  let g = null;
  const PAPEL = '#F1E8D8', TINTA = '#2A2E29', UMBRA = '#5a3f2c';
  function usar(ctx, c) { g = ctx; Object.assign(cam, c); }
  /* proyección a la pantalla */
  const px = (x, y, z = 0) => [W / 2 + ((x - cam.x) - (y - cam.y)) * C30 * cam.k, H / 2 + (((x - cam.x) + (y - cam.y)) * S30 - (z - cam.z)) * cam.k];
  /* tres tonos de un color: techo, cara +y, cara +x */
  const tri = col => [mixc(col, '#fbf3e3', .28), col, mixc(col, UMBRA, .3)];
  const poly = (P, col) => { g.beginPath(); P.forEach((p, i) => { const [a, b] = px(...p); i ? g.lineTo(a, b) : g.moveTo(a, b); }); g.closePath(); g.fillStyle = col; g.fill(); };
  /* cola de dibujo ordenada por huella */
  let Q = [];
  const encola = (clave, fn) => Q.push([clave, fn]);
  function vacia() { Q.sort((a, b) => a[0] - b[0]); for (const [, fn] of Q) fn(); Q = []; }
  /* caja: (x, y, z) es la esquina de menor x, y, z; w a lo largo de x, d a lo largo de y, h de alto */
  function cajaYa(x, y, z, w, d, h, col, o = {}) {
    const T = Array.isArray(col) ? col : tri(col);
    poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], o.caraX || T[2]);
    poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], o.caraY || T[1]);
    poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], o.techo || T[0]);
    if (o.decal) o.decal(x, y, z, w, d, h);
  }
  const caja = (x, y, z, w, d, h, col, o = {}) => encola(x + w + y + d + (o.bias || 0), () => cajaYa(x, y, z, w, d, h, col, o));
  /* cilindro vertical facetado (columna, poste, torre) */
  function cilindroYa(x, y, z, r, h, col, n = 10) { const T = tri(col);
    for (let i = 0; i < n; i++) { const a0 = i / n * 2 * Math.PI, a1 = (i + 1) / n * 2 * Math.PI, nx = Math.cos((a0 + a1) / 2), ny = Math.sin((a0 + a1) / 2); if (nx + ny < -.2) continue;
      poly([[x + Math.cos(a0) * r, y + Math.sin(a0) * r, z], [x + Math.cos(a1) * r, y + Math.sin(a1) * r, z], [x + Math.cos(a1) * r, y + Math.sin(a1) * r, z + h], [x + Math.cos(a0) * r, y + Math.sin(a0) * r, z + h]], nx > ny ? T[2] : T[1]); }
    poly(Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 6.283) * r, y + Math.sin(i / n * 6.283) * r, z + h]), T[0]); }
  const cilindro = (x, y, z, r, h, col, o = {}) => encola(x + y + 2 * r + (o.bias || 0), () => cilindroYa(x, y, z, r, h, col));
  /* dibujar en metros sobre el piso (u = +x, v = +y) a la altura z */
  function enPiso(z, fn) { g.save(); const [ox, oy] = px(0, 0, z); g.setTransform(C30 * cam.k, S30 * cam.k, -C30 * cam.k, S30 * cam.k, ox, oy); fn(g); g.restore(); }
  /* pared que mira a +y (cara xz): u = +x, v = −z ; pared que mira a +x (cara yz): u = −y, v = −z (el texto se lee hacia arriba a la derecha) */
  function enParedY(y, fn) { g.save(); const [ox, oy] = px(0, y, 0); g.setTransform(C30 * cam.k, S30 * cam.k, 0, cam.k, ox, oy); fn(g); g.restore(); }
  function enParedX(x, fn) { g.save(); const [ox, oy] = px(x, 0, 0); g.setTransform(C30 * cam.k, -S30 * cam.k, 0, cam.k, ox, oy); fn(g); g.restore(); }
  /* palabra pintada en el piso: se lee hacia arriba a la derecha (dirección −y; o.ang cambia el rumbo en el plano del piso); cae letra por letra (escala 1,22 → 1, de pálido a tinta) */
  function piso(txt, x, y, z, tam, t, t0, o = {}) {
    if (t < t0) return; enPiso(z, c => { c.translate(x, y); c.rotate(o.ang ?? -Math.PI / 2); c.font = `${o.peso || 700} ${tam}px Newsreader`; c.textBaseline = 'alphabetic';
      const w = c.measureText(txt).width; let xx = o.centro ? -w / 2 : 0;
      for (let i = 0; i < txt.length; i++) { const ch = txt[i], cw = c.measureText(ch).width, p = clamp((t - t0 - i * .14) / .35); if (p <= 0) break;
        const sc = 1.22 - .22 * p; c.save(); c.translate(xx + cw / 2, 0); c.scale(sc, sc); c.globalAlpha = (o.a ?? 1) * (.25 + .75 * p) * (o.salida ? 1 - clamp((t - o.salida) / .5) : 1);
        c.fillStyle = (o.acento && o.acento.includes(i)) ? (o.colA || '#D0573A') : (p < 1 ? mixc('#c9bba3', o.col || TINTA, p) : (o.col || TINTA)); c.fillText(ch, -cw / 2, 0); c.restore(); xx += cw; } }); }
  /* persona vista de espaldas (cartel en metros anclado a los pies): {h, top, legs, pelo, piel, falda, pelolargo, brazos:'arriba'} */
  function persona(x, y, z, p, pose = {}) {
    encola(x + y + .3 + (pose.bias || 0), () => {
      const [sx, sy] = px(x, y, z), k = cam.k, h = (p.h || 1.75) * k, ph = pose.fase || 0, an = pose.camina ? Math.sin(ph) : 0;
      g.save(); g.translate(sx, sy);
      g.fillStyle = 'rgba(60,40,30,.18)'; g.beginPath(); g.ellipse(0, 0, .32 * k, .14 * k, 0, 0, 6.3); g.fill();
      const pierna = (dx, a) => { g.fillStyle = mixc(p.legs || '#3b3f4a', UMBRA, dx < 0 ? .15 : 0); g.beginPath(); g.moveTo(dx - .07 * k, -h * .47); g.lineTo(dx + .07 * k, -h * .47); g.lineTo(dx + .06 * k + a * .12 * k, -h * .03); g.lineTo(dx - .06 * k + a * .12 * k, -h * .03); g.closePath(); g.fill(); g.fillStyle = '#2a2420'; g.fillRect(dx - .07 * k + a * .12 * k, -h * .04, .15 * k, .05 * k); };
      if (!pose.sentado) { pierna(-.09 * k, an); pierna(.09 * k, -an); if (p.falda) { g.fillStyle = p.falda; g.beginPath(); g.moveTo(-.2 * k, -h * .58); g.lineTo(.2 * k, -h * .58); g.lineTo(.26 * k, -h * .33); g.lineTo(-.26 * k, -h * .33); g.closePath(); g.fill(); } }
      const T = tri(p.top || '#C8A15A'), up = pose.brazos === 'arriba' ? 1 : pose.brazos === 'medio' ? .5 : 0, ola = pose.ola ? Math.sin(pose.ola) * .15 : 0;
      // brazos (atrás del torso cuando bajan, arriba cuando celebran)
      const brazo = s => { g.strokeStyle = T[s > 0 ? 2 : 1]; g.lineWidth = .1 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(s * .19 * k, -h * .78); if (up > 0) g.lineTo(s * (.3 + ola) * k, -h * (.78 + .32 * up)); else g.lineTo(s * .23 * k + (pose.camina ? -s * an * .06 * k : 0), -h * .5); g.stroke(); };
      if (up === 0) { brazo(-1); brazo(1); }
      g.fillStyle = T[1]; g.beginPath(); g.moveTo(-.2 * k, -h * .82); g.lineTo(.2 * k, -h * .82); g.lineTo(.18 * k, -h * .47); g.lineTo(-.18 * k, -h * .47); g.closePath(); g.fill();
      g.fillStyle = T[2]; g.fillRect(.02 * k, -h * .82, .18 * k, h * .35);
      if (up > 0) { brazo(-1); brazo(1); }
      if (p.chaleco) { g.fillStyle = p.chaleco; g.fillRect(-.17 * k, -h * .8, .34 * k, h * .14); }
      g.fillStyle = p.piel || '#c08a62'; g.beginPath(); g.ellipse(.11 * k, -h * .885, .03 * k, .05 * k, 0, 0, 6.3); g.fill();
      g.fillStyle = p.pelo || '#2a1d16'; g.beginPath(); g.arc(0, -h * .9, .12 * k, 0, 6.3); g.fill();
      if (p.pelolargo) { g.beginPath(); g.roundRect(-.12 * k, -h * .9, .24 * k, h * .16, .06 * k); g.fill(); }
      if (p.audifonos) { g.strokeStyle = '#1d1a18'; g.lineWidth = .035 * k; g.beginPath(); g.arc(0, -h * .9, .13 * k, Math.PI * 1.05, Math.PI * 1.95); g.stroke(); g.fillStyle = '#1d1a18'; g.beginPath(); g.ellipse(.12 * k, -h * .885, .04 * k, .055 * k, 0, 0, 6.3); g.fill(); }
      if (pose.sostiene) pose.sostiene(g, k, h);
      g.restore();
    });
  }
  /* espectador sentado: hombros y cabeza sobre el respaldo */
  function sentado(x, y, z, top, pelo, fase = 0, arriba = 0) {
    encola(x + y + .2, () => { const [sx, sy] = px(x, y, z), k = cam.k, T = tri(top), b = arriba * (.5 + .5 * Math.sin(fase));
      g.save(); g.translate(sx, sy - b * .5 * k); g.fillStyle = T[1]; g.beginPath(); g.roundRect(-.21 * k, -.75 * k, .42 * k, .45 * k, .1 * k); g.fill(); g.fillStyle = T[2]; g.fillRect(.02 * k, -.72 * k, .19 * k, .4 * k);
        if (arriba > .2) { g.strokeStyle = T[1]; g.lineWidth = .09 * k; g.lineCap = 'round'; g.beginPath(); g.moveTo(-.17 * k, -.7 * k); g.lineTo(-.28 * k, -(1.05 + .2 * b) * k); g.moveTo(.17 * k, -.7 * k); g.lineTo(.28 * k, -(1.05 + .2 * b) * k); g.stroke(); }
        g.fillStyle = pelo; g.beginPath(); g.arc(0, -.86 * k, .12 * k, 0, 6.3); g.fill(); g.restore(); });
  }
  /* cuadro limpio: fondo de un color (cielo de noche o papel) */
  function fondo(col, col2) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); if (col2) { const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, col); gr.addColorStop(1, col2); g.fillStyle = gr; } else g.fillStyle = col; g.fillRect(0, 0, W, H); g.restore(); }
  /* luz de reflector: cono suave desde un punto alto (noche) */
  function reflector(x, y, z, a = .2) { const [sx, sy] = px(x, y, z); g.save(); const gr = g.createRadialGradient(sx, sy, 0, sx, sy, 900); gr.addColorStop(0, `rgba(255,248,220,${a})`); gr.addColorStop(1, 'rgba(255,248,220,0)'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore(); }
  /* línea en el espacio (cables, cotas en el mundo) */
  function linea(a, b, col, w = 2, dash = null) { const A = px(...a), B = px(...b); g.save(); g.strokeStyle = col; g.lineWidth = w; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); g.restore(); }
  return { W, H, cam, usar, px, tri, poly, caja, cajaYa, cilindro, cilindroYa, enPiso, enParedY, enParedX, piso, persona, sentado, vacia, encola, fondo, reflector, linea, PAPEL, TINTA, UMBRA };
})();

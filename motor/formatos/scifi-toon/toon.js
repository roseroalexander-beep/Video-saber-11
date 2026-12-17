/* =====================================================================
   motor/formatos/scifi-toon/toon.js · Formato «Comedia animada» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en SC. Escrito con palabras propias a partir de la guía del formato
   (la gramática de las comedias animadas para adultos, sin ningún personaje ni diseño de una serie existente).

   Rasgos: línea casi negra (un negro algo morado) gruesa y de ancho CONSTANTE en pantalla (7 px personajes, 5 px fondos),
   que «hierve»: cada contorno se remuestrea en pantalla cada ~7 px y se desplaza por su normal con ruido suave; tres dibujos
   de hervor a 12 cuadros por segundo, así nada queda muerto. Rellenos planos con UNA sombra dura recortada adentro de cada
   forma (lejos de la luz), cielos en franjas planas, ojos grandes blancos con pupilas diminutas, bocas elásticas, cejas que
   cargan la emoción. Personas en dos (12 cps); la cámara se mueve suave. Una paleta por mundo.
   ===================================================================== */
const SC = (() => {
  const W = 1080, H = 770, LINEA = '#231a2b', BLANCO = '#ffffff';
  const cam = { x: 540, y: 385, s: 1 }; let g = null, hervor = 0;
  const doce = t => Math.floor(t * 12) / 12;
  const aP = (x, y) => [W / 2 + (x - cam.x) * cam.s, H / 2 + (y - cam.y) * cam.s];
  function usar(ctx, c, t) { g = ctx; Object.assign(cam, c); hervor = Math.floor((t || 0) * 12) % 3; g.setTransform(1, 0, 0, 1, 0, 0); }
  const ruido = (x, k) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f), h = n => { const s = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); }; return lerp(h(i), h(i + 1), u) * 2 - 1; };
  /* el contorno hierve: se pasa a pantalla, se remuestrea cada ~7 px y se mueve por la normal (±1,7 px) */
  function hierve(pts, closed) { const S = pts.map(p => aP(p[0], p[1])); if (closed) S.push(S[0]); const out = [];
    for (let i = 0; i < S.length - 1; i++) { const [x0, y0] = S[i], [x1, y1] = S[i + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L / 7)); for (let k = 0; k < n; k++) out.push([x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n]); }
    out.push(S[S.length - 1]); let s = 0; return out.map((p, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1; s += 1; const k = ruido(s * .09 + (p[0] + p[1]) * .002, hervor * 7.3 + 1) * 1.7; return [p[0] - dy / d * k, p[1] + dx / d * k]; }); }
  function camino(P, closed) { g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); if (closed) g.closePath(); }
  /* forma: relleno plano + sombra dura adentro (un desplazamiento lejos de la luz) + contorno que hierve */
  function forma(pts, col, o = {}) { const S = pts.map(p => aP(p[0], p[1]));
    if (col) { camino(S, true); g.fillStyle = col; g.fill();
      if (o.sombra !== false) { const dx = (o.sx ?? 10) * Math.min(1.6, cam.s), dy = (o.sy ?? 8) * Math.min(1.6, cam.s);
        g.save(); camino(S, true); g.clip(); g.fillStyle = o.colS || mixc(col, '#3a1f4a', .28); g.beginPath(); camino(S.map(p => [p[0] - dx, p[1] - dy]), true); g.rect(-50, -50, W + 100, H + 100); g.fill('evenodd'); g.restore(); } }
    if (o.lw !== 0) { g.lineWidth = o.lw || 7; g.strokeStyle = o.colL || LINEA; g.lineJoin = 'round'; g.lineCap = 'round'; camino(hierve(pts, true), true); g.stroke(); } }
  function linea(pts, lw = 7, o = {}) { g.lineWidth = lw; g.strokeStyle = o.col || LINEA; g.lineJoin = 'round'; g.lineCap = 'round'; camino(hierve(pts, false), false); g.stroke(); }
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const elip = (cx, cy, rx, ry = rx, n = 36, a0 = 0) => Array.from({ length: n }, (_, k) => [cx + Math.cos(a0 + k / n * Math.PI * 2) * rx, cy + Math.sin(a0 + k / n * Math.PI * 2) * ry]);
  /* tubo (brazo o pierna) de a a b con ancho w: cápsula con contorno */
  function tubo(a, b, w, col, o = {}) { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, nx = -uy, ny = ux, r = w / 2, P = [];
    for (let k = 0; k <= 8; k++) { const th = -Math.PI / 2 + k / 8 * Math.PI; P.push([b[0] + (ux * Math.cos(th) + nx * Math.sin(th)) * r, b[1] + (uy * Math.cos(th) + ny * Math.sin(th)) * r]); }
    for (let k = 0; k <= 8; k++) { const th = Math.PI / 2 + k / 8 * Math.PI; P.push([a[0] + (ux * Math.cos(th) + nx * Math.sin(th)) * r, a[1] + (uy * Math.cos(th) + ny * Math.sin(th)) * r]); }
    forma(P, col, Object.assign({ sx: 4, sy: 3 }, o)); }
  /* ojos grandes blancos con pupila diminuta (que mira hacia m) y párpados según el gesto */
  function ojos(cx, cy, r, ges, mira = [0, 0], o = {}) { for (const sx of [-1, 1]) { const x = cx + sx * r * .95;
      forma(elip(x, cy, r, r * 1.12), BLANCO, { sombra: false, lw: 5 });
      if (ges === 'cierra' || ges === 'feliz') { g.fillStyle = o.piel || '#e3b38f'; camino(elip(x, cy, r, r * 1.12).map(p => aP(p[0], p[1])), true); g.save(); g.clip(); g.fillRect(...aP(x - r, cy - r * 1.3), 2 * r * cam.s, (ges === 'feliz' ? 1.2 : 1.35) * r * cam.s); g.restore(); linea([[x - r * .8, cy + (ges === 'feliz' ? -.05 : .15) * r], [x, cy + (ges === 'feliz' ? -.4 : .3) * r], [x + r * .8, cy + (ges === 'feliz' ? -.05 : .15) * r]], 5); continue; }
      if (ges === 'serio' || ges === 'desconfia') { g.fillStyle = o.piel || '#e3b38f'; camino(elip(x, cy, r, r * 1.12).map(p => aP(p[0], p[1])), true); g.save(); g.clip(); g.fillRect(...aP(x - r * 1.2, cy - r * 1.4), 2.4 * r * cam.s, (ges === 'desconfia' ? .95 : .7) * r * cam.s); g.restore(); linea([[x - r, cy - r * (ges === 'desconfia' ? .45 : .7)], [x + r, cy - r * (ges === 'desconfia' ? .45 : .7)]], 5); }
      const pr = ges === 'panico' ? .1 : .16, jx = ges === 'panico' ? (hash(hervor + sx) - .5) * r * .15 : 0; const [px, py] = aP(x + mira[0] * r * .4 + jx, cy + mira[1] * r * .4); g.fillStyle = LINEA; g.beginPath(); g.arc(px, py, Math.max(2.5, r * pr * cam.s), 0, 7); g.fill(); } }
  /* boca elástica: abierta (0..1), ancho, curva (sonrisa +, mueca −) */
  function boca(cx, cy, w, ab = 0, curva = 0, o = {}) { if (ab < .08) { linea([[cx - w / 2, cy - curva * w * .2], [cx, cy + curva * w * .25], [cx + w / 2, cy - curva * w * .2]], 5); return; }
    const h = w * .7 * ab, P = []; for (let k = 0; k <= 16; k++) { const a = k / 16 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); P.push([cx + c * w / 2, cy + (s > 0 ? s * h : s * h * .35) - curva * w * .1 * Math.abs(c)]); }
    forma(P, '#5a1a2e', { sombra: false, lw: 5 }); if (ab > .4) forma(elip(cx, cy + h * .55, w * .22, h * .25), '#e8667a', { sombra: false, lw: 0 }); if (o.dientes) forma(rect(cx - w * .3, cy - h * .3, w * .6, h * .22), BLANCO, { sombra: false, lw: 3 }); }
  /* cielo en franjas planas */
  function franjas(cols, y0, alto) { pantSet(); cols.forEach((c, i) => { g.fillStyle = c; const [, ya] = aP(0, y0 + i * alto); g.fillRect(0, i === 0 ? 0 : ya, W, i === cols.length - 1 ? H : alto * cam.s + 1); }); }
  function pantSet() { g.setTransform(1, 0, 0, 1, 0, 0); }

  /* lienzo de la película a todo el ancho dentro de #movieW */
  function pelicula() { const MW = document.getElementById('movieW'), cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(cv, MW.firstChild); return cv.getContext('2d'); }
  /* elipse girada */
  const elipR = (cx, cy, rx, ry, rot = 0, n = 40) => Array.from({ length: n }, (_, k) => { const a = k / n * Math.PI * 2, c = Math.cos(a) * rx, s = Math.sin(a) * ry; return [cx + c * Math.cos(rot) - s * Math.sin(rot), cy + c * Math.sin(rot) + s * Math.cos(rot)]; });
  /* sombra de contacto en el piso: mancha plana sin contorno */
  function sombraPiso(x, y, w, a = .22) { g.save(); g.globalAlpha = a; g.fillStyle = '#3a1f4a'; camino(elip(x, y, w, w * .16, 24).map(p => aP(p[0], p[1])), true); g.fill(); g.restore(); }
  /* persona de comedia animada: pies en (x, y); s escala; C reparto fijo (pelo y piel iguales siempre); o pose del cuadro */
  function persona(x, y, s, C, o = {}) {
    const dir = o.dir || 1, t = o.t || 0, lw = clamp(7 * Math.sqrt(s * cam.s), 3.5, 7), ph = o.paso != null ? o.paso * Math.PI * 2 : null;
    const bob = ph != null ? -Math.abs(Math.sin(ph)) * 7 : 0, sal = o.salto || 0, inc = o.inclina || 0;
    const P = (lx, ly) => { const yy = ly + (ly < -140 ? bob - sal : -sal * (ly < -60 ? .8 : .3)); const xx = lx + (ly < -140 ? -(yy + 140) * inc : 0); return [x + xx * s * dir, y + yy * s]; };
    const M = A => A.map(p => P(p[0], p[1])), F = (A, col, extra) => forma(M(A), col, Object.assign({ lw }, extra || {}));
    sombraPiso(x, y, 70 * s);
    /* coleta por detrás de la cabeza */
    if (C.peinado === 'coleta') { const sw = Math.sin(t * 5.5 + (ph || 0)) * 10 + (ph != null ? 8 : 0); F([[-30, -392], [-62 - sw * .3, -380], [-78 - sw, -330], [-70 - sw * 1.2, -282], [-58 - sw, -300], [-52, -346], [-22, -372]], C.pelo); }
    /* piernas */
    const pie = sx => { let fx = sx * 18, fy = 0; if (ph != null) { const q = ph + (sx > 0 ? Math.PI : 0); fx += Math.sin(q) * 30; fy = -Math.max(0, Math.cos(q)) * 16; } if (o.piernas === 'baila' && sx > 0) { fx = 70; fy = -40; } return [fx, fy]; };
    for (const sx of [-1, 1]) { const [fx, fy] = pie(sx), hip = [sx * 20, -150], kn = [(hip[0] + fx) / 2 + 6, (hip[1] + fy) / 2]; tubo(P(...hip), P(...kn), 38 * s, C.pantalon, { lw }); tubo(P(...kn), P(fx, fy - 10), 34 * s, C.pantalon, { lw });
      forma(M(elip(fx + 12, fy - 9, 26, 13, 20)), C.zapatos || '#4a2c2a', { lw, sx: 3, sy: 3 }); }
    /* falda (vestido): va encima de las piernas */
    if (C.falda) F([[-46, -166], [46, -166], [70 + (o.piernas === 'baila' ? 24 : 0), -52], [30, -44], [0, -50], [-30, -44], [-70, -52]], C.falda);
    /* cadera y torso */
    if (!C.falda) F([[-44, -162], [44, -162], [42, -126], [-42, -126]], C.pantalon);
    const pz = C.panza ? 20 : 0; F([[-46, -270], [46, -270], [52, -215], [48 + pz, -180], [42, -150], [-42, -150], [-48, -180], [-52, -215]], C.camisa);
    if (C.chaleco) F([[-46, -270], [-14, -270], [-8, -150], [-42, -150], [-48, -180], [-52, -215]], C.chaleco), F([[46, -270], [14, -270], [8, -150], [42, -150], [48 + pz, -180], [52, -215]], C.chaleco);
    if (C.cinturon) { F([[-46, -162], [46 + pz * .5, -162], [46 + pz * .5, -146], [-46, -146]], C.cinturon); F([[-10, -164], [10, -164], [10, -144], [-10, -144]], '#F2CC5B', { sombra: false }); }
    /* brazos: a1 brazo y a2 antebrazo, en radianes desde abajo, positivos hacia afuera */
    const manos = {};
    for (const [nom, sx] of [['L', -1], ['R', 1]]) { const [a1, a2] = (o['b' + nom] || [.18, .1]).map(v => v + (ph != null && !o['b' + nom] ? Math.sin(ph + (sx > 0 ? 0 : Math.PI)) * .35 : 0)); const sh = [sx * 42, -256], el = [sh[0] + Math.sin(a1) * sx * 66, sh[1] + Math.cos(a1) * 66], ha = [el[0] + Math.sin(a2) * sx * 60, el[1] + Math.cos(a2) * 60];
      tubo(P(...sh), P(...el), 32 * s, C.manga || C.camisa, { lw }); tubo(P(...el), P(...ha), 28 * s, C.manga || C.camisa, { lw }); forma(M(elip(ha[0], ha[1] + 4, 17, 18, 18)), C.piel, { lw, sombra: false }); manos[nom] = P(...ha); }
    /* cuello y cabeza */
    F([[-15, -300], [15, -300], [16, -262], [-16, -262]], C.piel, { sx: 6, sy: 0 });
    for (const sx of [-1, 1]) F(elip(sx * 58, -338, 12, 17, 16), C.piel, { sombra: false });
    F(elip(0, -346, 60, 66, 40), C.piel);
    const fx = 7, [ex, ey] = P(fx, -350);
    /* pelo y gorra */
    if (C.peinado === 'gorra') { for (const sx of [-1, 1]) F([[sx * 46, -392], [sx * 64, -376], [sx * 66, -330], [sx * 56, -318], [sx * 50, -350]], C.pelo, { sombra: false });
      F([[-64, -378], [-56, -408], [-20, -426], [24, -426], [58, -410], [66, -380]], C.gorra); F(elip(14, -378, 70, 12, 24), mixc(C.gorra, '#231a2b', .3), { sombra: false }); }
    else if (C.peinado === 'coleta') { F([[-62, -346], [-60, -386], [-36, -410], [0, -416], [36, -410], [60, -386], [62, -346], [48, -372], [22, -392], [-6, -390], [-36, -378]], C.pelo); F(elip(-52, -390, 12, 10, 12), C.liga || '#E63946', { sombra: false }); }
    else if (C.peinado === 'moño') { F(elip(-30, -404, 30, 28, 24), C.pelo); F([[-62, -346], [-60, -386], [-36, -410], [0, -416], [36, -410], [60, -386], [62, -346], [48, -376], [18, -394], [-14, -392], [-40, -378]], C.pelo); if (C.flor) F(elip(44, -392, 14, 14, 14), C.flor, { sombra: false }); }
    else { F([[-62, -350], [-58, -392], [-28, -414], [8, -418], [42, -408], [62, -384], [62, -350], [44, -380], [10, -396], [-26, -388]], C.pelo); }
    /* ojos, cejas, nariz, bigote y boca */
    const ges = o.ges || 'neutra', er = 17 * s; ojos(ex, ey, er, ges, [(o.mira || [0, 0])[0] * dir, (o.mira || [0, 0])[1]], { piel: C.piel });
    const cej = { enojo: [10, -6], preocupa: [-8, 8], sorpresa: [-14, -14], duda: [0, -12], feliz: [-6, -6], panico: [-12, 6] }[ges] || [0, 0];
    for (const sx of [-1, 1]) { const ci = sx === dir ? cej[1] : cej[0], ce = sx === dir ? cej[0] : cej[1]; linea([P(fx + sx * 8, -376 + (ges === 'duda' && sx > 0 ? -10 : 0) + ci * .6), P(fx + sx * 38, -380 + ce * .6 - 4)], 8 * Math.min(1, s * cam.s * 1.1) + 2); }
    if (C.nariz === 'grande') F(elip(fx + 6, -326, 15, 12, 18), mixc(C.piel, '#e07a5f', .25), { sombra: false }); else linea([P(fx + 4, -336), P(fx + 10, -324), P(fx + 2, -321)], 4);
    if (C.bigote) F([[fx - 32, -314], [fx, -320], [fx + 32, -314], [fx + 26, -303], [fx, -309], [fx - 26, -303]], C.bigote, { sombra: false });
    const [bx, by] = P(fx, -296); boca(bx, by, 36 * s, o.ab || 0, o.curva ?? (ges === 'feliz' ? 1 : ges === 'enojo' || ges === 'preocupa' ? -.8 : 0));
    return manos;
  }
  return { pelicula, elipR, sombraPiso, persona, W, H, LINEA, BLANCO, cam, doce, aP, usar, forma, linea, rect, elip, tubo, ojos, boca, franjas, hash: h => hash(h), get g() { return g; } };
})();

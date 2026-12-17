/* =====================================================================
   motor/formatos/gilded-illumination/oro.js · Formato «Miniatura dorada» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en GI. Escrito con palabras y código propios a partir de la guía del formato.

   Rasgos: todo el cuadro es una miniatura pintada: pigmentos minerales planos (ultramar, bermellón, verdigrís, rosa,
   lila gris, blanco de plomo) dentro de un contorno firme de tinta ferrogálica, una banda más oscura justo por dentro
   del contorno y trazos de blanco de plomo en los bordes que miran a la luz, más puntos de blanco en tríadas. El oro es
   un material: hoja de oro puesta en cuadritos con sus juntas y bol rojo, oscura y tibia hasta que una luz del propio
   cuadro pasa por encima; entonces los cuadritos destellan uno a uno. El cielo es fondo de ultramar granulado con
   estrellas de oro y nubes festoneadas. Nada de degradados que modelen ni de amarillo plano haciendo de oro.
   ===================================================================== */
const GI = (() => {
  const W = 1080, H = 770, TINTA = '#2a1a10';
  const P = { azul: '#22379a', azulO: '#16256b', azulC: '#3b54b9', berm: '#c8321f', verde: '#3f8f7a', verdeO: '#2c6b5a', rosa: '#d97a8a', lila: '#a39fb8', lilaO: '#7d7896', blanco: '#f6efe0', ocre: '#b98a3a', vitela: '#efe2c4', piel: '#e9b994', pielO: '#c98f6a', castano: '#6b3f22', pardo: '#8a5a32' };
  let g = null, cam = { x: 540, y: 385, s: 1 }, OROS = [], tpo = 0;
  const hsh = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let TX = null;
  function texturas() { if (TX) return TX; const N = 256, q = 32;
    const hoja = (vivo) => { const c = mk(N, N), x = c.getContext('2d'); for (let j = 0; j < N / q; j++) for (let i = 0; i < N / q; i++) { const r = hsh(i * 13.7 + j * 71.3 + (vivo ? 5 : 0)), k = vivo ? .55 + r * .45 : r;
        const col = vivo ? mixc('#e2b552', '#f6dc8c', k * .82) : mixc('#ad7f2e', '#c9993f', k); x.fillStyle = col; x.fillRect(i * q, j * q, q, q);
        x.fillStyle = 'rgba(70,40,10,.45)'; x.fillRect(i * q, j * q, q, 1.2); x.fillRect(i * q, j * q, 1.2, q); x.fillStyle = 'rgba(255,240,190,.35)'; x.fillRect(i * q + 1.2, j * q + 1.2, q - 2, 1); }
      if (!vivo) { x.fillStyle = '#8e2f1f'; for (let k = 0; k < 40; k++) { x.globalAlpha = .5; x.beginPath(); x.arc(hsh(k * 3.3) * N, hsh(k * 5.1) * N, .6 + hsh(k * 7.7) * 1.4, 0, 7); x.fill(); } x.globalAlpha = .35; x.strokeStyle = '#5a3a12'; x.lineWidth = .8; for (let k = 0; k < 10; k++) { const a = hsh(k * 9.1) * N, b = hsh(k * 2.9) * N; x.beginPath(); x.moveTo(a, b); x.lineTo(a + 14 * hsh(k), b + 8 * hsh(k + 1)); x.stroke(); } }
      return c; };
    const azul = mk(N, N); { const x = azul.getContext('2d'); x.fillStyle = P.azul; x.fillRect(0, 0, N, N); for (let k = 0; k < 2400; k++) { x.fillStyle = hsh(k * 1.7) < .5 ? P.azulO : P.azulC; x.globalAlpha = .35 + hsh(k * 4.4) * .4; const r = 1 + hsh(k * 8.8) * 2; x.fillRect(hsh(k * 2.2) * N, hsh(k * 6.6) * N, r, r); } }
    TX = { oro: hoja(false), oroV: hoja(true), azul, M: mk(W, H) }; return TX; }
  function pelicula() { const MW = document.getElementById('movieW'), cv = mk(W, H); cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(cv, MW.firstChild); return cv.getContext('2d'); }
  const pon = () => g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, H / 2 - cam.y * cam.s);
  function usar(ctx, c, t) { g = ctx; cam = Object.assign({ x: 540, y: 385, s: 1 }, c); tpo = t; texturas(); OROS = []; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H); pon(); }
  /* formas */
  const poli = (Q, c = true) => { const p = new Path2D(); Q.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); if (c) p.closePath(); return p; };
  const circ = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; };
  const elip = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; };
  const rect = (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; };
  const anillo = (x, y, r0, r1) => { const p = new Path2D(); p.arc(x, y, r1, 0, Math.PI * 2); p.moveTo(x + r0, y); p.arc(x, y, r0, 0, Math.PI * 2, true); return p; };
  const lw = k => k / cam.s;
  /* pigmento: relleno plano + banda oscura por dentro + contorno de tinta + filo de blanco de plomo hacia la luz (arriba a la izquierda) */
  function pig(path, col, o = {}) { const rule = o.regla || 'nonzero'; g.save(); g.fillStyle = col === 'azulG' ? g.createPattern(TX.azul, 'repeat') : col; g.fill(path, rule);
    if (o.rim !== false) { g.save(); g.clip(path, rule); g.lineWidth = lw(o.rimW || 9); g.strokeStyle = mixc(col === 'azulG' ? P.azul : col, '#1a0f08', .3); g.globalAlpha = .55; g.stroke(path); g.restore(); }
    if (o.plomo !== false) { g.save(); g.clip(path, rule); const d = lw(o.plomoW || 3.2); g.translate(d, d); const inv = new Path2D(); inv.rect(-1e5, -1e5, 2e5, 2e5); inv.addPath(path); g.fillStyle = 'rgba(255,250,235,.75)'; g.fill(inv, 'evenodd'); g.restore(); }
    if (o.tinta !== false) { g.lineWidth = lw(o.lw || 3.2); g.strokeStyle = TINTA; g.lineJoin = 'round'; g.stroke(path); }
    g.restore(); }
  /* puntos de blanco de plomo (tríadas o hileras de perlas) */
  function perlas(L, r = 3) { g.save(); g.fillStyle = 'rgba(255,250,235,.92)'; for (const [x, y] of L) { g.beginPath(); g.arc(x, y, lw(r), 0, 7); g.fill(); } g.restore(); }
  function triada(x, y, r = 3) { const d = lw(r) * 2.2; perlas([[x, y - d * .6], [x - d * .55, y + d * .35], [x + d * .55, y + d * .35]], r); }
  /* hoja de oro: textura en cuadritos (alineada al mundo), filo interior oscuro y contorno; se anota para la luz */
  function oro(path, o = {}) { const rule = o.regla || 'nonzero'; g.save(); const pt = g.createPattern(TX.oro, 'repeat'); pt.setTransform(new DOMMatrix().scale(o.esc || .9)); g.fillStyle = pt; g.fill(path, rule);
    g.save(); g.clip(path, rule); g.lineWidth = lw(6); g.strokeStyle = 'rgba(90,50,10,.55)'; g.stroke(path); g.restore();
    if (o.tinta !== false) { g.lineWidth = lw(o.lw || 2.6); g.strokeStyle = TINTA; g.stroke(path); } g.restore(); OROS.push({ path, rule, m: g.getTransform(), esc: o.esc || .9 }); }
  /* la luz del cuadro pasa por el oro: solo dentro de las hojas, cuadrito por cuadrito, con tope (nunca blanco) */
  function luz(lx, ly, r, k = 1) { if (!OROS.length || k <= 0) return; const M = TX.M, x = M.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    for (const o of OROS) { x.setTransform(o.m); const pt = x.createPattern(TX.oroV, 'repeat'); pt.setTransform(new DOMMatrix().scale(o.esc)); x.fillStyle = pt; x.fill(o.path, o.rule); }
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'destination-in'; const [sx, sy] = [W / 2 + (lx - cam.x) * cam.s, H / 2 + (ly - cam.y) * cam.s], R = r * cam.s, gr = x.createRadialGradient(sx, sy, 0, sx, sy, R);
    gr.addColorStop(0, `rgba(0,0,0,${.95 * k})`); gr.addColorStop(.45, `rgba(0,0,0,${.6 * k})`); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = gr; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(M, 0, 0); g.restore(); }
  /* destello en estrella sobre un punto de oro iluminado */
  function chispa(x, y, s = 1, a = 1) { if (a <= 0) return; g.save(); g.translate(x, y); g.globalAlpha = a; g.fillStyle = '#fff6d8'; const r = lw(16) * s; g.beginPath(); for (let k = 0; k < 8; k++) { const q = k / 8 * Math.PI * 2, rr = k % 2 ? r * .18 : r; g.lineTo(Math.cos(q) * rr, Math.sin(q) * rr); } g.fill(); g.restore(); }
  /* cielo de ultramar granulado con estrellas de oro y nubes festoneadas */
  function cielo(x0, y0, w, h) { pig(rect(x0, y0, w, h), 'azulG', { rim: false, plomo: false, tinta: false }); }
  function estrella(x, y, r) { const Q = []; for (let k = 0; k < 12; k++) { const q = k / 12 * Math.PI * 2 - Math.PI / 2, rr = k % 2 ? r * .45 : r; Q.push([x + Math.cos(q) * rr, y + Math.sin(q) * rr]); } oro(poli(Q), { lw: 1.6 }); }
  function nube(x, y, w, col = P.blanco) { const p = new Path2D(), n = Math.max(3, Math.round(w / 50)), r = w / n / 2; p.moveTo(x - w / 2, y); for (let k = 0; k < n; k++) { const cx = x - w / 2 + (k + .5) * w / n; p.arc(cx, y - r * .3 - (k % 2) * r * .5, r * 1.05, Math.PI, 0); } p.lineTo(x + w / 2, y + r * .9); p.lineTo(x - w / 2, y + r * .9); p.closePath(); pig(p, col, { rimW: 6 }); }
  /* rollo de pergamino con texto de pluma (revelado de izquierda a derecha) */
  function rollo(txt, x, y, size, p = 1, o = {}) { if (p <= 0) return; g.save(); g.font = `${size}px ${o.fuente || 'Newsreader'}`; const w = g.measureText(txt).width + size * 1.4, h = size * 1.5; g.restore();
    const R = poli([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2 + 14, y - h / 2 + 10], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2], [x - w / 2 - 14, y + h / 2 - 10]]); pig(R, P.vitela, { rimW: 6 });
    pig(elip(x - w / 2, y, 12, h / 2 + 4), '#e2cfa6', { rimW: 4 }); pig(elip(x + w / 2, y, 12, h / 2 + 4), '#e2cfa6', { rimW: 4 });
    g.save(); g.beginPath(); g.rect(x - w / 2, y - h, w * clamp(p), h * 2); g.clip(); g.font = `${size}px ${o.fuente || 'Newsreader'}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = o.col || '#4a2a14'; g.fillText(txt, x, y + 2); g.restore(); }
  /* inscripción en mayúsculas unciales (oro o tinta) */
  function letras(txt, x, y, size, col = TINTA, o = {}) { g.save(); g.font = `${size}px UncialAntiqua`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.borde) { g.lineWidth = lw(o.borde); g.strokeStyle = TINTA; g.lineJoin = 'round'; g.strokeText(txt, x, y); } g.fillStyle = col; g.fillText(txt, x, y); g.restore(); }
  /* figura pintada: pies en (x, y); C reparto fijo (mismo pelo y piel siempre); o pose. Devuelve las manos */
  function persona(x, y, s, C, o = {}) { const dir = o.dir || 1, ph = o.paso != null ? o.paso * Math.PI * 2 : null, ag = o.agacha || 0;
    const Pt = (lx, ly) => { const k = ly < -120 ? ag * 110 : ly < -60 ? ag * 60 : 0; return [x + lx * s * dir, y + (ly + k) * s]; }, M = A => poli(A.map(q => Pt(q[0], q[1]))), E = (cx, cy, rx, ry) => { const [X, Y] = Pt(cx, cy); return elip(X, Y, rx * s, ry * s); };
    g.save(); g.globalAlpha = .3; g.fillStyle = '#1a0f08'; g.fill(elip(x, y + 2, 60 * s, 9 * s)); g.restore();
    const pie = sx => { let fx = sx * 18, fy = 0; if (ph != null) { const q = ph + (sx > 0 ? Math.PI : 0); fx += Math.sin(q) * 26; fy = -Math.max(0, Math.cos(q)) * 12; } return [fx, fy]; };
    for (const sx of [-1, 1]) { const [fx, fy] = pie(sx); if (ag > .3) { pig(M([[sx * 14 - 16, -100], [sx * 14 + 16, -100], [sx * 34 + 14, -20], [sx * 34 - 14, -10]]), C.pantalon); pig(M([[sx * 34 - 18, -18], [sx * 34 + 26, -14], [sx * 34 + 26, 0], [sx * 34 - 18, 0]]), C.zapatos || TINTA, { plomo: false }); continue; }
      pig(M([[sx * 20 - 16, -150], [sx * 20 + 16, -150], [fx + 14, fy - 10], [fx - 14, fy - 10]]), C.pantalon); pig(M([[fx - 18, fy - 18], [fx + 26, fy - 14], [fx + 26, fy], [fx - 18, fy]]), C.zapatos || TINTA, { plomo: false }); }
    // cuerpo (abrigo o ruana)
    if (C.ruana) pig(M([[-30, -280], [30, -280], [84, -150], [60, -132], [0, -140], [-60, -132], [-84, -150]]), C.ruana); else pig(M([[-46, -276], [46, -276], [56, -170], [60, -110], [-60, -110], [-56, -170]]), C.ropa);
    if (C.ruana) { g.save(); g.strokeStyle = C.franja || P.blanco; g.lineWidth = lw(5); for (let k = 0; k < 3; k++) { g.beginPath(); const a = Pt(-70 + k * 8, -150 + k * 6), b = Pt(70 - k * 8, -150 + k * 6); g.moveTo(...a); g.lineTo(...b); g.stroke(); } g.restore(); }
    if (C.botones) perlas([Pt(0, -250), Pt(0, -222), Pt(0, -194), Pt(0, -166)], 2.4);
    const manos = {};
    for (const [nom, sx] of [['L', -1], ['R', 1]]) { const ab = o['b' + nom], [a1, a2] = (ab || [.16, .08]).map(v => v + (ph != null && !ab ? Math.sin(ph + (sx > 0 ? 0 : Math.PI)) * .3 : 0)), sh = [sx * 42, -262], el = [sh[0] + Math.sin(a1) * sx * 62, sh[1] + Math.cos(a1) * 62], ha = [el[0] + Math.sin(a2) * sx * 56, el[1] + Math.cos(a2) * 56];
      const tub = (a, b, w, col) => { const [A0, A1] = Pt(...a), [B0, B1] = Pt(...b), dx = B0 - A0, dy = B1 - A1, d = Math.hypot(dx, dy) || 1, r = w * s / 2, nx = -dy / d * r, ny = dx / d * r, an = Math.atan2(ny, nx), p = new Path2D();
        p.moveTo(A0 + nx, A1 + ny); p.lineTo(B0 + nx, B1 + ny); p.arc(B0, B1, r, an, an - Math.PI, true); p.lineTo(A0 - nx, A1 - ny); p.arc(A0, A1, r, an - Math.PI, an - 2 * Math.PI, true); p.closePath(); pig(p, col, { rimW: 5 }); };
      if (!C.ruana || ab) { tub(sh, el, 28, C.manga || C.ropa || C.ruana); tub(el, ha, 24, C.manga || C.ropa || C.ruana); }
      pig(E(ha[0], ha[1] + 2, 13, 14), C.piel, { rimW: 4, plomoW: 2 }); manos[nom] = Pt(...ha); }
    pig(M([[-14, -300], [14, -300], [15, -270], [-15, -270]]), C.piel, { plomo: false });
    if (C.trenza) pig(M([[-40, -360], [-58, -300], [-50, -250], [-38, -252], [-40, -300], [-28, -350]]), C.pelo);
    pig(E(0, -344, 50, 58), C.piel);
    // pelo y sombrero
    if (C.sombrero) { pig(M([[-56, -350], [-52, -380], [52, -380], [56, -350], [44, -366], [-44, -366]]), C.pelo); pig(E(0, -382, 86, 16), C.sombrero); pig(M([[-48, -384], [-42, -432], [0, -446], [42, -432], [48, -384]]), C.sombrero); pig(M([[-48, -400], [48, -400], [48, -386], [-48, -386]]), C.cinta || TINTA, { plomo: false }); }
    else pig(M([[-54, -350], [-52, -388], [-26, -408], [0, -410], [26, -408], [52, -388], [54, -350], [40, -378], [0, -392], [-40, -378]]), C.pelo);
    if (C.gorro) pig(M([[-54, -380], [-40, -414], [0, -424], [40, -414], [54, -380]]), C.gorro);
    // cara con trazo de tinta: ojos, cejas, nariz, boca
    const ges = o.ges || 'neutra', fx = 6; g.save(); g.strokeStyle = TINTA; g.lineCap = 'round'; g.lineWidth = lw(2.6);
    for (const sx of [-1, 1]) { const [ex, ey] = Pt(fx + sx * 18, -348); if (ges === 'feliz' || ges === 'cierra') { g.beginPath(); g.arc(ex, ey + 3 * s, 7 * s, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } else { g.fillStyle = TINTA; g.beginPath(); g.ellipse(ex + (o.mira || [0, 0])[0] * 2 * s, ey + (o.mira || [0, 0])[1] * 2 * s, 4 * s, ges === 'sorpresa' ? 6 * s : 4.5 * s, 0, 0, 7); g.fill(); }
      const c = { enojo: [5, -4], preocupa: [-5, 4], sorpresa: [-7, -7], duda: [0, -8] }[ges] || [0, 0], a = Pt(fx + sx * 8, -366 + (sx < 0 ? c[0] : c[1])), b = Pt(fx + sx * 28, -368 + (sx < 0 ? c[1] : c[0])); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); }
    { const a = Pt(fx + 2, -344), b = Pt(fx + 8, -328), c = Pt(fx, -324); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.stroke(); }
    if (C.bigote) pig(M([[fx - 22, -316], [fx, -322], [fx + 22, -316], [fx + 18, -308], [fx, -313], [fx - 18, -308]]), C.bigote, { plomo: false, rim: false, lw: 1.6 });
    { const ab = o.ab || 0, cu = o.curva ?? (ges === 'feliz' ? 1 : ges === 'preocupa' || ges === 'enojo' ? -1 : 0), [mx, my] = Pt(fx, -302); if (ab > .1) { g.fillStyle = '#6a1f14'; g.beginPath(); g.ellipse(mx, my, 9 * s, (4 + ab * 9) * s, 0, 0, 7); g.fill(); g.stroke(); } else { g.beginPath(); g.moveTo(mx - 11 * s, my - cu * 3 * s); g.quadraticCurveTo(mx, my + cu * 5 * s, mx + 11 * s, my - cu * 3 * s); g.stroke(); } }
    g.restore(); pig(E(fx + 24, -330, 7, 5), P.rosa, { rim: false, plomo: false, tinta: false });
    return manos; }
  /* borde iluminado del cuadro: banda bermellón con perlas y esquinas de oro (para la vista final) */
  function marco(x0, y0, w, h, b = 40) { const fuera = rect(x0 - b, y0 - b, w + 2 * b, h + 2 * b); fuera.addPath(rect(x0, y0, w, h)); pig(fuera, P.berm, { regla: 'evenodd', rimW: 8 });
    const L = []; for (let x = x0; x <= x0 + w; x += 26) { L.push([x, y0 - b / 2]); L.push([x, y0 + h + b / 2]); } for (let y = y0; y <= y0 + h; y += 26) { L.push([x0 - b / 2, y]); L.push([x0 + w + b / 2, y]); } perlas(L, 3);
    for (const [cx, cy] of [[x0, y0], [x0 + w, y0], [x0, y0 + h], [x0 + w, y0 + h]]) { const Q = []; for (let k = 0; k < 8; k++) { const q = k / 8 * Math.PI * 2, rr = k % 2 ? b * .55 : b; Q.push([cx + Math.cos(q) * rr, cy + Math.sin(q) * rr]); } oro(poli(Q)); } }
  return { P, TINTA, pelicula, usar, pon, poli, circ, elip, rect, anillo, pig, perlas, triada, oro, luz, chispa, cielo, estrella, nube, rollo, letras, persona, marco, get g() { return g; }, get cam() { return cam; } };
})();

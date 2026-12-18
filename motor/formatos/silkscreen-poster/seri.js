/* =====================================================================
   motor/formatos/silkscreen-poster/seri.js · Formato «Serigrafía de viaje» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en SP.

   Adaptado del motor de demostración «silk.js» de Lemo-Opuscar (tinta opaca con registro corrido, filo de
   sobreimpresión, borde de grosor de la tinta, papel con moteado y poros, arrastre del rasero).
   Código de los demos: licencia MIT — Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab
   (https://github.com/lemomo-ai/lemo-opuscar). Se permite usar, copiar, modificar y distribuir este código siempre que
   se conserve este aviso. El software se entrega «tal cual», sin garantía de ningún tipo.

   Rasgos: cada color es una tinta opaca y plana tirada por su propia pantalla (4–6 tintas por cartel más piel); nada de
   líneas, nada de degradados: los cielos son franjas escalonadas; cada capa va corrida 1–3 px (registro), con un filo
   oscuro donde una tinta monta sobre otra y un borde claro arriba a la izquierda y oscuro abajo a la derecha (grosor de
   la tinta). El papel crema es un color más. Entre planos, el rasero tira el cartel siguiente.
   ===================================================================== */
const SP = (() => {
  const W = 1080, H = 770, PAPEL = '#F2EADB';
  let g = null, cam = { x: 540, y: 385, s: 1 }, semilla = 1;
  const hsh = n => { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); };
  const idc = c => { let k = 0; for (const ch of c) k = (k * 31 + ch.charCodeAt(0)) % 9973; return k; };
  /* texturas: papel con fibras, moteado de la tinta y poros (una sola vez) */
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  let TX = null;
  function texturas() { if (TX) return TX; const papel = mk(W, H), mot = mk(W, H), por = mk(W, H);
    { const x = papel.getContext('2d'); x.fillStyle = PAPEL; x.fillRect(0, 0, W, H); x.globalAlpha = .08; x.strokeStyle = '#8a7a60'; x.lineWidth = .8; for (let i = 0; i < 900; i++) { const a = hsh(i * 1.7) * 6.3, px = hsh(i * 3.1) * W, py = hsh(i * 7.3) * H, l = 5 + hsh(i * 9.7) * 16; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); } }
    { const x = mot.getContext('2d'), im = x.createImageData(W, H), n = (px, py, c) => { const ix = Math.floor(px / c), iy = Math.floor(py / c), fx = px / c - ix, fy = py / c - iy, h2 = (a, b) => hsh(a * 57.3 + b * 131.1), sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy); return lerp(lerp(h2(ix, iy), h2(ix + 1, iy), sx), lerp(h2(ix, iy + 1), h2(ix + 1, iy + 1), sx), sy); };
      for (let py = 0; py < H; py++) for (let px = 0; px < W; px++) { const v = 255 - (n(px, py, 90) * 16 + n(px, py, 22) * 10 + n(px, py, 5) * 8), i = (py * W + px) * 4; im.data[i] = im.data[i + 1] = v; im.data[i + 2] = v - 2; im.data[i + 3] = 255; } x.putImageData(im, 0, 0); }
    { const x = por.getContext('2d'); x.fillStyle = PAPEL; for (let i = 0; i < 1400; i++) { x.globalAlpha = .35 + hsh(i * 4.1) * .5; x.beginPath(); x.arc(hsh(i * 2.3) * W, hsh(i * 5.9) * H, .5 + hsh(i * 8.1) * 1.3, 0, 7); x.fill(); } }
    TX = { papel, mot, por }; return TX; }
  function pelicula() { const MW = document.getElementById('movieW'), cv = mk(W, H); cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(cv, MW.firstChild); return cv.getContext('2d'); }
  /* cámara: coordenadas del cartel → pantalla */
  function usar(ctx, c, t, seed = 1) { g = ctx; cam = Object.assign({ x: 540, y: 385, s: 1 }, c); semilla = seed; texturas(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(TX.papel, 0, 0); pon(); }
  const pon = () => g.setTransform(cam.s, 0, 0, cam.s, W / 2 - cam.x * cam.s, H / 2 - cam.y * cam.s);
  /* formas (Path2D en coordenadas del cartel) */
  const poli = (P, cerrar = true) => { const p = new Path2D(); P.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); if (cerrar) p.closePath(); return p; };
  const circ = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, Math.PI * 2); return p; };
  const elip = (x, y, rx, ry, rot = 0) => { const p = new Path2D(); p.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); return p; };
  const rect = (x, y, w, h) => { const p = new Path2D(); p.rect(x, y, w, h); return p; };
  const union = L => { const p = new Path2D(); for (const q of L) if (q) p.addPath(q); return p; };
  /* una tinta: registro corrido, filo de sobreimpresión y borde de grosor (todo con rellenos, sin líneas) */
  function tinta(path, color, o = {}) { const k = 1 / cam.s, c = idc(color), reg = o.reg || [(hsh(semilla * 13.1 + c) - .5) * 4 * k, (hsh(semilla * 7.7 + c * 1.3) - .5) * 4 * k], rule = o.regla || 'nonzero';
    g.save(); if (o.alpha != null) g.globalAlpha = o.alpha;
    if (o.trap !== 0) { g.save(); g.translate(2.2 * k, -1.6 * k); g.globalCompositeOperation = 'multiply'; g.globalAlpha *= .3; g.fillStyle = color; g.fill(path, rule); g.restore(); }
    g.translate(reg[0], reg[1]); g.fillStyle = color; g.fill(path, rule);
    if (o.brillo !== 0) { const lw = 1.8 * k; g.save(); g.clip(path, rule); g.globalAlpha *= .2; g.fillStyle = '#ffffff'; g.fill(path, rule); g.globalAlpha = o.alpha ?? 1; g.fillStyle = color; g.translate(lw, lw); g.fill(path, rule); g.restore();
      g.save(); g.clip(path, rule); g.translate(-lw * .8, -lw * .8); const inv = new Path2D(); inv.rect(-1e5, -1e5, 2e5, 2e5); inv.addPath(path); g.globalAlpha = (o.alpha ?? 1) * .13; g.fillStyle = '#000'; g.fill(inv, 'evenodd'); g.restore(); }
    g.restore(); }
  /* cielo o neblina en franjas escalonadas (sustituye al degradado): arriba colA, abajo colB */
  function franjas(x, w, y0, y1, colA, colB, n = 5) { tinta(rect(x, y0, w, y1 - y0), colA, { brillo: 0, trap: 0 }); const P = [];
    const yb = lerp(y0, y1, .5); P.push(rect(x, yb, w, y1 - yb)); for (let i = 0; i < n; i++) { const u = (i + 1) / (n + 1), y = lerp(y0 + (y1 - y0) * .08, yb, u), hh = (y1 - y0) * .05 * u * u + 2; P.push(rect(x, y, w, hh)); } tinta(union(P), colB, { brillo: 0 }); }
  /* texto impreso: condensado (BigShoulders) o rótulo espaciado (Outfit) */
  function texto(txt, x, y, size, color, o = {}) { const k = 1 / cam.s, c = idc(color); g.save(); g.font = `${o.peso || 800} ${size}px ${o.fuente || 'BigShoulders'}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; if (o.track) g.letterSpacing = o.track + 'px';
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = .3; g.fillStyle = color; g.fillText(txt, x + 2.2 * k, y - 1.6 * k); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    g.fillText(txt, x + (hsh(semilla * 3.3 + c) - .5) * 3 * k, y + (hsh(semilla * 5.1 + c) - .5) * 3 * k); g.restore(); }
  /* acabado: moteado (multiplicar) y poros en color papel, sobre todo el cuadro */
  function acabado(a = .55) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.globalAlpha = a; g.drawImage(TX.mot, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = .75; g.drawImage(TX.por, 0, 0); g.restore(); pon(); }
  /* tirada del rasero (transición): lo que falta por imprimir queda en papel; la cuchilla, el cordón de tinta y un poco del mango */
  function rasero(p, col = '#D93A2B') { if (p >= 1) return; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); const ang = -.18, x = lerp(-140, W + 140, p), dx = Math.tan(ang) * H;
    g.save(); g.beginPath(); g.moveTo(x, 0); g.lineTo(W + 300, 0); g.lineTo(W + 300, H); g.lineTo(x - dx, H); g.closePath(); g.clip(); g.drawImage(TX.papel, 0, 0); g.restore();
    g.fillStyle = col; g.beginPath(); for (let i = 0; i <= 24; i++) { const u = i / 24, yy = u * H, xx = x - dx * u + 14 + Math.sin(u * 30 + p * 20) * 3; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } for (let i = 24; i >= 0; i--) { const u = i / 24; g.lineTo(x - dx * u + 2, u * H); } g.fill();
    g.fillStyle = '#2B2F36'; g.beginPath(); g.moveTo(x - 6, 0); g.lineTo(x + 2, 0); g.lineTo(x + 2 - dx, H); g.lineTo(x - 6 - dx, H); g.fill();
    g.fillStyle = '#9B6B3E'; g.beginPath(); g.moveTo(x - 46, 0); g.lineTo(x - 8, 0); g.lineTo(x - 8 - dx * .25, H * .25); g.lineTo(x - 46 - dx * .25, H * .25); g.fill(); g.restore(); }
  /* persona en tintas planas: pies en (x, y); C reparto fijo; o pose. Devuelve las manos */
  function persona(x, y, s, C, o = {}) { const dir = o.dir || 1, ph = o.paso != null ? o.paso * Math.PI * 2 : null, bob = ph != null ? -Math.abs(Math.sin(ph)) * 6 : 0, inc = o.inclina || 0;
    const P = (lx, ly) => { const yy = ly + (ly < -140 ? bob : 0); return [x + (lx - (ly < -140 ? (yy + 140) * inc : 0)) * s * dir, y + yy * s]; }, M = A => poli(A.map(q => P(q[0], q[1])));
    const E = (cx, cy, rx, ry) => { const p = new Path2D(), [X, Y] = P(cx, cy); p.ellipse(X, Y, rx * s, ry * s, 0, 0, Math.PI * 2); return p; };
    tinta(elip(x, y + 2, 64 * s, 9 * s), 'rgba(31,45,58,.28)', { brillo: 0, trap: 0 });
    if (C.moño) tinta(E(-24, -398, 28, 26), C.pelo);
    const pie = sx => { let fx = sx * 18, fy = 0; if (ph != null) { const q = ph + (sx > 0 ? Math.PI : 0); fx += Math.sin(q) * 28; fy = -Math.max(0, Math.cos(q)) * 14; } return [fx, fy]; };
    for (const sx of [-1, 1]) { const [fx, fy] = pie(sx); tinta(M([[sx * 20 - 17, -152], [sx * 20 + 17, -152], [fx + 15, fy - 8], [fx - 15, fy - 8]]), C.pantalon); tinta(M([[fx - 18, fy - 18], [fx + 28, fy - 14], [fx + 30, fy], [fx - 18, fy]]), C.zapatos || '#1F2D3A'); }
    const pz = C.panza ? 14 : 0; tinta(M([[-48, -272], [48, -272], [54, -200], [46 + pz, -168], [44, -140], [-44, -140], [-48, -170], [-54, -200]]), C.ropa);
    tinta(M([[8, -272], [48, -272], [54, -200], [46 + pz, -168], [44, -140], [14, -140]]), C.ropaS || C.ropa, { brillo: 0 });
    if (C.chaleco) { tinta(M([[-46, -268], [-14, -268], [-10, -150], [-44, -150], [-50, -200]]), C.chaleco); tinta(M([[46, -268], [14, -268], [10, -150], [44, -150], [50, -200]]), C.chaleco); tinta(M([[-46, -205], [-12, -205], [-12, -195], [-46, -195]]), '#F2EADB', { brillo: 0 }); tinta(M([[46, -205], [12, -205], [12, -195], [46, -195]]), '#F2EADB', { brillo: 0 }); }
    if (C.corbata) tinta(M([[-7, -268], [7, -268], [10, -215], [0, -200], [-10, -215]]), C.corbata);
    const manos = {};
    for (const [nom, sx] of [['L', -1], ['R', 1]]) { const ab = o['b' + nom], [a1, a2] = (ab || [.16, .08]).map(v => v + (ph != null && !ab ? Math.sin(ph + (sx > 0 ? 0 : Math.PI)) * .32 : 0)), sh = [sx * 44, -258], el = [sh[0] + Math.sin(a1) * sx * 64, sh[1] + Math.cos(a1) * 64], ha = [el[0] + Math.sin(a2) * sx * 58, el[1] + Math.cos(a2) * 58];
      const tub = (a, b, w, col) => { const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, nx = -dy / d * w / 2, ny = dx / d * w / 2; tinta(union([M([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]]), E(a[0], a[1], w / 2, w / 2), E(b[0], b[1], w / 2, w / 2)]), col); };
      tub(sh, el, 30, C.manga || C.ropa); tub(el, ha, 26, C.manga || C.ropa); tinta(E(ha[0], ha[1] + 2, 15, 16), C.piel); manos[nom] = P(...ha); }
    tinta(M([[-15, -300], [15, -300], [16, -266], [-16, -266]]), C.pielS || C.piel, { brillo: 0 });
    for (const sx of [-1, 1]) tinta(E(sx * 54, -338, 11, 16), C.piel);
    tinta(E(0, -346, 56, 62), C.piel); tinta(union([E(26, -340, 30, 56)]), C.pielS || C.piel, { brillo: 0, alpha: .55 });
    // pelo
    if (C.peinado === 'trenzas') { tinta(M([[-58, -350], [-56, -390], [-30, -410], [0, -414], [30, -410], [56, -390], [58, -350], [44, -380], [0, -396], [-44, -380]]), C.pelo); for (let i = -2; i <= 2; i++) tinta(poli([P(i * 18 - 4, -404), P(i * 18 + 4, -404), P(i * 14 + 3, -372), P(i * 14 - 3, -372)]), C.peloL || C.pelo, { brillo: 0, trap: 0 }); }
    else if (C.peinado === 'rapado') tinta(M([[-56, -354], [-54, -392], [-26, -408], [0, -410], [26, -408], [54, -392], [56, -354], [48, -378], [0, -392], [-48, -378]]), C.pelo);
    else if (C.peinado === 'gorra') { for (const sx of [-1, 1]) tinta(M([[sx * 44, -386], [sx * 60, -372], [sx * 60, -330], [sx * 50, -320], [sx * 48, -352]]), C.pelo); tinta(M([[-62, -372], [-54, -404], [-18, -422], [22, -422], [56, -406], [64, -374]]), C.gorra); tinta(M([[-20, -378], [80, -380], [74, -366], [-20, -364]]), C.gorraS || C.gorra); }
    if (C.barba) tinta(M([[-50, -330], [-40, -290], [-16, -272], [16, -272], [40, -290], [50, -330], [32, -316], [0, -308], [-32, -316]]), C.barba);
    // cara: ojos, cejas y boca en la tinta oscura
    const ges = o.ges || 'neutra', fx = 8, ojo = [-1, 1].map(sx => [fx + sx * 20, -350]), oscuro = C.rasgo || '#1F2D3A';
    for (const [ox, oy] of ojo) { if (ges === 'feliz' || ges === 'cierra') tinta(M([[ox - 10, oy + 2], [ox, oy - 6], [ox + 10, oy + 2], [ox + 10, oy + 6], [ox, oy - 1], [ox - 10, oy + 6]]), oscuro, { brillo: 0 }); else { const r = ges === 'sorpresa' || ges === 'panico' ? 8 : 6; tinta(E(ox + (o.mira || [0, 0])[0] * 3, oy + (o.mira || [0, 0])[1] * 3, r * .8, r), oscuro, { brillo: 0 }); } }
    const cj = { enojo: [8, -6], preocupa: [-8, 6], sorpresa: [-10, -10], duda: [0, -10], panico: [-10, 6] }[ges] || [0, 0];
    for (const sx of [-1, 1]) { const a = sx < 0 ? cj[0] : cj[1], b = sx < 0 ? cj[1] : cj[0], xi = fx + sx * 8, xe = fx + sx * 34; tinta(M([[xi, -370 + a * .7], [xe, -372 + b * .7], [xe, -364 + b * .7], [xi, -362 + a * .7]]), C.ceja || oscuro, { brillo: 0 }); }
    const ab = o.ab || 0, cur = o.curva ?? (ges === 'feliz' ? 1 : ges === 'enojo' || ges === 'preocupa' ? -1 : 0);
    if (ab > .1) tinta(E(fx, -306, 14, 6 + ab * 12), '#5A1F24', { brillo: 0 }); else tinta(M([[fx - 16, -308 - cur * 3], [fx, -304 + cur * 4], [fx + 16, -308 - cur * 3], [fx + 16, -304 - cur * 3], [fx, -299 + cur * 4], [fx - 16, -304 - cur * 3]]), C.boca || '#7A2E2A', { brillo: 0 });
    if (C.bigote) tinta(M([[fx - 26, -318], [fx, -324], [fx + 26, -318], [fx + 22, -310], [fx, -315], [fx - 22, -310]]), C.barba || C.pelo);
    return manos; }
  return { W, H, PAPEL, pelicula, usar, poli, circ, elip, rect, union, tinta, franjas, texto, acabado, rasero, persona, get g() { return g; }, get cam() { return cam; }, pon };
})();

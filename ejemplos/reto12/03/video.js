/* =====================================================================
   Reto 12 · Video 03 · «La final borrosa» (Montevideo, de noche)
   Abajo: formato Gente isométrica (motor/formatos/isometric-picture-book/iso.js)
   Arriba: formato Plano azul (motor/formatos/blueprint/plano.js) — de noche, por eso la hoja es azul oscura
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 167.5, css: { '--ink': '#18336B', '--inkrgb': '24,51,107', '--shadow': '10,20,50', '--cream': '#E7F0F9', '--data': '#2A58A6', '--hi': '#F2C230' } };
const EN = ['How far is it really?', 'The typical mistake is measuring the distance on the grass and forgetting the height.', 'Montevideo, night of the final.', 'The stands are packed.',
  'Agustina operates the camera that hangs from 4 cables and flies over the pitch.', 'Its position is given in meters with 3 coordinates:', 'x, y and z, which is the height.',
  'In the play, the camera moves in a straight line at constant speed from (30, 20, 15) to (60, 50, 6) in 6 seconds.', 'The ball is still at (37, 26, 0).',
  'At 2 seconds, the director wants the ball on the giant screen, and Agustina must set the focus now.', 'How far from the ball is the camera 2 seconds after leaving?',
  'A:', '19 meters.', 'B:', '13.', 'C:', '12.', 'D:', '5.', 'Pause and try it.', 'Step 1:', '2 seconds are one third of the trip.', 'The whole trip changes by 30, 30 and −9; one third is 10, 10 and −3.',
  'The camera is at (40, 30, 12).', 'Step 2:', "we subtract the ball's coordinates:", '3, 4 and 12 meters.', 'Step 3:', 'Pythagoras in space.', 'Square root of 9 + 16 + 144:', 'square root of 169.', '13 meters.',
  'On the pitch:', "the camera's shadow falls 5 meters from the ball, but the lens is 12 meters up.", 'The straight line between them is 13.', 'But don Washington, the producer, shouts over the radio:',
  '"3, 4, 5!', 'Focus at 5 meters!"', 'And he turns the knob himself.', 'At 2 seconds, the giant screen shows a white, blurry blob.', 'The stands whistle:', '"Focus, focus!"',
  'Agustina corrects it to 13, and the ball appears sharp, with all its seams.', 'The answer is B:', '13 meters.', 'A fails:', 'it adds 3 + 4 + 12, the path along the edges of a box, not the straight line.',
  'C fails:', "12 is only the height, and the ball isn't right below.", 'And D fails:', '5 is the distance on the grass; the height is missing.',
  'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(19).t0, tP1 = F(19).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: C = (30,20,15) + (1/3)(30,30,−9) = (40,30,12); C − balón = (3,4,12); √(9+16+144) = √169 = 13; sombra a 5 m del balón; A suma 19; C = 12; D = 5

/* =================== PALETA «Noche de final» (cielo de noche: la escena lo exige) =================== */
const K = { cielo: '#131b33', cielo2: '#2a3a6a', pasto: '#3f8f4f', pasto2: '#4b9d5b', linea: '#eef3ea', grada: '#8495ad', grada2: '#71819b', rojo: '#d0573a', acento: '#F2C230', cabina: '#cfd4dc' };
const TOPS = ['#7fb6e6', '#e8e2d2', '#7fb6e6', '#d0573a', '#f2c230'], PELOS = ['#2a1d16', '#3b2a1e', '#1d1714', '#6b4a2e', '#c8a06a'];
/* coordenadas del problema → mundo de la película (y espejada para que la sombra y el lente formen un triángulo visible) */
const W = p => [p[0], 52 - p[1], p[2]];
const A0 = [30, 20, 15], B0 = [60, 50, 6], P0 = [37, 26, 0], C0 = [40, 30, 12];
const camPos = tau => W(A0.map((v, i) => v + (B0[i] - v) * clamp(tau / 6)));
const Pw = W(P0), Cw = W(C0), Sw = [Cw[0], Cw[1], 0];
const ANCLAS = [[-10, -10, 36], [80, -10, 36], [-10, 78, 36], [80, 78, 36]];
// reparto (de espaldas en este formato; pelo y ropa fijos en todos los planos)
const AGUS = { h: 1.66, top: '#f2c230', legs: '#2f3a55', pelo: '#3b2416', piel: '#c99a78', pelolargo: true, audifonos: true };
const WASH = { h: 1.76, top: '#8a6a4a', legs: '#3a3f48', pelo: '#b9b3aa', piel: '#d2a07c' };
const LOC = { h: 1.8, top: '#7fb6e6', legs: '#1f2433', pelo: '#1d1714' }, VIS = { h: 1.8, top: '#d0573a', legs: '#f1ede4', pelo: '#2a1d16' };
const ARQ = { h: 1.86, top: '#5fbf6a', legs: '#1f2433', pelo: '#3b2a1e' }, ARB = { h: 1.78, top: '#2a2a2a', legs: '#2a2a2a', pelo: '#6b4a2e', chaleco: '#E2AE3A' };
const CAB = { x: 0, y: 58, z: 6.2, w: 8, d: 7, h: 3.4 };

/* =================== EL ESTADIO =================== */
const seedSeat = (i, j) => hash(i * 131.7 + j * 17.3);
function tribunas(t, o) {
  const lleno = o.lleno ?? 1, ola = o.ola ?? 0, todos = o.todos || 0;
  const brazos = (j, d) => ola * clamp(1 - Math.abs(((t * 9 - j * .35 + d) % 40 + 40) % 40 - 10) / 10 + todos);
  for (let i = 5; i >= 0; i--) {   // tribuna del fondo a la derecha (a lo largo de x, en y < 2): de atrás hacia adelante
    const y0 = -(i + 1) * 2.2 + 2, z = .9 * (i + 1); ISO.cajaYa(-6, y0, 0, 90, 2.2, z, i % 2 ? K.grada : K.grada2);
    for (let j = 0; j < 96; j++) { const x = -4 + j * .92, s = seedSeat(i + 9, j); if (s > lleno * 1.02) continue;
      ISO.sentado(x, y0 + 1.1, z, TOPS[Math.floor(s * 97) % 5], PELOS[Math.floor(s * 53) % 5], t * 6 + j * .4, brazos(j, 20)); }
    ISO.vacia(); }
  for (let i = 5; i >= 0; i--) {   // tribuna del fondo a la izquierda (a lo largo de y, en x < 10)
    const x0 = 10 - (i + 1) * 2.2, z = .9 * (i + 1); ISO.cajaYa(x0, 3, 0, 2.2, 53, z, i % 2 ? K.grada : K.grada2);
    for (let j = 0; j < 57; j++) { const y = 4 + j * .92, s = seedSeat(i, j); if (s > lleno * 1.02) continue;
      ISO.sentado(x0 + 1.1, y, z, TOPS[Math.floor(s * 97) % 5], PELOS[Math.floor(s * 53) % 5], t * 6 + j * .4, brazos(j, 0)); }
    ISO.vacia(); }
}
function estadio(t, o = {}) {
  ISO.fondo(K.cielo, K.cielo2);
  ISO.enPiso(0, g => { g.fillStyle = K.pasto; g.fillRect(-14, -14, 160, 150); g.fillStyle = K.pasto2; for (let x = -14; x < 146; x += 10) g.fillRect(x, -14, 5, 150);
    g.strokeStyle = K.linea; g.lineWidth = .14; g.strokeRect(12, 4, 64, 60); g.strokeRect(12, 10, 16.5, 32); g.strokeRect(12, 20.5, 5.5, 11);
    g.beginPath(); g.arc(23, 34, 9.15, -.93, .93); g.stroke(); g.beginPath(); g.moveTo(44, 4); g.lineTo(44, 64); g.stroke(); g.beginPath(); g.arc(44, 34, 9.15, 0, 6.3); g.stroke();
    g.fillStyle = K.linea; g.beginPath(); g.arc(23, 26, .15, 0, 6.3); g.fill();
    if (o.espuma > 0) { g.strokeStyle = '#ffffff'; g.lineWidth = .2; g.beginPath(); g.moveTo(28.3, 23.6); g.lineTo(28.3, 23.6 + 5 * clamp(o.espuma)); g.stroke(); } });
  ISO.reflector(-10, -10, 36, .16); ISO.reflector(80, -10, 36, .13);
  for (const [x, y] of [[-10, -10], [80, -10]]) { ISO.cilindroYa(x, y, 0, .6, 34, '#8a93a3'); ISO.cajaYa(x - 2, y - 2, 34, 4, 4, 2, '#e9ecef', { techo: '#fffbe8', caraY: '#fff6cc', caraX: '#eadca4' }); }
  pantalla(t, o.pantalla || 'vivo');
  tribunas(t, o);
  // arco (palos y red)
  for (const y of [22.34, 29.66]) ISO.caja(11.9, y - .06, 0, .12, .12, 2.44, '#f4f4f0');
  ISO.caja(11.9, 22.34, 2.44, .12, 7.32, .12, '#f4f4f0', { bias: -6 });
  ISO.encola(40, () => { for (let k = 0; k <= 8; k++) ISO.linea([10.6, 22.34 + k * .915, 0], [11.9, 22.34 + k * .915, 2.44], 'rgba(240,240,235,.4)', 1); ISO.linea([10.6, 22.34, 0], [10.6, 29.66, 0], 'rgba(240,240,235,.4)', 1); });
  cabina(t, o.tapa ?? 0, o.cabina || {});
  if (o.jugadores !== false) jugadores(t, o);
  if (o.cam !== null) camara(o.cam || camPos(0));
}
function pantalla(t, modo) {
  for (const x of [46, 64]) ISO.cilindroYa(x, -14, 0, .4, 12, '#5a6274');
  ISO.cajaYa(44, -14.6, 12, 22, .6, 10, '#2a2f3a', { decal: () => ISO.enParedY(-14, g => {
    g.save(); g.beginPath(); g.rect(44.6, -21.4, 20.8, 8.8); g.clip();
    if (modo === 'nada') { g.fillStyle = '#1a2236'; g.fillRect(44, -22, 22, 10); }
    else { g.fillStyle = K.pasto; g.fillRect(44.6, -21.4, 20.8, 8.8); g.fillStyle = K.pasto2; for (let x = 44.6; x < 66; x += 2.6) g.fillRect(x, -21.4, 1.3, 8.8);
      const bx = 55, by = -16.8;
      if (modo === 'borroso') { for (let r = 0; r < 4; r++) { const gr = g.createRadialGradient(bx + r * .3, by, 0, bx + r * .3, by, 3.6 + r * .5); gr.addColorStop(0, 'rgba(255,255,255,.55)'); gr.addColorStop(.55, 'rgba(240,244,236,.28)'); gr.addColorStop(1, 'rgba(240,244,236,0)'); g.fillStyle = gr; g.fillRect(44.6, -21.4, 20.8, 8.8); } }
      else if (modo === 'nitido') { const a = t * .9; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(bx, by, 3, 0, 6.3); g.fill(); g.fillStyle = '#2a2a2a'; g.beginPath();
        for (let k = 0; k < 5; k++) { const q = a + k * 1.2566; g.lineTo(bx + Math.cos(q) * .95, by + Math.sin(q) * .95); } g.fill(); g.strokeStyle = '#2a2a2a'; g.lineWidth = .1;
        for (let k = 0; k < 5; k++) { const q = a + k * 1.2566; g.beginPath(); g.moveTo(bx + Math.cos(q) * .95, by + Math.sin(q) * .95); g.lineTo(bx + Math.cos(q) * 2.2, by + Math.sin(q) * 2.2); g.stroke();
          g.beginPath(); g.arc(bx + Math.cos(q) * 2.9, by + Math.sin(q) * 2.9, .75, q + 2.1, q + 4.2); g.stroke(); } g.lineWidth = .14; g.beginPath(); g.arc(bx, by, 3, 0, 6.3); g.stroke(); }
      else { g.fillStyle = '#ffffff'; g.beginPath(); g.arc(bx + Math.sin(t) * 3, by, .7, 0, 6.3); g.fill(); }
      g.fillStyle = K.rojo; g.fillRect(45.2, -21, 4.6, 1.3); g.fillStyle = '#fff'; g.font = '700 .9px Newsreader'; g.fillText('EN VIVO', 45.5, -20.05); }
    g.restore(); }) });
}
function cabina(t, tapa, o) {
  const { x, y, z, w, d, h } = CAB;
  ISO.caja(x - 1, y - 1, 0, w + 2, d + 2, z, '#6a7a95', { bias: -22, decal: () => ISO.enPiso(z, g => { g.fillStyle = '#56647e'; g.fillRect(x, y, w, d); g.fillStyle = '#5e6d89'; for (let i = 0; i < 7; i++) g.fillRect(x, y + i, w, .5); }) });
  ISO.caja(x, y, z, w, .25, h, K.cabina, { bias: -4, decal: () => ISO.enParedY(y + .25, g => { g.fillStyle = '#2a3346'; g.fillRect(5.6, -(z + 3.0), 2.1, .55); g.fillStyle = K.rojo; g.beginPath(); g.arc(5.95, -(z + 2.72), .16, 0, 6.3); g.fill(); g.fillStyle = '#fff'; g.font = '700 .36px Newsreader'; g.fillText('AL AIRE', 6.2, -(z + 2.6)); }) });
  ISO.caja(x, y, z, .25, d, h, K.cabina, { bias: -4, decal: () => ISO.enParedX(x + .25, g => { g.fillStyle = '#2a3142'; g.fillRect(-(y + 3.2), -(z + 2.5), 2, 2.3); for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) { g.fillStyle = (r * 7 + q * 3 + Math.floor(t * 4)) % 5 === 0 ? '#7CFF9A' : (r + q) % 4 === 0 ? '#ff6a4d' : '#46506a'; g.fillRect(-(y + 3.05) + q * .3, -(z + 2.3) + r * .42, .14, .1); } g.fillStyle = '#eef2f6'; g.beginPath(); g.arc(-(y + 5.6), -(z + 2.6), .38, 0, 6.3); g.fill(); g.strokeStyle = '#2a3142'; g.lineWidth = .06; g.beginPath(); g.moveTo(-(y + 5.6), -(z + 2.6)); g.lineTo(-(y + 5.6) + .22, -(z + 2.6) - .12); g.moveTo(-(y + 5.6), -(z + 2.6)); g.lineTo(-(y + 5.6), -(z + 2.6) - .3); g.stroke(); }) });
  ISO.caja(x + w - .25, y, z, .25, d, h * .35, K.cabina); ISO.caja(x, y + d - .25, z, w, .25, h * .35, K.cabina);
  ISO.caja(x + 1, y + .4, z, 5.5, .8, 1, '#3a4152', { bias: -3.2 });
  for (let k = 0; k < 3; k++) ISO.caja(x + 1.3 + k * 1.8, y + .3, z + 1, 1.4, .2, .9, '#141a28', { bias: 63 - (61.2 + 1.8 * k + (y - 58)) , decal: (xx, yy, zz) => ISO.enParedY(yy + .2, g => { g.fillStyle = k === 1 ? K.pasto : '#2a3a5a'; g.fillRect(xx + .1, -(zz + .8), 1.2, .7); if (k === 1) { g.fillStyle = '#fff'; g.beginPath(); g.arc(xx + .7, -(zz + .45), .08, 0, 6.3); g.fill(); } }) });
  const pa = o.agus || {}, pw = o.wash || {};
  ISO.persona(x + 3.2, y + 2.2, z, AGUS, { brazos: pa.brazos, ola: pa.brazos ? t * 7 : 0, sostiene: pa.mando ? (g, k, hh) => { g.fillStyle = '#20242c'; g.beginPath(); g.roundRect(.16 * k, -hh * .56, .34 * k, .14 * k, .04 * k); g.fill(); g.fillStyle = K.rojo; g.beginPath(); g.arc(.4 * k, -hh * .53, .035 * k, 0, 6.3); g.fill(); } : null });
  if (pw.ver !== false) ISO.persona(...(pw.pos || [x + 5.6, y + 3.4]), z, WASH, { brazos: pw.brazos, ola: pw.brazos ? t * 7 + 1 : 0, sostiene: pw.radio ? (g, k, hh) => { g.fillStyle = '#1d1a18'; g.fillRect(.2 * k, -hh * 1.0, .12 * k, .3 * k); g.strokeStyle = '#1d1a18'; g.lineWidth = .03 * k; g.beginPath(); g.moveTo(.27 * k, -hh * 1.0); g.lineTo(.3 * k, -hh * 1.12); g.stroke();
    if (pw.grita) { g.strokeStyle = K.acento; g.lineWidth = .06 * k; for (let r = 0; r < 3; r++) { const ph = (t * 2 + r / 3) % 1; g.globalAlpha = 1 - ph; g.beginPath(); g.arc(.3 * k, -hh * 1.05, (.25 + ph * .8) * k, -1.2, .2); g.stroke(); } g.globalAlpha = 1; } } : null });
  if (tapa < 1) { const a = smooth(clamp(tapa)); ISO.caja(x - .3, y - .3 - a * 9, z + h + a * 7, w + .6, d + .6, .3, '#aeb6c2', { bias: 6 }); }
}
function camara(p) {
  ISO.enPiso(0, g => { g.fillStyle = 'rgba(10,30,15,.32)'; g.beginPath(); g.ellipse(p[0], p[1], .9, .9, 0, 0, 6.3); g.fill(); });
  ISO.encola(p[0] + p[1] + 60, () => { for (const a of ANCLAS) ISO.linea(a, [p[0], p[1], p[2] + .9], 'rgba(215,224,238,.6)', 1.4); });
  ISO.caja(p[0] - .6, p[1] - .6, p[2], 1.2, 1.2, .9, '#3a4152', { bias: 60.5 }); ISO.caja(p[0] - .25, p[1] - .25, p[2] - .5, .5, .5, .5, '#20242c', { bias: 61 });
  ISO.encola(p[0] + p[1] + 62, () => { const [lx, ly] = ISO.px(p[0] + .25, p[1] + .25, p[2] - .3); const g = ctxMov; g.fillStyle = '#7fd0ff'; g.beginPath(); g.arc(lx, ly, Math.max(2, .09 * ISO.cam.k), 0, 6.3); g.fill(); });
}
function jugadores(t, o) {
  const b = o.balon || Pw;
  ISO.encola(b[0] + b[1] + .1, () => { const k = ISO.cam.k, g = ctxMov, [sx, sy] = ISO.px(b[0], b[1], 0); g.fillStyle = 'rgba(20,30,20,.35)'; g.beginPath(); g.ellipse(sx, sy, .2 * k, .09 * k, 0, 0, 6.3); g.fill();
    const [bx, by] = ISO.px(b[0], b[1], (b[2] || 0) + .22); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(bx, by, Math.max(2.5, .22 * k), 0, 6.3); g.fill(); g.fillStyle = '#2a2a2a'; g.beginPath(); g.arc(bx + .05 * k, by - .03 * k, .07 * k, 0, 6.3); g.fill(); });
  const Wb = o.barrera ?? 1;
  [24.5, 25.5, 26.5, 27.5].forEach((y, i) => { const p = clamp(Wb * 4 - i), x = lerp(32, 28.3, smooth(p)), yy = lerp(y + 4, y, smooth(p)); ISO.persona(x, yy, 0, LOC, { camina: p > 0 && p < 1, fase: t * 9 + i, brazos: o.salto ? 'medio' : null }); });
  const aq = o.arquero; ISO.persona(aq ? aq[0] : 13, aq ? aq[1] : 26 + Math.sin(t * 1.3) * .8, 0, ARQ, { brazos: aq ? null : 'medio', camina: !!o.arqueroCamina, fase: t * 7 });
  const pat = clamp(o.pateador ?? 0), kx = lerp(43, 37.6, smooth(pat)), ky = lerp(30, 26.4, smooth(pat));
  ISO.persona(kx, ky, 0, VIS, { camina: pat > 0 && pat < 1, fase: t * 12 });
  ISO.persona(30, 19, 0, VIS, {}); ISO.persona(31.5, 33, 0, VIS, {}); ISO.persona(22, 18, 0, LOC, {}); ISO.persona(21, 35, 0, LOC, {});
  const ar = o.arbitro || [34, 21]; ISO.persona(ar[0], ar[1], 0, ARB, { camina: !!o.arbitroCamina, fase: t * 9 });
  if (o.festejo) [[30, 24], [30.8, 25.4], [29.4, 26.2], [31.6, 23.2]].forEach(([x, y], i) => ISO.persona(x, y, Math.abs(Math.sin(t * 6 + i * 1.7)) * .45, VIS, { brazos: 'arriba', ola: t * 8 + i }));
}

/* =================== PLANOS (guion de rodaje: rodaje.md) =================== */
let ctxMov = null;
const camK = (Kf, t) => ({ x: keys(Kf.map(k => [k[0], k[1]]), t), y: keys(Kf.map(k => [k[0], k[2]]), t), z: keys(Kf.map(k => [k[0], k[3]]), t), k: keys(Kf.map(k => [k[0], k[4]]), t) });
const PL = [], plano = (a, fn) => PL.push({ a, fn });
const piso = (txt, x, y, tam, t, t0, o = {}) => ISO.piso(txt, x, y, o.z || 0, tam, t, t0, o);
const fin = () => ISO.vacia();
// 1 · la cancha vacía, de noche
plano(5.0, (c, t) => { ISO.usar(c, camK([[5, 38, 30, 0, 8.6], [7.6, 40, 28, 0, 9.4]], t)); estadio(t, { lleno: 0, jugadores: false, cam: null }); piso('¿DISTANCIA?', 50, 40, 3, t, 5.4, { centro: true, acento: [0, 10] }); fin(); });
// 2 · Montevideo: las tribunas se llenan
plano(F(2).t0, (c, t) => { ISO.usar(c, camK([[F(2).t0, 36, 30, 4, 9.2], [F(4).t0, 28, 32, 6, 7.6]], t)); estadio(t, { lleno: clamp((t - F(2).t0 - .3) / 4), ola: clamp((t - F(3).t0) / 1.5) * .7, jugadores: false, cam: null }); piso('FINAL', 50, 40, 4, t, F(2).t0 + .5, { centro: true, acento: [0] }); fin(); });
// 3 · la cabina: el techo se levanta, Agustina en los mandos
plano(F(4).t0, (c, t) => { ISO.usar(c, camK([[F(4).t0, 3.4, CAB.y + 3.4, 7.2, 40], [F(5).t0, 4, CAB.y + 3, 7.2, 46]], t));
  estadio(t, { cam: null, jugadores: false, tapa: (t - F(4).t0 - .3) / 1.4, cabina: { agus: { mando: true } } }); fin(); });
// 4 · la cámara vuela sobre la cancha colgada de sus cuatro cables
plano(F(5).t0, (c, t) => { const u = clamp((t - F(5).t0) / 6.6), p = [lerp(20, 32, u), lerp(46, 30, u), 16]; ISO.usar(c, { x: p[0] + 2, y: p[1] + 2, z: 5, k: 15 }); estadio(t, { cam: p, barrera: 0, pateador: 0 });
  piso('LA ARAÑA', p[0] + 7, p[1] + 9, 2.2, t, F(5).t0 + .5, { centro: true, acento: [3, 4, 5, 6, 7] }); fin(); });
// 5 · se arma el tiro libre: el árbitro pone el balón, la barrera se forma
plano(F(7).t0, (c, t) => { ISO.usar(c, camK([[F(7).t0, 34, 26, 0, 30], [F(8).t0, 35, 26, 0, 33]], t)); const u = t - F(7).t0;
  estadio(t, { barrera: clamp((u - 1.5) / 4), arbitro: [lerp(38, 34, clamp(u / 2.5)), lerp(22, 21, clamp(u / 2.5))], arbitroCamina: u < 2.5, balon: u < 2.5 ? [lerp(38.4, 37, clamp(u / 2.5)), lerp(22.6, 26, clamp(u / 2.5)), .9] : Pw });
  piso('TIRO LIBRE', 45, 34, 2.4, t, F(7).t0 + 3, { centro: true, acento: [5] }); fin(); });
// 6 · el balón quieto; la espuma marca la barrera
plano(F(8).t0, (c, t) => { ISO.usar(c, camK([[F(8).t0, 33, 26, 0, 40], [F(9).t0, 34, 26, 0, 47]], t)); estadio(t, { espuma: (t - F(8).t0 - .3) / 1.6, barrera: 1, arbitro: [29.5, 22.4] }); fin(); });
// 7 · la pantalla gigante en vivo, y Agustina lista para enfocar
plano(F(9).t0, (c, t) => { ISO.usar(c, camK([[F(9).t0, 55, -12, 16, 28], [42.2, 56, -12, 17, 31]], t)); estadio(t, { pantalla: 'vivo', barrera: 1 }); fin(); });
plano(42.2, (c, t) => { ISO.usar(c, camK([[42.2, 3.6, CAB.y + 2.4, 7.4, 66], [F(10).t0, 3.4, CAB.y + 2.3, 7.4, 74]], t)); estadio(t, { cam: null, tapa: 1, cabina: { agus: { mando: true } } }); fin(); });
// 8 · la pregunta y las opciones: la tribuna espera; la barrera salta en su lugar
plano(F(10).t0, (c, t) => { ISO.usar(c, camK([[F(10).t0, 30, 30, 3, 10], [52, 32, 28, 2, 11]], t)); estadio(t, { barrera: 1, ola: .6 }); fin(); });
plano(52, (c, t) => { ISO.usar(c, camK([[52, 32, 26, 0, 34], [58.9, 33, 26, 0, 38]], t)); estadio(t, { barrera: 1, salto: Math.sin(t * 5) > .6 }); fin(); });
// 9 · PASO 1: la cámara recorre su línea recta (seguimiento) y la cabina sigue el vuelo
plano(F(20).t0, (c, t) => { const tau = clamp((t - F(20).t0) / 6.5) * 2, p = camPos(tau); ISO.usar(c, { x: p[0] - 3, y: p[1] + 2, z: 4, k: 13 }); estadio(t, { cam: p, barrera: 1 }); fin(); });
plano(68.5, (c, t) => { ISO.usar(c, camK([[68.5, 3.2, CAB.y + 2.2, 7.4, 70], [F(24).t0, 3.4, CAB.y + 2.4, 7.4, 64]], t)); estadio(t, { cam: null, tapa: 1, cabina: { agus: { mando: true } } }); fin(); });
// 10 · PASO 2: el pateador se acomoda; la barrera se mueve
plano(F(24).t0, (c, t) => { ISO.usar(c, camK([[F(24).t0, 39, 27, 0, 40], [F(27).t0, 39, 27, 0, 44]], t)); const u = clamp((t - F(24).t0 - .6) / 4.5); estadio(t, { barrera: 1, cam: Cw, salto: Math.sin(t * 4) > .7, arbitro: [lerp(36.2, 29.6, u), lerp(24.6, 23.2, u)], arbitroCamina: u > 0 && u < 1 }); fin(); });
// 11 · PASO 3: la tribuna contiene el aire; la cámara se acerca al balón
plano(F(27).t0, (c, t) => { ISO.usar(c, camK([[F(27).t0, 33, 27, 2, 16], [F(32).t0, 36, 26, 0, 30]], t)); estadio(t, { barrera: 1, cam: Cw }); fin(); });
// 12 · TURNO de la película (arriba despejado): la sombra a 5 m, el lente 12 m arriba, la recta de 13 m
plano(F(32).t0, (c, t) => { ISO.usar(c, camK([[F(32).t0, 38.6, 24.2, 6, 36], [F(35).t0, 38.6, 24.2, 6, 40]], t)); const u = t - F(32).t0, a = clamp((u - .8) / 1), b = clamp((u - 3.6) / 1), cc = clamp((u - 7.2) / 1);
  estadio(t, { barrera: 1, cam: Cw });
  ISO.enPiso(0, g => { g.strokeStyle = '#ffffff'; g.lineWidth = .14; g.setLineDash([.5, .35]); g.beginPath(); g.moveTo(Sw[0], Sw[1]); g.lineTo(lerp(Sw[0], Pw[0], a), lerp(Sw[1], Pw[1], a)); g.stroke(); });
  if (a >= 1) piso('5 m', (Sw[0] + Pw[0]) / 2 + 1.5, (Sw[1] + Pw[1]) / 2 + 1.1, 1.5, t, F(33).t0 + 1.4, { centro: true, ang: Math.atan2(Sw[1] - Pw[1], Sw[0] - Pw[0]), col: '#ffffff' });
  fin();
  if (b > 0) ISO.linea(Sw, [Sw[0], Sw[1], 12 * b], '#ffffff', 3, [9, 7]);
  if (cc > 0) ISO.linea(Cw, [lerp(Cw[0], Pw[0], cc), lerp(Cw[1], Pw[1], cc), lerp(12, 0, cc)], K.acento, 6);
  c.save(); c.font = '700 56px Newsreader'; c.fillStyle = '#ffffff'; if (b > .6) { const [sx, sy] = ISO.px(Sw[0], Sw[1], 6); c.globalAlpha = clamp((b - .6) / .4); c.fillText('12 m', sx + 18, sy + 14); }
  if (cc > .6) { const [sx, sy] = ISO.px((Cw[0] + Pw[0]) / 2, (Cw[1] + Pw[1]) / 2, 6); c.globalAlpha = clamp((cc - .6) / .4); c.font = '700 70px Newsreader'; c.fillStyle = K.acento; c.textAlign = 'right'; c.fillText('13 m', sx - 44, sy - 10); } c.restore(); });
// 13 · HUMOR 1: don Washington grita por el radio «¡3, 4, 5!»
plano(F(35).t0, (c, t) => { ISO.usar(c, camK([[F(35).t0, 4.4, CAB.y + 2.8, 7.4, 60], [F(38).t0, 5, CAB.y + 3.2, 7.6, 76]], t));
  estadio(t, { cam: null, tapa: 1, cabina: { agus: { mando: true }, wash: { radio: t > F(35).t0 + .6, grita: t > F(36).t0 - .2 && t < F(37).t1, brazos: t > F(36).t0 && t < F(37).t1 ? 'medio' : null } } }); fin(); });
// 14 · HUMOR 2: él mismo gira la perilla
plano(F(38).t0, (c, t) => { ISO.usar(c, camK([[F(38).t0, 3.7, CAB.y + 1.8, 7, 100], [F(39).t0, 3.6, CAB.y + 1.8, 7, 112]], t)); estadio(t, { cam: null, tapa: 1, cabina: { agus: { mando: true }, wash: { radio: true, pos: [5.2, CAB.y + 1.6] } } }); fin();
  const [sx, sy] = ISO.px(2.8, CAB.y + .8, CAB.z + 1), a = clamp((t - F(38).t0 - .3) / 1.2) * 4.2, k = ISO.cam.k;
  c.save(); c.translate(sx, sy); c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(4, 8, .5 * k, .27 * k, 0, 0, 6.3); c.fill(); c.fillStyle = '#20242c'; c.beginPath(); c.ellipse(0, 0, .45 * k, .25 * k, 0, 0, 6.3); c.fill(); c.fillStyle = '#3a4152'; c.beginPath(); c.ellipse(0, -.1 * k, .45 * k, .25 * k, 0, 0, 6.3); c.fill();
  c.strokeStyle = K.acento; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(0, -.1 * k); c.lineTo(Math.cos(a - 1.6) * .38 * k, -.1 * k + Math.sin(a - 1.6) * .2 * k); c.stroke();
  // la mano de don Washington entra desde la derecha
  const m = clamp((t - F(38).t0) / .5); c.fillStyle = WASH.piel; c.beginPath(); c.ellipse(lerp(.9 * k, .32 * k, smooth(m)) + Math.cos(a) * 6, -.2 * k, .2 * k, .13 * k, -.3, 0, 6.3); c.fill(); c.fillStyle = WASH.top; c.fillRect(lerp(1.05 * k, .48 * k, smooth(m)), -.32 * k, .7 * k, .26 * k); c.restore(); });
// 15 · HUMOR 3: el tiro sale… y la pantalla gigante muestra una mancha blanca y borrosa
plano(F(39).t0, (c, t) => { ISO.usar(c, camK([[F(39).t0, 38, 27, 0, 30], [F(39).t0 + 1.8, 37, 27, 0, 32]], t)); const u = clamp((t - F(39).t0 - 1) / 5);
  estadio(t, { pantalla: 'borroso', barrera: 1, cam: camPos(2), pateador: (t - F(39).t0) / .9, salto: u > 0, balon: u > 0 ? [lerp(37, 30, u), lerp(26, 25.6, u), Math.sin(u * 1.4) * 3.2] : Pw }); fin(); });
plano(F(39).t0 + 1.8, (c, t) => { ISO.usar(c, camK([[F(39).t0 + 1.8, 53, -5, 13, 17], [F(40).t0, 54, -6, 14, 20]], t)); estadio(t, { pantalla: 'borroso', barrera: 1, cam: camPos(2), ola: .3 }); fin(); });
// 16 · HUMOR 4: la tribuna silba de pie
function silbidos(c, t) { c.save(); c.strokeStyle = '#ffffff'; c.lineWidth = 2.4; c.lineCap = 'round';
  for (let i = 0; i < 6; i++) for (let j = 4; j < 57; j += 3) { const x = 10 - (i + 1) * 2.2 + 1.1, y = 4 + j * .92, ph = (t * 1.6 + hash(i * 7 + j)) % 1; const [sx, sy] = ISO.px(x, y, .9 * (i + 1) + 1.5 + ph * .8);
    if (sx < 0 || sx > 1080 || sy < 120 || sy > 760) continue; c.globalAlpha = .85 * (1 - ph); c.beginPath(); c.arc(sx + 8, sy, 6 + ph * 6, -.9, .9); c.stroke(); c.beginPath(); c.arc(sx + 8, sy, 12 + ph * 8, -.7, .7); c.stroke(); } c.restore(); }
plano(F(40).t0, (c, t) => { ISO.usar(c, camK([[F(40).t0, 7, 22, 3, 26], [F(42).t0, 7, 20, 3, 31]], t)); estadio(t, { barrera: 1, cam: camPos(2), ola: 1, todos: 1, pantalla: 'borroso' });
  piso('¡ENFOQUE!', 15.5, 31, 1.8, t, F(41).t0, { acento: [0, 8] }); fin(); silbidos(c, t); });
// 17 · HUMOR 5: Agustina corrige; el balón nítido con sus costuras… y ¡gol!
plano(F(42).t0, (c, t) => { ISO.usar(c, camK([[F(42).t0, 55, -12, 16, 30], [F(42).t0 + 3, 55, -12, 16, 34]], t)); estadio(t, { pantalla: 'nitido', barrera: 1 }); fin(); });
plano(F(42).t0 + 3, (c, t) => { const u = clamp((t - F(42).t0 - 3) / 1.1); ISO.usar(c, camK([[F(42).t0 + 3, 17, 25, 1, 26], [F(43).t0, 18, 26, 1, 22]], t));
  estadio(t, { barrera: 1, cam: camPos(2), balon: [lerp(24, 11.3, u), lerp(25.4, 24.8, u), lerp(2.6, 1.3, u)], ola: u >= 1 ? 1 : 0, todos: u >= 1 ? 1 : 0, festejo: u >= 1 });
  if (u >= 1) piso('¡GOL!', 23, 35, 3, t, F(42).t0 + 4.2, { centro: true, acento: [1, 2, 3] }); fin(); });
// 18 · la respuesta: festejo en la cancha y en la cabina; la cámara vuelve por su recta
plano(F(43).t0, (c, t) => { ISO.usar(c, camK([[F(43).t0, 29, 26, 0, 30], [F(45).t0, 30, 26, 0, 33]], t)); estadio(t, { barrera: 1, cam: Cw, balon: [11.3, 24.8, 0], festejo: true, ola: .8 }); fin(); });
plano(F(45).t0, (c, t) => { ISO.usar(c, camK([[F(45).t0, 4.2, CAB.y + 2.8, 7.4, 58], [F(47).t0, 4, CAB.y + 2.8, 7.4, 64]], t)); estadio(t, { cam: null, tapa: 1, cabina: { agus: { brazos: 'arriba' }, wash: { brazos: 'arriba' } } }); fin(); });
plano(F(47).t0, (c, t) => { const tau = 2 + clamp((t - F(47).t0) / 5.8) * 4, p = camPos(tau); ISO.usar(c, { x: p[0] - 3, y: p[1] + 2, z: 4, k: 14 }); estadio(t, { cam: p, barrera: 1, balon: [11.3, 24.8, 0], festejo: true }); fin(); });
// el arquero va por el balón al fondo de la red, resignado
plano(F(49).t0, (c, t) => { const u = clamp((t - F(49).t0 - .3) / 2.6); ISO.usar(c, camK([[F(49).t0, 14, 25.4, 1, 40], [F(51).t0, 14, 25.4, 1, 46]], t)); estadio(t, { barrera: 1, cam: camPos(6), balon: u < 1 ? [11.3, 24.8, 0] : [lerp(11.3, 12.4, clamp((t - F(49).t0 - 2.9) / .8)), 24.8, 0], arquero: [lerp(13, 11.9, u), lerp(26, 25.1, u)], arqueroCamina: u > 0 && u < 1, festejo: true }); fin(); });
// 19 · salto de escala: el estadio entero de noche se va vaciando
plano(F(51).t0, (c, t) => { ISO.usar(c, camK([[F(51).t0, 36, 30, 0, 10], [167.5, 36, 30, 0, 7.4]], t)); estadio(t, { barrera: 1, cam: camPos(6), lleno: 1 - clamp((t - F(51).t0 - 3) / 8) });
  piso('NOCHE DE FINAL', 52, 42, 2.6, t, F(51).t0 + .6, { centro: true, acento: [9, 10, 11, 12, 13] }); fin(); });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#132548 0%,#17284f 58%,#2c5e3b 80%,#3b874b 88%,#33764a 100%)');
const gc = BP.lienzo(Z);
ctxMov = (() => { const MW = document.getElementById('movieW'), cv = document.createElement('canvas'); cv.width = 1080; cv.height = 770; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(cv, MW.firstChild); return cv.getContext('2d'); })();
CUSTOM.push(t0 => {
  const t = mtime(t0), c = ctxMov; c.setTransform(1, 0, 0, 1, 0, 0);
  let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  PL[k].fn(c, t);
});

/* =================== ARRIBA: el plano azul =================== */
const O = [50, 860], S = 11, ob = (x, y, z) => [O[0] + x * S + y * S * .3, O[1] - y * S * .55 - z * S];
const pA = ob(...A0), pB = ob(...B0), pP = ob(...P0), pC = ob(...C0);
const vis = (t, a, b, f = .3) => Math.min(clamp((t - a) / f), clamp((b - t) / f));
const tw = (t, a, d = .8) => clamp((t - a) / d);
const TXT = (g, s, x, y, tam, p, o) => BP.letra(g, s, x, y, tam, p, o);
// detalle A (escala 22 px/m): la caja de 3 × 4 × 12 entre el balón y la cámara
const dS = 26, dO = [700, 790], dob = (x, y, z) => [dO[0] + x * dS + y * dS * .3, dO[1] - y * dS * .55 - z * dS];
const dP = dob(0, 0, 0), dR1 = dob(3, 0, 0), dR2 = dob(0, 4, 0), dQ = dob(3, 4, 0), dC = dob(3, 4, 12);
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gc; g.clearRect(0, 0, 1080, 960); if (t < 5) return;
  g.drawImage(BP.hoja(), 0, 0);
  const a = Math.min(1, vis(t, 5, F(32).t0) + vis(t, F(35).t0 - .1, F(51).t0 - .2)); if (a <= 0) return;   // el turno (94,7–104,2) deja la hoja limpia
  g.save(); g.globalAlpha = a;
  g.save(); g.font = "500 20px 'IBM Plex Mono'"; g.fillStyle = BP.L; g.globalAlpha = a * .7 * tw(t, 5.3); g.fillText('LÁMINA 03 · CÁMARA AÉREA · MONTEVIDEO', 60, 912); g.restore();
  const diagrama = t < F(10).t0 - .2 || (t > F(20).t0 - .2 && t < F(35).t0);
  if (diagrama) {
    // piso de la cancha (orden de dibujante: contorno → marcas → rayado)
    const c0 = ob(0, 0, 0), c1 = ob(70, 0, 0), c2 = ob(70, 56, 0), c3 = ob(0, 56, 0);
    BP.trazo(g, [c0, c1, c2, c3, c0], tw(t, 5.4, 1.6), { peso: 'fina' });
    BP.trazo(g, BP.seg(ob(35, 0, 0), ob(35, 56, 0), 20), tw(t, 6.6, .8), { peso: 'pelo', tipo: 'eje' });
    BP.trazo(g, Array.from({ length: 41 }, (_, i) => ob(35 + Math.cos(i / 40 * 6.283) * 9, 28 + Math.sin(i / 40 * 6.283) * 9, 0)), tw(t, 7.2, .8), { peso: 'pelo' });
    if (t > 6) BP.rayado(g, [c0, c1, c2, c3], tw(t, 7.6, 2) * .45, 22);
    // Fig. 1: los cuatro postes y los cuatro cables que sostienen la cámara (se apaga al llegar los ejes)
    const fig1 = vis(t, F(4).t0, F(5).t0 + 1.2, .5);
    if (fig1 > 0) { g.save(); g.globalAlpha = a * fig1; const pod = ob(...A0), tops = [[0, 0], [70, 0], [70, 56], [0, 56]].map(([x, y]) => ob(x, y, 26));
      [[0, 0], [70, 0], [70, 56], [0, 56]].forEach(([x, y], i) => { BP.trazo(g, BP.seg(ob(x, y, 0), tops[i], 20), tw(t, F(4).t0 + .2 + i * .3, .6), { peso: 'contorno' }); BP.trazo(g, BP.seg(tops[i], pod, 30), tw(t, F(4).t0 + 1.6 + i * .35, .7), { peso: 'fina' }); });
      BP.trazo(g, [[pod[0] - 12, pod[1] - 8], [pod[0] + 12, pod[1] - 8], [pod[0] + 12, pod[1] + 10], [pod[0] - 12, pod[1] + 10], [pod[0] - 12, pod[1] - 8]], tw(t, F(4).t0 + 2.8, .5), { peso: 'contorno' });
      [[0, 0], [70, 0], [70, 56], [0, 56]].forEach(([x, y], i) => { const q = ob(x, y, 26); BP.globo(g, q[0] + (i === 0 || i === 3 ? -34 : 34), q[1] - 34, i + 1, q, tw(t, palabra('cuatro', F(4).t0) + i * .25, .6), 20); });
      TXT(g, 'Fig. 1 · cámara colgada de 4 cables', 60, 200, 34, tw(t, F(4).t0 + 1, 1.4)); g.restore(); }
    // ejes x, y, z
    const ex = ob(78, 0, 0), ey = ob(0, 62, 0), ez = ob(0, 0, 24), tE = F(5).t0 + .3;
    BP.trazo(g, BP.seg(O, ex, 40), tw(t, tE, .7), { peso: 'detalle' }); BP.trazo(g, BP.seg(O, ey, 40), tw(t, palabra('ye', F(6).t0) - .2, .7), { peso: 'detalle' }); BP.trazo(g, BP.seg(O, ez, 40), tw(t, palabra('zeta', F(6).t0) - .2, .7), { peso: 'detalle' });
    TXT(g, 'x', ex[0] + 12, ex[1] + 10, 38, tw(t, palabra('equis', F(6).t0), .3)); TXT(g, 'y', ey[0] + 10, ey[1] - 4, 38, tw(t, palabra('ye', F(6).t0) + .4, .3)); TXT(g, 'z = altura', 26, ez[1] - 30, 30, tw(t, palabra('altura', F(6).t0) - .2, .8));
    // salida, llegada y el recorrido (línea fantasma), con la cámara que lo recorre en 6 s
    const tA = palabra('desde', F(7).t0) + .4, tB = palabra('hasta', F(7).t0) + .4, tS = palabra('segundos', F(7).t0);
    BP.trazo(g, BP.circ(pA[0], pA[1], 9), tw(t, tA, .4), { peso: 'contorno' }); TXT(g, '(30, 20, 15)', pA[0], pA[1] - 26, 32, Math.min(tw(t, tA + .2, 1), 1 - tw(t, F(24).t0 - .5, .5)), { centro: true });
    BP.trazo(g, BP.circ(pB[0], pB[1], 9), tw(t, tB, .4), { peso: 'contorno' }); if (t < F(24).t0) TXT(g, '(60, 50, 6)', pB[0] + 4, pB[1] - 28, 32, Math.min(tw(t, tB + .2, 1), 1 - tw(t, F(24).t0 - .5, .5)), { centro: true });
    BP.trazo(g, BP.seg(pA, pB, 60), tw(t, tB + 1.2, 1.2), { tipo: 'fantasma', peso: 'fina' });
    TXT(g, '6 s · velocidad constante', 600, 250, 34, Math.min(tw(t, tS - .2, 1.2), 1 - tw(t, F(10).t0 - .6, .4)));
    if (t > tS && t < F(10).t0) { const u = clamp((t - tS) / 3.2), q = [lerp(pA[0], pB[0], u), lerp(pA[1], pB[1], u)]; BP.trazo(g, BP.circ(q[0], q[1], 6), 1, { peso: 'contorno', punta: false }); BP.punta(g, q[0], q[1]); }
    // el balón en el piso
    const tP = F(8).t0 + .4; BP.trazo(g, BP.circ(pP[0], pP[1], 11), tw(t, tP, .5), { peso: 'contorno' }); BP.rayado(g, BP.circ(pP[0], pP[1], 11), tw(t, tP + .4, .4), 5);
    TXT(g, 'balón (37, 26, 0)', pP[0] + 96, pP[1] + 56, 32, tw(t, tP + .3, 1), { der: true });
    // la pregunta: a los 2 s la cámara está en algún punto de la recta; ¿a qué distancia?
    if (t > F(9).t0 && t < F(10).t0) { const q = [lerp(pA[0], pB[0], 1 / 3), lerp(pA[1], pB[1], 1 / 3)]; BP.trazo(g, BP.circ(q[0], q[1], 9), tw(t, F(9).t0 + .4, .4), { peso: 'contorno' }); TXT(g, 't = 2 s', q[0] + 16, q[1] - 22, 30, tw(t, F(9).t0 + .6, .6));
      BP.trazo(g, BP.seg(q, pP, 30), tw(t, F(9).t0 + 2.4, .8), { tipo: 'oculta', peso: 'fina' }); TXT(g, 'd = ? m', q[0] - 160, (q[1] + pP[1]) / 2 + 10, 40, tw(t, F(9).t0 + 3, .8)); }
  }
  // PASO 1
  if (t > F(20).t0 - .2 && t < F(24).t0) { const f = 1 - tw(t, F(24).t0 - .4, .4);
    BP.renglon(g, ['t = 2 s :  2 ÷ 6 = 1/3 del viaje'], 60, 275, 50, tw(t, palabra('tercio', F(21).t0) - 1, 1.2) * f);
    BP.renglon(g, ['cambio total = (30, 30, −9)'], 60, 350, 50, tw(t, F(22).t0 + .2, 1.4) * f);
    BP.renglon(g, ['1/3 del cambio = (10, 10, −3)'], 60, 425, 50, tw(t, palabra('tercio', F(22).t0) - .2, 1.4) * f); }
  if (t > F(23).t0 && t < F(35).t0) {   // C, la cámara a los 2 s
    BP.trazo(g, BP.circ(pC[0], pC[1], 12), tw(t, F(23).t0, .5), { peso: 'contorno' }); BP.rayado(g, BP.circ(pC[0], pC[1], 12), tw(t, F(23).t0 + .4, .4), 5);
    TXT(g, 'C = (40, 30, 12)', pC[0] - 14, pC[1] - 34, 34, tw(t, F(23).t0 + .3, 1), { der: true }); }
  // PASO 2 · detalle A (la caja 3 × 4 × 12)
  if (t > F(24).t0 - .2 && t < F(35).t0) {
    const f2 = t < F(27).t0 - .4 ? 1 : 1 - tw(t, F(27).t0 - .4, .4);
    BP.renglon(g, ['C − balón = (40 − 37, 30 − 26, 12 − 0)'], 60, 275, 46, tw(t, F(25).t0, 1.6) * f2);
    BP.renglon(g, ['= (3, 4, 12)'], 60, 355, 56, tw(t, F(26).t0, 1) * f2);
    const tD = F(25).t0 + .4; BP.trazo(g, BP.circ((pP[0] + pC[0]) / 2, (pP[1] + pC[1]) / 2, 80), tw(t, tD, .7), { peso: 'fina', tipo: 'oculta' });
    BP.globo(g, (pP[0] + pC[0]) / 2 - 96, (pP[1] + pC[1]) / 2 + 80, 'A', [(pP[0] + pC[0]) / 2 - 66, (pP[1] + pC[1]) / 2 + 52], tw(t, tD + .5, .6), 22);
    const fr = tw(t, tD + .6, .6); if (fr > 0) { g.save(); g.globalAlpha = a * fr; g.beginPath(); g.rect(650, 400, 400, 445); g.clip(); g.drawImage(BP.hoja(), 0, 0); g.restore();
      BP.trazo(g, [[650, 400], [1050, 400], [1050, 845], [650, 845], [650, 400]], fr, { peso: 'detalle' }); g.save(); g.font = "500 20px 'IBM Plex Mono'"; g.fillStyle = BP.L; g.globalAlpha = a * fr * .8; g.fillText('DETALLE A', 918, 432); g.restore(); }
    const t3 = palabra('tres', F(26).t0);
    BP.trazo(g, BP.circ(dP[0], dP[1], 9), tw(t, tD + 1, .4), { peso: 'contorno' }); BP.rayado(g, BP.circ(dP[0], dP[1], 9), tw(t, tD + 1.2, .3), 5);
    BP.trazo(g, [dP, dR1, dQ], tw(t, tD + 1.3, .8), { peso: 'detalle' }); BP.trazo(g, [dP, dR2, dQ], tw(t, tD + 1.5, .8), { peso: 'fina', tipo: 'oculta' });
    BP.trazo(g, BP.seg(dQ, dC, 30), tw(t, tD + 2, .8), { peso: 'detalle' }); BP.trazo(g, BP.circ(dC[0], dC[1], 10), tw(t, tD + 2.6, .4), { peso: 'contorno' });
    BP.cota(g, dP, dR1, 30, '3', tw(t, t3, .8), { tam: 34 }); BP.cota(g, dR1, dQ, 30, '4', tw(t, palabra('cuatro', F(26).t0), .8), { tam: 34 }); BP.cota(g, dQ, dC, 40, '12', tw(t, palabra('doce', F(26).t0), .8), { tam: 36 });
    if (t > F(28).t0) { BP.trazo(g, BP.seg(dP, dC, 40), tw(t, F(28).t0 + .3, 1), { peso: 'contorno' }); BP.trazo(g, BP.seg(pP, pC, 30), tw(t, F(28).t0 + .3, 1), { peso: 'contorno' });
      TXT(g, 'd', (dP[0] + dC[0]) / 2 - 40, (dP[1] + dC[1]) / 2 + 10, 40, tw(t, F(28).t0 + 1.1, .4)); if (t > F(31).t0) TXT(g, '13 m', 664, 560, 42, tw(t, F(31).t0, .6)); }
  }
  // PASO 3
  if (t > F(27).t0 - .2 && t < F(32).t0) { const f = 1 - tw(t, F(32).t0 - .4, .4);
    BP.renglon(g, ['d = ', { raiz: '3² + 4² + 12²' }], 60, 275, 50, tw(t, F(28).t0 + .2, 1.4) * f);
    BP.renglon(g, ['    = ', { raiz: '9 + 16 + 144' }], 60, 350, 50, tw(t, F(29).t0, 2) * f);
    BP.renglon(g, ['    = ', { raiz: '169' }, ' = 13 m'], 60, 432, 56, tw(t, F(30).t0, 2.4) * f); }
  // EL GIRO: «3, 4, 5» solo mide el piso
  if (t > F(35).t0 && t < F(43).t0 - .2) {
    TXT(g, 'Fig. 2 · lo que midió don Washington', 60, 240, 44, tw(t, F(35).t0 + .3, 1.6));
    const Q0 = [90, 830], q1 = [360, 830], q2 = [360, 470], tT = F(36).t0;
    BP.trazo(g, [Q0, q1, q2, Q0], tw(t, tT, 1.4), { peso: 'contorno' }); BP.trazo(g, [[q1[0] - 30, q1[1]], [q1[0] - 30, q1[1] - 30], [q1[0], q1[1] - 30]], tw(t, tT + 1, .3), { peso: 'fina', punta: false });
    BP.cota(g, Q0, q1, 36, '3', tw(t, palabra('tres', tT - .1), .6), { tam: 44 }); BP.cota(g, q1, q2, 40, '4', tw(t, palabra('cuatro', tT - .1), .6), { tam: 44 }); TXT(g, '5 m', 120, 620, 56, tw(t, palabra('cinco', tT - .1), .5));
    TXT(g, 'medido en el piso, sin altura', 60, 320, 40, tw(t, F(37).t0, 1.4));
    BP.renglon(g, [{ raiz: '3² + 4²' }, ' = 5 m'], 470, 580, 56, tw(t, F(37).t0 + .2, 1.6));
    BP.renglon(g, ['falta z = 12 m'], 470, 720, 62, tw(t, F(39).t0 + .4, 1.4));
    BP.renglon(g, [{ raiz: '5² + 12²' }, ' = 13 m'], 470, 845, 58, tw(t, palabra('trece', F(42).t0) - .2, 1.6));
    const X = tw(t, F(39).t0 + 1.6, .5); if (X > 0) { BP.trazo(g, [[70, 450], [420, 860]], X, { peso: 7 }); BP.trazo(g, [[420, 450], [70, 860]], tw(t, F(39).t0 + 1.9, .5), { peso: 6 }); }
  }
  // la respuesta: cajetín del plano
  if (t > F(43).t0 - .2) BP.cajetin(g, 560, 640, 460, [['DISTANCIA', 'd = 13 m'], ['ENFOQUE', '13 m'], ['ESTADO', 'APROBADO']], tw(t, F(44).t0 + .4, 1.2), { hf: 78, tk: 20, tv: 50 });
  g.restore();
  // el sello rojo: el veredicto (el único color que no es azul)
  if (t > F(44).t0 - .2 && t < F(51).t0) { g.save(); g.globalAlpha = vis(t, F(44).t0 - .2, F(51).t0 - .2); BP.sello(g, 'B · 13 m', 290, 720, clamp((t - F(44).t0 + .1) / .35), { tam: 56 }); g.restore(); }
});
/* opciones como notas del plano (caja translúcida con doble filete blanco) */
function notas(y, w, hh, tam, a, b, cfg = {}) {
  return [['A', '19 m'], ['B', '13 m'], ['C', '12 m'], ['D', '5 m']].map(([l, v], i) => {
    const d = h('div', { class: 'abs', style: `left:${60 + (i % 2) * (w + 40)}px;top:${y + Math.floor(i / 2) * (hh + 26)}px;width:${w}px;height:${hh}px;z-index:14` }, Z);
    const e = h('div', { style: `position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;gap:.4em;font:${tam}px/1 'Architects Daughter';color:#E7F0F9;background:rgba(42,88,166,.62);border:4px double #E7F0F9;outline:1.5px solid rgba(231,240,249,.55);outline-offset:7px;border-radius:4px;box-shadow:0 10px 18px rgba(8,18,45,.35)` }, d,
      `<span style="font:500 .34em 'IBM Plex Mono';opacity:.85;letter-spacing:.06em">NOTA ${l}</span><span>${v}</span>`);
    pc(d, cfg.tIn ? cfg.tIn[i] : a, b, { extra: t => { if (!cfg.desc) return ''; const tj = cfg.desc[l], k = clamp((t - tj) / .3);
      if (l === cfg.ok) { e.style.background = k > 0 ? 'rgba(200,16,46,.88)' : 'rgba(42,88,166,.62)'; return ` scale(${1 + .05 * k})`; }
      const f = clamp((t - tj - 2.6) / .5); e.style.opacity = 1 - .55 * f; return ` scale(${1 - .08 * f})`; } });
  });
}
pc(strip(Z, '¿A qué distancia del balón está a los 2 s?', 540, 150, 42, 'teal'), F(10).t0, tP0 - .1);
notas(300, 460, 190, 100, 0, tP0 - .1, { tIn: [F(11).t0, F(13).t0, F(15).t0, F(17).t0] });
const tResp = F(43).t0, tDesc = { A: F(45).t0, B: tResp, C: F(47).t0, D: F(49).t0 };
notas(160, 440, 140, 84, tResp - .1, F(51).t0 - .3, { tIn: [0, 1, 2, 3].map(i => tResp - .1 + i * .08), desc: tDesc, ok: 'B' });
razones(Z, [['A · 3 + 4 + 12 = 19: los bordes de una caja', F(46).t0, F(47).t0 - .15], ['C · 12 es solo la altura', F(48).t0, F(49).t0 - .15], ['D · 5 es solo el piso: falta la altura', F(50).t0, F(51).t0 - .3]], 520, 44);
chip(Z, 'PASO 1 · dónde está a los 2 s', F(20).t0, F(24).t0 - .15, '#E7F0F9', '#18336B', 60, 150, 34);
chip(Z, 'PASO 2 · resta las coordenadas', F(24).t0, F(27).t0 - .15, '#E7F0F9', '#18336B', 60, 150, 34);
chip(Z, 'PASO 3 · Pitágoras en el espacio', F(27).t0, F(32).t0 - .2, '#E7F0F9', '#18336B', 60, 150, 34);
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load("40px 'Architects Daughter'"), document.fonts.load('700 40px Newsreader'), document.fonts.load("500 24px 'IBM Plex Mono'"), document.fonts.load("40px 'Poppins Black'")]));

finish({
  EN, tOut: F(51).t0,
  tema: 'Coordenadas polares y en el espacio',
  portada: { bg0: '#dfe6f1', bg1: '#f1ede2', tema1: 'Coordenadas polares', tema2: 'y en el espacio', historieta: 'La final borrosa',
    gancho1: '¿A qué distancia', gancho2: 'está de verdad?', pregunta: 'RETO 12 · PREGUNTA 03', viva: { dir: 'caja', sello: '¡ENFOQUE!' } },
});

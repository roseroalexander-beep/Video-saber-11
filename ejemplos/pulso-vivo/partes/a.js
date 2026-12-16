/* =====================================================================
   Ejemplo · Ilustración semirrealista + energía (15-dic-2026, pedido de Alex con una imagen de referencia): personajes del motor con
   proporciones reales, pintados como ilustración: sombras frías, luces cálidas, contraluz suave, trazo fino y fondo atmosférico
   La misma escena de las muestras 1–5 («El tiro de tres»), hecha con los personajes, la ropa, los movimientos grabados
   y los escenarios detallados del motor, más la capa de energía: cámara cercana, efectos de anime, color vivo,
   cámara lenta con latido y burbuja de reacción.
   ===================================================================== */
const ATM = P3D.atmIlustracion('mediodia', { cielo: [[0, '#4fa8e6'], [.42, '#93cdf0'], [.7, '#d2ecf8'], [1, '#fff1df']], grado: { sat: 1.34, sh: [.8, .84, 1.12], hi: [1.04, 1.01, .96] } });   // Pulso vivo: color vivo y sombras moradas (de Memphis Diorama)   // estilo «Ilustración semirrealista»: luz y paleta de la imagen de referencia de Alex; respeta la hora del día
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#F2B33D', '--cream': '#fbf8f2', '--ink': '#1e2a36', '--inkrgb': '30,42,54', '--data': '#2f6f8a' });
const VIDEO = { dur: 22.8, css: ZA.css };
const Sx = (t0, t1, es) => ({ t0, t1, es }); SENTS.length = 0;
SENTS.push(Sx(.25, 2.12, 'Quedan tres segundos y pierden por uno.'), Sx(2.25, 3.75, 'Antonella mira el aro desde la línea de tres.'), Sx(3.85, 4.98, 'Se agacha, salta y suelta…'),
  Sx(5.05, 7.55, '…y el balón dibuja una parábola perfecta.'), Sx(7.65, 8.75, '¡Adentro, justo con la bocina!'), Sx(8.85, 10.55, 'Gael celebra como si fuera la final…'), Sx(10.65, 12.9, '…y la paloma también quiere celebrar.'),
  Sx(13.05, 14.85, 'Cuatro opciones; solo una es el balón bajando.'), Sx(14.95, 16.35, 'A: en 0,17 s todavía sube.'), Sx(16.4, 17.8, 'C: en 0,66 s está en la cima.'),
  Sx(17.85, 19.2, 'D: en 1,33 s ya volvió a 2,1 m.'), Sx(19.3, 21.3, 'B: en 1,16 s baja y cruza el aro.'), Sx(21.4, 22.7, '¡Esa es la respuesta!'));
const EN = ["Three seconds left, and they're down by one.", 'Antonella eyes the hoop from the three-point line.', 'She crouches, jumps and lets go…', '…and the ball traces a perfect parabola.', 'In, right at the buzzer!', "Gael celebrates like it's the final…", '…and the pigeon wants to celebrate too.', 'Four options; only one is the ball coming down.', 'A: at 0.17 s it is still rising.', 'C: at 0.66 s it is at the top.',
  'D: at 1.33 s it is back at 2.1 m.', 'B: at 1.16 s it comes down through the rim.', "That's the answer!"];
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* tiempos (iguales a las muestras 1–5) */
const TL = { p1: 0, p2: 2.2, p3: 3.8, p4: 5.0, p5: 7.6, p6a: 8.8, p6b: 9.7, p7a: 10.6, p7b: 11.9, fin: 13, bote0: .85, bote1: 1.12, bote2: 1.42, agacha: 3.85, despega: 4.25, suelta: 4.55, aterriza: 5.05, lentoA: 5.0, lentoB: 7.42, aro: 7.72, bocina: 7.3, swishFx: 7.74, palomaVuela: 7.95, palomaPosa: 10.95, arrullo: 11.55 };
const mtime = t => t;

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 45% 35% at 82% 8%,rgba(255,252,240,.95),transparent 70%),linear-gradient(180deg,#8fcdf2 0%,#bfe3f7 34%,#e3f3fb 62%,#fff4e3 100%)';
const { BG, Z, MV } = buildStage(FONDO); MV.style.display = 'none'; const MW = document.getElementById('movieW');
{ const l = document.getElementById('lija'); l.style.bottom = 'auto'; l.style.height = '975px'; l.style.opacity = .3; }
window.ESPERAR = window.ESPERAR || []; let peli = null;
/* arriba: la misma tarjeta de ejemplo de las muestras (la idea matemática; abajo nunca se repite) */
/* ===== Zona de arriba · estilo «Pulso vivo» =====
   Modo «Tableta a lápiz» (de Tablet Sketch Explainer, Lemo-Opuscar): sin recuadro, la idea se dibuja sobre el cielo de la zona:
   grafito primero, color después (bloque corrido y sin terminar), un solo coral para lo que importa y mostaza bajo la palabra clave.
   Modo «Ronda de concurso» (de Rhythm Game Show): las opciones caen como tarjetas en el pulso y el veredicto se estampa.
   Todo depende solo de t. */
{
  const st = document.createElement('style');
  st.textContent = "@font-face{font-family:Caveat;src:url(fonts/Caveat.ttf)}@font-face{font-family:Fredoka;src:url(fonts/Fredoka.ttf)}";
  document.head.appendChild(st);
  (window.ESPERAR = window.ESPERAR || []).push(document.fonts.load('600 40px Caveat'), document.fonts.load('700 40px Fredoka'), document.fonts.load('700 40px Poppins'));
}
const PV = (() => {
  const K = 2, CW = 1080, CH = 930;                        // lienzo de la zona (px de pantalla) y resolución ×2
  const GRAF = '#2f2622', LUZ = 'rgba(59,48,43,.38)', CORAL = '#E0563B', MOST = '#F4C247', PIEL = '#F8BE98';
  const cv = h('canvas', { class: 'abs', style: `left:0;top:0;width:${CW}px;height:${CH}px;pointer-events:none` }, Z); cv.width = CW * K; cv.height = CH * K;
  const g = cv.getContext('2d');
  const capa = document.createElement('canvas'); capa.width = cv.width; capa.height = cv.height; const gp = capa.getContext('2d');   // grafito
  const blq = document.createElement('canvas'); blq.width = cv.width; blq.height = cv.height; const gb = blq.getContext('2d');      // bloques de color
  const msk = document.createElement('canvas'); msk.width = cv.width; msk.height = cv.height; const gm = msk.getContext('2d');
  /* grano del papel, fijo al lienzo: se come la presión ligera del lápiz */
  const grano = document.createElement('canvas'); grano.width = cv.width; grano.height = cv.height;
  { const gg = grano.getContext('2d'), im = gg.createImageData(grano.width, grano.height), d = im.data; let a = 9;
    const rnd = () => { a = (a * 1664525 + 1013904223) >>> 0; return a / 4294967296; };
    const W2 = grano.width, H2 = grano.height, mot = new Float32Array((W2 >> 4) * (H2 >> 4) + 64).map(() => rnd());
    for (let y = 0; y < H2; y++) for (let x = 0; x < W2; x++) { const i = (y * W2 + x) * 4, m = mot[(y >> 4) * (W2 >> 4) + (x >> 4)], n = rnd();
      d[i] = d[i + 1] = d[i + 2] = 0; d[i + 3] = 255 * Math.max(0, Math.min(1, 1.32 - n * .78 - m * .22)); }
    gg.putImageData(im, 0, 0); }
  const ruido = (x, s = 1) => Math.sin(x * 1.7 + s) * .5 + Math.sin(x * 4.3 + s * 2.1) * .3 + Math.sin(x * 9.1 + s * 3.7) * .2;
  /* trazo de lápiz: sellos a lo largo de la curva, con presión (entrada y salida) y temblor lento; prog 0..1 */
  function lapiz(c, pts, prog, o = {}) {
    if (prog <= 0) return null; const w = (o.w || 4.2) * K, col = o.col || GRAF, sem = o.sem || 1;
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]) * K);
    const tot = L[L.length - 1], fin = tot * Math.min(1, prog); c.fillStyle = col; let j = 1, tip = null;
    for (let s = 0; s <= fin; s += .55 * K) {
      while (j < pts.length - 1 && L[j] < s) j++;
      const u = (s - L[j - 1]) / Math.max(1e-6, L[j] - L[j - 1]), x = (pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * u) * K, y = (pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * u) * K;
      const nx = -(pts[j][1] - pts[j - 1][1]), ny = pts[j][0] - pts[j - 1][0], nl = Math.hypot(nx, ny) || 1, wob = ruido(s / (40 * K), sem) * 1.1 * K;
      const r = s / tot, pres = Math.min(1, r / .08, (1 - r) / .1 + .25) * (.82 + .18 * ruido(s / (25 * K), sem + 4));
      c.globalAlpha = (o.a || .9) * Math.max(.25, pres); c.beginPath(); c.arc(x + nx / nl * wob, y + ny / nl * wob, Math.max(.6, w * .5 * pres), 0, 7); c.fill(); tip = [x / K, y / K];
    }
    c.globalAlpha = 1; return tip;
  }
  /* bloque de color: la silueta corrida abajo a la derecha, borde rasgado, revelado de ida y vuelta (puede quedar a medias) */
  function bloque(poly, col, prog, o = {}) {
    if (prog <= 0) return; const dx = (o.dx ?? 9) * K, dy = (o.dy ?? 9) * K, amp = (o.amp ?? 3.5) * K;
    gb.clearRect(0, 0, blq.width, blq.height); gb.fillStyle = col; gb.beginPath();
    poly.forEach(([x, y], i) => { const r = ruido(i * .37, 3) * amp; i ? gb.lineTo(x * K + dx + r, y * K + dy - r) : gb.moveTo(x * K + dx + r, y * K + dy); }); gb.closePath(); gb.fill();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; poly.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
    gm.clearRect(0, 0, msk.width, msk.height); gm.strokeStyle = '#000'; gm.lineCap = 'round'; gm.lineWidth = (o.paso || 24) * K * 1.15;
    const paso = o.paso || 24; let rec = 0; gm.beginPath();
    if (o.vertical) { const cols = Math.ceil((x1 - x0 + 20) / paso), total = cols * (y1 - y0 + 30), hasta = total * Math.min(1, prog);
      for (let f = 0; f < cols && rec < hasta; f++) { const x = (x0 - 6 + f * paso + 8) * K, a = f % 2 ? y1 + 15 : y0 - 15, b = f % 2 ? y0 - 15 : y1 + 15, largo = Math.abs(b - a), k = Math.min(1, (hasta - rec) / largo);
        gm.moveTo(x + ruido(f, 2) * 4 * K, a * K); gm.lineTo(x + ruido(f + .5, 2) * 4 * K, (a + (b - a) * k) * K); rec += largo; } }
    else { const filas = Math.ceil((y1 - y0 + 20) / paso), total = filas * (x1 - x0 + 30), hasta = total * Math.min(1, prog);
      for (let f = 0; f < filas && rec < hasta; f++) { const y = (y0 - 6 + f * paso + 8) * K, a = f % 2 ? x1 + 15 : x0 - 15, b = f % 2 ? x0 - 15 : x1 + 15, largo = Math.abs(b - a), k = Math.min(1, (hasta - rec) / largo);
        gm.moveTo(a * K, y + ruido(f, 2) * 4 * K); gm.lineTo((a + (b - a) * k) * K, y + ruido(f + .5, 2) * 4 * K); rec += largo; } }
    gm.stroke(); gb.globalCompositeOperation = 'destination-in'; gb.drawImage(msk, 0, 0); gb.globalCompositeOperation = 'source-over';
    g.globalCompositeOperation = 'multiply'; g.globalAlpha = o.alpha || .92; g.drawImage(blq, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  }
  /* letra a mano que se escribe de izquierda a derecha */
  function mano(c, txt, x, y, size, prog, o = {}) {
    if (prog <= 0) return; c.save(); c.font = `${o.peso || 600} ${size * K}px Caveat`; c.textAlign = o.al || 'left';
    const w = c.measureText(txt).width, x0 = o.al === 'center' ? x * K - w / 2 : o.al === 'right' ? x * K - w : x * K;
    c.beginPath(); c.rect(x0 - 4, (y - size) * K, w * Math.min(1, prog) + 8, size * 1.5 * K); c.clip(); c.fillStyle = o.col || GRAF; c.globalAlpha = o.a || .95;
    c.translate(x * K, y * K); c.rotate(o.rot || 0); c.fillText(txt, 0, 0); c.restore();
  }
  /* lápiz digital que va sobre la marca y se levanta en las pausas */
  function stylus(x, y, ang = -.62, alza = 0) {
    g.save(); g.translate(x * K, (y - alza * 30) * K); g.rotate(ang); g.scale(K, K);
    g.fillStyle = 'rgba(40,30,60,.16)'; g.beginPath(); g.ellipse(18, 22, 9, 130, 0, 0, 7); g.fill();
    g.fillStyle = '#f2f0f6'; g.strokeStyle = '#25214A'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, 0); g.lineTo(-9, -26); g.lineTo(-9, -240); g.quadraticCurveTo(0, -252, 9, -240); g.lineTo(9, -26); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#c9c4d6'; g.fillRect(-9, -40, 18, 10); g.fillStyle = '#25214A'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-3.5, -9); g.lineTo(3.5, -9); g.closePath(); g.fill(); g.restore();
  }
  /* datos de la parábola h(t) = −4,9t² + 6,5t + 2,1 (los del ejemplo, verificados) */
  const hT = t => -4.9 * t * t + 6.5 * t + 2.1, X = t => 190 + t * 440, Y = hh => 860 - hh * 95;
  const tVert = 6.5 / 9.8, tFin = (6.5 + Math.sqrt(6.5 * 6.5 + 4 * 4.9 * 2.1)) / 9.8;
  const disc = Math.sqrt(6.5 * 6.5 - 4 * 4.9 * (3.05 - 2.1)), tSube = (6.5 - disc) / 9.8, tBaja = (6.5 + disc) / 9.8;   // 0,1672 s y 1,1594 s
  console.assert(Math.abs(hT(tSube) - 3.05) < 1e-9 && Math.abs(hT(tBaja) - 3.05) < 1e-9 && Math.abs(tBaja - 1.159) < .001, 'raíces');
  const curva = []; for (let i = 0; i <= 90; i++) { const tt = tFin * i / 90; curva.push([X(tt), Y(Math.max(0, hT(tt)))]); }
  const areaBajo = [[X(0), Y(0)], ...curva, [X(tFin), Y(0)]];
  const P = (a, d) => t => cl((t - a) / d);
  /* tiempos (voz del ejemplo) */
  const T = { form: P(.55, .5), ejes: P(.85, .9), hLbl: P(2.6, .5), tLbl: P(3.3, .5), curva: P(2.6, 4.0), color: P(4.4, 3.2), aro: P(5.2, .45), nota: P(5.6, .4),
    fuera: P(8.6, .35), pellizco: P(9.15, .75), linea: P(9.45, .5), puntos: P(9.75, .3), notas2: P(10.0, .5) };
  /* tarjetas de la ronda (svg), cada una en su tiempo del pulso (≈ 120 lpm: 0,25 s) */
  const OP = [['A', '0,17 s', '#FF7EB3'], ['B', '1,16 s', '#5CC8FF'], ['C', '0,66 s', '#5EDFB0'], ['D', '1,33 s', '#FFD234']];
  const caja = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:930px;pointer-events:none' }, Z);
  caja.innerHTML = `<svg width="1080" height="930" viewBox="0 0 1080 930" style="position:absolute;left:0;top:0;overflow:visible">
    <defs><g id="pvRayos">${[...Array(16)].map((_, i) => { const a = i / 16 * Math.PI * 2, b = a + .12; return `<path d="M0 0 L${Math.cos(a) * 170} ${Math.sin(a) * 170} L${Math.cos(b) * 170} ${Math.sin(b) * 170}Z"/>`; }).join('')}</g></defs>
    ${[0, 1, 2, 3].map(i => `<g id="pvRL${i}" opacity="0"><g id="pvR${i}" fill="${i === 1 ? '#5EDFB0' : '#FFD234'}" stroke="#25214A" stroke-width="4"><use href="#pvRayos"/></g></g>`).join('')}
    ${OP.map(([l, v, c], i) => `<g id="pvC${i}"><g id="pvCi${i}">
      <rect x="-104" y="-58" width="228" height="140" rx="26" fill="#25214A"/>
      <rect x="-114" y="-70" width="228" height="140" rx="26" fill="${c}" stroke="#25214A" stroke-width="7"/>
      <circle cx="-80" cy="-38" r="27" fill="#fff" stroke="#25214A" stroke-width="6"/>
      <text x="-80" y="-27" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="34" fill="#25214A">${l}</text>
      <text x="6" y="30" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="58" fill="#fff" stroke="#25214A" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${v}</text>
      <g id="pvX${i}" opacity="0"><rect x="-114" y="-70" width="228" height="140" rx="26" fill="#fffaf0" opacity=".38"/></g></g></g>`).join('')}
    ${[0, 1, 2, 3].map(i => { const ok = i === 1, txt = ok ? '¡CORRECTA!' : '¡DESCARTADA!';
      return `<g id="pvS${i}" opacity="0">
      <text x="7" y="20" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${ok ? 64 : 56}" fill="#25214A">${txt}</text>
      <text x="0" y="12" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${ok ? 64 : 56}" fill="${ok ? '#FFD234' : '#FF5A5F'}" stroke="#25214A" stroke-width="10" paint-order="stroke" stroke-linejoin="round">${txt}</text></g>`; }).join('')}
    <g id="pvTimer" opacity="0"><rect x="270" y="878" width="720" height="26" rx="13" fill="#fffaf0" stroke="#25214A" stroke-width="5"/><rect id="pvTimerB" x="274" y="882" width="712" height="18" rx="9" fill="#FF5A5F"/></g>
  </svg>`;
  const $ = id => caja.querySelector('#' + id), cx = i => 168 + i * 248, cy = 768;
  const backE = p => { const s = 1.9; p = cl(p); return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
  const tt = strip(Z, 'La parábola del tiro', 540, 104, 54, 'gold'); pc(tt, .3, 8.7);
  /* tira de la pregunta (estilo de siempre) */
  const q = strip(Z, '¿En qué instante baja a 3,05 m?', 540, 232, 54, 'red'); fit(q._e, 1000, 54); pc(q, 8.9, 99);
  function dibujar(t) {
    g.clearRect(0, 0, cv.width, cv.height); gp.clearRect(0, 0, capa.width, capa.height);
    /* pellizco: la hoja se aleja y se acomoda arriba para dejar sitio a la ronda (gesto con inercia) */
    const pz = T.pellizco(t), e = 1 - Math.pow(1 - pz, 3), esc = lp(1, .62, e), ox = lp(0, 540 - 550 * .62, e), oy = lp(0, 345 - 420 * .62, e);
    const giro = lp(-.012, 0, e) + Math.sin(t * .4) * .002;
    g.setTransform(esc, 0, 0, esc, ox * K, oy * K); g.rotate(giro); gp.setTransform(esc, 0, 0, esc, ox * K, oy * K); gp.rotate(giro);
    const sale = 1 - T.fuera(t);
    /* fórmula: Poppins (rigor y lectura), mostaza bajo h(t) y aro coral sobre −4,9t² */
    if (sale > 0) {
      const partes = [['h', '#2f6f8a'], ['(', GRAF], ['t', '#C8102E'], [')', GRAF], [' = ', GRAF], ['−4,9', GRAF], ['t', '#C8102E'], ['²', GRAF], [' + 6,5', GRAF], ['t', '#C8102E'], [' + 2,1', GRAF]];
      g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.font = `700 ${74 * K}px Poppins`; let wTot = 0; const ws = partes.map(([s]) => { const w = g.measureText(s).width; wTot += w; return w; }); g.restore();
      let x = 540 - wTot / K / 2; const yb = 322, pos = []; partes.forEach(([s], i) => { pos.push(x); x += ws[i] / K; });
      bloque([[pos[0] - 12, yb - 62], [pos[4] + 6, yb - 66], [pos[4] + 4, yb + 14], [pos[0] - 10, yb + 12]], MOST, T.form(t) * 1.6 - .3, { paso: 18, alpha: .85 * sale });
      g.save(); g.globalAlpha = sale * cl(T.form(t) * 3); g.font = `700 ${74 * K}px Poppins`; g.textBaseline = 'alphabetic';
      partes.forEach(([s, c], i) => { g.fillStyle = c; g.fillText(s, pos[i] * K, (yb + (1 - backE(T.form(t))) * 26) * K); }); g.restore();
      const ax = (pos[5] + pos[8]) / 2, ay = yb - 26, rx = (pos[8] - pos[5]) / 2 + 14, ry = 52, aro = []; for (let i = 0; i <= 60; i++) { const u = -.5 + i / 60 * Math.PI * 2.15; aro.push([ax + Math.cos(u) * rx * (1 + .04 * Math.sin(u * 3)), ay + Math.sin(u) * ry]); }
      gp.globalAlpha = sale; lapiz(gp, aro, T.aro(t), { col: CORAL, w: 5.2, sem: 7 }); gp.globalAlpha = 1;
      lapiz(gp, [[ax + rx * .55, ay + ry + 4], [ax + rx * .9, ay + ry + 40], [ax + rx * 1.1, ay + ry + 48]], T.nota(t) * 1.5 * sale, { col: CORAL, w: 3.6, sem: 9 });
      mano(gp, '¡esto la curva!', ax + rx * 1.1 + 12, ay + ry + 62, 46, cl(T.nota(t) * 1.4 - .3) * sale, { col: CORAL, rot: -.05, peso: 700 });
    }
    /* ejes, marcas y letreros a mano */
    const puntaEje = lapiz(gp, [[X(0), Y(0)], [X(1.72), Y(0)]], T.ejes(t), { w: 3.6, sem: 2 }); lapiz(gp, [[X(0), Y(0)], [X(0), Y(4.55)]], T.ejes(t) * 1.1 - .1, { w: 3.6, sem: 3 });
    [[X(1.72) - 16, Y(0) - 9, X(1.72), Y(0), X(1.72) - 16, Y(0) + 9], [X(0) - 9, Y(4.55) + 16, X(0), Y(4.55), X(0) + 9, Y(4.55) + 16]].forEach(([a, b, c, d, e2, f]) => lapiz(gp, [[a, b], [c, d], [e2, f]], T.ejes(t) * 2 - 1, { w: 3.4 }));
    [.5, 1, 1.5].forEach((v, i) => { lapiz(gp, [[X(v), Y(0) - 8], [X(v), Y(0) + 8]], P(1.9 + i * .12, .15)(t), { w: 2.6, col: LUZ }); mano(gp, String(v).replace('.', ','), X(v), Y(0) + 46, 38, P(2.0 + i * .12, .25)(t), { al: 'center', col: '#6d5f57' }); });
    [1, 2, 3, 4].forEach((v, i) => { lapiz(gp, [[X(0) - 8, Y(v)], [X(0) + 8, Y(v)]], P(2.2 + i * .1, .15)(t), { w: 2.6, col: LUZ }); mano(gp, String(v), X(0) - 22, Y(v) + 12, 38, P(2.3 + i * .1, .2)(t), { al: 'right', col: '#6d5f57' }); });
    mano(gp, 't (s)', X(1.72) - 6, Y(0) - 22, 42, T.tLbl(t), { al: 'right' }); mano(gp, 'tiempo', X(1.72) - 6, Y(0) - 62, 34, T.tLbl(t), { al: 'right', col: '#6d5f57' });
    mano(gp, 'h (m)', X(0) + 18, Y(4.55) + 12, 42, T.hLbl(t)); mano(gp, 'altura del balón', X(0) + 18, Y(4.55) + 50, 34, T.hLbl(t), { col: '#6d5f57' });
    /* línea de construcción en el vértice (se queda: el dibujo sigue «en proceso») */
    lapiz(gp, [[X(tVert), Y(0)], [X(tVert), Y(hT(tVert))]], T.curva(t) * 2.2 - 1.1, { w: 2.4, col: LUZ, a: .7 });
    /* la parábola: grafito primero; el color durazno entra después, corrido y sin terminar */
    bloque(areaBajo, PIEL, Math.min(T.curva(t) * 1.04 - .06, T.color(t) * .97 + .2) * (T.color(t) > 0 ? 1 : 0), { paso: 26, vertical: true });
    const punta = lapiz(gp, curva, T.curva(t), { w: 5.6, sem: 5, a: .95 });
    /* la altura del aro y los dos cortes (ronda) */
    const yA = Y(3.05);
    for (let k = 0; k < 18; k++) lapiz(gp, [[X(0) + k * 42, yA], [X(0) + k * 42 + 24, yA]], T.linea(t) * 18 - k, { w: 3.4, col: CORAL, sem: k });
    mano(gp, 'aro: 3,05 m', X(1.72) + 4, yA - 16, 58, T.linea(t), { col: CORAL, al: 'right' });
    const PTS = [[tSube, 3.05, 'sube ↑', 15.0, 'arriba'], [tVert, hT(tVert), 'cima: 4,26 m', 16.45, 'arriba'], [13 / 9.8, 2.1, '2,1 m', 17.9, 'derecha'], [tBaja, 3.05, 'baja ↓', 19.3, 'abajo']];
    console.assert(Math.abs(hT(13 / 9.8) - 2.1) < 1e-9 && Math.abs(hT(tVert) - 4.2556) < 1e-3, 'puntos');
    PTS.forEach(([tt, hh, txt, a, lado], i) => { const k = backE(cl((t - a) / .3)); if (k <= .01) return; const ok = i === 3;
      gp.save(); gp.fillStyle = ok ? '#2BB673' : CORAL; gp.beginPath(); gp.arc(X(tt) * K, Y(hh) * K, 14 * k * K, 0, 7); gp.fill(); gp.lineWidth = 4 * K; gp.strokeStyle = '#25214A'; gp.stroke(); gp.restore();
      const [lx, ly, al] = lado === 'arriba' ? [X(tt) - (i === 0 ? 30 : 0), Y(hh) - 32, 'center'] : lado === 'derecha' ? [X(tt) + 26, Y(hh) + 14, 'left'] : [X(tt) - 24, Y(hh) + 64, 'right'];
      mano(gp, txt, lx, ly, 60, cl((t - a - .1) / .3), { col: ok ? '#1f8a5b' : CORAL, al, peso: 700 }); });
    /* el grano del papel se come la presión ligera; luego el grafito va encima del color */
    gp.save(); gp.setTransform(1, 0, 0, 1, 0, 0); gp.globalCompositeOperation = 'destination-in'; gp.drawImage(grano, 0, 0); gp.restore(); gp.globalCompositeOperation = 'source-over';
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(capa, 0, 0); g.restore();
    /* lápiz digital sobre la marca que se está haciendo; se va en las pausas */
    if (punta && T.curva(t) > 0 && T.curva(t) < 1) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); stylus(ox + punta[0] * esc, oy + punta[1] * esc); g.restore(); }
    else if (puntaEje && T.ejes(t) < 1) { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); stylus(ox + puntaEje[0] * esc, oy + puntaEje[1] * esc); g.restore(); }
    else if (T.aro(t) > 0 && T.aro(t) < 1) { /* nada: el aro coral se dibuja sin lápiz encima para no tapar la fórmula */ }
    g.setTransform(1, 0, 0, 1, 0, 0);
    /* ronda: las tarjetas caen en el pulso con rebote y el veredicto se estampa en A */
    OP.forEach((_, i) => { const a = 10.0 + i * .25, p = cl((t - a) / .32), y0 = cy - 420 * (1 - Math.min(1, p * p)) , sq = t > a + .32 ? Math.exp(-(t - a - .32) * 9) * Math.sin((t - a - .32) * 30) * .08 : 0;
      $('pvC' + i).setAttribute('transform', `translate(${cx(i)} ${y0})`); $('pvC' + i).setAttribute('opacity', p > 0 ? 1 : 0);
      const hop = 13.2 + i * .5, hk = t > hop && t < hop + .5 ? Math.sin((t - hop) / .5 * Math.PI) : 0;
      if (!(i === 1 && t > 19.3)) $('pvCi' + i).setAttribute('transform', `translate(0 ${-26 * hk}) scale(${1 + sq + .05 * hk} ${1 - sq + .05 * hk})`); });
    /* veredictos en orden de descarte: A, C, D y al final la correcta B */
    const VER = [[0, 15.0, 'todavía sube'], [2, 16.45, 'está en la cima'], [3, 17.9, 'volvió a 2,1 m'], [1, 19.3, 'baja y cruza el aro']];
    VER.forEach(([i, a, nota], j) => { const ps = cl((t - a) / .28), ks = backE(ps), ok = i === 1, rot = [-9, 7, -7, 8][i];
      $('pvS' + i).setAttribute('opacity', ps > 0 ? 1 : 0); $('pvS' + i).setAttribute('transform', `translate(${cx(i) + (i === 3 ? -10 : 18)} ${cy - 98}) rotate(${rot}) scale(${(.3 + .7 * ks) * (ok ? .62 : .5)})`);
      $('pvRL' + i).setAttribute('opacity', (ps > 0 ? .9 : 0) * Math.max(0, 1 - (t - a - .2) / (ok ? 1.2 : .45))); $('pvRL' + i).setAttribute('transform', `translate(${cx(i) + (i === 3 ? -10 : 18)} ${cy - 98}) scale(${(ok ? .62 : .5) * 1.25})`);
      $('pvR' + i).setAttribute('transform', `rotate(${(t - a) * 40}) scale(${.6 + .5 * cl((t - a) / .4)})`);
      if (!ok) $('pvX' + i).setAttribute('opacity', cl((t - a) / .2));
      mano(g, nota, cx(i), cy + 112, 34, cl((t - a - .15) / .3), { col: ok ? '#1f8a5b' : CORAL, peso: 700, al: 'center' }); });
    /* la correcta crece un poco y respira en el pulso */
    { const k = cl((t - 19.3) / .3); if (k > 0) { const r = 1 + .08 * backE(k) + .025 * Math.max(0, Math.sin((t - 19.3) * Math.PI * 4)); $('pvCi1').setAttribute('transform', `scale(${r})`); } }
    /* «piensa…»: barra de tiempo en el pulso mientras la paloma hace de las suyas */
    { const a0 = 11.0, a1 = 13.0, on = t > a0 - .2 && t < a1 + .25, k = cl((t - a0) / (a1 - a0)); $('pvTimer').setAttribute('opacity', on ? Math.min(cl((t - a0 + .2) / .2), cl((a1 + .25 - t) / .25)) : 0);
      $('pvTimerB').setAttribute('width', (712 * (1 - k)).toFixed(1)); mano(g, 'piensa…', 96, 906, 46, on ? cl((t - a0) / .4) * cl((a1 + .25 - t) / .25) : 0, { col: '#25214A', peso: 700 }); }
  }
  CUSTOM.push(dibujar);
  return { tSube, tBaja };
})();

/* Modo «Maqueta viva» (de Memphis Diorama): gancho (0–2,2 s) y cierre (13–22,8 s), a sangre bajo la franja del español.
   La maqueta se programa con su propio motor (three.js, color plano, contorno índigo, sombras moradas con trama) y entra aquí cuadro a cuadro. */
{ const im = new Image(); im.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:945px;z-index:4;pointer-events:none'; MW.appendChild(im);
  const fl = document.createElement('div'); fl.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:945px;z-index:5;background:#fffcf0;opacity:0;pointer-events:none'; MW.appendChild(fl);
  let ult = -1; im.src = 'dio/d_00000.jpg'; (window.ESPERAR = window.ESPERAR || []).push(im.decode().catch(() => {}));
  CUSTOM.push(t => { const on = t < 2.2 || t >= 13.0; im.style.display = on ? '' : 'none';
    if (on) { let i = Math.round(t * 30); i = t < 2.2 ? Math.min(70, i) : Math.max(385, Math.min(690, i)); if (i !== ult) { ult = i; im.src = 'dio/d_' + String(i).padStart(5, '0') + '.jpg'; window.DIO_PROMISE = im.decode().catch(() => {}); } }
    const f = Math.max(0, 1 - Math.abs(t - 2.2) / .13, 1 - Math.abs(t - 13.0) / .13); fl.style.opacity = (f * .9).toFixed(3); }); }

buildSubs(SENTS, EN, { from: .001 }); buildHeader('Funciones polinómicas: cuadráticas, cúbicas y exponenciales', 0);
const PI = Math.PI, INK = '#1d1020', CRE = '#fffaf0';
const CFG = { ext: ['C'], montes: .45, valle: ['#e4ecef', .35], umbral: .93, bloom: .2, far: 1400, luces: {
  dia: { cielo: ATM.cielo, sol: ['#fff0d8', 3.4, [9, 12, 14]], hemi: ['#dbe8f4', '#8a7464', 1.3], niebla: ['#d8eef9', .0022], relleno: .95, env: .7 } } };

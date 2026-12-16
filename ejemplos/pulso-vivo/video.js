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
/* ============================== película 3D ============================== */
/* pel.js · armazón de la película 3D (Reto 6): se inserta en la marca //@PEL. Antes deben existir ATM, MW, CFG = { luces, umbral, bloom, far } e INK, CRE */
const armado = (async () => {
  await P3D.fuentes();
  const P = P3D.crearPelicula(MW, { atm: ATM, fov: 36 }), THREE = P.THREE, sc = P.sc, STD = P3D.STD, V3 = (x, y, z) => new THREE.Vector3(x, y, z), rnd = P3D.azar(83), C = c => new THREE.Color(c), PI = Math.PI;
  P.cam.far = CFG.far || 900; P.comp.passes.forEach(q => { if (q.threshold !== undefined) { q.threshold = CFG.umbral ?? .94; q.strength = CFG.bloom ?? .16; } });
  const act0 = P.actualizar; P.actualizar = t => { act0(t); P.lejos.position.set(P.cam.position.x, -1, P.cam.position.z); P.lejos.scale.setScalar(2.4); }; P.lejos.children.forEach(o => { if (o.geometry && o.geometry.type === 'ShapeGeometry') o.scale.y = CFG.montes ?? .55; if (CFG.valle && o.geometry && o.geometry.type === 'PlaneGeometry') { o.material.color.set(CFG.valle[0]); o.material.opacity = CFG.valle[1]; } });
  const LUZ = P3D.crearLuz(P, CFG.luces);
  const G = (x, z = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); sc.add(g); return g; };
  const en = (pa, geo, mat, x, y, z, o = {}) => { const m = new THREE.Mesh(geo, mat.isMaterial || Array.isArray(mat) ? mat : STD(mat, o.m)); m.position.set(x, y, z); m.castShadow = o.s !== false; m.receiveShadow = true; pa.add(m); return m; }, B = (a, b, c) => new THREE.BoxGeometry(a, b, c), Cy = (a, b, c, n = 20) => new THREE.CylinderGeometry(a, b, c, n);
  const TXT = (g, t, x, y, px, col, mw, al = 'center') => { g.fillStyle = col; g.font = `700 ${px}px Poppins`; g.textAlign = al; g.textBaseline = 'middle'; g.fillText(t, x, y, mw); };
  const cartel = (pa, w, hh, x, y, z, fn, col = INK, em = .2, px = 1024) => { const p = P3D.pantalla(px, Math.round(px * hh / w)); p.dib('x', fn); const r = STD(col, { roughness: .5 }), m = en(pa, B(w, hh, Math.min(.3, w * .03)), [r, r, r, r, STD('#ffffff', { map: p.tex, emissive: '#ffffff', emissiveMap: p.tex, emissiveIntensity: em, roughness: .6 }), r], x, y, z); m.pan = p; return m; };
  const letra = (tx, f, c, b) => (g, w, hh) => { g.fillStyle = f; g.fillRect(0, 0, w, hh); if (b) { g.strokeStyle = b; g.lineWidth = hh * .05; g.strokeRect(hh * .06, hh * .06, w - hh * .12, hh * .88); } TXT(g, tx, w / 2, hh * .54, hh * .56, c, w - hh * .4); };
  const pill = (g, w, hh, f, tx, px, col = CRE) => { g.clearRect(0, 0, w, hh); g.fillStyle = f; g.beginPath(); g.roundRect(6, 6, w - 12, hh - 12, hh * .3); g.fill(); TXT(g, tx, w / 2, hh / 2 + 6, px, col, w - hh * .4); };
  const etiq = (w, hh) => { const p = P3D.pantalla(1024, Math.round(1024 * hh / w)), m = new THREE.Sprite(new THREE.SpriteMaterial({ map: p.tex, transparent: true, fog: false, toneMapped: false, color: '#e6e6e6', depthTest: false })); m.renderOrder = 9; sc.add(m); m.visible = false; return { m, pon(tx, x, y, z, f, k = 1, e = 1) { p.dib(tx + f, (g, a, b) => pill(g, a, b, f, tx, b * .6 * Math.min(1, 2.4 * a / b / tx.length))); m.visible = k > 0; m.position.set(x, y, z); const s = spring(cl(k) * 1.2, 13, .5) * e; m.scale.set(w * s, hh * s, 1); } }; };
  const une = L => { const q = L.map(g => g.index ? g.toNonIndexed() : g), n = q.reduce((a, g) => a + g.attributes.position.count, 0), o = new THREE.BufferGeometry(); [['position', 3], ['normal', 3], ['uv', 2]].forEach(([k, s]) => { const a = new Float32Array(n * s); let i = 0; q.forEach(g => { a.set(g.attributes[k].array, i); i += g.attributes[k].array.length; }); o.setAttribute(k, new THREE.BufferAttribute(a, s)); }); return o; };
  const mv = (g, x, y, z, rx = 0, rz = 0) => { if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return g; };
  const pool = (geo, mat, n) => { const m = new THREE.InstancedMesh(geo, mat, n), o = new THREE.Object3D(), c = new THREE.Color(); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; for (let i = 0; i < n; i++) m.setColorAt(i, c.set('#ffffff')); sc.add(m); let k = 0;
    return { m, ini() { k = 0; }, pon(x, y, z, s = 1, r = [0, 0, 0], col = '#ffffff') { if (k >= n) return; o.position.set(x, y, z); o.rotation.set(...r); if (Array.isArray(s)) o.scale.set(...s); else o.scale.setScalar(s); o.updateMatrix(); m.setMatrixAt(k, o.matrix); m.setColorAt(k, c.set(col)); k++; }, fin() { m.count = k; m.visible = k > 0; m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }; };
  /* piezas y atajos */
  const sb = (t, t0, d = .45) => spring(cl((t - t0) / d) * 1.2, 13, .5), EnT = (t, a, b) => t >= a && t < b, K1 = (t, a, d = .45) => (t - a) / d;
  const barra = (pa, p, q, r, mat, n = 12) => { const a = V3(...p), d = V3(...q).sub(a), m = en(pa, Cy(r, r, d.length(), n), mat, 0, 0, 0); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  const luz = (pa, col, i, d, x, y, z) => { const l = new THREE.PointLight(col, i, d, 1.7); l.position.set(x, y, z); pa.add(l); return l; };
  const lien = (w, hh, fn, rx = 1, ry = 1) => { const p = P3D.pantalla(w, hh); p.dib('x', fn); p.tex.wrapS = p.tex.wrapT = THREE.RepeatWrapping; p.tex.repeat.set(rx, ry); return p.tex; };
  /* madera con vetas (a lo largo de x), tablas de piso, baldosa, ladrillo */
  const tMadera = (c = '#c58a4e', o = '#7a4a24', sem = 3, rx = 1, ry = 1, tablas = 0) => lien(512, 512, g => { const r = P3D.azar(sem); g.fillStyle = c; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 150; i++) { const y = r() * 512, a = 3 + r() * 9; g.strokeStyle = o; g.globalAlpha = .05 + r() * .16; g.lineWidth = .8 + r() * 2.6; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x * .0123 + i) * a * Math.sin(x / 512 * PI)); g.stroke(); } g.globalAlpha = 1; if (tablas) for (let i = 0; i < tablas; i++) { g.fillStyle = `rgba(${i % 2 ? '255,230,190' : '50,25,10'},.09)`; g.fillRect(0, i * 512 / tablas, 512, 512 / tablas); g.fillStyle = 'rgba(30,14,6,.6)'; g.fillRect(0, i * 512 / tablas, 512, 4); g.fillRect((i * 197) % 512, i * 512 / tablas, 4, 512 / tablas); } }, rx, ry);
  const tBaldosa = (c1, c2, j, n = 4, rx = 1, ry = 1) => lien(512, 512, g => { const r = P3D.azar(7), q = 512 / n; for (let i = 0; i < n; i++) for (let k = 0; k < n; k++) { g.fillStyle = (i + k) % 2 ? c1 : c2; g.fillRect(i * q, k * q, q, q); g.fillStyle = `rgba(0,0,0,${r() * .07})`; g.fillRect(i * q, k * q, q, q); } g.strokeStyle = j; g.lineWidth = 5; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * q, 0); g.lineTo(i * q, 512); g.moveTo(0, i * q); g.lineTo(512, i * q); g.stroke(); } }, rx, ry);
  const suelo = (pa, w, d, mat, x = 0, z = 0, y = 0) => { const m = en(pa, new THREE.PlaneGeometry(w, d), mat, x, y, z, { s: false }); m.rotation.x = -PI / 2; return m; };
  /* polígono extruido con colores por cara (1 = color de la instancia) */
  const tinte = (g, k) => { const c = new Float32Array(g.attributes.position.count * 3); if (typeof k === 'function') { const n = g.attributes.normal, p = g.attributes.position; for (let i = 0; i < n.count; i++) { const v = k(n.getX(i), n.getY(i), n.getZ(i), p.getX(i), p.getY(i), p.getZ(i)); Array.isArray(v) ? c.set(v, i * 3) : c.fill(v, i * 3, i * 3 + 3); } } else Array.isArray(k) ? c.forEach((_, i) => c[i] = k[i % 3]) : c.fill(k); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; };
  const uneC = L => { const q = L.map(g => g.index ? g.toNonIndexed() : g), n = q.reduce((a, g) => a + g.attributes.position.count, 0), o = new THREE.BufferGeometry(); [['position', 3], ['normal', 3], ['color', 3]].forEach(([k, s]) => { const a = new Float32Array(n * s); let i = 0; q.forEach(g => { a.set(g.attributes[k].array, i); i += g.attributes[k].array.length; }); o.setAttribute(k, new THREE.BufferAttribute(a, s)); }); return o; };
  const bx = (a, b, c, x, y, z, k = 1, rx = 0, ry = 0, rz = 0) => { const g = B(a, b, c); if (rx) g.rotateX(rx); if (ry) g.rotateY(ry); if (rz) g.rotateZ(rz); g.translate(x, y, z); return tinte(g, k); }, cy = (r1, r2, h1, x, y, z, k = 1, rx = 0, rz = 0, n = 20) => { const g = Cy(r1, r2, h1, n); if (rx) g.rotateX(rx); if (rz) g.rotateZ(rz); g.translate(x, y, z); return tinte(g, k); }, es = (r, x, y, z, k = 1, s = [1, 1, 1]) => { const g = new THREE.SphereGeometry(r, 18, 13); g.scale(...s); g.translate(x, y, z); return tinte(g, k); };
  const VC = (o = {}) => STD('#ffffff', Object.assign({ vertexColors: true, roughness: .55 }, o));
  /* actores: pon(per, x, z, ry, y, escala) en coordenadas del set actual; W(x, y, z) punto del mundo */
  const O = {}, SETS = {}, FO = {}, nuevoSet = (n, x) => { O[n] = x; return SETS[n] = G(x); };
  const W = (x, y, z) => V3(O[FO.set] + x, y, z), pon = (per, x, z, ry, y = 0, e = 1) => { per.raiz.visible = true; per.raiz.scale.setScalar(e * (per._e0 || 1)); per.raiz.position.set(O[FO.set] + x, y, z); per.raiz.rotation.set(0, ry, 0); }, cab = (p, x = 0, y = 0, z = 0) => P3D.huesoEn(p, 'Head').add(V3(x, y, z)), man = (per, l, p, k = 1, d) => { P3D.mano(per, l === 'D' ? 'Right' : 'Left', p, k); if (d) P3D.dedos(per, l === 'D' ? 'Right' : 'Left', d); };
  /* etiquetas: ET(i) saca la i-ésima; EP(i, texto, x, y, z, color, k, escala) en coordenadas del set */
  const EL = [[4.4, 1], [4.4, 1], [2.6, .8], [2.6, .8], [2.6, .8], [2.6, .8], [6.4, .95], [1.5, .8], [1.5, .8], [1.5, .8], [1.5, .8]].map(a => etiq(...a)), EP = (i, tx, x, y, z, f, k = 1, e = 1) => EL[i].pon(tx, O[FO.set] + x, y, z, f, k, e);
  /* planos: [t0, set, luz, posA, miraA, fovA, posB, miraB, fovB, { m, cara, near, t1 }] · coordenadas del set */
  let PLANOS = []; const PL = P.plano; function camara(t) { let i = 0; while (i < PLANOS.length - 1 && t >= PLANOS[i + 1][0]) i++; const [t0, set, l, pA, mA, fA, pB, mB, fB, o = {}] = PLANOS[i], t1 = o.t1 ?? (PLANOS[i + 1] ? PLANOS[i + 1][0] : VIDEO.dur + 1), q = (p, m, f) => ({ pos: [O[set] + p[0], p[1], p[2]], mira: [O[set] + m[0], m[1], m[2]], fov: f }), u0 = o.desde ?? t0; Object.assign(FO, { set, l, x: O[set] + (o.x ?? mA[0]), z: o.z ?? 0, mz: mA[2], m: o.m ?? 9, cara: o.cara ?? .65, near: o.near ?? .1, i }); PL(q(pA, mA, fA), q(pB || pA, mB || mA, fB || fA), U(u0, t1, t) * .45 + cl((t - u0) / (t1 - u0)) * .55); }
  const ACT = [], POOLS = [], ESCENA = {}; let mezclaLuz = null;
  const dibujar = tv => { const t = mtime(tv); ACT.forEach(p => p.raiz.visible = false); EL.forEach(e => e.m.visible = false); POOLS.forEach(p => p.ini()); camara(t); for (const k in SETS) SETS[k].visible = k === FO.set; if (ESCENA[FO.set]) ESCENA[FO.set](t); POOLS.forEach(p => p.fin()); P.lejos.visible = (CFG.ext || ['X']).includes(FO.set); LUZ.mezcla(mezclaLuz ? mezclaLuz(t) : { [FO.l]: 1 }, FO.x, FO.z, FO.m); P.caraI = FO.cara; P.cam.near = FO.near; P.cam.updateProjectionMatrix(); P.enMano(t, FO.mano ?? .7); P.render(t); return tv; };
  /* pel2.js · más piezas comunes de la película (Reto 7): se inserta en la marca //@PEL2, justo después de //@PEL */
  const rep = (tex, a, b) => { const t = tex.clone(); t.repeat.set(a, b); t.needsUpdate = true; return t; };
  /* instancias fijas: L = [[x, y, z, escala | [sx, sy, sz], ry, color, rx, rz], …] */
  const fijo = (pa, geo, mat, L, sombra = true) => { const m = new THREE.InstancedMesh(geo, mat, L.length), o = new THREE.Object3D(); L.forEach(([x, y, z, sx, ry = 0, c = '#ffffff', rx = 0, rz = 0], i) => { o.position.set(x, y, z); o.rotation.set(rx, ry, rz); Array.isArray(sx) ? o.scale.set(...sx) : o.scale.setScalar(sx); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, C(c)); }); m.castShadow = sombra; m.receiveShadow = true; m.frustumCulled = false; pa.add(m); return m; };
  const txSu = (c, sem, n = 4200, o = '20,24,30', l = '255,255,245') => lien(512, 512, g => { const r = P3D.azar(sem); g.fillStyle = c; g.fillRect(0, 0, 512, 512); for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${r() < .5 ? o : l},${r() * .13})`; g.fillRect(r() * 512, r() * 512, 2 + r() * 3, 2 + r() * 3); } });
  const cap = (p, q, r1, r2, k = 1, n = 12) => { const a = V3(...p), d = V3(...q).sub(a), g = Cy(r2, r1, d.length(), n); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.clone().normalize())); g.translate(a.x + d.x / 2, a.y + d.y / 2, a.z + d.z / 2); return tinte(g, k); };
  const fre = p => P3D.frenteDe(p), der = p => P3D.derechaDe(p), mh = (p, l) => P3D.huesoEn(p, l === 'D' ? 'RightHand' : 'LeftHand'), junto = (p, f, d, y) => cab(p).addScaledVector(fre(p), f).addScaledVector(der(p), d).add(V3(0, y, 0));
  const pieza = (col, o) => STD(col, Object.assign({ roughness: .55 }, o));
  /* terreno dentro de un set, sin proyectar sombra (más barato): terr(grupo, opciones de P3D.terreno) */
  const terr = (pa, o) => { const n0 = sc.children.length; P3D.terreno(P, o); sc.children.slice(n0).forEach(q => { sc.remove(q); pa.add(q); q.castShadow = false; }); };
  const mete = (pa, fn) => { const n0 = sc.children.length, r = fn(); sc.children.slice(n0).forEach(q => { sc.remove(q); pa.add(q); }); return r; };
  /* gente del fondo: GEN.pon(x, y, z, escala, [rx, ry, rz], color de camisa, tono de piel) */
  const gente = n => { const s0 = [.6, .36, .23], p0 = [.07, .045, .035], g1 = uneC([cy(.165, .195, .5, 0, 1.13, 0, 1), es(.165, 0, 1.37, 0, 1, [1.18, .55, .82]), es(.195, 0, .9, 0, 1, [1, .35, .85]), ...[-1, 1].flatMap(q => [cap([q * .18, 1.4, 0], [q * .255, 1.15, .02], .066, .06, 1), es(.066, q * .18, 1.4, 0, 1)])]), g2 = uneC([es(.112, 0, 1.62, 0, s0, [.88, 1.14, .98]), cy(.047, .05, .16, 0, 1.47, 0, s0), es(.119, 0, 1.672, -.026, p0, [.94, .86, .96]), es(.1, 0, 1.6, -.05, p0, [.96, .9, .72]), ...[-1, 1].flatMap(q => [es(.013, q * .042, 1.632, .098, [.02, .015, .015]), es(.022, q * .1, 1.612, .0, s0, [.5, 1, .8]), bx(.034, .007, .006, q * .042, 1.664, .102, p0), cap([q * .255, 1.17, .02], [q * .25, .93, .1], .043, .033, s0), es(.04, q * .25, .9, .11, s0, [.8, 1.2, .9]), cap([q * .09, .93, 0], [q * .1, .54, 0], .108, .088, [.12, .16, .26]), cap([q * .1, .56, 0], [q * .1, .07, 0], .07, .055, [.12, .16, .26]), bx(.1, .07, .25, q * .1, .035, .045, [.1, .1, .12])]), es(.017, 0, 1.607, .112, s0), bx(.045, .009, .006, 0, 1.568, .098, [.36, .1, .09])]), A = pool(g1, VC({ roughness: .9 }), n), D = pool(g2, VC({ roughness: .8 }), n); POOLS.push(A, D); return { pon(x, y, z, e = 1, r = [0, 0, 0], c = '#4f9a6a', k = '#ffffff') { A.pon(x, y, z, e, r, c); D.pon(x, y, z, e, r, k); } }; };
  /* reloj de manecillas sin números: const H = relojC(grupo, x, y, z, radio, color del aro); H.hora(minutos); H.g */
  const relojC = (pa, x, y, z, r, aro = '#8a3a1c') => { const p = P3D.pantalla(256, 256), g0 = new THREE.Group(); g0.position.set(x, y, z); pa.add(g0); const a = en(g0, Cy(r * 1.14, r * 1.14, .07, 36), STD(aro), 0, 0, 0); a.rotation.x = PI / 2; en(g0, new THREE.CircleGeometry(r, 40), STD('#e8e4d8', { map: p.tex, roughness: .6 }), 0, 0, .04, { s: false }); return { g: g0, hora: m => p.dib('h' + Math.round(m * 4), g => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, 256, 256); g.translate(128, 128); for (let k = 0; k < 12; k++) { const q = k / 12 * 2 * PI; g.strokeStyle = INK; g.lineWidth = k % 3 ? 5 : 11; g.beginPath(); g.moveTo(Math.sin(q) * 96, -Math.cos(q) * 96); g.lineTo(Math.sin(q) * 114, -Math.cos(q) * 114); g.stroke(); } const ma = (q, L, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(q) * L, -Math.cos(q) * L); g.stroke(); }; ma((m / 60 / 12) * 2 * PI, 58, 15, INK); ma(m / 60 * 2 * PI, 92, 9, '#c8102e'); g.fillStyle = INK; g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); }) }; };
  const tramosV = (K, t) => { let i = 0; while (i < K.length - 2 && t > K[i + 1][0]) i++; return lp(K[i][1], K[i + 1][1], cl((t - K[i][0]) / (K[i + 1][0] - K[i][0]))); };   // [[t, valor], …] lineal
  /* corredores(n): gente que corre, camina, salta o alza los brazos, en instancias con piernas y brazos articulados.
     K.pon(x, y, z, ry, e, { m: 'corre'|'camina'|'quieto'|'festeja'|'mano'|'aire'|'alza'|'lleva', f: fase en radianes }, camisa, piel, medalla) · medalla: color o null */
  const corredores = n => { const sk = [.62, .38, .25], pe = [.07, .045, .035], sh = [.13, .17, .3], e6 = (r, x, y, z, k, s = [1, 1, 1]) => { const g = new THREE.SphereGeometry(r, 12, 9); g.scale(...s); g.translate(x, y, z); return tinte(g, k); }, G = { tor: uneC([cy(.165, .15, .4, 0, .26, 0, 1, 0, 0, 16), e6(.165, 0, .46, 0, 1, [1.15, .6, .8]), e6(.155, 0, .06, 0, sh, [1.05, .75, .9]), bx(.17, .13, .012, 0, .26, .158, [1, 1, 1])]), cab: uneC([e6(.112, 0, .7, 0, sk, [.88, 1.14, .98]), cy(.046, .05, .16, 0, .55, 0, sk, 0, 0, 10), e6(.119, 0, .752, -.026, pe, [.94, .86, .96]), e6(.1, 0, .68, -.05, pe, [.96, .9, .72]), ...[-1, 1].flatMap(q => [e6(.013, q * .042, .712, .098, [.02, .015, .015]), bx(.034, .007, .006, q * .042, .744, .102, pe)]), e6(.017, 0, .687, .112, sk), bx(.045, .01, .006, 0, .648, .098, [.36, .1, .09])]), mus: uneC([cap([0, 0, 0], [0, -.24, 0], .094, .084, sh, 10), cap([0, -.22, 0], [0, -.43, 0], .07, .055, sk, 10), e6(.09, 0, 0, 0, sh)]), pan: uneC([cap([0, 0, 0], [0, -.4, 0], .056, .036, sk, 10), e6(.055, 0, 0, 0, sk), bx(.085, .075, .24, 0, -.425, .045, [1, .42, .1]), bx(.087, .025, .245, 0, -.455, .045, [.95, .95, .95])]), bra: uneC([cap([0, 0, 0], [0, -.13, 0], .058, .055, 1, 10), cap([0, -.12, 0], [0, -.27, 0], .042, .036, sk, 10), e6(.06, 0, 0, 0, 1)]), ant: uneC([cap([0, 0, 0], [0, -.23, 0], .037, .027, sk, 10), e6(.037, 0, 0, 0, sk), e6(.04, 0, -.27, .01, sk, [.75, 1.1, .9])]), cin: uneC([bx(.022, .34, .008, -.052, .3, .172, 1, 0, 0, -.3), bx(.022, .34, .008, .052, .3, .172, 1, 0, 0, .3)]), med: (() => { const g = Cy(.05, .05, .014, 20); g.rotateX(PI / 2); g.translate(0, .115, .18); return tinte(g, 1); })() }, mk = (g, m, k) => { const q = new THREE.InstancedMesh(g, m, k), c = new THREE.Color(); q.castShadow = q.receiveShadow = true; q.frustumCulled = false; for (let i = 0; i < k; i++) q.setColorAt(i, c); sc.add(q); return q; }, v = VC({ roughness: .75 }), M = { tor: mk(G.tor, v, n), cab: mk(G.cab, v, n), mus: mk(G.mus, v, 2 * n), pan: mk(G.pan, v, 2 * n), bra: mk(G.bra, v, 2 * n), ant: mk(G.ant, v, 2 * n), cin: mk(G.cin, v, n), med: mk(G.med, VC({ roughness: .22, metalness: .7 }), n) }, N = {}, A = new THREE.Matrix4(), B1 = new THREE.Matrix4(), C1 = new THREE.Matrix4(), D1 = new THREE.Matrix4(), T = new THREE.Matrix4(), c = new THREE.Color(), q = (k, m, col) => { const i = N[k]++; M[k].setMatrixAt(i, m); M[k].setColorAt(i, c.set(col)); }; const K = { ini() { for (const k in M) N[k] = 0; }, fin() { for (const k in M) { M[k].count = N[k]; M[k].visible = N[k] > 0; M[k].instanceMatrix.needsUpdate = true; M[k].instanceColor.needsUpdate = true; } },
    pon(x, y, z, ry, e, o = {}, cam = '#3f86d8', piel = '#ffffff', med = null) { if (N.tor >= n) return; const f = o.f || 0, m = o.m || 'quieto', S = Math.sin, r = m === 'corre' ? [.78, .95, .12, .06] : m === 'camina' ? [.42, .4, .03, .02] : m === 'festeja' ? [.1, .15, 0, .16] : [.0, .03, 0, 0], bob = m === 'festeja' ? r[3] * Math.abs(S(f)) : r[3] * Math.abs(Math.cos(f)); A.makeRotationY(ry); if (o.rx || o.rz) A.multiply(T.makeRotationFromEuler(new THREE.Euler(o.rx || 0, 0, o.rz || 0))); A.scale(new THREE.Vector3(e, e, e)); A.setPosition(x, y + (.88 + bob) * e, z); B1.copy(A).multiply(T.makeRotationX(r[2] + (o.inc || 0))); q('tor', B1, cam); q('cab', B1, piel); if (med) { q('cin', B1, o.cinta || '#c8102e'); q('med', B1, med); }
      for (const s of [1, -1]) { const p = f + (s > 0 ? 0 : PI), th = m === 'aire' ? .9 + .25 * S(f + s) : -r[0] * S(p), kn = m === 'aire' ? .6 : .12 + r[1] * (.5 + .5 * S(p - 2.0)) * (r[0] ? 1 : 0); C1.copy(A).multiply(T.makeTranslation(s * .09, 0, 0)).multiply(D1.makeRotationX(-(-th))); q('mus', C1, piel); C1.multiply(T.makeTranslation(0, -.43, 0)).multiply(D1.makeRotationX(kn)); q('pan', C1, piel);
        let a1 = 0, b1 = -.2, z1 = s * .1; if (m === 'corre') { a1 = .75 * S(p); b1 = -1.55; } else if (m === 'camina') { a1 = .4 * S(p); b1 = -.35; } else if (m === 'festeja') { a1 = -2.75 + .22 * S(f * 1.3 + s); b1 = -.25; z1 = s * .3; } else if (m === 'mano') { a1 = s > 0 ? -2.6 : 0; z1 = s > 0 ? .25 + .25 * S(f) : -.1; } else if (m === 'aire') { a1 = -1.9 + .3 * S(f * 1.4 + s); b1 = -.4; z1 = s * .7; } else if (m === 'alza') { a1 = -2.3; b1 = -.2; z1 = s * .05; } else if (m === 'lleva') { a1 = -1.15; b1 = -.35; z1 = s * -.05; } else if (m === 'rodilla') { a1 = -.75; b1 = -.1; z1 = s * .1; } C1.copy(B1).multiply(T.makeTranslation(s * .2, .47, 0)).multiply(D1.makeRotationFromEuler(new THREE.Euler(a1, 0, z1))); q('bra', C1, m === '' ? piel : cam); C1.multiply(T.makeTranslation(0, -.27, 0)).multiply(D1.makeRotationX(b1)); q('ant', C1, piel); } } }; return K; };
  /* suave(n, opacidad, color): vapor, humo claro o niebla con borde difuso (planos que miran a la cámara). Igual que un pool: V.pon(x, y, z, radio, _, color) */
  const suave = (n, op = .34, col = '#ffffff') => { const m = new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: op, depthWrite: false, map: lien(128, 128, g => { g.clearRect(0, 0, 128, 128); const d = g.createRadialGradient(64, 64, 2, 64, 64, 63); d.addColorStop(0, 'rgba(255,255,255,.95)'); d.addColorStop(.45, 'rgba(250,252,255,.5)'); d.addColorStop(1, 'rgba(245,250,255,0)'); g.fillStyle = d; g.fillRect(0, 0, 128, 128); }) }), q = pool(new THREE.PlaneGeometry(2.6, 2.6), m, n); q.m.castShadow = q.m.receiveShadow = false; return { m: q.m, ini: q.ini, fin: q.fin, pon(x, y, z, e, _, c) { const r = P.cam.rotation; q.pon(x, y, z, e, [r.x, r.y, r.z], c); } }; };
  /* pel3.js · actuación con movimientos grabados en la Película 3D (Reto 9): se inserta en la marca //@PEL3, después de //@PEL2.
     El index.html del video debe cargar modelos/movimientos.js y modelos/capturas.js (la plantilla ya lo hace).
     act(per, t, ['pasajero', tc], …)  pone la pose del clip en su segundo tc (una o varias con peso: ['sentarse', tc, .4]); reemplaza a per.pose(t) */
  const durC = (p, n) => p.acc[n].getClip().duration, act = (p, t, ...M) => { p.tramos = M.map(([n, tc, w = 1]) => [n, t + 1 - w, 1e9, 1, tc / w]); p.huesos.LeftFoot.scale.setScalar(1); p.huesos.RightFoot.scale.setScalar(1); p.pose(t); };
  const una = (p, n, tc) => [n, cl(tc, 0, durC(p, n) - .02)];                                           // clip que ocurre una vez y se queda al final: act(p, t, una(p, 'sentarse', t - t0))
  const cierra = (p, k = 1) => p.ojos.forEach(o => { const c = o.children; c[2].rotation.x = lp(c[2].rotation.x, .47, k); c[3].rotation.x = lp(c[3].rotation.x, .08, k); });   // ojos cerrados (después de pose)
  /* sentado(per, t, x, z, ry, alto del asiento, clip): cadera en x, z */
  const sentado = (p, t, x, z, ry, alto = .5, clip = 'pasajero', tc) => { pon(p, x, z, ry, alto - .5); act(p, t, [clip, tc ?? t]); };
  /* acostado(per, t, x, y, z): boca arriba, cabeza hacia −z (a 0,56 m de la cadera) y pies hacia +z; y = superficie del colchón; z = cadera. ry gira todo */
  const acostado = (p, t, x, y, z, ry = 0, o = {}) => { const c = .44; pon(p, x + c * Math.sin(ry), z + c * Math.cos(ry), ry, y + (o.sube ?? .0)); act(p, t, ['dormir', o.tc ?? t * .8]); if (!o.pies) ['Left', 'Right'].forEach(l => p.huesos[l + 'Foot'].scale.setScalar(.01)); };   // sin zapatos debajo de la cobija
  /* camina(per, t, t0, [x, z], [x, z], v) → avanza por la recta a la velocidad del clip; devuelve la fracción recorrida */
  const VEL = new Map(), vel = (p, n) => { const k = p.asp.semilla + n; if (!VEL.has(k)) { const tr = p.tramos; VEL.set(k, P3D.medirVelocidad(p, n)); p.tramos = tr; } return VEL.get(k); };
  const camina = (p, t, t0, a, b, clip = 'caminar', rit = 1, e = 1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = vel(p, clip) * rit * e, u = cl((t - t0) * v / L), ry = Math.atan2(b[0] - a[0], b[1] - a[1]); pon(p, lp(a[0], b[0], u), lp(a[1], b[1], u), ry, 0, e); u < 1 ? act(p, t, [clip, (t - t0) * rit]) : act(p, t, ['idle', t]); return u; };
  /* objeto en la mano: enM(obj, per, 'D' | 'I', { f, d, y, rx, ry, rz }) lo pega a la mano, girado con el cuerpo */
  const enM = (o, p, l, q = {}) => { o.visible = true; o.position.copy(mh(p, l)).addScaledVector(fre(p), q.f ?? .04).addScaledVector(der(p), q.d ?? 0).add(V3(0, q.y ?? .03, 0)); o.rotation.set(q.rx || 0, p.raiz.rotation.y + (q.ry || 0), q.rz || 0, 'YXZ'); return o; };
  const sue = fn => { const g = new THREE.Group(); sc.add(g); fn(g); g.visible = false; UTI.push(g); return g; }, UTI = [];                      // utilería: se esconde sola en cada cuadro (ver escenas())
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), tira3 = (p, q, r, c, n = 10) => cap(p, q, r, r, c, n);
  const escenas = () => { const e0 = Object.assign({}, ESCENA); for (const k in e0) ESCENA[k] = t => { UTI.forEach(m => m.visible = false); e0[k](t); }; };       // llamar al final, antes de PLANOS
  const planoDe = (S1, l, d = {}) => (a, p1, m1, f, p2, m2, f2, o = {}) => [a, S1, l, p1, m1, f, p2, m2, f2, Object.assign({ m: 7, z: m1[2], cara: .85 }, d, o)];
/* energia.js · capa de energía de la película 3D (15-dic-2026; Alex eligió el estilo de las Muestras 6 y 7)
   Se pega en c.js con la marca //@ENERGIA (después de //@PEL, porque usa cab). Dibuja sobre la película, en un lienzo aparte:
   - cámara lenta:      const lento = ENERGIA.lento(5.0, 7.42, .22);  y la acción usa lento(t) en vez de t
   - capa:              const E = ENERGIA.capa(P, MW);   en cada cuadro: E.limpiar(); …efectos FX con E.fg, E.W, E.H y E.scr(vector3)…
   - burbuja:           const bp = E.burbuja(t, [[t0, t1, persona, distancia], …]);  …efectos…;  E.dibujarBurbuja(bp)  (la burbuja va encima)
                        es un primer plano de la reacción con una segunda cámara, junto a la cabeza, mientras sigue el plano general
   - cuadro de impacto: E.impacto(t, t0)  2 cuadros en tres tintas (blanco, rojo, tinta) y destello blanco que se apaga en 0,33 s
   Los efectos (líneas de velocidad y enfoque, onomatopeyas, destellos, gotas, signos, notas, motas, rayas) están en motor/efectos2d.js (FX),
   que plantilla/index3d.html ya carga. Todo depende solo de t: el render por tramos da el mismo resultado. */
const ENERGIA = (() => {
  const W = 1080, H = 945, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lp = (a, b, k) => a + (b - a) * k;
  const lento = (a, b, k = .22) => t => t < a ? t : t < b ? a + (t - a) * k : a + (b - a) * k + (t - b);
  function capa(P, MW, op = {}) {
    const THREE = P.THREE || window.THREE, GLC = MW.querySelector('canvas'), FXC = document.createElement('canvas'); FXC.width = W; FXC.height = H;
    FXC.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:3`; MW.appendChild(FXC);
    const fg = FXC.getContext('2d'), BC = document.createElement('canvas'); BC.width = BC.height = 420; const bg = BC.getContext('2d');
    const tinta = op.tinta || '#1d1020';
    const scr = v => { const q = v.clone().project(P.cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; };
    const E = { fg, W, H, scr, tinta, GLC, limpiar() { fg.clearRect(0, 0, W, H); },
      burbuja(t, lista) {
        const bu = lista.find(x => t >= x[0] && t < x[1]); if (!bu) return null;
        const per = bu[2], c = cab(per, 0, .09, 0), f = new THREE.Vector3(0, 0, 1).applyQuaternion(per.huesos.Head.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize();
        const s0 = { p: P.cam.position.clone(), q: P.cam.quaternion.clone(), f: P.cam.fov };
        P.cam.position.copy(c).addScaledVector(f, bu[3] || .85); P.cam.up.set(0, 1, 0); P.cam.lookAt(c.x, c.y - .03, c.z); P.cam.fov = bu[4] || 30; P.cam.updateProjectionMatrix(); P.render(t);
        const sz = 600; bg.clearRect(0, 0, 420, 420); bg.drawImage(GLC, (W - sz) / 2, (H - sz) / 2 - 20, sz, sz, 0, 0, 420, 420);
        P.cam.position.copy(s0.p); P.cam.quaternion.copy(s0.q); P.cam.fov = s0.f; P.cam.updateProjectionMatrix(); P.render(t);
        const [hx, hy] = scr(c), lado = hx > W / 2 ? -1 : 1, k = FX.sp(cl((t - bu[0]) / .3) * 1.2, 14, .45) * (1 - cl((t - (bu[1] - .18)) / .18));
        return [cl(hx + lado * 300, 200, W - 200), cl(hy - 220, 300, 560), hx, hy, 165 * k];
      },
      dibujarBurbuja(bp) {
        if (!bp || bp[4] <= 3) return; const [bx, by, hx, hy, R] = bp, an = Math.atan2(hy - by, hx - bx), tx = lp(bx + Math.cos(an) * R, hx, .5), ty = lp(by + Math.sin(an) * R, hy, .5);
        fg.save(); fg.beginPath(); fg.moveTo(bx + Math.cos(an + .3) * (R + 4), by + Math.sin(an + .3) * (R + 4)); fg.lineTo(tx, ty); fg.lineTo(bx + Math.cos(an - .3) * (R + 4), by + Math.sin(an - .3) * (R + 4)); fg.closePath();
        fg.fillStyle = '#ffffff'; fg.fill(); fg.lineWidth = 6; fg.strokeStyle = tinta; fg.stroke();
        fg.beginPath(); fg.arc(bx, by, R + 9, 0, 7); fg.fillStyle = '#ffffff'; fg.fill(); fg.lineWidth = 6; fg.stroke(); fg.beginPath(); fg.arc(bx, by, R, 0, 7); fg.clip(); fg.drawImage(BC, bx - R, by - R, 2 * R, 2 * R); fg.restore();
      },
      impacto(t, t0, colores = [[255, 255, 255], [219, 26, 51], [18, 5, 15]]) {
        if (t >= t0 && t < t0 + .067) { fg.drawImage(GLC, 0, 0); const d = fg.getImageData(0, 0, W, H), a = d.data;
          for (let i = 0; i < a.length; i += 4) { const L = (a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11) / 255, c = L > .62 ? colores[0] : L > .32 ? colores[1] : colores[2]; a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2]; }
          fg.putImageData(d, 0, 0); }
        if (t > t0 + .067 && t < t0 + .4) { fg.fillStyle = `rgba(255,252,240,${.42 - (t - t0 - .067) * 1.25})`; fg.fillRect(0, 0, W, H); }
      } };
    return E;
  }
  return { capa, lento };
})();
  /* ---------- C · la cancha del colegio al final de la tarde (x = 0): piso pintado, aro con red, malla, marcador, colegio, casas y postes ---------- */
  const SC = nuevoSet('C', 0);
  /* pasto, andén de cemento y cancha pintada con sus líneas */
  { const qg = txSu('#7d9a62', 121, 9000, '40,60,20', '170,210,120'); qg.repeat.set(60, 60); en(SC, new THREE.PlaneGeometry(400, 400), STD('#ffffff', { map: qg, roughness: .95 }), 0, -.02, 0, { s: false }).rotation.x = -PI / 2;
    const qc = txSu('#cfc4b2', 131, 7000, '60,50,40', '255,250,240'); qc.repeat.set(6, 6); suelo(SC, 22, 22, STD('#ffffff', { map: qc, roughness: .92 }), 0, -1, -.008);
    const cv = P3D.pantalla(1024, 1024), k = 1024 / 18, X = x => (x + 9) * k, Zc = z => (z + 9) * k;
    cv.dib('c', (g) => { g.fillStyle = '#b9a48e'; g.fillRect(0, 0, 1024, 1024); g.fillStyle = '#4e8098'; g.fillRect(X(-7.5), Zc(-7.2), 15 * k, 16.2 * k); g.fillStyle = '#d9903f'; g.fillRect(X(-2.45), Zc(-7.2), 4.9 * k, 5.8 * k); g.beginPath(); g.arc(X(0), Zc(-1.4), 1.8 * k, 0, PI); g.fill();
      const r = P3D.azar(5); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,255,255,${r() * .04})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 34, 1 + r() * 3); } for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(0,0,0,${r() * .05})`; g.fillRect(r() * 1024, r() * 1024, 2 + r() * 6, 2 + r() * 6); }
      g.strokeStyle = '#fbf6ea'; g.lineWidth = .075 * k; g.strokeRect(X(-7.5), Zc(-7.2), 15 * k, 16.2 * k); g.strokeRect(X(-2.45), Zc(-7.2), 4.9 * k, 5.8 * k); g.beginPath(); g.arc(X(0), Zc(-1.4), 1.8 * k, 0, PI * 2); g.stroke();
      const a = Math.asin(6.6 / 6.75); g.beginPath(); g.moveTo(X(-6.6), Zc(-7.2)); g.lineTo(X(-6.6), Zc(-5.55 + 6.75 * Math.cos(a))); g.arc(X(0), Zc(-5.55), 6.75 * k, PI / 2 + a, PI / 2 - a, true); g.lineTo(X(6.6), Zc(-7.2)); g.stroke(); });
    const cm = en(SC, new THREE.PlaneGeometry(18, 18), STD('#ffffff', { map: cv.tex, roughness: .55, metalness: .05 }), 0, .004, 0, { s: false }); cm.rotation.x = -PI / 2; cm.receiveShadow = true; }
  /* aro: poste, brazo, tablero de vidrio con marco, aro naranja y red que se deforma */
  const AZP = STD('#33485a', { roughness: .45, metalness: .5 }), RIM = STD('#ff5a2a', { roughness: .35, metalness: .45 });
  en(SC, Cy(.09, .11, 3.9, 16), AZP, 0, 1.95, -7.35); barra(SC, [0, 3.55, -7.35], [0, 3.55, -6.05], .06, AZP);
  const TAB = new THREE.Group(); TAB.position.set(0, 3.6, -6.0); SC.add(TAB);
  { en(TAB, B(1.8, 1.05, .04), STD('#cfe6f4', { roughness: .05, metalness: .2, transparent: true, opacity: .42 }), 0, 0, 0); for (const [w, h, x, y] of [[1.84, .05, 0, .53], [1.84, .05, 0, -.53], [.05, 1.1, .92, 0], [.05, 1.1, -.92, 0]]) en(TAB, B(w, h, .06), STD('#d8dde2', { metalness: .6, roughness: .3 }), x, y, 0);
    const cu = P3D.pantalla(512, 300); cu.dib('q', g => { g.clearRect(0, 0, 512, 300); g.strokeStyle = '#C8102E'; g.lineWidth = 14; g.strokeRect(7, 7, 498, 286); g.strokeRect(170, 150, 172, 130); }); const q = en(TAB, new THREE.PlaneGeometry(1.8, 1.05), STD('#ffffff', { map: cu.tex, transparent: true, roughness: .4 }), 0, 0, .024, { s: false }); }
  const ARO = new THREE.Vector3(0, 3.05, -5.55);
  { const r = en(SC, new THREE.TorusGeometry(.23, .017, 10, 36), RIM, ARO.x, ARO.y, ARO.z); r.rotation.x = PI / 2; en(SC, B(.1, .05, .22), RIM, 0, 3.05, -5.87); }
  const redT = P3D.pantalla(256, 128); redT.dib('r', g => { g.clearRect(0, 0, 256, 128); g.strokeStyle = '#ffffff'; g.lineWidth = 5; for (let i = -8; i < 16; i++) { g.beginPath(); g.moveTo(i * 32, 0); g.lineTo(i * 32 + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i * 32 + 128, 0); g.lineTo(i * 32, 128); g.stroke(); } });
  const redG = new THREE.CylinderGeometry(.23, .14, .43, 24, 6, true); redG.translate(0, -.215, 0); const RED0 = Float32Array.from(redG.attributes.position.array);
  const RED = en(SC, redG, STD('#ffffff', { map: redT.tex, transparent: true, alphaTest: .35, side: THREE.DoubleSide, roughness: .8 }), ARO.x, ARO.y - .01, ARO.z, { s: true });
  /* balón con costuras */
  const balT = P3D.pantalla(512, 256); balT.dib('b', g => { g.fillStyle = '#e06a26'; g.fillRect(0, 0, 512, 256); const r = P3D.azar(3); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(110,40,10,${r() * .14})`; g.fillRect(r() * 512, r() * 256, 2, 2); } g.strokeStyle = '#26120a'; g.lineWidth = 6; g.beginPath(); g.moveTo(0, 128); g.lineTo(512, 128); g.stroke(); [128, 384].forEach(x => { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 256); g.stroke(); }); g.beginPath(); for (let x = 0; x <= 512; x += 4) g.lineTo(x, 128 + 92 * Math.sin(x / 512 * PI * 2) * Math.cos(x / 512 * PI * 2) * 1.6); g.stroke(); });
  const BAL = en(sc, new THREE.SphereGeometry(.12, 32, 22), STD('#ffffff', { map: balT.tex, roughness: .62 }), 0, 1, 0);
  /* marcador con reloj */
  const MAR = new THREE.Group(); MAR.position.set(-5.4, 0, -7.7); MAR.rotation.y = .45; SC.add(MAR); en(MAR, B(.16, 2.9, .16), AZP, 0, 1.45, -.05); en(MAR, B(2.3, 1.25, .2), STD('#2a3140', { roughness: .5, metalness: .3 }), 0, 3.4, 0);
  const marP = P3D.pantalla(512, 256); let marK = '';
  const marcador = (loc, vis, reloj) => { const k = loc + vis + reloj; if (k === marK) return; marK = k; marP.dib(k, g => { g.fillStyle = '#141820'; g.fillRect(0, 0, 512, 256); g.font = '700 30px Poppins'; g.fillStyle = '#e8eef8'; g.textAlign = 'center'; g.fillText('LOCAL', 110, 48); g.fillText('VISITA', 402, 48); g.font = '700 96px Poppins'; g.fillStyle = '#ffb43a'; g.shadowColor = '#ff9a1a'; g.shadowBlur = 16; g.fillText(loc, 110, 150); g.fillText(vis, 402, 150); g.fillStyle = reloj === '0:00' ? '#ff3a2a' : '#ff6a4a'; g.shadowColor = '#ff3020'; g.font = '700 80px Poppins'; g.fillText(reloj, 256, 232); }); };
  marcador('58', '59', '0:03'); { const m = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 1.05), new THREE.MeshBasicMaterial({ map: marP.tex, toneMapped: false })); m.position.set(0, 3.4, .105); MAR.add(m); }
  /* malla perimetral de eslabones con postes */
  const malT = P3D.pantalla(128, 128); malT.dib('m', g => { g.clearRect(0, 0, 128, 128); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 64); g.lineTo(64, 0); g.lineTo(128, 64); g.lineTo(64, 128); g.closePath(); g.stroke(); });
  const malla = (x0, z0, x1, z1, h = 3.8) => { const L = Math.hypot(x1 - x0, z1 - z0), t = malT.tex.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(L / .5, h / .5); t.needsUpdate = true;
    const m = en(SC, new THREE.PlaneGeometry(L, h), STD('#3e4c52', { map: t, alphaMap: t, transparent: true, alphaTest: .02, depthWrite: false, side: THREE.DoubleSide, metalness: .6, roughness: .4 }), (x0 + x1) / 2, h / 2, (z0 + z1) / 2, { s: false }); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
    const n = Math.round(L / 3); for (let k = 0; k <= n; k++) en(SC, Cy(.045, .045, h + .1, 8), AZP, lp(x0, x1, k / n), h / 2, lp(z0, z1, k / n)); barra(SC, [x0, h, z0], [x1, h, z1], .035, AZP); };
  malla(-9.4, -9.2, 9.4, -9.2); malla(-9.4, -9.2, -9.4, 9); malla(9.4, -9.2, 9.4, 9); malla(-9.4, 9, -2, 9); malla(2, 9, 9.4, 9);
  /* banco con morral y botellas */
  { const g = new THREE.Group(); g.position.set(6.4, 0, -2.2); g.rotation.y = -PI / 2; SC.add(g); en(g, B(2.6, .07, .42), STD('#ffffff', { map: tMadera('#c98a4b', '#7a4a24', 9), roughness: .7 }), 0, .45, 0); [-1.1, 1.1].forEach(x => en(g, B(.08, .45, .38), AZP, x, .22, 0));
    en(g, B(.5, .3, .25), STD('#2b9aa0', { roughness: .8 }), -.6, .64, 0); [[.3, '#5ec8f0'], [.48, '#ff8a3a']].forEach(([x, c]) => en(g, Cy(.04, .04, .22, 12), STD(c, { roughness: .25, transparent: true, opacity: .85 }), x, .6, .05)); }
  /* el colegio detrás del aro: tres pisos, ventanas con reflejo del cielo y reloj */
  { const fa = lien(1024, 512, g => { g.fillStyle = '#e3e8ea'; g.fillRect(0, 0, 1024, 512); const ph = 512 / 3, cw = 1024 / 10; for (let p = 0; p < 3; p++) { g.fillStyle = 'rgba(120,80,40,.12)'; g.fillRect(0, p * ph + ph - 10, 1024, 10);
      for (let c = 0; c < 10; c++) { const x = c * cw + cw * .18, y = p * ph + ph * .2, w = cw * .64, h = ph * .58, gr = g.createLinearGradient(0, y, 0, y + h); gr.addColorStop(0, '#dff3ff'); gr.addColorStop(.45, '#8cc7ee'); gr.addColorStop(1, '#4f86b8'); g.fillStyle = '#5d7c93'; g.fillRect(x - 5, y - 5, w + 10, h + 10); g.fillStyle = gr; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x + w * .15, y + h); g.lineTo(x + w * .45, y); g.lineTo(x + w * .6, y); g.lineTo(x + w * .3, y + h); g.fill(); g.fillStyle = '#5d7c93'; g.fillRect(x + w / 2 - 3, y, 6, h); } } }, 3, 1);
    const mu = STD('#d8dfe3', { roughness: .9 }), ed = en(SC, B(30, 10.5, 5), [mu, mu, STD('#8a6a5a'), mu, STD('#ffffff', { map: fa, roughness: .6 }), mu], 0, 5.25, -20.5); en(SC, B(30.6, .35, 5.6), STD('#7a5a4c', { roughness: .8 }), 0, 10.67, -20.5);
    relojC(SC, 0, 9.2, -17.9, .9, '#1f2a44').hora(5 * 60 + 10); en(SC, Cy(1.2, 1.2, 1.8, 18), STD('#8fb4d6', { metalness: .4, roughness: .4 }), 9, 11.7, -20); }
  /* casas de colores, postes y cables detrás de Antonella (se ven en su primer plano) */
  { const r = P3D.azar(77), cols = ['#9fbfd0', '#e8cf9a', '#d9a090', '#b9cfa0', '#d8c0cc', '#d9b48a'];
    for (let i = 0; i < 9; i++) { const x = -20 + i * 5 + r() * 1.2, w = 4.2 + r(), h = 3.2 + r() * 2.6, z = 19.5 + r() * 2, g = new THREE.Group(); g.position.set(x, 0, z); SC.add(g); const q = txSu(cols[i % 6], 200 + i, 3000, '90,70,50', '255,250,235'); q.repeat.set(2, 2);
      en(g, B(w, h, 4), STD('#ffffff', { map: q, roughness: .9 }), 0, h / 2, 0); const te = en(g, new THREE.CylinderGeometry(.01, 2.6, 1.2, 4, 1), STD('#b9553b', { roughness: .8 }), 0, h + .6, 0); te.rotation.y = PI / 4; te.scale.set(w / 3.6, 1, 1.15);
      [-1, 1].forEach(s => en(g, B(.8, 1, .05), STD('#5aa0d8', { roughness: .15, metalness: .3 }), s * w * .25, h * .55, -2.03)); en(g, B(.9, 1.7, .05), STD('#7a4a2a', { roughness: .7 }), 0, .85, -2.03); }
    const PX = [-22, -11, 0, 11, 22]; PX.forEach(x => { en(SC, Cy(.13, .17, 9, 10), STD('#8d8f94', { roughness: .9 }), x, 4.5, 14.5); en(SC, B(2.4, .12, .12), STD('#6b6e74'), x, 8.3, 14.5); en(SC, B(1.6, .1, .1), STD('#6b6e74'), x, 7.6, 14.5); });
    const CAB = STD('#22262e', { roughness: .6 }); for (const [dx, y] of [[-1.1, 8.36], [0, 8.36], [1.1, 8.36], [-.7, 7.65], [.7, 7.65]]) for (let i = 0; i < PX.length - 1; i++) { const a = new THREE.Vector3(PX[i] + dx, y, 14.5), b = new THREE.Vector3(PX[i + 1] + dx, y, 14.5), cu = new THREE.CatmullRomCurve3([a, new THREE.Vector3((a.x + b.x) / 2, y - .9, 14.5), b]); en(SC, new THREE.TubeGeometry(cu, 20, .02, 5), CAB, 0, 0, 0, { s: false }); } }
  /* árboles del motor alrededor */
  [[-12, 4, 1.25], [-13, -5, 1.15], [12.5, 2, 1.2], [13, -7, 1.3], [-6, 13, 1.3], [5, 13.5, 1.15], [11, 12, 1.35], [-12.5, 11, 1.1], [17, -13, 1.4], [-18, -13, 1.3]].forEach(a => P3D.arbol(P, ...a));
  /* la paloma del tablero (modelo del motor) */
  const PAL = P3D.ani.paloma(); sc.add(PAL.raiz);
  /* ---------------------------- reparto (personajes del motor: proporciones reales, ropa y movimientos grabados) ---------------------------- */
  const R = await P3D.reparto({
    an: { cuerpo: 'm', piel: 'clara', pelo: '#3a2217', peinado: 'cola', aretes: true, semilla: 431, escala: .95, ropa: { sup: { tipo: 'esqueleto', color: '#C8102E', manga: 'sin', cuello: 'v', ribete: '#ffffff', vivo: '#ffffff', texto: '7' }, inf: { tipo: 'corto', color: '#1f2a44', vivo: '#ffffff' }, pies: { tipo: 'tenis', color: '#eceff1', media: '#f4f4f4' } } },
    ga: { cuerpo: 'h', piel: 'morena', pelo: '#15151c', peinado: 'rizado', semilla: 443, escala: .97, ropa: { sup: { tipo: 'esqueleto', color: '#d9a441', manga: 'sin', cuello: 'v', ribete: '#ffffff', vivo: '#ffffff', texto: '11' }, inf: { tipo: 'corto', color: '#3c5a6e', vivo: '#d9a441' }, pies: { tipo: 'tenis', color: '#222831', color2: '#d9a441', media: '#f4f4f4' } } } }, P), { an: AN, ga: GA } = R; ACT.push(AN, GA);
  AN.gestos = [[-2, 2.9, 'neutro'], [2.9, 4.9, 'concentracion'], [4.9, 7.7, 'sorpresa'], [7.7, 99, 'alegria']];
  GA.gestos = [[-2, 4.6, 'preocupacion'], [4.6, 7.7, 'sorpresa'], [7.7, 10.9, 'alegria'], [10.9, 99, 'sorpresa']];
  AN.habla = [[12.0, 12.9]]; GA.habla = [[8.9, 9.6]];
  const A0 = [.35, 1.3], G0 = [2.4, -3.0], haciaY = (a, b) => Math.atan2(b[0] - a[0], b[1] - a[1]), ryA = haciaY(A0, [ARO.x, ARO.z]), ryG = haciaY(G0, A0), ryGA = haciaY(G0, [ARO.x, ARO.z]);
  const FA = V3(Math.sin(ryA), 0, Math.cos(ryA)), DA = V3(Math.cos(ryA), 0, -Math.sin(ryA));   // frente y lado de Antonella
  /* ---------- el balón: función pura del tiempo (en las manos, bote, vuelo en cámara lenta, red y rebotes) ---------- */
  const G9 = 9.8, salto = t => t > TL.despega && t < TL.aterriza ? Math.max(0, (t - TL.despega) * 3.1 - .5 * G9 * (t - TL.despega) ** 2) : 0;
  const pto = (f, d, y) => V3(A0[0], y, A0[1]).addScaledVector(FA, f).addScaledVector(DA, d);
  const enMano = t => { if (t < TL.agacha) { const sube = U(3.1, 3.6, t), hold = pto(.33, 0, lp(1.05, 1.15, sube)), lado = pto(.42, -.22, .95);
      if (t > TL.bote0 - .3 && t < TL.bote0) return hold.clone().lerp(lado, U(TL.bote0 - .3, TL.bote0, t));
      if (t >= TL.bote0 && t < TL.bote1) { const f = (t - TL.bote0) / (TL.bote1 - TL.bote0); return lado.clone().setY(lp(.95, .12, f * f)); }
      if (t >= TL.bote1 && t < TL.bote2) { const f = (t - TL.bote1) / (TL.bote2 - TL.bote1); return lado.clone().setY(lp(.12, .95, 1 - (1 - f) ** 2)); }
      if (t >= TL.bote2 && t < TL.bote2 + .35) return lado.clone().lerp(hold, U(TL.bote2, TL.bote2 + .35, t)); return hold; }
    const k = U(TL.despega - .1, TL.suelta, t), ag = sm(TL.agacha, TL.despega, t) * (t < TL.despega ? 1 : 0); return pto(lp(.33, .12, k), 0, lp(1.15 - .22 * ag, 2.28, k) + salto(t)); };
  const lentoV = ENERGIA.lento(TL.lentoA, TL.lentoB, .22), tv = t => lentoV(t) - TL.suelta;   // cámara lenta del vuelo (22 %)
  const P0 = enMano(TL.suelta), TT = tv(TL.aro), VB = V3((ARO.x - P0.x) / TT, (ARO.y + .06 - P0.y + .5 * G9 * TT * TT) / TT, (ARO.z - P0.z) / TT);
  const bola = t => { if (t < TL.suelta) return enMano(t); const q = tv(t); if (t <= TL.aro) return V3(P0.x + VB.x * q, P0.y + VB.y * q - .5 * G9 * q * q, P0.z + VB.z * q);
    const d = t - TL.aro, y0 = ARO.y + .06; if (d < .22) return V3(ARO.x, y0 - .62 * ease(d / .22), ARO.z + .04 * ease(d / .22));
    const y1 = y0 - .62, v1 = -2.6, tc = (v1 + Math.sqrt(v1 * v1 + 2 * G9 * (y1 - .12))) / G9, d2 = d - .22, x = ARO.x + .35 * d2, z = ARO.z + .04 + .9 * d2;
    if (d2 < tc) return V3(x, y1 + v1 * d2 - .5 * G9 * d2 * d2, z); let dd = d2 - tc; for (const hh of [1.15, .45, .16]) { const tt = 2 * Math.sqrt(2 * hh / G9); if (dd < tt) { const vv = Math.sqrt(2 * G9 * hh); return V3(x, .12 + vv * dd - .5 * G9 * dd * dd, z); } dd -= tt; } return V3(x, .12, z); };
  /* ---------------------------- C · la cancha ---------------------------- */
  ESCENA.C = t => {
    const tl = t;
    /* ---- Antonella ---- */
    if (t < TL.agacha) { pon(AN, ...A0, ryA, 0); act(AN, t, ['de_pie', t]); const b = bola(t), dr = t > TL.bote0 - .05 && t < TL.bote2 + .05;
      man(AN, 'D', dr ? b.clone().add(V3(0, .14, 0)) : b.clone().addScaledVector(DA, -.13), 1, 'abierta'); man(AN, 'I', dr ? pto(.2, .25, .95) : b.clone().addScaledVector(DA, .13), 1, 'abierta'); P3D.mirarA(AN, t < 1.5 ? b : ARO, .8); }
    else if (t < TL.aterriza + .5) { const y = salto(t), ag = t < TL.despega ? sm(TL.agacha, TL.despega - .05, t) : t > TL.aterriza ? 1 - sm(TL.aterriza, TL.aterriza + .45, t) : 0; pon(AN, ...A0, ryA, y); act(AN, t, ['de_pie', t]); P3D.agachar(AN, ag * .8, .32, .35);
      if (t < TL.suelta) { const b = bola(t); man(AN, 'D', b.clone().addScaledVector(DA, -.12).add(V3(0, -.04, 0)), 1, 'abierta'); man(AN, 'I', b.clone().addScaledVector(DA, .12).add(V3(0, -.04, 0)), 1, 'abierta'); }
      else { const k = U(TL.suelta, TL.suelta + .12, t); man(AN, 'D', pto(.48, -.05, 2.32 + y), 1, 'abierta'); man(AN, 'I', pto(.3, .28, 2.0 + y - .2 * k), 1, 'abierta'); }
      P3D.mirarA(AN, ARO, .8); }
    else if (t < TL.p6b) { pon(AN, ...A0, ryA, 0); act(AN, t, ['de_pie', t]); const k = 1 - U(5.5, 6.4, t); if (k > 0) { man(AN, 'D', pto(.48, -.05, 2.32), k, 'abierta'); man(AN, 'I', pto(.3, .28, 1.8), k, 'abierta'); } P3D.mirarA(AN, t < TL.aro + .3 ? bola(t) : ARO, .8); }
    else if (t < TL.p7a) { pon(AN, ...A0, ryA, 0); act(AN, t, ['celebrar', t - TL.p6b + .3]); P3D.mirarA(AN, P.cam.position, .5); }
    else { const ry = lp(ryA, haciaY(A0, G0), U(10.7, 11.3, t)); pon(AN, ...A0, ry, 0); act(AN, t, t < TL.p7b ? ['de_pie', t] : ['reir', t - TL.p7b]); if (t > TL.p7b) man(AN, 'D', junto(AN, .13, -.02, -.1), U(TL.p7b, TL.p7b + .25, t), 'abierta'); P3D.mirarA(AN, cab(GA), .7); }
    /* ---- Gael ---- */
    if (t < TL.aro) { pon(GA, ...G0, lp(ryG, ryGA, U(TL.suelta, TL.suelta + .7, t) * .8), 0); act(GA, t, ['de_pie', t]); P3D.agachar(GA, .55 * (1 - U(4.7, 5.2, t)), .2, .45);
      if (t > 6.2) { const k = U(6.2, 6.55, t); man(GA, 'D', junto(GA, .02, .13, .1), k, 'abierta'); man(GA, 'I', junto(GA, .02, -.13, .1), k, 'abierta'); } P3D.mirarA(GA, t < TL.suelta ? cab(AN) : bola(t), .8); }
    else if (t < TL.p7a) { let y = 0; for (const [a, d] of [[TL.p6a + .05, .55], [TL.p6a + .75, .5], [TL.p6a + 1.4, .38]]) if (t > a && t < a + d) { const f = (t - a) / d; y = 4 * .3 * f * (1 - f); }
      pon(GA, ...G0, ryG - .25, t > TL.p6a ? y : 0); act(GA, t, ['celebrar', t - TL.aro]); P3D.mirarA(GA, t < TL.p6a ? ARO : P.cam.position, .6); }
    else { pon(GA, ...G0, ryG - .25, 0); act(GA, t, ['celebrar', 1.05]); P3D.mirarA(GA, t > TL.palomaPosa + .3 ? cab(GA).add(V3(0, 1.2, .2)) : cab(AN), .7); }
    /* ---- balón y red ---- */
    const b = bola(t); BAL.position.copy(b); BAL.rotation.set(t >= TL.suelta ? -tv(t) * 18 : 0, 0, 0);
    { const g = RED.geometry, p = g.attributes.position, d = t - TL.aro, e = d > -.05 && d < 1.6 ? Math.exp(-Math.max(0, d) * 3.2) : 0, paso = cl((d + .05) / .25);
      for (let i = 0; i < p.count; i++) { const x = RED0[i * 3], y = RED0[i * 3 + 1], z = RED0[i * 3 + 2], f = -y / .43, bu = Math.sin(cl(paso * 1.3 - f * .3) * PI) * .45 * f * (d < .3 ? 1 : 0) + Math.sin(d * 18 - f * 3) * .12 * e * f, es = (d > 0 && d < .5 ? Math.sin(d / .5 * PI) * .14 : 0) * f + e * .04 * Math.sin(d * 14) * f;
        p.setXYZ(i, x * (1 + bu), y - es, z * (1 + bu)); } p.needsUpdate = true; g.computeVertexNormals(); TAB.rotation.x = d > 0 && d < 1 ? Math.sin(d * 30) * .012 * Math.exp(-d * 4) : 0; }
    marcador(t < TL.aro + .1 ? '58' : '61', '59', t < 3.9 ? '0:03' : t < 5.6 ? '0:02' : t < TL.bocina ? '0:01' : '0:00');
    /* ---- la paloma: en el tablero, se asusta con el swish y aterriza en la cabeza de Gael ---- */
    { const tab = V3(.35, 4.13, -6.0), dest = cab(GA).add(V3(0, .19, -.01));
      if (t < TL.palomaVuela) PAL.pose(t, { x: tab.x, y: tab.y, z: tab.z, giro: .6 + Math.sin(t * .7) * .3, pica: (t > 2.6 && t < 3.0) || (t > 5.4 && t < 5.8) ? 1 : 0, mira: t > TL.aro ? .5 : 0 });
      else if (t < TL.palomaPosa) { const f = (t - TL.palomaVuela) / (TL.palomaPosa - TL.palomaVuela), cu = new THREE.CatmullRomCurve3([tab, V3(1.8, 5.6, -6.2), V3(4.6, 5.2, -3.6), V3(3.4, 3.3, -1.6), dest.clone().add(V3(.1, .35, .2)), dest]), u = ease(f) * .5 + f * .5, q = cu.getPoint(u), q2 = cu.getPoint(Math.min(1, u + .02));
        PAL.pose(t, { x: q.x, y: q.y, z: q.z, giro: Math.atan2(q2.x - q.x, q2.z - q.z), vuela: 1, cabeceo: (q.y - q2.y) * 3 }); }
      else PAL.pose(t, { x: dest.x, y: dest.y, z: dest.z, giro: ryG + .9 + Math.sin(t * 1.3) * .2, vuela: t < TL.palomaPosa + .25 ? 1 - (t - TL.palomaPosa) / .25 : 0, cabeceo: t > TL.arrullo && t < TL.arrullo + .6 ? Math.sin((t - TL.arrullo) * 18) * .3 : 0 }); }
    /* ---- toma de seguimiento del balón en el aire (cámara lenta) ---- */
    if (t >= TL.p4 && t < TL.p5) { const k = sm(TL.p4, TL.p5, t), w = sm(6.6, 7.5, t) * .6; P.cam.position.set(b.x + 1.5 - .55 * k, b.y - 1.0 + .2 * k, b.z + 1.7 - 1.2 * k); P.cam.up.set(0, 1, 0); P.cam.lookAt(lp(b.x, ARO.x, w), lp(b.y, ARO.y, w), lp(b.z, ARO.z, w)); P.cam.rotateZ(.08 - .1 * k); P.cam.fov = P.fovAncho(lp(46, 52, k)); P.cam.updateProjectionMatrix(); }
  };
  escenas();

  /* ---------------------------- planos: cerca de las caras, un corte cada 1–2 s en los momentos clave ---------------------------- */
  const pC = planoDe('C', 'dia', { m: 10 }), fA = (d, lat, y) => [A0[0] + FA.x * d + DA.x * lat, y, A0[1] + FA.z * d + DA.z * lat];
  const fG = (ry, d, lat, y) => [G0[0] + Math.sin(ry) * d + Math.cos(ry) * lat, y, G0[1] + Math.cos(ry) * d - Math.sin(ry) * lat];
  PLANOS = [
    pC(0, [-2.4, 3.9, 6.4], [.2, 1.35, -4.2], 50, [-1.25, 1.85, 4.25], [.3, 1.55, -3.6], 45, { x: 0, z: -1, m: 12 }),
    pC(TL.p2, fA(1.0, .1, 1.55), [A0[0], 1.56, A0[1]], 31, fA(.8, .06, 1.56), [A0[0], 1.57, A0[1]], 28, { x: A0[0], z: A0[1], m: 4, cara: 1 }),
    pC(TL.p3, fA(1.9, -1.6, .42), [A0[0], 1.25, A0[1]], 46, fA(2.1, -1.4, .5), [A0[0] - .1, 2.6, A0[1] - .4], 50, { x: A0[0], z: A0[1], m: 5 }),
    pC(TL.p4, [1, 3, 0], [0, 3, -3], 46, null, null, null, { x: 0, z: -2, m: 9 }),
    pC(TL.p5, [1.65, 2.75, -3.0], [.05, 3.4, -5.7], 50, [1.45, 2.85, -3.25], [.05, 3.45, -5.7], 47, { x: 0, z: -5, m: 5 }),
    pC(TL.p6a, fG(ryG - .25, 2.0, .15, 1.15), [G0[0], 1.52, G0[1]], 40, fG(ryG - .25, 1.8, .1, 1.1), [G0[0], 1.58, G0[1]], 38, { x: G0[0], z: G0[1], m: 5 }),
    pC(TL.p6b, fA(1.4, .4, 1.25), [A0[0], 1.42, A0[1]], 36, fA(1.2, .35, 1.28), [A0[0], 1.42, A0[1]], 34, { x: A0[0], z: A0[1], m: 5 }),
    pC(TL.p7a, fG(ryG - .25, 1.75, .2, 1.65), [G0[0], 1.78, G0[1]], 36, fG(ryG - .25, 1.55, .18, 1.68), [G0[0], 1.74, G0[1]], 33, { x: G0[0], z: G0[1], m: 5 }),
    pC(TL.p7b, [A0[0] + .43 * 1.05 - .9 * .25, 1.55, A0[1] - .9 * 1.05 - .43 * .25], [A0[0], 1.5, A0[1]], 33, [A0[0] + .43 * .9 - .9 * .22, 1.55, A0[1] - .9 * .9 - .43 * .22], [A0[0], 1.5, A0[1]], 31, { x: A0[0], z: A0[1], m: 5 })];

  P3D.pasoIlustracion(P);   // bandas suaves, sombras frías, luces cálidas, trazo fino y grano de pincel
  /* ---------------------------- capa de energía: efectos de anime, cuadro de impacto y burbuja de reacción ---------------------------- */
  const E = ENERGIA.capa(P, MW), fg = E.fg, scr = E.scr;
  const BUR = [[1.0, 2.15, GA, .85], [5.45, 7.38, AN, .8], [7.95, 8.72, AN, .8]];   // burbujas de reacción: [desde, hasta, persona, distancia]
  const energia = t => {
    const W = E.W, H = E.H; E.limpiar();
    const bpos = E.burbuja(t, BUR);   // primer plano de la reacción (otra cámara)
    E.impacto(t, TL.swishFx);         // cuadro de impacto en tres tintas + destello
    FX.motas(fg, W, H, t, { n: 12 });
    if (t > TL.p2 && t < TL.p3) FX.velocidad(fg, W, H, -.25, .3, t, { n: 12, alfa: .3 });
    if (t > 3.25 && t < 3.75) { const e = cab(AN).addScaledVector(fre(AN), .1).addScaledVector(der(AN), -.035).add(V3(0, .035, 0)), [x, y] = scr(e), k = Math.sin(cl((t - 3.25) / .5) * PI); FX.destello(fg, x, y, 70 * k, t * 2, '#ffffff', k); }
    if (t > 4.08 && t < 4.75) { const [x, y] = scr(cab(AN)); FX.enfoque(fg, W, H, x, y + 110, Math.sin(cl((t - 4.08) / .67) * PI) * 1.2, t, { r0: .3, alfa: .75 }); }
    if (t > TL.suelta + .1 && t < TL.aro) { const p0 = scr(bola(t)), p1 = scr(bola(Math.max(TL.suelta + .01, t - (t > TL.lentoA && t < TL.lentoB ? .5 : .12)))), an = Math.atan2(-(p1[1] - p0[1]), p1[0] - p0[0]), L = Math.min(260, Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) * 1.4 + 60);
      for (let i = 0; i < 9; i++) { const a2 = an + (i - 4) * .06; FX.raya(fg, p0[0] + Math.cos(a2) * 34, p0[1] - Math.sin(a2) * 34, a2, L * (.6 + .5 * FX.hs(i + Math.floor(t * 15))), 'rgba(255,255,255,.8)', 4); } }
    const tinta = '#1d1020';
    FX.onomatopeya(fg, '¡BIIIP!', W * .7, H * .3, t, TL.bocina, TL.p5 - .05, { size: 104, rot: .1, relleno: '#ff5a3a', relleno2: '#ffd23a', borde: tinta, sombra: tinta });
    if (t > TL.swishFx && t < TL.swishFx + .55) { const [x, y] = scr(ARO); FX.enfoque(fg, W, H, x, y, 1 - (t - TL.swishFx) / .55, t, { r0: .22, n: 140, color: tinta, alfa: .8 }); FX.anillo(fg, x, y, 260, (t - TL.swishFx) / .45, '#ffffff', 16); }
    FX.onomatopeya(fg, '¡SWISH!', W * .36, H * .32, t, TL.swishFx + .02, TL.p6a - .15, { size: 172, rot: -.14, relleno: '#ffffff', relleno2: '#7fe3ff', borde: tinta, sombra: tinta, inclina: -.12 });
    if (t > TL.palomaVuela - .05 && t < TL.p6a) { const [x, y] = scr(PAL.raiz.position); FX.signo(fg, '!', x + 30, y - 60, 70, t, TL.palomaVuela - .05, { color: '#ffd23a', borde: tinta }); }
    if (t > TL.p6a && t < TL.p6b) { const [x, y] = scr(cab(GA)); for (let i = 0; i < 7; i++) { const a = i / 7 * PI * 2 + t * 1.5, r = 230 + 40 * Math.sin(t * 5 + i), k = .5 + .5 * Math.sin(t * 9 + i * 2); FX.destello(fg, x + Math.cos(a) * r, y + 120 + Math.sin(a) * r * .7, 30 * k + 10, t + i, i % 2 ? '#ffd23a' : '#ffffff', .9); }
      FX.onomatopeya(fg, '¡SÍÍÍ!', x - 270, y - 150, t, TL.p6a + .1, TL.p6b - .1, { size: 118, rot: -.18, relleno: '#f2b33d', relleno2: '#e07a3a', borde: tinta, sombra: tinta }); }
    if (t > TL.p6b && t < TL.p7a) { const [x, y] = scr(mh(AN, 'D')); FX.destello(fg, x + 30, y - 40, 60 * Math.abs(Math.sin(t * 7)), t * 3, '#ffd23a'); }
    if (t > TL.palomaPosa && t < TL.p7b + .1) { const [x, y] = scr(cab(GA)); FX.signo(fg, '?!', x + 160, y - 40, 84, t, TL.palomaPosa + .1, { color: '#ff4a5a', borde: tinta, rot: .2 }); if (t > TL.palomaPosa + .35) FX.gota(fg, x - 130, y + 20 + 12 * (t - TL.palomaPosa), 30, { borde: tinta }); }
    if (t > TL.arrullo && t < TL.p7b) { const [x, y] = scr(PAL.raiz.position); FX.notas(fg, x + 40, y - 40, t, TL.arrullo, {}); }
    if (t > TL.p7b + .15) { const [x, y] = scr(cab(AN)); FX.onomatopeya(fg, 'JA JA JA', x + 250, y - 40, t, TL.p7b + .2, TL.fin, { size: 76, rot: -.06, relleno: '#ff8ab3', relleno2: '#ffffff', borde: tinta, sombra: tinta }); }
    E.dibujarBurbuja(bpos);
  };
  peli = t => { dibujar(t); energia(t); };
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });
Promise.all([document.fonts.ready, armado]).then(() => { refitAll(); window.READY = true; }).catch(e => console.error('ilustracion-energia: ' + (e && e.stack || e)));
/* d · sin portada ni cierre: es una muestra */

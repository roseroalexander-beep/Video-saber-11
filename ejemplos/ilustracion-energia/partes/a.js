/* =====================================================================
   Ejemplo · Ilustración semirrealista + energía (15-dic-2026, pedido de Alex con una imagen de referencia): personajes del motor con
   proporciones reales, pintados como ilustración: sombras frías, luces cálidas, contraluz suave, trazo fino y fondo atmosférico
   La misma escena de las muestras 1–5 («El tiro de tres»), hecha con los personajes, la ropa, los movimientos grabados
   y los escenarios detallados del motor, más la capa de energía: cámara cercana, efectos de anime, color vivo,
   cámara lenta con latido y burbuja de reacción.
   ===================================================================== */
const ATM = P3D.atmIlustracion('mediodia');   // estilo «Ilustración semirrealista»: luz y paleta de la imagen de referencia de Alex; respeta la hora del día
const ZA = P3D.zona('mediodia'); Object.assign(ZA.css, { '--hi': '#F2B33D', '--cream': '#fbf8f2', '--ink': '#1e2a36', '--inkrgb': '30,42,54', '--data': '#2f6f8a' });
const VIDEO = { dur: 13.0, css: ZA.css };
const Sx = (t0, t1, es) => ({ t0, t1, es }); SENTS.length = 0;
SENTS.push(Sx(.25, 2.12, 'Quedan tres segundos y pierden por uno.'), Sx(2.25, 3.75, 'Antonella mira el aro desde la línea de tres.'), Sx(3.85, 4.98, 'Se agacha, salta y suelta…'),
  Sx(5.05, 7.55, '…y el balón dibuja una parábola perfecta.'), Sx(7.65, 8.75, '¡Adentro, justo con la bocina!'), Sx(8.85, 10.55, 'Gael celebra como si fuera la final…'), Sx(10.65, 12.9, '…y la paloma también quiere celebrar.'));
const EN = ["Three seconds left, and they're down by one.", 'Antonella eyes the hoop from the three-point line.', 'She crouches, jumps and lets go…', '…and the ball traces a perfect parabola.', 'In, right at the buzzer!', "Gael celebrates like it's the final…", '…and the pigeon wants to celebrate too.'];
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* tiempos (iguales a las muestras 1–5) */
const TL = { p1: 0, p2: 2.2, p3: 3.8, p4: 5.0, p5: 7.6, p6a: 8.8, p6b: 9.7, p7a: 10.6, p7b: 11.9, fin: 13, bote0: .85, bote1: 1.12, bote2: 1.42, agacha: 3.85, despega: 4.25, suelta: 4.55, aterriza: 5.05, lentoA: 5.0, lentoB: 7.42, aro: 7.72, bocina: 7.3, swishFx: 7.74, palomaVuela: 7.95, palomaPosa: 10.95, arrullo: 11.55 };
const mtime = t => t;

boot(VIDEO);
const FONDO = 'radial-gradient(ellipse 45% 35% at 82% 8%,rgba(255,250,236,.95),transparent 70%),radial-gradient(ellipse 30% 60% at 70% 30%,rgba(255,255,255,.35),transparent 70%),linear-gradient(180deg,#a9c3d6 0%,#cbdbe5 40%,#e6ecee 75%,#f1ece2 100%)';
const { BG, Z, MV } = buildStage(FONDO); MV.style.display = 'none'; const MW = document.getElementById('movieW');
{ const l = document.getElementById('lija'); l.style.bottom = 'auto'; l.style.height = '975px'; l.style.opacity = .3; }
window.ESPERAR = window.ESPERAR || []; let peli = null;
/* arriba: la misma tarjeta de ejemplo de las muestras (la idea matemática; abajo nunca se repite) */
{ const tt = strip(Z, 'La parábola del tiro', 540, 160, 62, 'gold'); pc(tt, .3, 99);
  const card = h('div', { class: 'abs', style: 'left:60px;top:285px;width:960px;height:500px;border-radius:30px;background:var(--cream);box-shadow:10px 16px 18px rgba(var(--shadow),.22)' }, Z); pc(card, .7, 99, { sfx: false });
  const f = h('div', { class: 'abs', style: 'left:0;right:0;top:70px;text-align:center;font:700 82px/1 Poppins;color:var(--ink);white-space:nowrap' }, card, '<span style="color:var(--data)">h</span>(<span style="color:#C8102E">t</span>) = −4,9<span style="color:#C8102E">t</span>² + 6,5<span style="color:#C8102E">t</span> + 2,1');
  const l1 = h('div', { class: 'abs', style: 'left:90px;top:215px;font:700 46px/1.25 Poppins;color:var(--ink)' }, card, '<span style="color:var(--data)">h</span> → altura del balón (m)');
  const l2 = h('div', { class: 'abs', style: 'left:90px;top:290px;font:700 46px/1.25 Poppins;color:var(--ink)' }, card, '<span style="color:#C8102E">t</span> → tiempo desde que suelta (s)');
  const l3 = h('div', { class: 'abs', style: 'left:90px;top:385px;font:700 42px/1.25 Poppins;color:var(--ink);opacity:.85' }, card, 'El término <b style="color:#C8102E">−4,9t²</b> curva el camino');
  [[f, 1.0], [l1, 2.6], [l2, 3.3], [l3, 5.6]].forEach(([e, a]) => { e.style.opacity = 0; CUSTOM.push(t => { const p = cl((t - a) / .35), k = spring(p * 1.2, 13, .5); e.style.opacity = cl(p * 3); e.style.transform = `translateY(${(1 - k) * 26}px)`; }); });
  const q = strip(Z, '¿En qué instante baja a 3,05 m?', 540, 815, 54, 'red'); fit(q._e, 1000, 54); pc(q, 8.9, 99); }
buildSubs(SENTS, EN, { from: .001 }); buildHeader('Ejemplo · Ilustración semirrealista + energía', 0);
const PI = Math.PI, INK = '#1d1020', CRE = '#fffaf0';
const CFG = { ext: ['C'], montes: .45, valle: ['#e4ecef', .35], umbral: .93, bloom: .2, far: 1400, luces: {
  dia: { cielo: ATM.cielo, sol: ['#fff0d8', 3.4, [9, 12, 14]], hemi: ['#dbe8f4', '#8a7464', 1.3], niebla: ['#dfe9ee', .003], relleno: .95, env: .7 } } };

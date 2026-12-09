/* =====================================================================
   Video 06 · Reto 8 · Pregunta 6 · La tarima del teatro ambulante (Yopal, anochecer) · respuesta B
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'noche', expo: 1.18, polvo: .3, nubes: ['#5a5a8a', '#2a2a4a', 6], montes: ['#2a3a4a', '#3a4a5a', '#5a6070'], valle: '#7a6a7a', niebla: ['#3a3858', .006], hemi: ['#6a7aa8', '#2a2420', .75], sol: ['#ffb27a', 1.2, [-12, 4, -6]], disco: null, faroles: 12, ventanas: 2.2, tienda: 1.8, estrellas: true, grado: { sh: [.85, .95, 1.12], hi: [1.12, 1.0, .86], mix: .42, sat: 1.12, sel: 0, hatch: .05, clar: .5, vig: .8 } };
const ZAT = P3D.zona('atardecer'), VIDEO = { dur: 133.9, css: ZAT.css };
SENTS.splice(16, 1, { t0: 42.9, t1: 45.7, es: 'A: sí, porque el ángulo de arriba y el de abajo miden lo mismo;' }, { t0: 45.77, t1: 52.4, es: 'B: no, porque la pata 1 forma 44 grados con la tarima, y 40 con el piso;' }, { t0: 52.51, t1: 57.5, es: 'C: no, porque 96 + 40 son 136, y no 180;' }, { t0: 57.6, t1: 60.8, es: 'y D: sí, porque el cruce mide 96 arriba, y también abajo.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 63.6; SENTS.forEach(x => { x.es = x.es.replace('pata uno', 'pata 1').replace('una sola pata, la uno', 'una sola pata, la 1'); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: 180 − 96 − 40 = 44; 44 ≠ 40; inclinación 44 − 40 = 4° */
if (180 - 96 - 40 !== 44 || 44 - 40 !== 4) throw new Error('datos');
/* ------------------------------ tiempos de la voz ------------------------------ */
const tCae = 6.13, tBom = 8.54, tCar = 11.9, tNad = 16.3, tTij = 20.45, tFab = 24.42, tArr = 26.91, tAba = 29.86, tCru = 32.4, tAfi = 34.68, tPreg = 38.89, tOpc = 42.05, tA = 42.9, tB = 45.77, tC = 52.51, tD = 57.6, tP0 = 61.8, tP1 = 64.0, tS1 = 64.14, tS2 = 70.05, tS3 = 78.88, tEsc = 85.44, tPero = 88.72, tSom = 90.39, tNar = 93.13, tRec = 96.22, tSil = 100.58, tCej = 101.73, tAju = 102.42, tQui = 107.14, tResp = 110.75, tRc = 113.23, tRd = 118.08, tOut = 122.79;
let preCam = null; const frz = congelar(tP0, tP1), mtime = t0 => { const t = frz(t0); if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'atardecer'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const INK = '#2a1a30', CRE = '#fffef6';
const cY = [[0, '#141a3a'], [.35, '#2a2f5f'], [.58, '#6a4a7a'], [.7, '#d8706a'], [.78, '#f2a65a'], [1, '#2a2018']];
const CFG = { ext: ['P'], montes: .4, valle: ['#7a6a7a', .25], umbral: .8, bloom: .32, far: 900, luces: {
  plaza: { cielo: cY, sol: ['#ffb27a', 1.1, [-12, 4, -6]], hemi: ['#7a88b8', '#3a2a22', .95], niebla: ['#3a3858', .006], relleno: .85, env: .5, disco: ['#ffd0a0', [-120, 6, -60]] } } };

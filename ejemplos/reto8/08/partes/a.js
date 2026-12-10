/* =====================================================================
   Video 08 · Reto 8 · Pregunta 8 · Las notas del sintetizador (laboratorio de acústica, noche) · respuesta B: 9
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'noche', expo: 1.25, polvo: .2, nubes: ['#3a4658', '#151b24', 5], montes: ['#151c22', '#1d262d', '#2a343b'], valle: '#3a4656', niebla: ['#1a2230', .004], hemi: ['#5a6aa0', '#1a1410', .9], sol: ['#9fb8ff', .6, [8, 14, -6]], grado: { sh: [.82, .92, 1.14], hi: [1.12, 1.0, .9], mix: .4, sat: 1.15, sel: 0, hatch: .04, clar: .5, vig: .78 } };
const ZAT = ZN.cielo('violeta'), VIDEO = { dur: 134.5, css: ZAT.css };
SENTS.splice(15, 1, { t0: 47.72, t1: 48.85, es: 'A: 8;' }, { t0: 48.91, t1: 50.15, es: 'B: 9;' }, { t0: 50.22, t1: 51.3, es: 'C: 10;' }, { t0: 51.38, t1: 52.95, es: 'y D: 363.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 55.6; SENTS.forEach(x => { x.es = x.es.replace('contando la D 55', 'contando la de 55'); if (x.es === 'Silencio.' && x.t1 - x.t0 < .4) x.t1 = 93.2; }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: 55 · 2^k ≤ 20 000 para k = 0…8 (9 notas, 14 080 Hz); la 10.ª = 28 160 Hz */
{ let n = 0, f = 55; while (f <= 20000) { n++; f *= 2; } if (n !== 9 || f !== 28160) throw new Error('datos'); }
/* ------------------------------ tiempos de la voz ------------------------------ */
const t10 = 7.27, tSin = 9.76, tAmb = 12.12, tThi = 14.78, tNi = 21.59, tRep = 23.88, tGra = 28.37, tCada = 30.91, t110 = 33.67, tOido = 36.3, tPreg = 40.01, tOpc = 46.58, tA = 47.72, tB = 48.91, tC = 50.22, tD = 51.38, tP0 = 53.9, tP1 = 55.9, tS1 = 55.99, tS2 = 65.36, tS3 = 74.26, tNue = 77.32, tLab = 79.08, tCer = 82.97, tPero = 86.28, tToca = 89.19, tSil = 92.47, tCab = 93.36, tGol = 94.48, tNada = 96.34, tPue = 97.45, tOye = 101.74, tCon = 103.78, tBor = 106.83, tTer = 107.44, tResp = 112.78, tRc = 116.32, tRd = 119.22, tOut = 123.19;
let preCam = null; const frz = congelar(tP0, tP1), mtime = t0 => { const t = frz(t0); if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const INK = '#221a3a', CRE = '#fffef6';
const cL = [[0, '#05080d'], [.45, '#121a2c'], [.72, '#263248'], [1, '#141414']];
const CFG = { ext: [], montes: 0, valle: ['#3a4656', 0], umbral: .7, bloom: .45, far: 400, luces: {
  lab: { cielo: cL, sol: ['#8aa0ff', .5, [3, 8, 4]], hemi: ['#7a80c0', '#2a2030', 1.05], niebla: ['#141a26', 0], relleno: .75, env: .45, disco: ['#ffffff', [0, -300, -80]] },
  sala: { cielo: cL, sol: ['#ffd8a0', .4, [0, 8, 6]], hemi: ['#4a4a70', '#1a1420', .6], niebla: ['#0a0c12', .01], relleno: .55, env: .3, disco: ['#ffffff', [0, -300, -80]] } } };

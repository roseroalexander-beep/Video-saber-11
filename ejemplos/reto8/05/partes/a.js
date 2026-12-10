/* =====================================================================
   Video 05 · Reto 8 · Pregunta 5 · La beagle del aeropuerto (Leticia, mañana de lluvia) · respuesta C: 75 %
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'nublado', expo: 1.12, polvo: 0, nubes: ['#e8eef0', '#9aa6ac', 14], montes: ['#3f5f4c', '#5a7a66', '#8aa294'], valle: '#d8e2e2', niebla: ['#c6d2d4', .016], hemi: ['#e8eef0', '#5a5a50', 1.85], grado: { sh: [.97, 1, 1.03], hi: [1.03, 1, .97], mix: .3, sat: 1.06, sel: 0, hatch: .06, clar: .6, vig: .9 } };
const ZAT = ZN.cielo('lluvia'), VIDEO = { dur: 128.6, css: ZAT.css };
SENTS.splice(15, 1, { t0: 43.29, t1: 44.5, es: 'A: 9 %;' }, { t0: 44.6, t1: 46.2, es: 'B: 12 %;' }, { t0: 46.3, t1: 48.05, es: 'C: 75 %;' }, { t0: 48.1, t1: 49.49, es: 'y D: 90 %.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 51.6; SENTS.forEach(x => { x.es = x.es.replace('doscientas', '200').replace(/^90 %!/, '¡90 %!'); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: 18 + 6 = 24; 18 ÷ 24 = 0,75; 18 ÷ 20 = 0,9; 18 ÷ 200 = 0,09; 24 ÷ 200 = 0,12; 18 + 6 + 2 + 174 = 200 */
if (18 / 24 !== .75 || 18 / 20 !== .9 || 18 / 200 !== .09 || 24 / 200 !== .12 || 18 + 6 + 2 + 174 !== 200) throw new Error('datos');
/* ------------------------------ tiempos de la voz ------------------------------ */
const tLlu = 6.73, tAvi = 10.68, tSen = 15.81, tHer = 18.23, tIng = 20.53, tJor = 24.95, tMar = 29.28, tSin = 31.8, tPreg = 35.53, tOpc = 42.09, tA = 43.29, tB = 44.6, tC = 46.3, tD = 48.1, tP0 = 50.0, tP1 = 51.9, tS1 = 52.0, tS2 = 57.99, tS3 = 63.89, tAer = 70.39, tPero = 76.6, t90 = 80.12, tMul = 81.25, tDet = 83.14, tEse = 84.8, tAbre = 89.18, tCam = 91.3, tFA = 93.84, tRom = 94.21, tCru = 97.07, tAde = 101.38, tHeV = 102.92, tResp = 105.72, tRb = 109.48, tRd = 113.71, tOut = 117.08;
let preCam = null; const frz = congelar(tP0, tP1), mtime = t0 => { const t = frz(t0); if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const INK = '#1f2a36', CRE = '#fffef6';
const cN = [[0, '#8a98a2'], [.45, '#b4c0c6'], [.72, '#dde4e6'], [.8, '#eef2f2'], [1, '#6a7064']];
const CFG = { ext: ['A'], montes: .5, valle: ['#d8e2e2', .3], umbral: .95, bloom: .12, far: 900, luces: {
  sala: { cielo: cN, sol: ['#eef2f4', 1.9, [-3, 10, -7]], hemi: ['#eef2f4', '#6e6a60', 2.0], niebla: ['#c6d2d4', .006], relleno: .95, env: .75, disco: ['#ffffff', [0, -300, -80]] },
  fuera: { cielo: cN, sol: ['#eef2f4', 1.6, [-3, 10, -7]], hemi: ['#e8eef0', '#5a5a50', 1.8], niebla: ['#c6d2d4', .009], relleno: .9, env: .7, disco: ['#ffffff', [0, -300, -80]] } } };

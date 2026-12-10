/* =====================================================================
   Video 07 · Reto 8 · Pregunta 7 · El ascensor de Valparaíso (tarde clara de puerto) · respuesta D: 36 ÷ 0,6 = 60 m
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'mediodia', expo: 1.04, polvo: .2, nubes: ['#ffffff', '#b8c8d4', 7], montes: ['#5a7a8a', '#7a96a4', '#a8bcc6'], valle: '#dfeaf0', niebla: ['#cfe0ea', .0026], sol: ['#fff0d8', 3.5, [-10, 9, 6]], grado: { sh: [.92, 1, 1.05], hi: [1.05, 1, .95], mix: .33, sat: 1.12, sel: 0, hatch: .06, clar: .55, vig: .92 } };
const ZAT = ZN.cielo('campo'), VIDEO = { dur: 126.6, css: ZAT.css };
SENTS.splice(18, 1, { t0: 49.24, t1: 53.2, es: 'A: sí, porque el seno relaciona la altura con la longitud de la vía;' }, { t0: 53.3, t1: 55.8, es: 'B: sí, porque para despejar L se multiplica;' }, { t0: 55.9, t1: 59.3, es: 'C: no, porque en el paso 1 se debe usar el coseno;' }, { t0: 59.4, t1: 62.4, es: 'y D: no, porque en el paso 3 se debe dividir.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 64.4; SENTS.forEach(x => { x.es = x.es.replace('longitud ele de', 'longitud L de').replace('36 sobre ele', '36 sobre L').replace(/^ele es/, 'L es').replace('ele está', 'L está').replace('0,6 por ele es', '0,6 por L es').replace('Entonces, ele es', 'Entonces, L es'); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: sen α = 0,6 → L = 36 ÷ 0,6 = 60 m; 36 × 0,6 = 21,6 (el error); horizontal = 48 m */
if (Math.abs(36 / .6 - 60) > 1e-9 || Math.abs(36 * .6 - 21.6) > 1e-9 || Math.abs(Math.hypot(48, 36) - 60) > 1e-9) throw new Error('datos');
/* ------------------------------ tiempos de la voz ------------------------------ */
const tVal = 6.37, tAsc = 8.46, tEle = 11.47, tCam = 15.85, tVia = 18.95, tAlf = 24.3, tGas = 28.55, tG1 = 34.16, tG2 = 38.06, tG3 = 40.82, tPreg = 45.25, tOpc = 48.04, tA = 49.24, tB = 53.3, tC = 55.9, tD = 59.4, tP0 = 63.1, tP1 = 64.6, tS1 = 65.64, tS2 = 70.56, tS3 = 73.22, tEnt = 77.6, tCer = 82.81, tPero = 86.79, tMit = 89.23, tTel = 90.74, tOlg = 93.41, tCor = 97.46, tSub = 100.49, tResp = 104.86, tRb = 108.52, tRc = 110.2, tOut = 113.97;
let preCam = null; const frz = congelar(tP0, tP1), mtime = t0 => { const t = frz(t0); if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const INK = '#1f2a44', CRE = '#fffef6';
const cV = [[0, '#3f78b0'], [.45, '#7aaed6'], [.7, '#cfe2ee'], [.78, '#eef3f4'], [1, '#8a8a7a']];
const CFG = { ext: ['V'], montes: .55, valle: ['#dfeaf0', .25], umbral: .95, bloom: .14, far: 1600, luces: {
  tarde: { cielo: cV, sol: ['#fff0d8', 3.5, [-10, 9, 6]], hemi: ['#d8e8f4', '#6a6050', 1.25], niebla: ['#cfe0ea', .0026], relleno: .6, env: .65, disco: ['#fffbe8', [-200, 120, 160]] } } };

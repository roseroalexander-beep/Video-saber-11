/* =====================================================================
   Video 03 · Reto 8 · Pregunta 3 · La final de tiro con arco (Medellín, atardecer) · respuesta D
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'atardecer', expo: 1.0, polvo: 0, nubes: ['#ffd9a0', '#d88a9a', 10], montes: ['#6a5a6c', '#8a7486', '#b8949c'], valle: '#ffcf98', grado: { sh: [1.0, .97, 1.04], hi: [1.06, 1, .93], sat: 1.12, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'), ZAT = ZN.cielo('dorado'), VIDEO = { dur: 135.4, css: ZAT.css };
SENTS.splice(15, 1, { t0: 40.16, t1: 44.95, es: 'A: Sara, porque obtuvo la serie con más puntos, con 59;' }, { t0: 45.0, t1: 49.9, es: 'B: Sara, porque en la mañana su rango fue menor que el de Ivonne;' }, { t0: 49.98, t1: 54.3, es: 'C: Ivonne, porque su peor serie fue de 50, y eso sube su promedio;' }, { t0: 54.41, t1: 58.1, es: 'y D: Ivonne, porque empataron en promedio, y su rango es menor.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 60.8; const i = SENTS.find(x => x.es === '¡Ivonne!'); if (i.t1 - i.t0 < .4) i.t1 = 99.1; }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: sumas 432 y 432, promedio 54, rangos 58 − 50 = 8 y 59 − 47 = 12 */
if (432 / 8 !== 54 || 58 - 50 !== 8 || 59 - 47 !== 12) throw new Error('datos');
/* ------------------------------ tiempos de la voz ------------------------------ */
const tCae = 7.99, tFle = 9.79, tIvo = 13.24, tTro = 17.4, tCad = 21.96, tTab = 26.45, tReg = 28.45, tEmp = 32.08, tPre = 36.25, tOpc = 39.1, tA = 40.16, tB = 45.0, tC = 49.98, tD = 54.41, tP0 = 59.0, tP1 = 61.2, tS1 = 61.35, tSar = 66.03, tS2 = 71.52, tDeI = 75.48, tS3 = 78.94, tOch = 83.78, tCan = 85.7, tUli = 89.33, tVio = 92.49, tFab = 95.73, tIvn = 98.34, tTap = 99.23, tSon = 101.11, tNo = 102.0, tVue = 103.14, tBla = 104.63, tGra = 106.32, tResp = 110.16, tDa = 111.53, tDb = 114.41, tDc = 118.54, tOut = 123.47;
let preCam = null; const SLO = [92.49, 95.73], frz = congelar(tP0, tP1), mtime = t0 => { const q = frz(t0), t = (q >= SLO[0] && q < SLO[1]) ? SLO[0] + (q - SLO[0]) * .5 : q; if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.6) 100%)' }, MW);
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1] + .05) / .05))).toFixed(3); });
const INK = '#2a1a30', CRE = '#fffef6';
const cT = [[0, '#4c6fae'], [.32, '#b08ab4'], [.55, '#ff9f6e'], [.72, '#ffc874'], [.8, '#ffae58'], [1, '#6a5a3c']];
const CFG = { ext: ['C'], montes: .5, valle: ['#ffd9a8', .28], umbral: .95, bloom: .18, far: 1400, luces: {
  tarde: { cielo: cT, sol: ['#ffc07a', 3.3, [-7, 7, -9]], hemi: ['#ffe2cc', '#6a8a5a', 1.2], niebla: ['#f2b48c', .0048], relleno: .62, env: .55, disco: ['#fff0c0', [-40, 12, -90]] } } };

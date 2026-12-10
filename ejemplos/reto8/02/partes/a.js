/* =====================================================================
   Video 02 · Reto 8 · Pregunta 2 · El zócalo de Guatapé (Antioquia, 8 a. m.) · respuesta B: 2,4 m²
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información · Guion de rodaje: rodaje.md
   ===================================================================== */
const ATM = { base: 'mediodia', expo: 1.0, polvo: 0, nubes: ['#ffffff', '#c8d4dc', 9], montes: ['#3f6a4a', '#5a8a64', '#9ac0a8'], valle: '#eef6f0', grado: { sh: [.96, 1.0, 1.04], hi: [1.05, 1.01, .94], sat: 1.16, vig: .9, hatch: .05, mix: .3 } };
const ZA = P3D.zona('mediodia'), VIDEO = { dur: 137.76, css: ZA.css };
SENTS.splice(13, 1, { t0: 44.42, t1: 46.45, es: 'A: 1,2;' }, { t0: 46.51, t1: 48.55, es: 'B: 2,4;' }, { t0: 48.63, t1: 50.2, es: 'C: 3,6;' }, { t0: 50.34, t1: 51.9, es: 'y D: 4,8.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 53.9; const p = SENTS.find(x => x.es === 'Paso 1:'); p.t0 = 54.35; SENTS.forEach(x => { x.es = x.es.replace('uno coma 2', '1,2').replace('2,4 metros cuadrados', '2,4 metros cuadrados'); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: rombo 32 − centro 16 = 16 cuadros; 16 × 100 × 15 = 24.000 cm² = 2,4 m²; Emmanuel: 24 por zócalo → 3,6 m² */
if (64 / 2 - 4 * 4 !== 16 || 16 * 100 * 15 !== 24000 || 24 * 100 * 15 / 10000 !== 3.6 || 8 * 100 * 15 / 10000 !== 1.2 || 32 * 100 * 15 / 10000 !== 4.8) throw new Error('datos');
/* ------------------------------ tiempos de la voz ------------------------------ */
const tHoy = 7.5, tFie = 10.13, tTer = 14.1, tAzu = 18.51, tFal = 20.08, tCad = 24.82, tCm = 28.17, tEsq = 31.02, tPre = 37.1, tOpc = 43.21, tA = 44.42, tB = 46.51, tC = 48.63, tD = 50.34, tP0 = 52.5, tP1 = 54.3, tS1 = 54.35, tRom = 57.21, tQui = 61.85, tQue = 65.58, tS2 = 68.1, tMil = 72.69, tS3 = 75.19, tUn = 79.64, tCal = 84.11, tTar = 85.43, tEmm = 91.24, tLin = 94.3, tCom = 96.61, tLe = 98.27, tTr = 100.17, tCor = 102.13, tJun = 103.7, tFor = 107.26, tSob = 108.6, tDes = 108.97, tAso = 110.75, tSal = 112.44, tSi = 114.33, tResp = 116.19, tDa = 117.42, tDc = 121.12, tDd = 123.6, tOut = 126.68;
let preCam = null; const SLO = [96.6, 98.27], frz = congelar(tP0, tP1), mtime = t0 => { const q = frz(t0), t = (q >= SLO[0] && q < SLO[1]) ? SLO[0] + (q - SLO[0]) * .5 : q; if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZA.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 75% 70% at 50% 50%,transparent 50%,rgba(200,16,46,.6) 100%)' }, MW);
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1] + .05) / .05))).toFixed(3); });
const INK = '#1f2a44', CRE = '#fffef6';
const cD = [[0, '#2f80cc'], [.45, '#74bce6'], [.72, '#cfe8f2'], [.8, '#f4f6ea'], [1, '#6a7a5a']];
const CFG = { ext: ['C'], montes: .5, valle: ['#f2f8f4', .2], umbral: .95, bloom: .14, far: 1400, luces: {
  dia: { cielo: cD, sol: ['#fff0d6', 3.3, [-7, 10, 6]], hemi: ['#e2eef6', '#8a7a5a', 1.15], niebla: ['#c6dcea', .0026], relleno: .55, env: .65, disco: ['#fffbe6', [-50, 40, -80]] } } };

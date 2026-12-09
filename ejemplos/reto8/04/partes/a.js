/* =====================================================================
   Video 04 · Reto 8 · Pregunta 4 · La guía de aves (Jardín, Antioquia, amanecer con niebla) · respuesta A
   Película 3D · arriba la matemática, abajo la historia: nunca la misma información
   ===================================================================== */
const ATM = { base: 'atardecer', expo: 1.04, polvo: .4, nubes: ['#fff2de', '#c9b4ae', 11], montes: ['#46695c', '#6a8a7c', '#9cb3a8'], valle: '#f6eadb', niebla: ['#eadfce', .012], sol: ['#ffd39c', 3.1, [7, 6, -12]], disco: ['#fff4d2', 3.0, [55, 14, -110], true], hemi: ['#eaf0e6', '#56664a', 1.15], grado: { sh: [.93, .99, 1.04], hi: [1.06, 1, .9], mix: .35, sat: 1.1, sel: 0, hatch: .06, clar: .5, vig: .9 } };
const ZAT = ZN.cielo('amanecer'), VIDEO = { dur: 131.6, css: ZAT.css };
SENTS.splice(16, 1, { t0: 47.94, t1: 50.85, es: 'A: la diferencia entre el precio de venta y el costo de impresión;' }, { t0: 50.92, t1: 52.9, es: 'B: el precio de venta;' }, { t0: 53.1, t1: 55.2, es: 'C: el costo de impresión;' }, { t0: 55.34, t1: 58.14, es: 'y D: la suma del precio de venta y el costo de impresión.' });
{ const q = SENTS.find(x => x.es.startsWith('Pausa')); q.t1 = 60.7; SENTS.forEach(x => { x.es = x.es.replace('Con ene guías', 'Con n guías').replace('precio por ene, igual a la inversión, más costo por ene', 'precio por n, igual a la inversión, más costo por n').replace('términos con ene', 'términos con n').replace('costo, por ene, igual', 'costo, por n, igual').replace('Ene es la', 'n es la').replace('son trescientas.', 'son 300.').replace('son trescientas guías', 'son 300 guías').replace('son doscientas', 'son 200'); }); }
const { clamp: cl, lerp: lp, ease } = P3D, U = (a, b, t) => ease(cl((t - a) / (b - a))), sm = (a, b, x) => { x = cl((x - a) / (b - a)); return x * x * (3 - 2 * x); };
/* datos verificados: 2.400.000 ÷ 8.000 = 300; 30.000 − 22.000 = 8.000 → 300; 30.000 − 18.000 = 12.000 → 200 */
if (2400000 / 8000 !== 300 || 2400000 / (30000 - 22000) !== 300 || 2400000 / (30000 - 18000) !== 200) throw new Error('datos');
/* ------------------------------ tiempos de la voz ------------------------------ */
const tAma = 4.6, tSal = 8.89, tFot = 12.64, tAni = 15.12, tCua = 20.59, tInv = 23.23, tUna = 27.43, tImp = 29.42, tSolo = 33.49, tSin = 35.77, tPreg = 38.52, tOpc = 47.15, tA = 47.94, tB = 50.92, tC = 53.1, tD = 55.34, tP0 = 59.0, tP1 = 61.1, tS1 = 61.22, tN = 64.74, tS2 = 69.65, tRe = 72.56, tS3 = 76.19, tDes = 77.5, tBas = 82.08, tEj = 83.53, tEj2 = 85.03, tPero = 87.84, tTre = 91.05, tDos = 92.9, tC22 = 93.97, tC18 = 97.48, tUn = 100.08, tBaja = 102.1, tSube = 106.52, tSon = 109.11, tCel = 109.89, tResp = 113.46, tRb = 114.85, tRc = 115.87, tRd = 119.07, tOut = 121.39;
let preCam = null; const SLO = [104.2, 105.97], frz = congelar(tP0, tP1), mtime = t0 => { const q = frz(t0), t = (q >= SLO[0] && q < SLO[1]) ? SLO[0] + (q - SLO[0]) * .5 : q; if (preCam) preCam(t); return t; };
boot(VIDEO);
const { BG, Z, MV } = buildStage(ZAT.fondo); P3D.decorarZona(BG, 'mediodia'); MV.style.display = 'none'; const MW = document.getElementById('movieW');
window.ESPERAR = window.ESPERAR || []; let peli = null, fotoPortada = null;
const vin = h('div', { class: 'abs', style: 'inset:0;z-index:3;pointer-events:none;opacity:0;background:radial-gradient(ellipse 70% 65% at 55% 45%,transparent 45%,rgba(255,206,120,.55) 100%)' }, MW);
CUSTOM.push(t => { vin.style.opacity = (cl((t - SLO[0] + .1) / .3) * (1 - cl((t - SLO[1] + .05) / .05))).toFixed(3); });
const INK = '#1f3a2e', CRE = '#fffef6';
const cA = [[0, '#7fa6c4'], [.35, '#c4d4d8'], [.56, '#f4dcc2'], [.7, '#ffd9a6'], [.8, '#f8c890'], [1, '#6a7a5c']];
const CFG = { ext: ['B'], montes: .6, valle: ['#f6eadb', .34], umbral: .95, bloom: .2, far: 1500, luces: {
  alba: { cielo: cA, sol: ['#ffd39c', 3.0, [7, 6, -12]], hemi: ['#eef2ea', '#5a6a4a', 1.2], niebla: ['#ece2d2', .0125], relleno: .72, env: .6, disco: ['#fff4d2', [55, 14, -110]] },
  manana: { cielo: cA, sol: ['#ffe2b4', 3.3, [7, 9, -11]], hemi: ['#eef4ee', '#5a6a4a', 1.25], niebla: ['#e8e4d8', .0075], relleno: .7, env: .6, disco: ['#fff8e0', [55, 24, -110]] } } };

/* =====================================================================
   Muestra · Escenarios AlexRMate 2.0 (motor/escenarios.js), 21 s, 9:16.
   Dos paneles a la vez, tres bloques de 7 s:
     0–7    Finca de moras (sol)          ·  Primer plano de animales bajo la lluvia (tarde)
     7–14   Desierto de día con viento    ·  El mismo desierto de noche: observatorio que se abre
     14–21  Laboratorio, plano general    ·  El mismo laboratorio, segunda cámara en plano medio
   Personajes 2.0 actuando dentro de los escenarios. Sin voz: sonido ambiente.
   ===================================================================== */
const VIDEO = { dur: 21, css: { '--ink': '#2B2D42', '--inkrgb': '43,45,66', '--shadow': '43,45,66', '--cream': '#fbf3e3', '--data': '#4F86C6', '--hi': '#F4A261' } };
const INK = '#2B2D42', E = Escena, BLOQ = [[0, 7], [7, 14], [14, 21]];
const ASP_CAMPESINO = { skin: '#c98d66', skinD: '#ad7553', hair: '#2b211c', coat: '#5b7f3a', coatD: '#46652c', pants: '#3d3a36', hat: '#e9dcc0', hatB: '#8a5a36', seed: 3, shoe: '#4a3a2e', cuerpo: 'h', peinado: 'corto' };
const ASP_GEOLOGO = { skin: '#d9a47e', skinD: '#c08a66', hair: '#3b2a22', coat: '#c8553d', coatD: '#a8442f', pants: '#2b2d42', hat: '#4F86C6', hatB: '#f4a261', scarf: '#f4a261', beard: true, seed: 1, shoe: '#5a4636' };
const ASP_CIENTIFICA = { skin: '#e2ad8a', skinD: '#c99273', hair: '#2a1d18', coat: '#f3f6f8', coatD: '#d3dae0', pants: '#33415c', pony: true, glasses: true, seed: 5.1,
  hairD: 'M-25 -34 Q-24 -62 2 -61 Q26 -60 26 -36 Q12 -52 -6 -48 Q-18 -44 -25 -30 Z', peinado: 'cola', cuerpo: 'm', rubor: .18, shoe: '#2b2d42', shirt: '#4F86C6' };
const fab = { fabrica: makePersona2 };

/* cada escena: { g, upd(t), viento } ; capas: fondo → actores → frente */
function capas(svg) { const cam = s('g', {}, svg); return { cam, fondo: s('g', {}, cam), act: s('g', {}, cam), frente: s('g', {}, cam) }; }

function fincaSol(svg) {
  const viento = t => 20 + 25 * Math.sin(t * .7); E.luzEscena({ sol: [180, 110], hora: 'dia', viento });
  const L = capas(svg), suelo = x => 548;
  const U = [E.cielo(L.fondo, { horizonte: 400, nubes: 5 }),
    E.cordillera(L.fondo, { capas: [{ base: 330, alto: 150, color: '#7f9bb0', lejania: .5, suave: true, octavas: 4 }, { base: 380, alto: 120, color: '#5d8a5a', lejania: .3, suave: true, octavas: 3, parcelas: 18, arboles: 16, colorVeg: '#3f6b3c' }, { base: 440, alto: 90, color: '#6f9a4c', lejania: .1, suave: true, octavas: 2, parcelas: 10, arboles: 14, colorVeg: '#456f34' }] }),
    E.terreno(L.fondo, { suelo: x => 470 + 10 * Math.sin(x / 140), tipo: 'pasto', densidad: 120, fondo: 760 }), E.arbol(L.fondo, { x: 90, y: 470, alto: 250, tipo: 'palma' }),
    E.casa(L.fondo, { x: 640, y: 470, ancho: 260, alto: 95 }), E.arbol(L.fondo, { x: 935, y: 480, alto: 200 }),
    E.vaca(L.fondo, { x: 330, y: 492, esc: .55, raza: 'holstein' }), E.vaca(L.fondo, { x: 470, y: 486, esc: .5, raza: 'cebu', dir: -1, semilla: 12 }),
    E.gallina(L.fondo, { x: 560, y: 520, esc: .95, color: 'roja' }), E.gallina(L.fondo, { x: 600, y: 526, esc: .9, color: 'blanca', dir: -1, semilla: 6 }), E.gallina(L.fondo, { x: 530, y: 532, esc: .9, color: 'pinta', semilla: 9 }),
    E.mariposas(L.frente, { zona: [100, 430, 900, 560] }), E.aves(L.fondo, { zona: [300, 80, 1000, 220] })];
  const camp = crearActor(L.act, ASP_CAMPESINO, Object.assign({ x: 30, sc: .62, cara: 1, suelo }, fab));
  const tL = camp.caminar(.3, 300, { pasos: 2.6 }); camp.mirar(tL - .4, t => [560, 515]); camp.animo(tL, 'alegria'); camp.pose(tL + .4, { handR: [44, -30], manoR: 'abierta' }, .5); camp.pose(tL + 2.2, { handR: null, manoR: 'puno' }, .6);
  camp.hornear();
  U.push(E.cultivoMora(L.frente, { base: 652, filas: 3, separacion: 60, x0: -20, x1: 1030 }));
  return { g: L.cam, viento, upd: t => { U.forEach(u => u(t)); camp.upd(t); } };
}

function animalesLluvia(svg) {
  const viento = t => 55 + 30 * Math.sin(t * .9); E.luzEscena({ sol: [830, 150], hora: 'tarde', viento });
  const L = capas(svg);
  const U = [E.cielo(L.fondo, { horizonte: 360, nubes: 6, semilla: 8 }),
    E.cordillera(L.fondo, { capas: [{ base: 330, alto: 120, color: '#8d8fb0', lejania: .55, suave: true, octavas: 4 }, { base: 372, alto: 70, color: '#6f8f5a', lejania: .25, suave: true, octavas: 3, arboles: 12, colorVeg: '#4a6b3c' }] }),
    E.terreno(L.fondo, { suelo: x => 380, tipo: 'pasto', densidad: 160, fondo: 760 }), E.arbol(L.fondo, { x: 120, y: 400, alto: 260 }),
    E.vaca(L.fondo, { x: 760, y: 470, esc: 1.15, raza: 'holstein', dir: -1, cabeza: 'alerta', semilla: 21 }),
    E.vaca(L.fondo, { x: 380, y: 560, esc: 1.7, raza: 'cebu', cabeza: 'auto', semilla: 4 }),
    E.gallina(L.frente, { x: 130, y: 668, esc: 2.7, color: 'roja', semilla: 2 }), E.gallina(L.frente, { x: 640, y: 690, esc: 2.9, color: 'pinta', dir: -1, semilla: 7 }),
    E.gallina(L.frente, { x: 820, y: 640, esc: 2.4, color: 'blanca', dir: -1, camina: [[1.2, 3.4, 110], [4.6, 6.2, 60]], semilla: 5 }),
    E.lluvia(L.frente, { intensidad: .75, suelo: x => 700, desde: .8 })];
  E.tinte(L.frente);
  return { g: L.cam, viento, upd: t => U.forEach(u => u(t)) };
}

function desiertoDia(svg) {
  const viento = t => -120 - 60 * Math.max(0, Math.sin((t - 8) * 1.2)); E.luzEscena({ sol: [800, 120], hora: 'dia', viento });
  const L = capas(svg), suelo = x => 560 + 14 * Math.sin(x / 170);
  const U = [E.cielo(L.fondo, { horizonte: 440, nubes: 5 }),
    E.cordillera(L.fondo, { capas: [{ base: 400, alto: 200, color: '#b6a3b9', lejania: .55, nieve: true }, { base: 445, alto: 150, color: '#b98c7c', lejania: .28, estratos: true, octavas: 4 }, { base: 490, alto: 125, color: '#ad7a60', lejania: .08, estratos: true, detalle: true, vegetacion: 30, suave: true, octavas: 3 }] }),
    E.dunas(L.fondo, { capas: [{ base: 500, alto: 40, lejania: .3 }, { base: 540, alto: 45, lejania: .12 }] }), E.terreno(L.fondo, { suelo, tipo: 'arena', densidad: 140 }),
    E.rocas(L.fondo, [{ x: 180, y: 600, r: 34 }, { x: 880, y: 590, r: 14 }]), E.arbol(L.fondo, { x: 820, y: 610, alto: 150, tipo: 'cactus' }),
    E.aves(L.fondo, { tipo: 'condor', zona: [200, 110, 800, 200] }), E.rocas(L.frente, [{ x: 640, y: 680, r: 30 }])];
  const geo = crearActor(L.act, ASP_GEOLOGO, Object.assign({ x: 1090, sc: .95, cara: -1, suelo }, fab));
  const tL = geo.caminar(7.3, 420, { pasos: 2.4 }); geo.mirar(tL - .3, t => [500, 160]); geo.pose(tL + .2, { handR: [40, -62], manoR: 'abierta' }, .5); geo.animo(tL + .2, 'sorpresa');
  geo.pose(tL + 1.6, { handR: [46, -40], manoR: 'senalar' }, .5); geo.animo(tL + 1.8, 'alegria');
  geo.hornear();
  const cola = crearCadena(geo.delante, { ancla: t => geo.cuello(t), n: 6, largo: 8, color: ASP_GEOLOGO.scarf, grosor: [13, 9], viento: (t, x, y) => [viento(t) * 1.3, -10], rigidez: 60, forma: t => [.35, .94] });
  return { g: L.cam, viento, upd: t => { U.forEach(u => u(t)); geo.upd(t); cola(t); } };
}

function desiertoNoche(svg) {
  const viento = t => -50; E.luzEscena({ sol: [830, 95], hora: 'noche', viento });
  const L = capas(svg), suelo = x => 560 + 14 * Math.sin(x / 170);
  const U = [E.cielo(L.fondo, { horizonte: 440, nubes: 3, semilla: 11 }),
    E.cordillera(L.fondo, { capas: [{ base: 400, alto: 200, color: '#b6a3b9', lejania: .55, nieve: true }, { base: 445, alto: 150, color: '#b98c7c', lejania: .28, estratos: true, octavas: 4 }, { base: 490, alto: 125, color: '#ad7a60', lejania: .08, estratos: true, detalle: true, suave: true, octavas: 3 }] }),
    E.dunas(L.fondo, { capas: [{ base: 500, alto: 40, lejania: .3 }, { base: 540, alto: 45, lejania: .12 }] }), E.terreno(L.fondo, { suelo, tipo: 'arena', densidad: 120 }),
    E.arbol(L.fondo, { x: 790, y: 612, alto: 160, tipo: 'cactus' }), E.rocas(L.fondo, [{ x: 140, y: 640, r: 26 }])];
  const obs = E.observatorio(L.fondo, { x: 360, y: 575, r: 72 });
  E.tinte(L.frente);
  return { g: L.cam, viento, upd: t => { U.forEach(u => u(t)); obs(t, smooth(clamp((t - 8.6) / 2.6))); } };
}

function laboratorioEsc(svg, plano) {
  E.luzEscena({ sol: [60, 200], hora: 'dia', viento: t => 0 });
  const L = capas(svg), lab = E.laboratorio(L.fondo, { pizarra: ['PV = nRT', 'C₁V₁ = C₂V₂', 'pH = −log[H₃O⁺]'] });
  const cient = crearActor(L.act, ASP_CIENTIFICA, Object.assign({ x: 112, sc: 1.18, cara: 1, suelo: x => 728 }, fab));
  cient.mirar(14, t => [430, 520]); cient.animo(14, 'concentracion');
  cient.pose(15.4, { handR: [68, 16], manoR: 'senalar' }, .5); cient.mirar(15.3, t => [430, 380]);
  cient.pose(17.6, { handR: [40, -10], manoR: 'abierta' }, .5); cient.mirar(17.5, t => [560, 300]);
  cient.pose(19.0, { handR: [46, 22], manoR: 'pulgar' }, .45); cient.animo(19.0, 'alegria'); cient.mirar(18.9, .1);
  cient.hornear();
  const cam = crearCamara(L.cam, { ancho: 1010, alto: 720, limites: { x0: 0, y0: 0, x1: 1010, y1: 720 } });
  if (plano === 'medio') cam.plano(14, { tipo: 'general', corte: true }).plano(14.6, { tipo: 1.75, objetivo: [300, 430], dur: 1.8 }).plano(18.6, { tipo: 1.45, objetivo: [300, 420], dur: 1.2 });
  else cam.plano(14, { tipo: 1.06, objetivo: [505, 360], corte: true, deriva: .01 });
  return { g: L.cam, viento: t => 0, upd: t => { lab(t); cient.upd(t); cam.upd(t); } };
}

/* ======================= ARMADO DE LA PÁGINA ======================= */
boot(VIDEO);
h('div', { id: 'bg', style: 'background:linear-gradient(180deg,#E3EEF2 0%,#FFF6E8 55%,#E8EFE2 100%)' }, ST);
h('div', { id: 'lija' }, ST);
const caja = (top) => { const w = h('div', { class: 'abs', style: `left:30px;top:${top}px;width:1020px;height:730px;border-radius:26px;overflow:hidden;border:5px solid ${INK};box-shadow:8px 12px 16px rgba(43,45,66,.28);z-index:10;background:#cfe0ea` }, ST);
  const sv = s('svg', { width: 1010, height: 720, viewBox: '0 0 1010 720', style: 'position:absolute;left:0;top:0' }); w.appendChild(sv); return sv; };
strip(ST, 'Muestra · escenarios AlexRMate 2.0', 540, 22, 50, 'ink');
const SVA = caja(170), SVB = caja(982);
// cada bloque construye sus dos escenas en un grupo propio; solo se actualiza (y se muestra) el bloque activo
const ESCENAS = [[fincaSol, animalesLluvia], [desiertoDia, desiertoNoche], [sv => laboratorioEsc(sv, 'general'), sv => laboratorioEsc(sv, 'medio')]];
const TXT = [['Finca de moras · día soleado', 'Primer plano · cebú, holstein y gallinas bajo la lluvia', 'Luz, nubes, montañas con parcelas, cultivo, casa de teja', 'Animales con anatomía real que pastan, rumian y picotean'],
  ['Desierto de Atacama · viento y cóndor', 'El mismo desierto de noche · el observatorio se abre', 'Dunas con arena que vuela, estratos y nieve en la cordillera', 'Una sola luz por escena: el día y la noche cambian todo'],
  ['Laboratorio · plano general', 'Segunda cámara · plano medio de la científica', 'Reactivos, campana, balanza, agitador, bureta y monitor', 'Equipos que funcionan: burbujas, gotas, lectura y curva de pH']];
const bloques = ESCENAS.map(([fa, fb], i) => {
  const ga = s('g', {}, SVA), gb = s('g', {}, SVB), A = fa(ga), B = fb(gb), [a, b] = BLOQ[i];
  const ta = strip(ST, TXT[i][0], 540, 112, 38, 'red'), tb = strip(ST, TXT[i][1], 540, 922, 34, 'teal');
  const c1 = strip(ST, TXT[i][2], 540, 1742, 34, ''), c2 = strip(ST, TXT[i][3], 540, 1818, 32, 'gold');
  const w = [[a + (i ? .35 : 0), b - .35]]; [ta, tb, c1, c2].forEach(e => win(e, w, .3));
  if (i) { sfx('whoosh', a - .2, .8); sfx('paper', a, .6); }
  return { ga, gb, A, B, a, b };
});
CUSTOM.push(t => {
  bloques.forEach(({ ga, gb, A, B, a, b }, i) => {
    const op = i === 0 ? clamp((b + .2 - t) / .4) : i === 2 ? clamp((t - a + .2) / .4) : Math.min(clamp((t - a + .2) / .4), clamp((b + .2 - t) / .4));
    const vis = op > 0; ga.style.display = gb.style.display = vis ? '' : 'none'; ga.setAttribute('opacity', op.toFixed(3)); gb.setAttribute('opacity', op.toFixed(3));
    if (!vis) return;
    E.ESC.viento = A.viento; A.upd(t); E.ESC.viento = B.viento; B.upd(t);
  });
});
document.fonts.ready.then(() => { window.READY = true; });

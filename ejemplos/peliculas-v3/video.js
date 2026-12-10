/* =====================================================================
   Muestra · Películas v3 (dic-2026): película sin marco, fundida con la zona de arriba,
   reparto fijo (pelo y piel iguales en todos los planos) y sombra proyectada.
   Cuadro único para comparar con la versión anterior del motor.
   ===================================================================== */
const VIDEO = { dur: 4, css: { '--ink': '#14213D', '--inkrgb': '20,33,61', '--shadow': '20,33,61', '--cream': '#fff6e5', '--data': '#2a7fb8', '--hi': '#FCA311' } };
boot(VIDEO);
const { Z, MV } = buildStage('linear-gradient(#DCEEFB 0%, #eaf3f8 55%, #FFF6E5 100%)');
const V3 = typeof reparto === 'function';
const DEF = {
  mariana: { skin: '#c48a62', hair: '#4a2c20', peinado: 'largo', cuerpo: 'm', coat: '#2a9d8f', pants: '#264653', shoe: '#3a3330', seed: 2.3, rubor: .2 },
  julian: { skin: '#a06a48', hair: '#1c1412', peinado: 'corto', coat: '#e76f51', pants: '#3d405b', shoe: '#4a3a2e', seed: 1.1 },
};
const R = V3 ? reparto(DEF) : DEF;
const mk = V3 ? actor : (p, a, o) => crearActor(p, a, Object.assign({}, o, { fabrica: makePersona2 }));
// ---- zona de arriba: la matemática, libre sobre el fondo ----
const TX = (txt, top, size, col, extra = '') => h('div', { class: 'ctr', style: `top:${top}px;font:700 ${size}px/1.1 Poppins;color:${col};${extra}` }, Z, txt);
TX('Velocidad media', 170, 54, '#2a7fb8');
TX('v = d ÷ t', 270, 120, '#14213D');
TX('v = 1.200 m ÷ 300 s', 450, 78, '#14213D');
TX('v = 4 m/s', 600, 130, '#C8102E', 'text-shadow:0 6px 14px rgba(200,16,46,.25)');
TX('¿Llegan antes de que cierre la tienda?', 800, 44, '#14213D', 'opacity:.85');
// ---- franja del español y del inglés ----
h('div', { class: 'ctr', style: 'top:934px;height:54px' }, ST, '<span style="background:rgba(8,11,24,.84);color:#fff;font:700 38px/54px Poppins;padding:0 26px;border-radius:28px">Mariana mide la ruta: 1.200 metros</span>');
h('div', { class: 'ctr', style: 'bottom:60px;font:700 49px/1.03 ArialX, Arial;color:#fff;text-shadow:0 0 6px #C8102E,0 0 6px #C8102E,0 0 6px #C8102E' }, ST, 'Mariana measures the route: 1,200 meters');
// ---- la película (plano general) ----
const E = Escena; E.luzEscena({ sol: [820, 120], hora: 'dia' });
const cam = s('g', {}, MV), fondo = s('g', {}, cam), act = s('g', {}, cam), suelo = () => 590;
const U = [E.cielo(fondo, { horizonte: 420, nubes: 5 }),
  E.cordillera(fondo, { capas: [{ base: 360, alto: 150, color: '#8fb3c9', lejania: .5, suave: true, octavas: 4 }, { base: 430, alto: 110, color: '#7fae7a', lejania: .3, suave: true, octavas: 3, arboles: 14, colorVeg: '#4f7f4a' }] }),
  E.terreno(fondo, { suelo: x => 520 + 8 * Math.sin(x / 150), tipo: 'pasto', densidad: 90, fondo: 760 }),
  E.casa(fondo, { x: 700, y: 520, ancho: 240, alto: 95 }), E.arbol(fondo, { x: 120, y: 525, alto: 230 })];
const camino = s('path', { d: 'M0 600 L1010 585 L1010 640 L0 660 Z', fill: '#e9d6b0', opacity: .9 }, act);
const mar = mk(act, R.mariana, { x: 360, sc: 1.05, cara: 1, suelo });
const jul = mk(act, R.julian, { x: 560, sc: 1.05, cara: -1, suelo });
mar.animo(0, 1); jul.animo(0, 3); mar.hornear(); jul.hornear();
CUSTOM.push(t => { U.forEach(u => u && u(t)); mar.upd(t); jul.upd(t); });
document.fonts.ready.then(() => { window.READY = true; });

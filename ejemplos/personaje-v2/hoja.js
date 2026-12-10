/* Hoja de modelo de Ignacio 2.0: 3 vistas de cuerpo entero + 6 gestos en primer plano + Florencia por receta + el original */
ST = document.getElementById('stage');
const sv = s('svg', { width: 1600, height: 1500, viewBox: '0 0 1600 1500', style: 'position:absolute;left:0;top:0' }); ST.appendChild(sv);
s('rect', { x: 0, y: 0, width: 1600, height: 1500, fill: '#fbf3e3' }, sv);
const T2 = (x, y, txt, sz = 26, col = '#2B2D42') => s('text', { x, y, 'font-family': 'Poppins', 'font-weight': 700, 'font-size': sz, fill: col, 'text-anchor': 'middle' }, sv, txt);
const IGN = { skin: '#d9a47e', hair: '#3b2a22', coat: '#4F86C6', pants: '#2b2d42', hat: '#c8553d', hatB: '#f4a261', scarf: '#f4a261', beard: true, seed: 1, shoe: '#5a4636' };
const FLO = { skin: '#e8b996', hair: '#5a3326', coat: '#C8553D', pants: '#3d405b', peinado: 'cola', glasses: true, cuerpo: 'm', seed: 2.3, shoe: '#3a3330', rubor: .22, iris: '#4a3020' };
const piso = (y) => s('line', { x1: 40, x2: 1560, y1: y, y2: y, stroke: '#d9cdb8', 'stroke-width': 3 }, sv);
piso(700);
// original
T2(170, 60, 'Antes (makePerson)', 24, '#c94336');
const viejo = makePerson(sv, { skin: '#d9a47e', skinD: '#c08a66', hair: '#3b2a22', coat: '#4F86C6', coatD: '#3d6fa8', pants: '#2b2d42', hat: '#c8553d', hatB: '#f4a261', scarf: '#f4a261', beard: true, seed: 1 });
viejo({ x: 170, y: 700, sc: 2.2, face: 1 }, 0);
// tres vistas
T2(800, 60, 'Ignacio 2.0 · frente · tres cuartos · casi perfil', 26);
const vistas = [[470, 0], [800, 40], [1130, 78]].map(([x, yaw]) => { const p = makePersona2(sv, IGN); p({ x, y: 700, sc: 2.2, face: 1, yaw, moving: false }, 0); return p; });
// Florencia por receta
T2(1420, 60, 'Florencia (receta)', 24, '#1f7a4d');
const flo = makePersona2(sv, FLO); flo({ x: 1420, y: 700, sc: 2.05, face: -1, moving: false }, 0);
// gestos
T2(800, 760, 'Seis gestos (primer plano)', 26);
const G = ['neutro', 'alegria', 'preocupacion', 'sorpresa', 'concentracion', 'enojo'];
G.forEach((m, i) => { const x = 160 + i * 256, gg = s('g', {}, sv); const p = makePersona2(gg, IGN); p({ x: x - 10, y: 1075 + 242 * 4.2, sc: 4.2, face: 1, mood: m, moving: false }, 1.0);
  const cp = s('clipPath', { id: 'cg' + i }, sv); s('rect', { x: x - 120, y: 790, width: 240, height: 560, rx: 20 }, cp); gg.setAttribute('clip-path', `url(#cg${i})`);
  s('rect', { x: x - 120, y: 790, width: 240, height: 560, rx: 20, fill: 'none', stroke: '#d9cdb8', 'stroke-width': 3 }, sv); T2(x, 1390, m, 24); });
document.fonts.ready.then(() => { window.READY = true; });
window.seek = () => {}; window.DUR = 1;

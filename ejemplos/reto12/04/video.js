/* =====================================================================
   Reto 12 · Video 04 · «La cata de Bitaco» (Valle del Cauca, en la mañana)
   Abajo: formato Grabado ukiyo-e (motor/formatos/ukiyoe/hanga.js)
   Arriba: formato Suizo (motor/formatos/swiss-motion/suizo.js)
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 146.4, css: { '--ink': '#2b2b2b', '--inkrgb': '43,43,43', '--shadow': '40,30,20', '--cream': '#ECEAE4', '--data': '#E8501E', '--hi': '#E8501E' } };
const EN = ['Half of what?', 'The typical mistake is thinking the tea cools to half every ten minutes.', 'Bitaco, Valle del Cauca.', 'Doña Esmeralda, the taster, pours the sample cup:',
  'tomorrow a batch leaves for export, and her tasting decides whether it travels.', 'The room is at 20 degrees.', "The tea's temperature is modeled like this:",
  '20 + 64 times one half raised to time over 10, with time in minutes.', 'Hamilton, her assistant, states:', '"Every 10 minutes, the tea\'s temperature drops by half."', 'Is he right?',
  'A:', 'yes, because the factor one half appears every 10 minutes.', 'B:', 'yes, because first it drops 32 degrees and then 16.', 'C:', 'no, because it drops 32 degrees every 10 minutes.',
  'D:', 'no, because what halves is the difference with the 20 degrees of the room.', 'Pause and try it.', 'Step 1:', 'at minute 0, one half to the 0 is one:', '20 + 64, 84 degrees.',
  'Step 2:', 'at 10 minutes, 20 + 32, 52 degrees.', 'Half would be 42.', "It isn't.", 'Step 3:', 'what does halve?', 'The difference with the room:', '64, 32, 16.', 'The 20 stays fixed.',
  'In the tasting room:', '84, 52, 36.', 'The tea approaches the 20 of the room, but never goes below it.', 'But Hamilton trusts his half.', 'At 10 minutes he expects 42 and takes a sip.',
  'The tea is at 52:', 'he burns his tongue.', 'Doña Esmeralda hands him a glass of water… at room temperature, of course.', 'The answer is D.', 'A fails:', 'the factor one half only multiplies the 64.',
  'B fails:', 'the drops are true, but the temperature does not halve.', 'And C fails:', 'from 10 to 20 minutes it drops 16, not 32.', 'What topic do you want solved?', 'Write it in the comments.',
  'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(19).t0, tP1 = F(19).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: T(0) = 84, T(10) = 52, T(20) = 36; mitad de 84 = 42 ≠ 52; diferencias 64, 32, 16; bajadas 32 y 16

/* =================== reparto (de perfil, el mismo pelo y piel en todos los planos) =================== */
const P = UK.PAL;
const ESM = { piel: '#c99a74', pelo: '#1d1714', peinado: 'mono', canas: '#c9c3b8', camisa: '#2f4f73', patron: 'puntos', delantal: true, pantalon: '#3a3f55', arrugas: true, cuello: true };
const HAM = { piel: '#a8714f', pelo: '#1d1714', peinado: 'corto', camisa: '#5f7d3a', patron: 'rayas', patronCol: 'rgba(40,60,25,.35)', pantalon: '#2f3542', cuello: true };
const REC1 = { piel: '#b98563', pelo: '#2a1d16', peinado: 'mono', camisa: '#c9a45c', pantalon: '#3a4152', sombrero: '#d8bf7a', cinta: '#2f4f73', canasto: true };
const REC2 = { piel: '#8f5e42', pelo: '#1d1714', peinado: 'corto', camisa: '#8db0c6', pantalon: '#2f3542', sombrero: '#d8bf7a', cinta: '#b8412f', canasto: true };
const TETE = '#a8692c';   // el té en la taza

/* =================== SET A · el paisaje de Bitaco (mañana) =================== */
const crestas = (y0, amp, f, seed, x0 = -200, x1 = 2600) => { const r = []; for (let x = x0; x <= x1; x += 40) r.push([x, y0 + (UK.vnoise(x * f + seed) - .5) * 2 * amp + Math.sin(x * f * 2.3 + seed) * amp * .3]); return r; };
const SIERRA1 = crestas(320, 46, .0022, 3), SIERRA2 = crestas(392, 40, .0031, 9);
const COLINAS = [
  { pts: [[620, 800], [760, 560], [980, 470], [1300, 452], [1600, 476], [1820, 560], [1960, 800]], col: '#9fc062', fila: '#5c8a37', inc: -.2 },
  { pts: [[-200, 800], [-60, 600], [200, 505], [470, 488], [760, 520], [1000, 640], [1100, 800]], col: '#acc96a', fila: '#4f7d2f', inc: .22 },
  { pts: [[1500, 800], [1640, 640], [1900, 540], [2150, 525], [2420, 600], [2600, 800]], col: '#acc96a', fila: '#4f7d2f', inc: -.24 }];
const CAMINO = [[1310, 474], [1240, 520], [1350, 575], [1180, 640], [1300, 700], [1160, 790]];
function enCamino(u) { const n = CAMINO.length - 1, k = Math.min(n - 1, Math.floor(u * n)), f = u * n - k; return [lerp(CAMINO[k][0], CAMINO[k + 1][0], f), lerp(CAMINO[k][1], CAMINO[k + 1][1], f), Math.sign(CAMINO[k + 1][0] - CAMINO[k][0])]; }
function colina(c, t) {
  const g = UK.g; UK.forma(c.pts, c.col, { lw: 0 });
  g.save(); g.beginPath(); UK.suave(g, c.pts, true); g.clip();
  // surcos de té: franjas paralelas inclinadas (nunca convergen), con el borde de arriba hecho de matas
  const xs = c.pts.map(q => q[0]), x0 = Math.min(...xs) - 200, x1 = Math.max(...xs) + 200;
  for (let y = 420; y < 860; y += 26) { const top = [], bot = []; for (let x = x0; x <= x1; x += 18) { const yy = y + (x - 1200) * c.inc; top.push([x, yy - 4 - Math.abs(Math.sin(x * .19 + y)) * 5]); bot.push([x, yy + 9]); }
    UK.forma(top.concat(bot.reverse()), c.fila, { lw: 0, recta: true }); UK.linea(top, 1.3, { col: '#2f3f22', recta: true }); }
  g.restore(); UK.tallar(c.pts.slice(1, -1), 3.4, { seed: c.pts[2][0] });
}
function arbol(x, y, s = 1, t = 0) { const sw = Math.sin(UK.ocho(t) * 1.3 + x) * 2 * s; UK.forma([[x - 5 * s, y], [x + 5 * s, y], [x + 3 * s + sw, y - 70 * s], [x - 3 * s + sw, y - 70 * s]], P.madera, { lw: 1.6, recta: true });
  [[-26, -76, 34, 12], [22, -86, 30, 11], [-4, -104, 34, 13], [-30, -116, 22, 9], [18, -122, 24, 10]].forEach(([dx, dy, rx, ry], i) => UK.elipse(x + dx * s + sw, y + dy * s, rx * s, ry * s, i % 2 ? P.pino : '#4c6b40', { lw: 1.8 })); }
function casa(x, y) { UK.rect(x, y - 46, 130, 46, P.blanco); UK.forma([[x - 14, y - 44], [x + 65, y - 82], [x + 144, y - 44]], '#a8553a', { recta: true, lw: 2.4 }); UK.rect(x + 54, y - 34, 22, 34, P.maderaD); UK.rect(x + 14, y - 34, 26, 18, P.cielo); UK.rect(x + 92, y - 34, 26, 18, P.cielo); }
function jeep(x, y, s, dir, t, cajas = 3) { const g = UK.g; g.save(); g.translate(x, y); g.scale(s * dir, s); const b = Math.abs(Math.sin(UK.ocho(t) * 12)) * 1.2;
  for (let i = 0; i < cajas; i++) UK.rect(-46 + (i % 2) * 22, -58 - Math.floor(i / 2) * 16 - b, 20, 15, P.maderaL, { lw: 1.6 });
  UK.forma([[-50, -30 - b], [30, -30 - b], [34, -44 - b], [52, -44 - b], [56, -30 - b], [62, -26 - b], [62, -10 - b], [-50, -10 - b]], '#2f5d62', { recta: true, lw: 2 });
  UK.forma([[30, -44 - b], [36, -64 - b], [40, -64 - b], [36, -44 - b]], P.sumiL, { recta: true, lw: 1.4 }); UK.rect(40, -42 - b, 12, 10, P.cieloL, { lw: 1.2 });
  for (const wx of [-34, 40]) { UK.elipse(wx, -8, 11, 11, P.sumi, { lw: 0 }); UK.elipse(wx, -8, 4.5, 4.5, P.grisL, { lw: 0 }); }
  g.restore(); }
function paisaje(t, o = {}) {
  const g = UK.g, tt = UK.ocho(t);
  g.drawImage(UK.bokashi('cielo04', 1200, 560, '#6f9fc4', .95, 0, { y0: 30, y1: 470, rough: 24 }), -200, 0, 2800, 560);
  UK.elipse(1520, 190 - (o.sol || 0) * 40, 56, 56, '#e9926a', { lw: 0 });
  UK.forma([[-200, 800]].concat(SIERRA1, [[2600, 800]]), '#9fbad0', { lw: 0, recta: true });
  UK.niebla(700 + tt * 4, 380, 1100, 44, P.papel, .92);
  UK.forma([[-200, 800]].concat(SIERRA2, [[2600, 800]]), '#5f86a8', { lw: 0, recta: true }); UK.linea(SIERRA2, 1.6, { col: P.gris, recta: true });
  UK.niebla(1800 - tt * 5, 452, 1300, 50, P.papel, .95);
  colina(COLINAS[0], t); casa(1238, 474); arbol(1560, 480, .8, t); arbol(980, 484, .7, t);
  // el camino que baja de la casa de cata
  UK.linea(CAMINO, 22, { col: '#d9c08a' }); UK.linea(CAMINO.map(([x, y]) => [x - 9, y]), 1.2, {}); UK.linea(CAMINO.map(([x, y]) => [x + 9, y]), 1.2, {});
  if (o.jeep != null) { const [jx, jy, d] = enCamino(o.jeep); jeep(jx, jy + 2, .9, d || 1, t, o.cajas ?? 3); }
  colina(COLINAS[1], t); colina(COLINAS[2], t); arbol(300, 512, 1, t); arbol(2240, 548, 1.1, t);
  UK.niebla(400 - tt * 3, 690, 900, 40, P.papel, .7);
  // recolectoras entre los surcos
  if (o.recolectoras !== false) { UK.persona(470, 640, 70, REC1, { dir: 1, t, brazo: Math.sin(tt * 5) > 0 ? 'frente' : 'reposo', cabeza: .25 }); UK.persona(560, 668, 70, REC2, { dir: -1, t: t + .3, brazo: Math.sin(tt * 5 + 1) > 0 ? 'frente' : 'reposo', cabeza: .2 });
    UK.persona(2060, 650, 66, REC1, { dir: -1, t: t + .6, brazo: Math.sin(tt * 4) > 0 ? 'frente' : 'reposo', cabeza: .25 }); }
  // pájaros
  for (let i = 0; i < 3; i++) { const bx = 900 + ((tt * 30 + i * 140) % 900), by = 230 + i * 26 + Math.sin(tt * 3 + i) * 6, f = Math.sin(tt * 10 + i) * 5; UK.linea([[bx - 10, by - f], [bx, by], [bx + 10, by - f]], 1.8, { recta: true }); }
}

/* =================== SET B · la sala de cata =================== */
const TAZAS = [320, 460, 600, 740, 880];
function taza(x, y, s = 1, vap = 0, t = 0, o = {}) { if (vap > 0) UK.vapor(x, y - 26 * s, 90 * s * (.4 + .6 * vap), t + x * .01, vap, { ancho: s });
  UK.forma([[x - 30 * s, y - 26 * s], [x + 30 * s, y - 26 * s], [x + 22 * s, y - 4 * s], [x + 12 * s, y], [x - 12 * s, y], [x - 22 * s, y - 4 * s]], P.blanco, { lw: 2.2, reg: false });
  UK.elipse(x, y - 26 * s, 30 * s, 6 * s, o.vacia ? P.blanco : TETE, { lw: 1.6 }); UK.linea([[x - 26 * s, y - 18 * s], [x + 26 * s, y - 18 * s]], 1.2, { col: '#5f7d8a' }); }
function reloj(x, y, r, min) { UK.elipse(x, y, r + 8, r + 8, P.madera, { lw: 2.4 }); UK.elipse(x, y, r, r, P.blanco, { lw: 1.8, reg: false });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, r0 = i % 3 ? r * .84 : r * .74; UK.linea([[x + Math.cos(a) * r0, y + Math.sin(a) * r0], [x + Math.cos(a) * r * .93, y + Math.sin(a) * r * .93]], i % 3 ? 1.6 : 3, { recta: true }); }
  const am = min / 60 * Math.PI * 2 - Math.PI / 2, ah = (9 + min / 60) / 12 * Math.PI * 2 - Math.PI / 2;
  UK.linea([[x, y], [x + Math.cos(ah) * r * .5, y + Math.sin(ah) * r * .5]], 5, { recta: true }); UK.linea([[x, y], [x + Math.cos(am) * r * .8, y + Math.sin(am) * r * .8]], 3.2, { recta: true }); UK.elipse(x, y, 4, 4, P.sumi, { lw: 0 }); }
function termometro(x, y) { UK.rect(x - 22, y, 44, 250, P.maderaL, { lw: 2 }); UK.rect(x - 6, y + 18, 12, 196, P.blanco, { lw: 1.4, reg: false });
  UK.rect(x - 3.5, y + 130, 7, 86, P.beni, { lw: 0 }); UK.elipse(x, y + 222, 11, 11, P.beni, { lw: 1.6 }); for (let i = 0; i < 9; i++) UK.linea([[x + 8, y + 30 + i * 20], [x + 15, y + 30 + i * 20]], 1.2, { recta: true }); }
function cajas(x, y, sellada = 0, t = 0) { for (let i = 0; i < 3; i++) { const cx = x + (i === 2 ? 40 : i * 82), cy = i === 2 ? y - 152 : y - 76;
    UK.rect(cx, cy, 78, 74, P.maderaL, { lw: 2 }); for (let k = 1; k < 3; k++) UK.linea([[cx + 2, cy + k * 24.6], [cx + 76, cy + k * 24.6]], 1.1, { recta: true }); }
  const g = UK.g; g.save(); g.font = "700 14px 'Shippori Mincho'"; g.fillStyle = P.sumi; g.textAlign = 'center'; g.fillText('BITACO', x + 39, y - 30); g.fillText('EXPORT.', x + 121, y - 30); g.restore();
  UK.rect(x + 100, y - 70, 26, 14, P.beni, { lw: 1.2 }); if (sellada > 0) UK.sello('VIAJA', x + 80, y - 116, 70, sellada, { rot: -.12 }); }
function sala(t, o = {}) {
  const g = UK.g;
  UK.rect(-60, -40, 1720, 680, '#e6d7b4', { lw: 0 }); g.drawImage(UK.bokashi('muro04', 600, 320, '#c39a5c', .5, 0, { y0: 0, y1: 300, rough: 18 }), -60, -20, 1720, 340); UK.rect(-60, 560, 1720, 80, P.maderaL, { lw: 0 }); UK.linea([[-60, 560], [1660, 560]], 2, { recta: true });
  // la ventana: el paisaje de afuera
  g.save(); g.beginPath(); g.rect(620, 110, 380, 320); g.clip(); g.translate(620, 110); g.scale(.42, .42); g.translate(-760, -190); paisaje(t, { recolectoras: o.recolectorasV !== false, sol: o.sol }); g.restore();
  UK.rect(604, 96, 412, 14, P.madera, { lw: 2 }); UK.rect(604, 430, 412, 16, P.madera, { lw: 2 }); UK.rect(604, 96, 16, 350, P.madera, { lw: 2 }); UK.rect(1000, 96, 16, 350, P.madera, { lw: 2 });
  UK.rect(803, 110, 10, 320, P.madera, { lw: 1.6 }); UK.rect(620, 262, 380, 9, P.madera, { lw: 1.6 });
  for (const bx of [-60, 520, 1070, 1580]) { UK.rect(bx, -40, 34, 680, P.madera, { lw: 2 }); UK.tallar([[bx + 10, 20], [bx + 12, 200], [bx + 9, 380], [bx + 11, 600]], 1.6, { col: P.maderaD, seed: bx }); UK.tallar([[bx + 23, 80], [bx + 21, 300], [bx + 24, 520]], 1.2, { col: P.maderaD, seed: bx + 7 }); } UK.rect(-60, -40, 1720, 30, P.maderaD, { lw: 2 });
  reloj(300, 170, 58, o.min ?? 10); termometro(1180, 130);
  // repisa con latas de té
  for (const yy of [330, 440]) { UK.rect(60, yy, 420, 12, P.madera, { lw: 1.8 }); [P.ocre, P.prus, P.verdeD, P.maderaD, P.ocre].forEach((cl, i) => { const hh = 46 + (i % 2) * 14; UK.rect(80 + i * 78, yy - hh, 54, hh, cl, { lw: 1.8 }); UK.rect(80 + i * 78, yy - hh + 10, 54, 10, P.blanco, { lw: 1, reg: false }); }); }
  cajas(1400, 640, o.sello || 0, t);
  // personas detrás de la mesa
  if (o.esm) UK.persona(o.esm.x ?? 540, 640, 300, ESM, Object.assign({ dir: 1, t }, o.esm));
  if (o.ham) UK.persona(o.ham.x ?? 990, 640, 312, HAM, Object.assign({ dir: -1, t: t + .3 }, o.ham));
  // la mesa de cata con las tazas
  UK.rect(120, 520, 1240, 24, P.maderaD, { lw: 2.4 }); UK.rect(136, 544, 1208, 96, P.madera, { lw: 2.2 }); for (let i = 1; i < 6; i++) UK.linea([[136 + i * 201, 548], [136 + i * 201, 636]], 1.2, { recta: true });
  const vs = o.vapores || [0, 0, 0, 0, 0]; TAZAS.forEach((x, i) => { if (o.sinTaza === i) return; taza(x, 520, 1, vs[i], t); });
  // la estufita y la tetera
  UK.rect(1180, 484, 120, 36, '#3b3b40', { lw: 2 }); UK.elipse(1240, 482, 40, 6, '#6a6a70', { lw: 1.4 });
  if (!o.teteraEnMano) tetera(1240, 476, 1, o.vaporTetera ?? .8, t);
  if (o.extra) o.extra(t);
}
function tetera(x, y, s, vap, t) { UK.vapor(x + 56 * s, y - 66 * s, 70 * s, t, vap, { ancho: s * .8 });
  UK.forma([[x - 40 * s, y], [x + 40 * s, y], [x + 46 * s, y - 30 * s], [x + 30 * s, y - 52 * s], [x - 30 * s, y - 52 * s], [x - 46 * s, y - 30 * s]], '#6b7278', { lw: 2.2 });
  UK.forma([[x + 40 * s, y - 30 * s], [x + 62 * s, y - 56 * s], [x + 68 * s, y - 62 * s], [x + 60 * s, y - 50 * s], [x + 44 * s, y - 18 * s]], '#6b7278', { lw: 1.8 });
  UK.linea([[x - 24 * s, y - 52 * s], [x - 20 * s, y - 80 * s], [x + 20 * s, y - 80 * s], [x + 24 * s, y - 52 * s]], 4, { col: P.maderaD }); UK.elipse(x, y - 54 * s, 14 * s, 4 * s, P.sumiL, { lw: 1.2 }); }
/* utilería en las manos (unidades locales de la persona) */
const conTetera = (g, k) => { g.save(); g.rotate(.32); g.scale(.26, .26); g.translate(0, 82); tetera(0, 0, 1, .7, mtime(0)); g.restore(); };
const conTaza = (g, k) => { g.save(); g.scale(.3, .3); taza(6, 16, 1, 0, 0); g.restore(); };
const conVaso = (g, k) => { g.save(); g.scale(.3, .3); UK.forma([[-14, -40], [14, -40], [11, 12], [-11, 12]], '#dfe9ee', { lw: 2, recta: true, reg: false }); UK.rect(-12, -18, 24, 28, '#bcd0d6', { lw: 0 }); g.restore(); };
const conHoja = (g, k) => { g.save(); g.rotate(Math.sin(mtime(0) * 14) * .5); UK.forma([[0, 0], [6, -9], [4, -20], [-1, -24], [-4, -12]], P.verde, { lw: 1 * k, reg: false }); g.restore(); };

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn }), C = (t, K) => ({ x: keys(K.map(k => [k[0], k[1]]), t), y: keys(K.map(k => [k[0], k[2]]), t), s: keys(K.map(k => [k[0], k[3]]), t) });
const tw = (t, a, d = .5) => clamp((t - a) / d);
/* apertura: el papel en blanco se retira en un barrido diagonal del baren, con borde irregular, y deja ver el grabado */
function imprime(c, r) { if (r >= 1) return; c.save(); c.beginPath(); const f = -260 + clamp(r) * 1700; c.moveTo(1080, 0); c.lineTo(1080, 770);
  for (let y = 770; y >= 0; y -= 22) c.lineTo(f - y * .45 + (UK.vnoise(y * .05 + 3) - .5) * 60, y); c.closePath(); c.clip(); c.drawImage(UK.TX.papel, 0, 0); c.restore(); }
// 1 · Bitaco: el grabado se imprime tabla por tabla
plano(5, (c, t) => { UK.usar(c, C(t, [[5, 1280, 420, 1.02], [F(3).t0, 1240, 430, 1.08]])); UK.papel(); paisaje(t, { recolectoras: t > 6.6 });
  UK.pant(); imprime(c, (t - 5) / 1.8); if (t > 7.2) cartelaPant(c, 'BITACO', 1000, 70, t - 7.2); UK.mundo(); });
// 2 · doña Esmeralda sirve la taza de muestra
plano(F(3).t0, (c, t) => { const u = tw(t, F(3).t0 + .5, 1); UK.usar(c, C(t, [[F(3).t0, 470, 400, 1.65], [F(4).t0, 480, 404, 1.8]]));
  UK.papel(); sala(t, { esm: { x: 380, brazo: 'sirve', cara: 'neutra', sostiene: conTetera }, teteraEnMano: true, vapores: [0, lerp(0, 1, u), 0, 0, 0], min: 10, extra: tt => { if (u > 0 && u < 1) UK.linea([[505, 472], [486, 482], [470, 496]], 3.4, { col: TETE }); } }); });
// 3 · el lote de exportación espera la cata
plano(F(4).t0, (c, t) => { UK.usar(c, C(t, [[F(4).t0, 1480, 560, 1.9], [F(5).t0, 1480, 560, 2.15]])); UK.papel(); sala(t, { vapores: [0, 1, 0, 0, 0], min: 11 }); });
// 4 · la sala está a 20 grados: el termómetro de la pared (sin números abajo)
plano(F(5).t0, (c, t) => { UK.usar(c, C(t, [[F(5).t0, 1180, 270, 2.5], [F(6).t0, 1180, 260, 2.6]])); UK.papel(); sala(t, { vapores: [0, 1, 0, 0, 0], min: 11 }); });
// 5 · la taza humea; el reloj cuenta los minutos
plano(F(6).t0, (c, t) => { UK.usar(c, C(t, [[F(6).t0, 460, 470, 3.2], [23.5, 470, 465, 3.4]])); UK.papel(); sala(t, { vapores: [0, 1, 0, 0, 0], min: 11 }); });
plano(23.5, (c, t) => { UK.usar(c, C(t, [[23.5, 300, 175, 3.2], [F(8).t0, 300, 172, 3.5]])); UK.papel(); sala(t, { vapores: [0, 1, 0, 0, 0], min: 11 + (t - 23.5) * .4 }); });
// 6 · Hamilton llega muy seguro de sí y afirma
plano(F(8).t0, (c, t) => { const u = tw(t, F(8).t0, 2.2); UK.usar(c, C(t, [[F(8).t0, 880, 420, 1.35], [F(10).t0, 900, 400, 1.55]])); UK.papel();
  sala(t, { vapores: [0, .95, 0, 0, 0], min: 13, esm: { x: 470, cara: 'neutra', brazo: 'reposo' }, ham: { x: lerp(1260, 1000, UK.ss(u)), camina: u < 1, brazo: t > F(9).t0 ? 'senala' : 'reposo', cara: t > F(9).t0 ? 'orgullo' : 'neutra' } }); });
// 7 · ¿tiene razón? doña Esmeralda levanta una ceja
plano(F(10).t0, (c, t) => { UK.usar(c, C(t, [[F(10).t0, 500, 380, 3.4], [F(11).t0, 505, 378, 3.7]])); UK.papel(); sala(t, { vapores: [0, .9, 0, 0, 0], min: 13, esm: { x: 470, cara: 'duda' }, ham: { x: 1000, brazo: 'senala', cara: 'orgullo' } }); });
// 8 · el rollo se desliza por los cultivos: recolectoras, niebla, pájaros
plano(F(11).t0, (c, t) => { UK.usar(c, C(t, [[F(11).t0, 1950, 520, 1.25], [F(13).t0 + 1, 1150, 520, 1.25]])); UK.papel(); paisaje(t, {}); });
// 9 · Hamilton espera tamborileando los dedos
plano(F(13).t0 + 1, (c, t) => { UK.usar(c, C(t, [[F(13).t0 + 1, 820, 430, 1.75], [F(15).t0 + .5, 840, 425, 1.9]])); UK.papel(); const tam = Math.sin(UK.ocho(t) * 12) > 0;
  sala(t, { vapores: [0, .75, 0, 0, 0], min: 15, esm: { x: 470, cara: 'neutra' }, ham: { x: 960, brazo: tam ? 'frente' : 'pasa', cara: 'neutra', cabeza: -.08 } }); });
// 10 · el reloj avanza
plano(F(15).t0 + .5, (c, t) => { UK.usar(c, C(t, [[F(15).t0 + .5, 300, 172, 3.3], [F(17).t0 + .4, 300, 168, 3.6]])); UK.papel(); sala(t, { vapores: [0, .65, 0, 0, 0], min: 16 + (t - F(15).t0) * .5 }); });
// 11 · la cata: doña Esmeralda huele el té con los ojos cerrados
plano(F(17).t0 + .4, (c, t) => { UK.usar(c, C(t, [[F(17).t0 + .4, 530, 360, 3], [tP0, 540, 356, 3.2]])); UK.papel(); sala(t, { vapores: [0, .6, 0, 0, 0], sinTaza: 1, min: 19, esm: { x: 470, brazo: 'taza', cara: 'cierra', sostiene: conTaza }, ham: { x: 990, cara: 'neutra' } }); });
// 12 · PASO 1 · el minuto 0: la tetera sirve el té recién hecho
plano(F(20).t0, (c, t) => { const u = tw(t, F(20).t0 + .6, .8); UK.usar(c, C(t, [[F(20).t0, 860, 430, 2], [F(23).t0, 872, 436, 2.2]])); UK.papel();
  sala(t, { vapores: [0, .55, 0, 0, u], min: 20, teteraEnMano: true, esm: { x: 790, brazo: 'sirve', cara: 'neutra', sostiene: conTetera }, extra: () => { if (u > 0 && t < F(22).t1) UK.linea([[915, 472], [898, 482], [888, 496]], 3.4, { col: TETE }); } }); });
// 13 · PASO 2 · diez minutos después: el reloj gira y el vapor baja
plano(F(23).t0, (c, t) => { UK.usar(c, C(t, [[F(23).t0, 300, 172, 3.4], [F(25).t0, 300, 170, 3.6]])); UK.papel(); sala(t, { vapores: [0, .5, 0, 0, .9], min: 20 + 10 * UK.ss(tw(t, F(23).t0 + .4, 3)) }); });
plano(F(25).t0, (c, t) => { UK.usar(c, C(t, [[F(25).t0, 820, 430, 1.7], [F(27).t0, 830, 428, 1.8]])); UK.papel(); sala(t, { vapores: [0, .4, 0, 0, .55], min: 30, esm: { x: 470, cara: 'neutra' }, ham: { x: 990, cara: 'duda', cabeza: .12 } }); });
// 14 · PASO 3 · la ventana: afuera la niebla se va y sube el sol; adentro, la fila de tazas
plano(F(27).t0, (c, t) => { UK.usar(c, C(t, [[F(27).t0, 810, 280, 2.1], [F(29).t0 + 1, 810, 275, 2.5]])); UK.papel(); sala(t, { vapores: [0, .35, 0, 0, .5], min: 31, sol: tw(t, F(27).t0, 5) }); });
plano(F(29).t0 + 1, (c, t) => { UK.usar(c, C(t, [[F(29).t0 + 1, 760, 400, 1.15], [F(32).t0, 780, 400, 1.22]])); UK.papel(); sala(t, { vapores: [.9, .5, .2, 0, .5], min: 33, sol: 1, esm: { x: 470, cara: 'neutra' }, ham: { x: 1010, cara: 'neutra' } }); });
// 15 · TURNO (arriba despejado): tres tazas con su papelito de temperatura y el termómetro de la sala
const ETQ = [['84°', 320], ['52°', 460], ['36°', 600]];
plano(F(32).t0, (c, t) => { UK.usar(c, C(t, [[F(32).t0, 548, 470, 1.95], [F(34).t0, 548, 470, 2.02]])); UK.papel(); sala(t, { vapores: [.95, .55, .25, 0, .5], min: 33, sol: 1,
  extra: tt => { ETQ.forEach(([s, x], i) => { const tq = palabra(['ochenta', 'cincuenta', 'treinta'][i], F(33).t0) - .1; if (tt > tq) etiqueta(x, 585, s, tw(tt, tq, .3)); }); if (tt > F(34).t0 - 1.5) etiqueta(748, 585, 'sala 20°', tw(tt, F(34).t0 - 1.5, .3), true); } }); });
// 16 · el té se acerca a la sala: el vapor se apaga en la última taza
plano(F(34).t0, (c, t) => { UK.usar(c, C(t, [[F(34).t0, 600, 450, 1.6], [F(35).t0, 620, 440, 1.7]])); UK.papel(); sala(t, { vapores: [.9, .5, .2 * (1 - tw(t, F(34).t0 + 1, 2)), 0, .45], min: 34, sol: 1, esm: { x: 470, cara: 'sonrie' } }); });
// 17 · Hamilton confía en su mitad
plano(F(35).t0, (c, t) => { UK.usar(c, C(t, [[F(35).t0, 930, 360, 2.6], [F(36).t0, 940, 356, 2.8]])); UK.papel(); sala(t, { vapores: [.85, .45, .15, 0, .45], sinTaza: 4, min: 35, ham: { x: 990, brazo: 'taza', cara: 'orgullo', sostiene: conTaza } }); });
// 18 · sopla… y toma un sorbo
plano(F(36).t0, (c, t) => { const s = t > F(36).t0 + 2.2; UK.usar(c, C(t, [[F(36).t0, 945, 365, 3.2], [F(37).t0, 950, 360, 3.6]])); UK.papel();
  sala(t, { vapores: [.85, .45, .15, 0, .45], sinTaza: 4, min: 35, ham: { x: 990, brazo: s ? 'sorbo' : 'taza', cara: s ? 'cierra' : 'sopla', sostiene: conTaza } }); });
// 19 · ¡se quema! (cámara lenta y viñeta roja)
plano(F(37).t0, (c, t) => { const tl = F(37).t0 + (t - F(37).t0) * .45, sal = Math.abs(Math.sin(UK.ocho(tl) * 6)) * 14; UK.usar(c, C(t, [[F(37).t0, 945, 355, 3.4], [F(39).t0, 950, 350, 4]])); UK.papel();
  sala(tl, { vapores: [.85, .45, .15, 0, .45], sinTaza: 4, min: 35, ham: { x: 990, brazo: 'abanica', cara: 'quemado', sostiene: conHoja, cabeza: -.12 }, extra: tt => { UK.vapor(1000, 380 - sal, 60, tt, .9, { col: P.blanco, ancho: .6 }); } });
  UK.pant(); const v = c.createRadialGradient(540, 385, 240, 540, 385, 700); v.addColorStop(0, 'rgba(184,65,47,0)'); v.addColorStop(1, `rgba(184,65,47,${.45 * tw(t, F(37).t0, .4)})`); c.fillStyle = v; c.fillRect(0, 0, 1080, 770); UK.mundo(); });
// 20 · doña Esmeralda le pasa un vaso de agua… a la temperatura de la sala
plano(F(39).t0, (c, t) => { const d = t > F(39).t0 + 2; UK.usar(c, C(t, [[F(39).t0, 760, 380, 1.6], [F(40).t0, 770, 376, 1.75]])); UK.papel();
  sala(t, { vapores: [.8, .4, .1, 0, .4], sinTaza: 4, min: 36, esm: { x: 600, brazo: d ? 'reposo' : 'pasa', cara: 'sonrie', sostiene: d ? null : conVaso }, ham: { x: 900, brazo: d ? 'sorbo' : 'reposo', cara: d ? 'cierra' : 'quemado', sostiene: d ? conVaso : null } }); });
// 21 · la respuesta: el sello rojo aprueba el lote
plano(F(40).t0, (c, t) => { UK.usar(c, C(t, [[F(40).t0, 1480, 560, 2.2], [F(41).t0, 1480, 556, 2.35]])); UK.papel(); sala(t, { vapores: [.8, .4, .1, 0, .4], min: 37, sello: tw(t, F(40).t0 + .6, .3) }); });
// 22 · el lote sale: el yipao baja por el camino entre los surcos
plano(F(41).t0, (c, t) => { const u = tw(t, F(41).t0 + 1.2, 9) * .55; UK.usar(c, C(t, [[F(41).t0, 1300, 520, 2], [F(43).t0 + 1, 1240, 600, 1.7]])); UK.papel(); paisaje(t, { jeep: u, sol: 1 }); });
plano(F(43).t0 + 1, (c, t) => { const u = .55 + tw(t, F(43).t0 + 1, 6) * .45; UK.usar(c, C(t, [[F(43).t0 + 1, 1250, 640, 1.6], [F(45).t0, 1200, 690, 1.5]])); UK.papel(); paisaje(t, { jeep: u, sol: 1 }); });
// 23 · Hamilton, sentado en una caja, se abanica la lengua; doña Esmeralda saborea tranquila
plano(F(45).t0, (c, t) => { UK.usar(c, C(t, [[F(45).t0, 1060, 420, 1.45], [F(47).t0, 1040, 420, 1.55]])); UK.papel();
  sala(t, { vapores: [.75, .35, .05, 0, .35], sinTaza: 2, min: 38, sello: 1, esm: { x: 560, brazo: 'taza', cara: 'sonrie', sostiene: conTaza }, extra: tt => { UK.rect(1230, 564, 82, 76, P.maderaL, { lw: 2 }); UK.persona(1272, 708, 300, HAM, { dir: -1, t: tt, sentado: true, brazo: 'abanica', cara: 'quemado', sostiene: conHoja }); } }); });
// 24 · cierre: el grabado completo de Bitaco, el yipao a lo lejos
plano(F(47).t0, (c, t) => { UK.usar(c, C(t, [[F(47).t0, 1250, 470, 1.5], [146.4, 1200, 430, 1.02]])); UK.papel(); paisaje(t, { jeep: 1, sol: 1 }); });

/* etiquetas de papel (turno de la película) y cartela fija a la pantalla */
function etiqueta(x, y, s, p, gris) { const g = UK.g; g.save(); g.globalAlpha = p; const w = gris ? 112 : 78; UK.rect(x - w / 2, y + (1 - p) * 8, w, 40, gris ? '#e8e2d2' : '#f3e7c6', { lw: 2, reg: false });
  g.font = "700 26px 'Shippori Mincho'"; g.fillStyle = gris ? P.sumiL : P.beni; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y + 21 + (1 - p) * 8); g.restore(); }
function cartelaPant(c, txt, x, y, u) { const p = clamp(u / .4); c.save(); c.globalAlpha = p; c.translate(0, (1 - p) * -10); UK.cartela(x, y, txt, 30); c.restore(); UK.sello('AR', x, y + 30 * 1.05 * txt.length + 66, 44, clamp((u - .5) / .3)); }

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#ECEAE4 0%,#ECEAE4 54%,#e6dcc4 72%,#eee2c6 100%)');
const gs = SW.lienzo(Z);
const ctxMov = (() => { const MW = document.getElementById('movieW'), cv = document.createElement('canvas'); cv.width = 1080; cv.height = 770; cv.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(cv, MW.firstChild); return cv.getContext('2d'); })();
CUSTOM.push(t0 => {
  const t = mtime(t0), c = ctxMov; c.setTransform(1, 0, 0, 1, 0, 0);
  if (t < 5) { UK.usar(c, { x: 1240, y: 430, s: 1.08 }); UK.papel(); paisaje(t, {}); UK.acabado(); return; }
  let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  PL[k].fn(c, t); UK.acabado();
});
/* la apertura imprime el paisaje tabla por tabla: cada capa entra con un barrido diagonal y se corre a su registro */

/* =================== ARRIBA: el sistema suizo =================== */
const S = SW, Q = S.PAL, cx = S.col, sn = (t, a, d) => S.snap(t, a, d);
const vis = (t, a, b, f = .3) => Math.min(clamp((t - a) / f), clamp((b - t) / f));
const BASE = 880, ESC = 5.5;                       // eje de temperatura: 1 °C = 5,5 px desde la base
const yT = v => BASE - v * ESC;
function formula(g, t, y, size, p, o = {}) {      // T = 20 + 64 · (½)^(t/10), con el 64 · (½)^… en el color de señal
  if (p <= 0) return; const parts = [['T = ', Q.tinta], ['20', Q.g3], [' + ', Q.tinta], ['64 · (½)', Q.senal]]; let x = S.col(0);
  parts.forEach(([s, cl], i) => { S.texto(g, s, x, y, size, clamp(p * 1.6 - i * .2), { col: cl, peso: 800, sale: o.sale }); x += S.mide(g, s, size, 800); });
  S.texto(g, 't/10', x + 4, y - size * .5, size * .52, clamp(p * 1.6 - .8), { col: Q.senal, peso: 800, sale: o.sale }); }
const OPC = [['A', 'sí: en la expresión aparece', 'el factor ½ cada 10 min'], ['B', 'sí: primero baja 32 °C', 'y luego 16 °C'], ['C', 'no: baja 32 °C', 'cada 10 min'], ['D', 'no: se reduce a la mitad la', 'diferencia con los 20 °C de la sala']];
function barraT(g, i, t, t0, dif, o = {}) {        // columna del minuto 0, 10 o 20: base gris de 20 °C + diferencia en el color de señal
  const x = S.col(i * 2), w = S.ancho(2), pB = sn(t, t0 + .45, .45), pS = sn(t, t0 + 1.2, .6);
  S.barra(g, x, BASE, w, 20 * ESC, Q.g2, pB); if (pS > 0) S.barra(g, x, BASE - 20 * ESC, w, dif * ESC, Q.senal, pS);
  S.texto(g, ['minuto 0', 'minuto 10', 'minuto 20'][i], x, BASE + 40, 28, pB, { peso: 600 });
  if (o.dif && pS > .9) S.texto(g, String(dif), x + 18, BASE - 20 * ESC - 18, 52, sn(t, o.dif, .4), { col: '#FFFFFF', peso: 800 });
  if (o.total) S.texto(g, (20 + dif) + '°', x, BASE - (20 + dif) * ESC - 22, 104, sn(t, o.total, .45), { peso: 800 }); }
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gs; g.clearRect(0, 0, 1080, 960); if (t < 5) return;
  S.pagina(g); S.reticula(g, sn(t, 5.8, .8));
  if (t > F(47).t0 - .3) return;
  const turno = t > F(32).t0 - .15 && t < F(34).t0 - .1; if (turno) return;   // turno de la película: arriba despejado
  // 1 · el lugar y lo que está en juego
  if (t < F(6).t0) { const sal = sn(t, F(5).t0 - .1, .4) * (t < F(5).t0 ? 0 : 1);
    S.nota(g, 'Reto 12 · pregunta 04 · Bitaco, Valle del Cauca', S.col(0), 150, S.ancho(6), sn(t, 5.6, .6));
    if (t < F(5).t0) { S.texto(g, 'té', S.col(0), 560, 380, sn(t, 6.2, .5), { peso: 800 }); S.texto(g, 'la cata decide', S.col(3), 420, 52, sn(t, palabra('cata', F(4).t0), .5), { peso: 700 }); S.texto(g, 'si el lote viaja', S.col(3), 484, 52, sn(t, palabra('viaja', F(4).t0), .5), { peso: 700 });
      S.nota(g, 'muestra de cata · mañana se exporta', S.col(3), 600, S.ancho(3), sn(t, F(4).t0 + .5, .6), { size: 24 }); }
    else { S.texto(g, '20°', S.col(0), 700, 400, sn(t, F(5).t0 + .45, .5), { col: Q.g3, peso: 800 }); S.nota(g, 'temperatura de la sala', S.col(0), 760, S.ancho(3), sn(t, F(5).t0 + .7, .5), { size: 30, peso: 600 }); } }
  // 2 · el modelo (se queda arriba durante la pregunta y los pasos)
  const fIn = sn(t, palabra('veinte', F(7).t0) + .2, .5), fOut = t > F(35).t0 - .4 ? sn(t, F(35).t0, .4) : 0;
  if (t > F(6).t0 && t < F(35).t0 + .1) { formula(g, t, 270, 92, fIn, { sale: fOut }); if (t < F(8).t0) S.nota(g, 't en minutos · T en °C', S.col(0), 310, S.ancho(3), sn(t, F(7).t1 - .6, .5), { size: 24 }); }
  if (t > F(6).t0 && t < F(8).t0) S.texto(g, 'temperatura del té', S.col(0), 150 + 40, 34, sn(t, F(6).t0 + .5, .5), { peso: 600, col: Q.g3 });
  // 3 · la afirmación de Hamilton y la pregunta
  if (t > F(8).t0 && t < F(11).t0) { const out = sn(t, F(11).t0 - .1, .35) * (t > F(11).t0 - .45 ? 1 : 0);
    S.nota(g, 'afirma Hamilton, el ayudante', S.col(0), 400, S.ancho(4), sn(t, F(8).t0 + .5, .5));
    S.texto(g, '«cada 10 min, la temperatura', S.col(0), 510, 58, sn(t, F(9).t0 + .3, .6), { sale: out }); S.texto(g, 'se reduce a la mitad»', S.col(0), 580, 58, sn(t, palabra('mitad', F(9).t0), .5), { sale: out });
    S.texto(g, '¿tiene razón?', S.col(0), 760, 118, sn(t, F(10).t0 + .2, .5), { peso: 800, sale: out }); }
  // 4 · las opciones A–D
  if (t > F(11).t0 - .2 && t < tP1) OPC.forEach(([l, a, b], i) => { const tl = F(11 + 2 * i).t0, y = 430 + i * 128, p = sn(t, tl + .3, .4);
    if (p <= 0) return; g.fillStyle = Q.tinta; g.fillRect(S.col(0), y - 96, S.ancho(6) * S.ease(p), 2);
    S.texto(g, l, S.col(0), y, 100, p, { peso: 800 }); S.texto(g, a, S.col(1), y - 42, 38, sn(t, F(12 + 2 * i).t0 + .4, .5), { peso: 600 }); S.texto(g, b, S.col(1), y + 4, 38, sn(t, F(12 + 2 * i).t0 + 1, .5), { peso: 600 }); });
  // 5 · los pasos: columnas de temperatura (base gris de 20 °C + diferencia en color de señal)
  if (t > F(20).t0 - .2 && t < F(35).t0) {
    const capt = t < F(23).t0 ? 'paso 1 · minuto 0' : t < F(27).t0 ? 'paso 2 · minuto 10' : 'paso 3 · ¿qué se reduce a la mitad?';
    if (t < F(32).t0) S.nota(g, capt, S.col(0), 150, S.ancho(6), sn(t, F(20).t0 + .4, .4), { size: 28, peso: 700 });
    barraT(g, 0, t, F(20).t0 + .6, 64, { total: F(22).t0 + 1.6, dif: palabra('sesenta', F(29).t0) });
    if (t > F(23).t0) barraT(g, 1, t, F(24).t0 + .2, 32, { total: palabra('cincuenta', F(24).t0), dif: palabra('treinta', F(30).t0) });
    if (t > F(27).t0) barraT(g, 2, t, palabra('dieciseis', F(30).t0) - 1.2, 16, { dif: palabra('dieciseis', F(30).t0), total: t > F(34).t0 ? F(34).t0 : 1e9 });
    // cuentas del paso en las columnas libres
    if (t < F(23).t0) { const o = sn(t, F(23).t0 - .05, .35) * (t > F(23).t0 - .4 ? 1 : 0); S.texto(g, '(½)⁰ = 1', S.col(3), 560, 76, sn(t, palabra('uno', F(21).t0), .5), { peso: 700, sale: o }); S.texto(g, '20 + 64 = 84', S.col(3), 660, 76, sn(t, F(22).t0 + .4, .6), { peso: 700, sale: o }); }
    if (t > F(23).t0 && t < F(27).t0) { const o = sn(t, F(27).t0 - .05, .35) * (t > F(27).t0 - .4 ? 1 : 0); S.texto(g, '(½)¹ = ½', S.col(4), 470, 64, sn(t, F(24).t0 + .8, .5), { peso: 700, sale: o }); S.texto(g, '20 + 32', S.col(4), 550, 64, sn(t, palabra('treinta', F(24).t0), .5), { peso: 700, sale: o });
      // la mitad de 84 sería 42: línea punteada… y corte de cuchilla
      const pm = sn(t, F(25).t0 + .4, .5), cc = clamp((t - F(26).t0) / .7), ks = S.cuchilla(g, S.col(2) - 10, yT(42) + 30, S.col(5) + S.COL + 10, yT(42) - 30, cc);
      if (pm > 0 && ks > 0) { g.save(); g.translate(0, yT(42)); g.scale(1, ks); g.translate(0, -yT(42)); g.strokeStyle = Q.tinta; g.lineWidth = 3; g.setLineDash([12, 9]); g.beginPath(); g.moveTo(S.col(2), yT(42)); g.lineTo(S.col(2) + S.ancho(4) * S.ease(pm), yT(42)); g.stroke(); g.setLineDash([]); S.texto(g, 'la mitad: 42', S.col(4), yT(42) - 16, 40, pm, { peso: 700 }); g.restore(); } }
    if (t > F(27).t0) { S.texto(g, '20 fijo', S.col(0) + 16, BASE - 34, 36, sn(t, F(31).t0 + .2, .5), { peso: 800, col: Q.tinta }); S.texto(g, '÷ 2', S.col(3) + 50, yT(52) - 20, 46, sn(t, palabra('treinta', F(30).t0) + .2, .4), { peso: 800, col: Q.senal }); S.texto(g, '÷ 2', S.col(5) + 50, yT(36) - 20, 46, sn(t, palabra('dieciseis', F(30).t0) + .2, .4), { peso: 800, col: Q.senal }); }
    if (t > F(34).t0) { const pa = sn(t, F(34).t0 + 1.2, .8); g.fillStyle = Q.tinta; g.fillRect(S.col(0), yT(20) - 2, S.ancho(6) * S.ease(pa), 4); S.texto(g, 'nunca baja de 20 °C', S.col(2), 440, 50, sn(t, palabra('nunca', F(34).t0), .5), { peso: 800 }); }
  }
  // 6 · el giro: lo que esperaba Hamilton contra lo que marcaba el té
  if (t > F(35).t0 && t < F(40).t0) {
    S.nota(g, 'a los 10 minutos', S.col(0), 150, S.ancho(6), sn(t, F(35).t0 + .5, .5), { size: 28, peso: 700 });
    const c42 = clamp((t - F(38).t0) / .8), k42 = S.cuchilla(g, S.col(0) - 10, 420, S.col(2) + S.COL + 10, 560, c42);
    g.save(); g.translate(0, 470); g.scale(1, k42); g.translate(0, -470); S.texto(g, '42°', S.col(0), 560, 220, sn(t, palabra('cuarenta', F(36).t0) + .3, .5), { peso: 800, col: Q.g3 }); g.restore();
    S.nota(g, 'esperaba Hamilton (la mitad de 84)', S.col(0), 640, S.ancho(3), sn(t, palabra('cuarenta', F(36).t0) + .6, .5), { size: 26 });
    S.texto(g, '52°', S.col(3), 560, 220, sn(t, palabra('cincuenta', F(37).t0) + .3, .5), { peso: 800 }); S.nota(g, 'marcaba el té', S.col(3), 640, S.ancho(3), sn(t, palabra('cincuenta', F(37).t0) + .6, .5), { size: 26 });
    S.nota(g, 'el agua del vaso: 20 °C, la de la sala', S.col(0), 790, S.ancho(6), sn(t, palabra('temperatura', F(39).t0) + .3, .5), { size: 32, peso: 700 }); }
  // 7 · la respuesta y los descartes (cortes de cuchilla): solo queda la D
  if (t > F(40).t0 - .2) { S.nota(g, 'respuesta', S.col(0), 150, S.ancho(6), sn(t, F(40).t0 + .3, .4), { size: 28, peso: 700 });
    const RZ = { A: ['½ solo multiplica al 64', F(42).t0, F(43).t0 - .7], B: ['las bajadas son ciertas, pero 52 no es la mitad de 84', F(44).t0, F(45).t0 - .7], C: ['de 10 a 20 min baja 16, no 32', F(46).t0, F(46).t1 + .4] };
    OPC.forEach(([l, a, b], i) => { const y = 330 + i * 160, p = sn(t, F(40).t0 + .4 + i * .08, .4), ok = l === 'D';
      let ks = 1; if (!ok) { const [, tr, tc] = RZ[l]; ks = S.cuchilla(g, S.col(0) - 10, y - 50, S.col(5) + S.COL + 10, y - 10, clamp((t - tc) / .8)); }
      if (ks <= 0) return; g.save(); g.translate(0, y - 40); g.scale(1, ks); g.translate(0, -(y - 40));
      if (ok) S.cortina(g, S.col(0), y - 104, S.ancho(6), 140, Q.senal, sn(t, F(40).t0 + 1, .5));
      S.texto(g, l, S.col(0) + (ok ? 16 : 0), y, 100, p, { peso: 800, col: ok && t > F(40).t0 + .5 ? '#FFFFFF' : Q.tinta });
      const rz = !ok && t > RZ[l][1] ? RZ[l][0] : null;
      if (rz) S.texto(g, rz, S.col(1), y - 20, rz.length > 34 ? 32 : 40, sn(t, RZ[l][1] + .3, .4), { peso: 700 });
      else { S.texto(g, a, S.col(1), y - 42, 36, p, { peso: 600, col: ok && t > F(40).t0 + .5 ? '#FFFFFF' : Q.tinta }); S.texto(g, b, S.col(1), y + 2, 36, p, { peso: 600, col: ok && t > F(40).t0 + .5 ? '#FFFFFF' : Q.tinta }); }
      g.restore(); }); }
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('800 60px Archivo'), document.fonts.load('600 30px Archivo'), document.fonts.load('500 30px Archivo'), document.fonts.load("700 30px 'Shippori Mincho'")]));

finish({
  EN, tOut: F(47).t0,
  tema: 'Funciones exponenciales y logarítmicas',
  portada: { bg0: '#eef0e2', bg1: '#f3ecdb', tema1: 'Funciones exponenciales', tema2: 'y logarítmicas', historieta: 'La cata de Bitaco',
    gancho1: '¿La mitad', gancho2: 'de qué?', pregunta: 'RETO 12 · PREGUNTA 04', viva: { dir: 'caja', sello: '¡52 °C!' } },
});

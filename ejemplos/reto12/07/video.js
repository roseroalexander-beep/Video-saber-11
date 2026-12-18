/* =====================================================================
   Reto 12 · Video 07 · «Un espejo más alto que la puerta» (Rosario, tarde de milonga)
   Abajo: formato Comedia animada (motor/formatos/scifi-toon/toon.js) — línea gruesa que hierve, color plano, reacciones
   Arriba: formato Manual de armado (motor/formatos/instruction-manual/manual.js) — isométrico, amarillo = lo nuevo
   Guion de rodaje: rodaje.md
   ===================================================================== */
const VIDEO = { dur: 153.0, css: { '--ink': '#1E1D1B', '--inkrgb': '30,29,27', '--shadow': '30,29,27', '--cream': '#F4F1EA', '--data': '#F2C230', '--hi': '#F2C230' } };
const EN = ['A mirror taller than the door.', 'The typical mistake is believing that if the object is taller than the door, it won\'t fit.', 'Rosario, Argentina.',
  'Tonight there is a milonga, and the tango hall wants to debut its round mirror:', '2.5 meters in diameter, so thin that its thickness doesn\'t matter.', 'Néstor and Romina, the movers, unload it from the truck.',
  'It must go through a door 1 meter wide and 2.40 meters high.', 'The mirror is rigid:', 'it can be tilted, but not bent.', 'Which procedure decides whether it fits?',
  'A:', 'compare the diameter with the diagonal of the door.', 'B:', 'compare the diameter with the height of the door.', 'C:', 'compare the area of the mirror with that of the door.',
  'D:', 'compare the outline of the mirror with that of the door.', 'Pause and try it.', 'Step 1:', 'the mirror goes in edgewise, so its longest line matters:', 'the diameter, 2.5 meters.',
  'Step 2:', 'we look for the longest line of the door, the diagonal.', 'Pythagoras:', 'one squared plus 2.4 squared, 6.76.', 'Its square root:', '2.6 meters.',
  'Step 3:', 'we compare.', '2.5 is less than 2.6.', 'In the hall:', 'Romina turns the mirror edgewise and tilts it from the bottom corner to the top corner of the frame.', 'It goes in with 10 centimeters to spare.',
  'But before that, Néstor measures the height, 2.40, and declares:', '"It doesn\'t fit:', 'it\'s 10 centimeters short."', 'He\'s already coming from the truck with the saw to cut the frame, a 100-year-old door.',
  'Romina takes the saw away just in time and shows him the diagonal.', 'The frame is saved, and Néstor is left dancing a tango… with the saw.', 'The answer is A.', 'B fails:',
  'it only thinks of carrying it straight, and the mirror can be tilted.', 'C fails:', 'area is for covering, and the mirror doesn\'t go through face-on, it goes edgewise.', 'And D fails:',
  'the outline measures the edge, not the space it takes up while passing.', 'What topic do you want solved?', 'Write it in the comments.', 'Save the playlist for your reviews, and follow AlexRMate.', 'Follow the link to get Saber 11 Math study material.'];
const F = i => SENTS[i];
const tP0 = F(18).t0, tP1 = F(18).t1 + .3;
const mtime = congelar(tP0, tP1);
// verificado en Python: 1² + 2,4² = 6,76; √6,76 = 2,6; 2,6 − 2,5 = 0,10 m; 2,5 − 2,40 = 0,10 m
const tTurno = palabra('inclina', F(32).t0) - .3, tTurno1 = F(33).t1 + .2;

/* =================== reparto (el mismo pelo y la misma piel en todos los planos) =================== */
const NESTOR = { piel: '#F0B98D', pelo: '#C9CDD6', peinado: 'gorra', gorra: '#5B6C8F', camisa: '#4C7DC9', pantalon: '#36456A', zapatos: '#6B3F2A', bigote: '#C9CDD6', panza: true, nariz: 'grande', cinturon: '#8B5A2B' };
const ROMINA = { piel: '#C98F65', pelo: '#4A2C1D', peinado: 'coleta', liga: '#E63946', camisa: '#FFF3D6', chaleco: '#3FA36B', manga: '#3FA36B', pantalon: '#2F5D9A', zapatos: '#E63946', cinturon: '#8B5A2B' };
const BAILARIN = { piel: '#E8B48A', pelo: '#2B2B35', peinado: 'corto', camisa: '#3D3550', pantalon: '#3D3550', zapatos: '#1E1D1B', chaleco: '#3D3550' };
const BAILARINA = { piel: '#D9A07A', pelo: '#3A2418', peinado: 'moño', flor: '#E63946', camisa: '#E63946', falda: '#E63946', pantalon: '#D9A07A', zapatos: '#B0172E' };
const COL = { cielo: ['#86CFE6', '#A7DCE5', '#FFE3AE', '#FFC896'], noche: ['#6C5B9E', '#9B6DB5', '#E98A9A', '#FFC48A'], acera: '#E8D3B0', calle: '#B9A9C9', oro: '#F2C14E', vidrio: '#BFE6F2', pared: '#E0708A', zocalo: '#9B3D62', madera: '#A0522D', marco: '#7B3F20' };
const S = SC, L = S.LINEA;

/* =================== utilidades de dibujo =================== */
function clipW(pts, fn) { const g = S.g; g.save(); g.beginPath(); pts.forEach((p, i) => { const q = S.aP(p[0], p[1]); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.closePath(); g.clip(); fn(); g.restore(); }
function letrero(txt, x, y, size, col = '#fff', o = {}) { const g = S.g, [px, py] = S.aP(x, y), fs = size * S.cam.s; g.save(); g.translate(px, py); g.rotate(o.rot || 0); g.font = `700 ${fs}px Fredoka`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.lineWidth = Math.min(10, fs * .16); g.strokeStyle = o.borde || L; g.strokeText(txt, 0, 0); g.fillStyle = col; g.fillText(txt, 0, 0); g.restore(); }
function tarjeta(txt, x, y, w, h, col, size, p = 1, o = {}) { if (p <= 0) return; const k = backOut(clamp(p)); S.forma([[x - w / 2 * k, y - h / 2 * k], [x + w / 2 * k, y - h / 2 * k], [x + w / 2 * k, y + h / 2 * k], [x - w / 2 * k, y + h / 2 * k]], col, { sx: 8, sy: 8 }); if (k > .6) letrero(txt, x, y + 2, size * k, o.tc || '#fff', { rot: o.rot }); }
function RC(x, y, r) { const R = (a, b, c, d, col) => S.forma([[a, b], [c, b], [c, d], [a, d]], col, { lw: 0, sombra: false }); R(x - r - 30, y - r - 30, x + r + 30, y + r * .3, '#9ED8EA'); R(x - r - 30, y - r * .6, x + r + 30, y - r * .42, '#C3E8F2');
  R(x - r - 30, y + r * .3, x + r + 30, y + r * .72, '#E7C3C6'); for (let k = -4; k < 5; k++) R(x + k * r * .22 - r * .05, y + r * .4, x + k * r * .22 + r * .05, y + r * .56, '#D2E9EF'); R(x - r - 30, y + r * .72, x + r + 30, y + r + 30, '#E8D3B0'); }
function cielo(cols = COL.cielo) { S.franjas(cols, -320, 150); }
function nubes(t, y = 40) { for (let k = 0; k < 4; k++) { const x = ((k * 420 + t * 14) % 1900) - 400; S.forma(S.elip(x, y + k % 2 * 50, 90, 34, 24).concat(), '#FFFFFF', { lw: 5, sx: 6, sy: 6, colS: '#E3EEF5' }); S.forma(S.elip(x + 70, y + k % 2 * 50 - 22, 60, 32, 20), '#FFFFFF', { lw: 5, sx: 6, sy: 6, colS: '#E3EEF5' }); } }
/* espejo de frente: radio r; canto 0..1 lo pone de perfil; rot inclina; refl dibuja el reflejo */
function espejo(x, y, r, o = {}) { const k = 1 - (o.canto || 0) * .97, rot = o.rot || 0;
  if (k < .08) { S.forma(S.elipR(x, y, 9, r + 14, rot, 24), COL.oro, { lw: 6, sx: 3, sy: 2 }); return; }
  S.forma(S.elipR(x, y, (r + 16) * k, r + 16, rot), COL.oro, { sx: 8, sy: 8 });
  const V = S.elipR(x, y, r * k, r, rot); S.forma(V, COL.vidrio, { sombra: false, lw: 5 });
  clipW(V, () => { if (o.refl) o.refl(x, y, r); const g = S.g; g.fillStyle = 'rgba(255,255,255,.75)'; for (const [d, w] of [[-.42, .16], [-.12, .07]]) { const a = S.aP(x + d * r * k - 2 * r, y + 2 * r), b = S.aP(x + d * r * k - 2 * r + w * r * k, y + 2 * r), c = S.aP(x + d * r * k + 2 * r + w * r * k, y - 2 * r), e = S.aP(x + d * r * k + 2 * r, y - 2 * r); g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.lineTo(...e); g.fill(); } });
  S.linea(S.elipR(x, y, r * k, r, rot).concat([S.elipR(x, y, r * k, r, rot)[0]]), 5); }
/* puerta antigua de 1 m × 2,40 m (220 × 528 en el mundo), centro inferior (x, y) */
const PW = 220, PH = 528;
function puerta(x, y, o = {}) { const a = o.abre || 0;
  S.forma([[x - PW / 2 - 34, y], [x - PW / 2 - 34, y - PH - 40], [x + PW / 2 + 34, y - PH - 40], [x + PW / 2 + 34, y]], COL.marco);
  S.forma([[x - PW / 2, y], [x - PW / 2, y - PH], [x + PW / 2, y - PH], [x + PW / 2, y]], a > 0 ? '#9B3D62' : '#5A2E1A', { sombra: a > 0 });
  if (a > 0) { S.forma([[x - 40, y - 40], [x + 60, y - 40], [x + 60, y - 260], [x - 40, y - 260]], '#D95D7A', { sombra: false, lw: 4 }); }
  const w = PW * (1 - a * .78); S.forma([[x - PW / 2, y], [x - PW / 2, y - PH], [x - PW / 2 + w, y - PH + a * 30], [x - PW / 2 + w, y - a * 30]], COL.madera);
  for (const [yy, hh] of [[-PH + 34, 200], [-PH + 270, 220]]) S.forma([[x - PW / 2 + w * .16, y + yy], [x - PW / 2 + w * .84, y + yy + a * 8], [x - PW / 2 + w * .84, y + yy + hh - a * 8], [x - PW / 2 + w * .16, y + yy + hh]], '#B86A3C', { lw: 5, sx: 5, sy: 5 });
  S.forma(S.elip(x - PW / 2 + w * .86, y - 250, 12, 12, 14), COL.oro, { lw: 5, sombra: false });
  S.forma([[x - 62, y - PH - 34], [x + 62, y - PH - 34], [x + 62, y - PH - 6], [x - 62, y - PH - 6]], COL.oro, { lw: 5, sx: 4, sy: 4 }); letrero('1925', x, y - PH - 19, 26, '#7B3F20', { borde: '#7B3F20' }); }
function camion(x, y, o = {}) { const tt = o.t || 0, gi = (o.giro || 0);
  S.forma([[x - 380, y - 110], [x - 380, y - 300], [x - 300, y - 330], [x - 160, y - 330], [x - 150, y - 110]], '#3FA7A0');
  S.forma([[x - 360, y - 290], [x - 300, y - 312], [x - 190, y - 312], [x - 190, y - 220], [x - 360, y - 220]], COL.vidrio, { lw: 5, sombra: false });
  S.forma([[x - 150, y - 110], [x + 400, y - 110], [x + 400, y - 170], [x - 150, y - 170]], '#2E7F7A');
  for (let k = 0; k < 6; k++) S.linea([[x - 120 + k * 100, y - 170], [x - 120 + k * 100, y - 250]], 6); S.linea([[x - 140, y - 250], [x + 400, y - 250]], 6);
  S.forma([[x - 380, y - 150], [x - 400, y - 150], [x - 400, y - 110], [x - 380, y - 110]], '#F7D35A', { lw: 5, sombra: false });
  letrero('FLETES', x - 255, y - 170, 34, '#FFF3D6');
  for (const wx of [x - 260, x + 270]) { S.forma(S.elip(wx, y - 55, 56, 56, 28), '#2E2A38', { sombra: false }); S.forma(S.elip(wx, y - 55, 24, 24, 18), '#C9CDD6', { lw: 5, sombra: false }); const a = gi; S.linea([[wx + Math.cos(a) * 22, y - 55 + Math.sin(a) * 22], [wx - Math.cos(a) * 22, y - 55 - Math.sin(a) * 22]], 4); }
  S.sombraPiso(x, y, 420, .18); }
function serrucho(x, y, s = 1, rot = 0) { const P = (lx, ly) => [x + (lx * Math.cos(rot) - ly * Math.sin(rot)) * s, y + (lx * Math.sin(rot) + ly * Math.cos(rot)) * s];
  S.forma([[0, -22], [250, -6], [250, 16], [0, 26]].map(p => P(...p)), '#D9DDE3', { lw: 5, sx: 4, sy: 4 });
  const D = []; for (let k = 0; k <= 24; k++) D.push(P(k * 10.4, (k % 2 ? 33 : 25) - k * .4)); S.linea(D, 3);
  S.forma([[-70, -34], [6, -30], [6, 36], [-70, 40]].map(p => P(...p)), '#C0392B', { lw: 5, sx: 4, sy: 4 }); S.forma(S.elip(-34, 2, 18, 13, 14).map(p => P(...p)), '#FFF3D6', { lw: 4, sombra: false }); }
function metro(x, y, len, rot = -Math.PI / 2, p = 1) { const n = Math.ceil(len / 60 * p); for (let k = 0; k < n; k++) { const a = k * 60, b = Math.min(len * p, a + 60), c = Math.cos(rot), s = Math.sin(rot);
  S.forma([[x + c * a - s * 9, y + s * a + c * 9], [x + c * b - s * 9, y + s * b + c * 9], [x + c * b + s * 9, y + s * b - c * 9], [x + c * a + s * 9, y + s * a - c * 9]], '#F7D35A', { lw: 4, sombra: false }); } }
function mate(x, y, s = 1) { S.forma(S.elip(x, y, 26 * s, 30 * s, 20), '#8C5A34', { lw: 5, sx: 4, sy: 3 }); S.forma([[x - 22 * s, y - 20 * s], [x + 22 * s, y - 20 * s], [x + 18 * s, y - 30 * s], [x - 18 * s, y - 30 * s]], '#C9CDD6', { lw: 4, sombra: false }); S.forma(S.elip(x, y - 30 * s, 18 * s, 6 * s, 14), '#7DB04A', { lw: 3, sombra: false }); S.linea([[x + 6 * s, y - 28 * s], [x + 22 * s, y - 70 * s]], 6); }
function paloma(x, y, s = 1, t = 0) { const b = Math.sin(t * 9) * .2; S.forma([[x - 40 * s, y - 20 * s], [x - 10 * s, y - 44 * s], [x + 28 * s, y - 36 * s], [x + 40 * s, y - 14 * s], [x + 10 * s, y], [x - 30 * s, y - 4 * s]], '#AEB4C4', { lw: 5 }); S.forma(S.elip(x + 30 * s, y - 50 * s, 16 * s, 16 * s, 14), '#8C93A8', { lw: 5, sombra: false });
  S.forma([[x + 44 * s, y - 52 * s], [x + 58 * s, y - 48 * s], [x + 44 * s, y - 44 * s]], '#F2A541', { lw: 3, sombra: false }); S.forma(S.elip(x + 34 * s, y - 54 * s, 4, 4, 8), '#1E1D1B', { lw: 0, sombra: false });
  S.forma([[x - 20 * s, y - 24 * s], [x + 18 * s, y - 30 * s - b * 40 * s], [x + 6 * s, y - 12 * s]], '#C3C8D6', { lw: 4, sombra: false }); }
function notas(x, y, t, n = 3, col = '#F2C14E') { for (let k = 0; k < n; k++) { const u = ((t * .5 + k / n) % 1), xx = x + Math.sin(u * 6 + k) * 30 + k * 40, yy = y - u * 160; S.forma(S.elip(xx, yy, 13, 10, 12), col, { lw: 4, sombra: false }); S.linea([[xx + 11, yy], [xx + 11, yy - 42], [xx + 28, yy - 34]], 5); } }
function destello(x, y, r) { const P = []; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, rr = k % 2 ? r * .32 : r; P.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } S.forma(P, '#FFF3D6', { lw: 4, sombra: false }); }
function vineta(a, col = 'rgba(214,40,57,') { if (a <= 0) return; const g = S.g; g.setTransform(1, 0, 0, 1, 0, 0); const gr = g.createRadialGradient(540, 385, 260, 540, 385, 700); gr.addColorStop(0, col + '0)'); gr.addColorStop(1, col + (.55 * a) + ')'); g.fillStyle = gr; g.fillRect(0, 0, 1080, 770); }
function lineasVelocidad(t, a) { if (a <= 0) return; const g = S.g; g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.strokeStyle = '#FFFFFF'; g.lineWidth = 6; g.lineCap = 'round';
  for (let k = 0; k < 14; k++) { const y = 40 + hash(k * 3.3 + Math.floor(t * 12)) * 690, x = hash(k * 7.1 + Math.floor(t * 12)) * 1080; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 140, y); g.stroke(); } g.restore(); }

/* =================== escenarios =================== */
function fachadas(x0 = 0) { const cols = ['#E07A5F', '#F2C14E', '#81B29A', '#E9A6A6', '#F6E3B4'];
  for (let k = -3; k < 7; k++) { if (k === 1) continue; const x = x0 + k * 300, hh = 660 + (k * 53 % 3) * 90, c = cols[(k + 10) % 5];
    S.forma([[x, 600], [x, 600 - hh], [x + 290, 600 - hh], [x + 290, 600]], c, { lw: 6 }); S.forma([[x - 8, 600 - hh], [x + 298, 600 - hh], [x + 298, 600 - hh - 24], [x - 8, 600 - hh - 24]], '#FFF3D6', { lw: 5, sombra: false });
    for (let j = 0; j < 4; j++) for (let i = 0; i < 2; i++) { const wx = x + 50 + i * 120, wy = 600 - hh + 60 + j * 170; if (wy > 400) continue; S.forma([[wx, wy], [wx + 70, wy], [wx + 70, wy + 100], [wx, wy + 100]], COL.vidrio, { lw: 5, sombra: false }); S.forma([[wx - 14, wy], [wx, wy], [wx, wy + 100], [wx - 14, wy + 100]], '#3FA36B', { lw: 4, sombra: false }); S.forma([[wx + 70, wy], [wx + 84, wy], [wx + 84, wy + 100], [wx + 70, wy + 100]], '#3FA36B', { lw: 4, sombra: false });
      S.linea([[wx - 20, wy + 100], [wx + 90, wy + 100]], 6); for (let b = 0; b < 5; b++) S.linea([[wx - 14 + b * 24, wy + 100], [wx - 14 + b * 24, wy + 130]], 3); S.linea([[wx - 20, wy + 130], [wx + 90, wy + 130]], 5); } } }
function salonFrente(t, o = {}) { const x = 540;
  S.forma([[x - 300, 600], [x - 300, -360], [x + 300, -360], [x + 300, 600]], '#D95D7A', { lw: 7 }); S.forma([[x - 320, -360], [x + 320, -360], [x + 320, -400], [x - 320, -400]], '#FFF3D6', { lw: 6, sombra: false });
  for (const sx of [-1, 1]) { const wx = x + sx * 170; S.forma([[wx - 70, -300], [wx + 70, -300], [wx + 70, -180], [wx - 70, -180]], '#F7C873', { lw: 6 }); S.linea([[wx, -300], [wx, -180]], 5); S.linea([[wx - 84, -180], [wx + 84, -180]], 7); for (let b = 0; b < 7; b++) S.linea([[wx - 80 + b * 26, -180], [wx - 80 + b * 26, -145]], 3); S.linea([[wx - 84, -145], [wx + 84, -145]], 5); }
  S.forma([[x - 230, -115], [x + 230, -115], [x + 230, -35], [x - 230, -35]], '#3D3550', { lw: 6 }); letrero('EL BANDONEÓN', x, -73, 54, COL.oro);
  for (let k = 0; k < 11; k++) { const bx = x - 250 + k * 50, on = (Math.floor(t * 3) + k) % 2; S.forma(S.elip(bx, 6 + Math.sin(k) * 4, 9, 11, 10), on ? '#FFE27A' : '#F7C873', { lw: 4, sombra: false }); } S.linea(Array.from({ length: 12 }, (_, k) => [x - 270 + k * 50, -4 + Math.sin(k * 1.3) * 6]), 3);
  for (const sx of [-1, 1]) { const wx = x + sx * 215; S.forma([[wx - 55, 200], [wx + 55, 200], [wx + 55, 440], [wx - 55, 440]], '#F7C873', { lw: 6 }); S.linea([[wx, 200], [wx, 440]], 5); S.linea([[wx - 55, 320], [wx + 55, 320]], 5); }
  S.forma([[x + 165, 470], [x + 275, 470], [x + 275, 580], [x + 165, 580]], '#FFF3D6', { lw: 5, sx: 5, sy: 5 }); letrero('MILONGA', x + 220, 505, 24, '#D62839', { borde: '#3D3550' }); letrero('HOY 21 h', x + 220, 545, 24, '#3D3550', { borde: '#3D3550' });
  puerta(x, 600, { abre: o.abre || 0 }); }
function acera(cols) { S.forma([[-900, 600], [2000, 600], [2000, 690], [-900, 690]], COL.acera, { lw: 6, sombra: false }); S.forma([[-900, 690], [2000, 690], [2000, 1400], [-900, 1400]], COL.calle, { lw: 6, sombra: false });
  for (let k = -6; k < 14; k++) S.forma([[k * 180, 760], [k * 180 + 100, 760], [k * 180 + 100, 774], [k * 180, 774]], '#FFF3D6', { lw: 0, sombra: false }); }
function calle(t, o = {}) { cielo(o.cielo); nubes(t); fachadas(o.x0 || 0); salonFrente(t, o); acera(); }
function salonInterior(t, o = {}) { S.forma([[-900, -400], [2000, -400], [2000, 560], [-900, 560]], COL.pared, { lw: 0, sombra: false });
  for (let k = -4; k < 9; k++) S.linea([[k * 160, -400], [k * 160, 400]], 3, { col: '#C95B78' });
  S.forma([[-900, 400], [2000, 400], [2000, 560], [-900, 560]], COL.zocalo, { lw: 6, sombra: false }); S.linea([[-900, 120 - 300], [2000, 120 - 300]], 8, { col: COL.oro });
  for (const lx of [80, 1000]) { S.forma([[lx - 18, 60], [lx + 18, 60], [lx + 26, 120], [lx - 26, 120]], COL.oro, { lw: 5 }); const gl = .5 + .5 * Math.sin(t * 2 + lx); S.forma(S.elip(lx, 50, 30, 30, 18), '#FFE9A8', { lw: 5, sombra: false }); const g = S.g, [px, py] = S.aP(lx, 50); g.save(); g.globalAlpha = .25 + .1 * gl; g.fillStyle = '#FFE27A'; g.beginPath(); g.arc(px, py, 80 * S.cam.s, 0, 7); g.fill(); g.restore(); }
  if (o.foto) { S.forma([[200, 40], [330, 40], [330, 180], [200, 180]], COL.oro, { lw: 6 }); S.forma([[214, 54], [316, 54], [316, 166], [214, 166]], '#D8D2C4', { lw: 4, sombra: false }); }
  // piso de baldosas en damero, en tres filas que se abren hacia el frente
  for (let r = 0; r < 4; r++) { const y0 = 560 + r * (40 + r * 18), y1 = 560 + (r + 1) * (40 + (r + 1) * 18), w0 = 120 + r * 26, w1 = 120 + (r + 1) * 26;
    for (let k = -8; k < 14; k++) { const xa = 540 + (k - 3) * w0, xb = 540 + (k - 2) * w0, xc = 540 + (k - 2) * w1, xd = 540 + (k - 3) * w1; S.forma([[xa, y0], [xb, y0], [xc, y1], [xd, y1]], (k + r) % 2 ? '#F6E3B4' : '#8E5BA8', { lw: 3, sombra: false }); } }
  if (o.circulo) { const g = S.g; g.save(); g.setLineDash([16, 14]); g.lineWidth = 6 * S.cam.s; g.strokeStyle = '#FFF3D6'; g.beginPath(); const [px, py] = S.aP(o.circulo[0], o.circulo[1]); g.arc(px, py, 200 * S.cam.s, 0, 7); g.stroke(); g.restore(); S.forma(S.elip(o.circulo[0], o.circulo[1] - 210, 8, 8, 10), '#9AA0AE', { lw: 4, sombra: false }); }
  if (o.reloj) reloj(o.reloj[0], o.reloj[1], o.reloj[2], o.hora, t); }
function reloj(x, y, r, hora, t) { S.forma(S.elip(x, y, r + 16, r + 16, 36), COL.oro); S.forma(S.elip(x, y, r, r, 36), '#FFF8E6', { lw: 5, sombra: false });
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; S.linea([[x + Math.sin(a) * r * .78, y - Math.cos(a) * r * .78], [x + Math.sin(a) * r * .9, y - Math.cos(a) * r * .9]], k % 3 ? 4 : 7); }
  const m = hora % 60, hh = Math.floor(hora / 60) % 12 + m / 60, am = m / 60 * Math.PI * 2, ah = hh / 12 * Math.PI * 2;
  S.linea([[x, y], [x + Math.sin(ah) * r * .5, y - Math.cos(ah) * r * .5]], 10); S.linea([[x, y], [x + Math.sin(am) * r * .8, y - Math.cos(am) * r * .8]], 7);
  S.forma(S.elip(x, y, 10, 10, 10), '#D62839', { lw: 4, sombra: false }); }

/* =================== PLANOS =================== */
const PL = [], plano = (a, fn) => PL.push({ a, fn }), tw = (t, a, d = .5) => clamp((t - a) / d), dz = t => S.doce(t);
const C = (t, K) => ({ x: keys(K.map(k => [k[0], k[1]]), t), y: keys(K.map(k => [k[0], k[2]]), t), s: keys(K.map(k => [k[0], k[3]]), t) });
const camina = (t, v = 1.5) => (dz(t) * v) % 1;
let g0 = null; const usar = (t, K) => S.usar(g0, C(t, K), t);
// 1 · Néstor mira hacia arriba, se rasca bajo la gorra (el error todavía no se ve: solo su duda)
plano(5, t => { usar(t, [[5, 540, 420, 1.7], [F(2).t0, 540, 405, 1.9]]); cielo(); nubes(t, 60); fachadas(-80);
  const tt = dz(t); S.persona(540, 760, 1, NESTOR, { t: tt, ges: tt > 6.4 ? 'preocupa' : 'duda', mira: [.2, -1], bR: [2.3 + Math.sin(tt * 14) * .15, 2.9], bL: [.15, .1], ab: 0 });
  if (t > 6.2) { const p = tw(t, 6.2, .3); letrero('?', 650, 300 - p * 20, 70 * backOut(p), '#F2C14E'); } });
// 2 · Rosario: el río, el puente atirantado y el monumento
plano(F(2).t0, t => { usar(t, [[F(2).t0, 480, 380, 1], [F(3).t0, 620, 360, 1.05]]); cielo(); nubes(t, 30);
  S.forma([[-400, 470], [1600, 470], [1600, 900], [-400, 900]], '#4FA3C7', { lw: 6, sombra: false }); for (let k = 0; k < 5; k++) S.linea(Array.from({ length: 30 }, (_, i) => [-300 + i * 70, 520 + k * 50 + Math.sin(i + t * 2 + k) * 5]), 4, { col: '#2E7FA6' });
  S.forma([[-400, 470], [520, 470], [500, 430], [-400, 430]], '#7DB04A', { lw: 6 });
  S.forma([[70, 430], [110, 60], [150, 430]], '#F6E3B4'); S.forma([[-40, 430], [-40, 360], [260, 360], [260, 430]], '#F6E3B4'); for (let k = 0; k < 6; k++) S.linea([[-20 + k * 50, 370], [-20 + k * 50, 430]], 4);
  S.forma([[860, 470], [880, 120], [910, 120], [930, 470]], '#E9E4D8'); for (let k = 0; k < 7; k++) { S.linea([[895, 150 + k * 20], [600 + k * 40, 400]], 3); S.linea([[895, 150 + k * 20], [1190 - k * 40, 400]], 3); }
  S.forma([[500, 400], [1400, 400], [1400, 420], [500, 420]], '#E9E4D8', { lw: 5 }); S.forma([[180, 640], [380, 640], [340, 670], [210, 670]], '#E07A5F', { lw: 5 });
  tarjeta('ROSARIO', 300, 220, 330, 100, '#D62839', 62, tw(t, F(2).t0 + .2, .35), { rot: -.05 }); });
// 3 · la fachada del salón: esta noche hay milonga; el camión llega y estaciona
plano(F(3).t0, t => { usar(t, [[F(3).t0, 560, 200, .56], [F(4).t0, 620, 300, .7]]); calle(t);
  const u = clamp((t - F(3).t0 - .4) / 2.6), xc = lerp(2100, 1320, smooth(u)); camion(xc, 760, { giro: -xc / 56 });
  if (t > palabra('espejo', F(3).t0) - .2) { const p = tw(t, palabra('espejo', F(3).t0) - .2, .4); espejo(xc + 120, 430, 150 * backOut(p), { refl: RC }); } });
// 4 · el espejo en la caja del camión: se cae la lona, refleja el cielo; de canto es tan delgado que una paloma se para en el borde
const tDelg = palabra('delgado', F(4).t0);
plano(F(4).t0, t => { usar(t, [[F(4).t0, 540, 360, 1], [tDelg, 540, 350, 1.05], [F(5).t0, 540, 300, 1.25]]); cielo(); nubes(t, 20); S.forma([[-300, 640], [1400, 640], [1400, 900], [-300, 900]], '#2E7F7A', { lw: 6, sombra: false });
  const gi = clamp((t - tDelg + .2) / .7), canto = smooth(gi); espejo(540, 360, 265, { canto, refl: () => { cielo(); nubes(t * .7, 180); } });
  const lona = clamp((t - F(4).t0 - .3) / .6); if (lona < 1) S.forma([[540 - 300, 80 + lona * 600], [540 + 300 - lona * 300, 70 + lona * 560], [540 + 310, 640], [540 - 310, 640]], '#5B6C8F', { sx: 12, sy: 10 });
  if (t > tDelg + 1) { const p = clamp((t - tDelg - 1) / .5), y = lerp(-120, 80, smooth(p)); paloma(540 + Math.sin(dz(t) * 5) * 4, y, 1, t); if (p >= 1) letrero('¡fino!', 700, 120, 44, '#FFF3D6', { rot: .12 }); } });
// 5 · Néstor y Romina lo bajan del camión (rótulos de presentación)
plano(F(5).t0, t => { usar(t, [[F(5).t0, 760, 300, .7], [F(6).t0, 620, 320, .74]]); calle(t, { x0: 0 }); camion(1320, 760);
  const u = clamp((t - F(5).t0) / 4), cx = lerp(1060, 820, u), tt = dz(t), ph = camina(t, 1.3);
  espejo(cx, 470, 260, { refl: RC }); S.persona(cx - 410, 760, 1, NESTOR, { t: tt, dir: 1, paso: ph, ges: 'serio', bL: [.9, 1.4], bR: [1.4, 1.6], mira: [1, 0] }); S.persona(cx + 410, 760, .94, ROMINA, { t: tt, dir: -1, paso: (ph + .5) % 1, ges: 'neutra', bL: [.9, 1.4], bR: [1.4, 1.6], mira: [1, 0] });
  tarjeta('NÉSTOR', cx - 410, 160, 250, 76, '#4C7DC9', 44, tw(t, palabra('nestor', F(5).t0), .3)); tarjeta('ROMINA', cx + 410, 160, 250, 76, '#3FA36B', 44, tw(t, palabra('romina', F(5).t0), .3)); });
// 6 · la puerta centenaria: la cámara sube hasta la placa; llegan con el espejo y frenan en seco
plano(F(6).t0, t => { usar(t, [[F(6).t0, 540, 560, 1.25], [F(6).t0 + 1.8, 540, 120, 1.25], [F(6).t0 + 3, 560, 330, .74], [F(7).t0, 560, 330, .74]]); calle(t);
  const u = clamp((t - F(6).t0 - 2.2) / 1.8), cx = lerp(1300, 900, smooth(u)), tt = dz(t), anda = u < 1;
  espejo(cx, 470, 260, { refl: RC }); S.persona(cx - 410, 760, 1, NESTOR, { t: tt, dir: 1, paso: anda ? camina(t, 1.3) : null, ges: anda ? 'serio' : 'sorpresa', bL: [.9, 1.4], bR: [1.4, 1.6], mira: [-1, -.3] }); S.persona(cx + 410, 760, .94, ROMINA, { t: tt, dir: -1, paso: anda ? (camina(t, 1.3) + .5) % 1 : null, ges: anda ? 'neutra' : 'sorpresa', bL: [.9, 1.4], bR: [1.4, 1.6], mira: [1, -.3] }); });
// 7 · rígido: Romina golpea «toc toc»; Néstor intenta doblarlo y Romina se espanta; se puede inclinar
plano(F(7).t0, t => { const tB = F(8).t0; usar(t, [[F(7).t0, 540, 330, 1.1], [F(9).t0, 540, 320, 1.18]]); cielo(); nubes(t, 10); fachadas(-200); acera();
  const tt = dz(t), dobla = t > tB && t < tB + 1.2, tiembla = dobla ? Math.sin(tt * 40) * .04 : 0, inc = t > tB + 1.2 ? Math.sin(clamp((t - tB - 1.2) / 1) * Math.PI) * .35 : 0;
  espejo(540, 440, 250, { rot: inc + tiembla, canto: dobla ? .08 + Math.abs(Math.sin(tt * 30)) * .05 : 0, refl: RC });
  S.persona(220, 800, 1, NESTOR, { t: tt, dir: 1, ges: dobla ? 'enojo' : 'neutra', ab: dobla ? .3 : 0, curva: -1, bL: [1.1, 1.5], bR: [1.4, 1.7], mira: [1, 0] });
  S.persona(870, 800, .94, ROMINA, { t: tt, dir: -1, ges: dobla ? 'panico' : t > tB + 1.2 ? 'feliz' : 'neutra', ab: dobla ? .9 : 0, bR: t < tB ? [1.6 + Math.sin(tt * 18) * .25, 2.2] : [1.4, 1.6], bL: dobla ? [2.6, 2.9] : [.3, .2], mira: [1, 0] });
  if (t < tB) { const k = Math.floor((t - F(7).t0) * 3); if (k >= 1) letrero('TOC', 700 + (k % 2) * 60, 230 - (k % 2) * 40, 56, '#F2C14E', { rot: k % 2 ? .2 : -.2 }); }
  if (dobla) { for (let k = 0; k < 4; k++) S.linea([[150 + k * 18, 250], [140 + k * 22, 210]], 5); letrero('¡NO!', 870, 210, 80, '#D62839', { rot: -.1 }); } });
// 8 · ¿pasa o no pasa? los dos frente a la puerta, con signos de pregunta
plano(F(9).t0, t => { usar(t, [[F(9).t0, 540, 330, .95], [F(10).t0, 540, 320, 1.05]]); calle(t); const tt = dz(t);
  S.persona(250, 780, 1, NESTOR, { t: tt, dir: 1, ges: 'duda', bR: [2.4, 3], mira: [1, -.4] }); S.persona(830, 780, .94, ROMINA, { t: tt, dir: -1, ges: 'duda', bR: [2.2, 2.9], mira: [1, -.4] });
  for (const [x, d] of [[250, 0], [830, .3]]) { const p = tw(t, F(9).t0 + .5 + d, .3); if (p > 0) letrero('?', x + 90, 290 - Math.sin(tt * 4 + d) * 8, 80 * backOut(p), '#F2C14E'); } });
// 9 · adentro esperan: la pareja ensaya junto al círculo de tiza; el reloj marca la hora
plano(F(10).t0, t => { usar(t, [[F(10).t0, 360, 330, .9], [F(14).t0, 760, 300, 1]]); const tt = dz(t); salonInterior(t, { circulo: [520, 250], reloj: [800, 90, 70], hora: 20 * 60 + 15 + (t - F(10).t0) * .2 });
  const sw = Math.sin(tt * 2.4); S.persona(250 + sw * 20, 760, .95, BAILARIN, { t: tt, dir: 1, ges: 'cierra', bR: [1.7, 1.9], bL: [.8, 2.2], inclina: .05, mira: [1, 0] }); S.persona(380 + sw * 20, 760, .88, BAILARINA, { t: tt, dir: -1, ges: 'cierra', bL: [1.6, 1.8], bR: [.9, 2], piernas: Math.floor(tt * 1.2) % 2 ? 'baila' : null }); });
// 10 · afuera: Néstor toma mate apoyado en el camión; Romina mide el ancho con la cinta
plano(F(14).t0, t => { usar(t, [[F(14).t0, 640, 330, .7], [tP0, 700, 340, .78]]); calle(t); camion(1330, 760); const tt = dz(t);
  const mN = S.persona(1050, 770, 1, NESTOR, { t: tt, dir: -1, ges: 'cierra', bL: [.3, .2], bR: [.6, 2.3], inclina: -.06 }); mate(mN.R[0], mN.R[1] - 6, 1);
  const p = clamp((t - F(14).t0 - .8) / 1.6); const mR = S.persona(300, 770, .94, ROMINA, { t: tt, dir: 1, ges: 'neutra', bR: [1.5, 1.6], mira: [1, .3] }), [hx, hy] = mR.R; S.forma([[hx, hy - 6], [hx + p * 200, hy - 6], [hx + p * 200, hy + 6], [hx, hy + 6]], '#F7D35A', { lw: 4, sombra: false }); S.forma(S.elip(hx, hy, 24, 24, 16), '#F2C230', { lw: 5, sombra: false }); });
// 11 · PASO 1: Néstor limpia el espejo y se arregla el bigote en su reflejo
plano(F(19).t0, t => { usar(t, [[F(19).t0, 560, 330, 1], [F(22).t0, 600, 300, 1.15]]); cielo(); nubes(t); fachadas(-100); acera(); const tt = dz(t), fr = Math.sin(tt * 10);
  espejo(620, 450, 250, { refl: () => { cielo(); S.persona(560, 860, 1.1, NESTOR, { t: tt, dir: -1, ges: t > F(20).t0 + 2 ? 'feliz' : 'neutra', bR: t > F(20).t0 + 2 ? [2.3, 3.0] : [1.5, 1.7 + fr * .2], mira: [-1, 0] }); } });
  S.persona(260, 790, 1, NESTOR, { t: tt, dir: 1, ges: t > F(20).t0 + 2 ? 'feliz' : 'neutra', bR: t > F(20).t0 + 2 ? [2.3, 3.0] : [1.5, 1.7 + fr * .2], mira: [1, 0] });
  S.persona(930, 790, .94, ROMINA, { t: tt, dir: -1, ges: 'desconfia', bR: [1.3, 1.5], bL: [.3, .2], mira: [1, 0] }); });
// 12 · PASO 2: los ojos de Romina van de una esquina a la otra; la cámara recorre la puerta de esquina a esquina
const tEsq = F(23).t0 + 1.6;
plano(F(22).t0, t => { if (t < tEsq) { usar(t, [[F(22).t0, 540, 330, 2.2], [tEsq, 540, 320, 2.3]]); cielo(); fachadas(-100); const tt = dz(t), u = clamp((t - F(22).t0 - .6) / 2.2);
    S.persona(540, 700, 1, ROMINA, { t: tt, dir: 1, ges: 'neutra', mira: [lerp(-1, 1, smooth(u)), lerp(1, -1, smooth(u))], bR: [.4, 2.6] }); }
  else { const u = smooth(clamp((t - tEsq) / 2.6)); usar(t, [[tEsq, 540 - PW / 2 + 20, 580, 2.3], [tEsq + 2.6, 540 + PW / 2 - 20, 600 - PH + 20, 2.3], [F(24).t0, 540 + PW / 2 - 20, 600 - PH + 20, 2.3]]); calle(t); } });
// 13 · el reloj del salón avanza; la pareja espera impaciente
const tImp = F(25).t0 + 3;
plano(F(24).t0, t => { if (t < tImp) { usar(t, [[F(24).t0, 900, 80, 2.2], [tImp, 900, 80, 2.5]]); salonInterior(t, { reloj: [900, 80, 70], hora: 20 * 60 + 40 + Math.floor(t - F(24).t0) * .5 }); }
  else { usar(t, [[tImp, 400, 340, 1.1], [F(28).t0, 440, 330, 1.15]]); const tt = dz(t); salonInterior(t, { circulo: [700, 250] }); S.persona(260, 790, 1, BAILARIN, { t: tt, dir: 1, ges: 'serio', bL: [.9, 2.6], bR: [.9, 2.6], mira: [1, 0] }); S.persona(520, 790, .92, BAILARINA, { t: tt, dir: -1, ges: 'desconfia', bL: [1.2, 2.4], bR: [.8, 2.7], piernas: Math.floor(tt * 6) % 2 ? 'baila' : null }); } });
// 14 · PASO 3: Romina, segura, levanta el pulgar; Néstor, cruzado de brazos, no se convence
plano(F(28).t0, t => { usar(t, [[F(28).t0, 540, 330, 1.05], [F(31).t0, 540, 320, 1.15]]); calle(t); const tt = dz(t);
  const mR = S.persona(330, 790, .94, ROMINA, { t: tt, dir: 1, ges: 'feliz', bR: [2.4, 3.1], salto: t > F(30).t0 ? Math.abs(Math.sin((t - F(30).t0) * 7)) * 10 : 0 }); S.persona(760, 790, 1, NESTOR, { t: tt, dir: -1, ges: 'desconfia', bL: [.9, 2.5], bR: [.9, 2.5], mira: [1, 0] });
  if (t > F(30).t0 + .5) { const [hx, hy] = [mR.R[0], mR.R[1] - 12]; S.forma([[hx - 8, hy], [hx + 8, hy], [hx + 8, hy - 34], [hx - 8, hy - 34]], ROMINA.piel, { lw: 5, sombra: false }); } });
// 15 · en el salón: Romina pone el espejo de canto en el umbral
plano(F(31).t0, t => { usar(t, [[F(31).t0, 640, 340, .78], [tTurno, 560, 330, .9]]); calle(t); const tt = dz(t), u = clamp((t - F(31).t0 - .3) / 1.8);
  espejo(800, 470, 260, { canto: smooth(u), refl: RC }); S.persona(1080, 790, .94, ROMINA, { t: tt, dir: -1, ges: 'neutra', bL: [1.2, 1.5], bR: [1.4, 1.6] }); S.persona(160, 790, 1, NESTOR, { t: tt, dir: 1, ges: 'desconfia', bL: [.9, 2.5], bR: [.9, 2.5] }); });
// 16 · TURNO (arriba despejado): la puerta de frente; el espejo de canto se inclina por la diagonal y entra con 10 cm de sobra
const DIAG = Math.hypot(PW, PH), ANG = Math.atan2(PH, PW), LE = 550;   // 2,5 m = 550; diagonal 2,6 m = 572
plano(tTurno, t => { usar(t, [[tTurno, 520, 340, 1.1], [F(33).t0, 520, 335, 1.12], [tTurno1, 520, 330, 1.16]]); calle(t, { abre: 1 }); const tt = dz(t);
  const p = smooth(clamp((t - tTurno - .3) / 2.2)), a = lerp(Math.PI / 2, ANG, p), cx = 540, cy = 600 - PH / 2, entra = smooth(clamp((t - F(33).t0 - .2) / 1.4));
  // diagonal punteada en amarillo
  if (t > tTurno + 1.2) { const g = S.g; g.save(); g.setLineDash([18, 12]); g.lineWidth = 7; g.strokeStyle = '#F2C230'; const A = S.aP(cx - PW / 2, 600), B = S.aP(cx + PW / 2, 600 - PH); g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.stroke(); g.restore(); }
  const L2 = LE / 2 * (1 - entra * .25), ox = Math.cos(a), oy = -Math.sin(a), mx = cx + entra * 10, my = cy - entra * 10;
  S.forma([[mx - ox * L2 - oy * 9, my - oy * L2 + ox * 9], [mx + ox * L2 - oy * 9, my + oy * L2 + ox * 9], [mx + ox * L2 + oy * 9, my + oy * L2 - ox * 9], [mx - ox * L2 + oy * 9, my - oy * L2 - ox * 9]], COL.oro, { lw: 6, sx: 3, sy: 2 });
  if (p >= 1 && entra < .3) { const tip = [cx + PW / 2 - 6, 600 - PH + 8]; letrero('¡sobran 10 cm!', cx + 250, 600 - PH + 40, 44, '#F2C230', { rot: -.06 }); S.linea([[cx + 160, 600 - PH + 60], tip], 6); }
  S.persona(cx - 250 + entra * 60, 790, .94, ROMINA, { t: tt, dir: 1, ges: entra > .1 ? 'feliz' : 'neutra', bR: [1.5, 1.7], paso: entra > 0 && entra < 1 ? camina(t, 1.6) : null }); });
// 17 · ANTES: tarjeta de retroceso; Néstor despliega el metro amarillo a lo alto de la puerta
plano(F(34).t0, t => { usar(t, [[F(34).t0, 540, 330, .86], [F(35).t0, 560, 300, 1]]); calle(t); const tt = dz(t), p = clamp((t - palabra('mide', F(34).t0)) / 1.4);
  metro(540 - PW / 2 + 8, 600, PH, -Math.PI / 2, p); S.persona(330, 790, 1, NESTOR, { t: tt, dir: 1, ges: 'desconfia', bR: [2.0 + p * .5, 2.4 + p * .4], mira: [.6, -1], ab: .15 });
  tarjeta('15 MINUTOS ANTES', 540, 120, 520, 96, '#F2C14E', 50, 1 - clamp((t - F(34).t0 - 1.6) / .3), { tc: '#3D3550' }); });
// 18 · el veredicto en cámara lenta, con viñeta roja: «¡No pasa!»
plano(F(35).t0, t => { const tl = F(35).t0 + (t - F(35).t0) * .5; usar(tl, [[F(35).t0, 540, 230, 2], [F(35).t0 + 1.6, 540, 220, 2.25]]); cielo(); fachadas(-200); const tt = dz(tl);
  S.persona(540, 620, 1, NESTOR, { t: tt, dir: 1, ges: 'enojo', ab: Math.abs(Math.sin(tt * 9)) * .7, curva: -1, bR: [2.6, 3.1], mira: [0, 0] });
  if (t > F(35).t0 + .2) letrero('¡NO PASA!', 540, 125, 60, '#D62839', { rot: -.05 }); vineta(clamp((t - F(35).t0) / .4)); });
// 19 · Néstor marcha desde el camión con el serrucho al hombro; la puerta de 1925 «suda»
const tPta = palabra('puerta', F(37).t0) - .3;
plano(F(37).t0, t => { if (t < tPta) { usar(t, [[F(37).t0, 760, 420, .8], [tPta, 600, 400, .86]]); calle(t); camion(1330, 760); const tt = dz(t), u = clamp((t - F(37).t0) / 3), x = lerp(1050, 760, u);
    const m = S.persona(x, 790, 1, NESTOR, { t: tt, dir: -1, paso: camina(t, 1.1), ges: 'enojo', bR: [2.8, 2.2], mira: [1, 0] }); serrucho(m.R[0] - 10, m.R[1] - 20, 1.2, -2.6); }
  else { usar(t, [[tPta, 540, 160, 1.8], [F(38).t0, 540, 170, 1.95]]); calle(t); const j = Math.sin(dz(t) * 50) * 2; S.cam.x += j; for (let k = 0; k < 3; k++) { const u = ((t - tPta) * .8 + k / 3) % 1; S.forma(S.elip(540 - 80 + k * 70, 40 + u * 90, 9, 13, 12), '#8FD3FF', { lw: 4, sombra: false }); }
    letrero('¡100 años!', 700, 250, 48, '#FFF3D6', { rot: .1 }); } });
// 20 · justo a tiempo: la mano de Romina se lleva el serrucho y le muestra la diagonal
const tQuita = F(38).t0 + 1.0;
plano(F(38).t0, t => { usar(t, [[F(38).t0, 620, 330, .86], [F(39).t0, 640, 330, .9]]); calle(t); const tt = dz(t), q = clamp((t - tQuita) / .35);
  const mN = S.persona(780, 790, 1, NESTOR, { t: tt, dir: -1, ges: q > 0 ? 'sorpresa' : 'enojo', bR: q > 0 ? [.4, .3] : [1.5, 1.6], bL: [.3, .2], mira: [1, 0] });
  const mR = S.persona(lerp(1300, 990, clamp((t - F(38).t0) / .9)), 790, .94, ROMINA, { t: tt, dir: -1, ges: q > 0 ? 'feliz' : 'panico', bL: q > 0 ? [2.6, 2.9] : [.3, .2], bR: q > .5 ? [1.0 + Math.sin(clamp((t - tQuita - .6) / 1.8) * Math.PI) * 1.4, 1.6 + Math.sin(clamp((t - tQuita - .6) / 1.8) * Math.PI) * 1.0] : [1.5, 1.6] });
  if (q <= 0) serrucho(mN.R[0] - 34, mN.R[1], 1.1, Math.PI + Math.sin(tt * 18) * .06); else serrucho(mR.L[0] - 6, mR.L[1] - 33, 1.1, -1.7);
  lineasVelocidad(t, q > 0 && q < 1 ? 1 : 0); });
// 21 · el marco se salva: adentro, de noche, Néstor baila un tango con el serrucho
plano(F(39).t0, t => { usar(t, [[F(39).t0, 520, 380, 1.0], [F(40).t0, 470, 400, 1.15]]); const tt = dz(t); salonInterior(t, { foto: true });
  espejo(760, 230, 170, { refl: () => { S.forma([[400, -100], [1100, -100], [1100, 600], [400, 600]], COL.pared, { lw: 0, sombra: false }); } });
  const sw = Math.sin(tt * 2.6), mN = S.persona(430 + sw * 60, 790, 1, NESTOR, { t: tt, dir: sw > 0 ? 1 : -1, ges: 'cierra', bR: [1.4, 2.4], bL: [.9, 1.8], inclina: sw * .08, piernas: Math.floor(tt * 2.4) % 2 ? 'baila' : null });
  serrucho(mN.R[0] - 2, mN.R[1] - 34, 1.1, -Math.PI / 2 + sw * .2); notas(200, 300, t); notas(820, 420, t + .4, 3, '#FFF3D6'); });
// 22 · la respuesta: Romina se ríe con el mate; la pareja baila al fondo
plano(F(40).t0, t => { usar(t, [[F(40).t0, 540, 340, .9], [F(43).t0, 560, 330, 1]]); const tt = dz(t); salonInterior(t, {}); espejo(540, 200, 170, { refl: () => S.forma([[300, -100], [800, -100], [800, 600], [300, 600]], COL.pared, { lw: 0, sombra: false }) });
  const sw = Math.sin(tt * 2.4); S.persona(760 + sw * 30, 720, .7, BAILARIN, { t: tt, dir: 1, ges: 'cierra', bR: [1.7, 1.9], bL: [.8, 2.2] }); S.persona(850 + sw * 30, 720, .64, BAILARINA, { t: tt, dir: -1, ges: 'cierra', bL: [1.6, 1.8], piernas: Math.floor(tt * 1.2) % 2 ? 'baila' : null });
  const mR = S.persona(300, 800, .94, ROMINA, { t: tt, dir: 1, ges: 'feliz', ab: .5 + Math.abs(Math.sin(tt * 8)) * .4, curva: 1, bR: [.6, 2.3], salto: Math.abs(Math.sin(tt * 8)) * 6 }); mate(mR.R[0], mR.R[1] - 6, .9); });
// 23 · el espejo colgado refleja a la pareja que baila
plano(F(43).t0, t => { usar(t, [[F(43).t0, 540, 330, 1.05], [F(45).t0, 540, 320, 1.25]]); const tt = dz(t); salonInterior(t, {});
  espejo(540, 330, 270, { refl: () => { S.forma([[200, -100], [900, -100], [900, 800], [200, 800]], COL.pared, { lw: 0, sombra: false }); S.forma([[200, 470], [900, 470], [900, 800], [200, 800]], '#8E5BA8', { lw: 0, sombra: false });
    const sw = Math.sin(tt * 2.2); S.persona(470 + sw * 30, 640, .78, BAILARIN, { t: tt, dir: 1, ges: 'cierra', bR: [1.7, 1.9], bL: [.8, 2.2] }); S.persona(580 + sw * 30, 640, .72, BAILARINA, { t: tt, dir: -1, ges: 'cierra', bL: [1.6, 1.8], piernas: Math.floor(tt * 1.2) % 2 ? 'baila' : null }); } });
  for (let k = 0; k < 4; k++) { const u = (t * .7 + k / 4) % 1; destello(300 + k * 160, 120 + Math.sin(k * 2) * 60, 12 + 16 * Math.sin(u * Math.PI)); } });
// 24 · gran final: Néstor hace la caída de tango con el serrucho; Romina aplaude
plano(F(45).t0, t => { usar(t, [[F(45).t0, 540, 330, .95], [F(47).t0, 540, 310, 1.08]]); const tt = dz(t); salonInterior(t, { foto: true }); const caida = smooth(clamp((t - F(45).t0 - 1) / .8));
  const mN = S.persona(560, 790, 1, NESTOR, { t: tt, dir: 1, ges: caida > .5 ? 'feliz' : 'cierra', bR: [1.3, 1.5 + caida * .4], bL: [.5 + caida, 1.2 + caida * 1.2], inclina: -caida * .22, piernas: 'baila' }); serrucho(mN.R[0] + 20, mN.R[1] + 30, 1.15, .4 + caida * .6);
  const ap = Math.abs(Math.sin(tt * 9)); S.persona(220, 800, .94, ROMINA, { t: tt, dir: 1, ges: 'feliz', ab: .6, curva: 1, bR: [1.1 + ap * .35, 2.1], bL: [1.1 + ap * .35, 2.1] }); if (caida > .9) notas(800, 260, t, 4, '#FFF3D6'); });
// 25 · cierre: la fachada al anochecer, el letrero encendido; el camión se va
plano(F(47).t0, t => { usar(t, [[F(47).t0, 540, 320, .66], [VIDEO.dur, 540, 260, .62]]); calle(t, { cielo: COL.noche }); const u = clamp((t - F(47).t0 - 1) / 6); camion(lerp(1320, -800, smooth(u)), 760, { giro: u * 60 });
  notas(330, 360, t); notas(720, 360, t + .5, 3, '#FFF3D6'); });

/* =================== ARMADO =================== */
boot(VIDEO);
const { BG, Z } = buildStage('linear-gradient(180deg,#F4F1EA 0%,#F4F1EA 60%,#FFE3AE 70%,#FFC896 100%)');
const gm = IM.lienzo(Z);
g0 = S.pelicula();
CUSTOM.push(t0 => {
  const t = mtime(t0); let k = 0; for (let i = 0; i < PL.length; i++) if (t >= PL[i].a) k = i;
  g0.setTransform(1, 0, 0, 1, 0, 0); g0.clearRect(0, 0, 1080, 770);
  if (t < 5) PL[0].fn(7.9); else PL[k].fn(t);
  // corte con barrido de papel: un cuarto de segundo de franja diagonal crema al cambiar de plano
  const dt = t - PL[k].a; if (t >= 5 && dt < .22 && k > 0) { const g = g0, p = dt / .22; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#FFF3D6'; g.beginPath(); const x = lerp(-300, 1400, p); g.moveTo(x - 260, 0); g.lineTo(x + 60, 0); g.lineTo(x - 140, 770); g.lineTo(x - 460, 770); g.fill(); g.strokeStyle = L; g.lineWidth = 7; g.stroke(); }
});

/* =================== ARRIBA: el manual de armado =================== */
const M = IM, PP = M.P, tw2 = (t, a, d = .4) => clamp((t - a) / d);
function cabecera(txt, hoja) { M.texto(txt, 60, 158, 26, { peso: 700, col: '#6B6862' }); M.texto(hoja, 1020, 158, 26, { peso: 600, col: '#6B6862', align: 'right' }); const g = M.g; g.fillStyle = PP.tinta; g.fillRect(60, 172, 960, 3); }
function puertaIso(cx, cy, s, o = {}) { M.usar(gm, { cx, cy, s }); const cJ = o.nueva ? PP.nuevo : PP.blanco;
  M.caja(-14, 0, 0, 14, 254, 14, PP.blanco); M.caja(100, 0, 0, 14, 254, 14, PP.blanco); M.caja(-14, 240, 0, 128, 14, 14, PP.blanco);
  M.poli3([[0, 0, 14], [100, 0, 14], [100, 0, 0], [0, 0, 0]], PP.gris[0]); }
function cota(a, b, txt, off, p = 1, col = PP.tinta) { if (p <= 0) return; const g = M.g, A = M.pt(...a), B = M.pt(...b), dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy), nx = -dy / d * off, ny = dx / d * off, P0 = [A[0] + nx, A[1] + ny], P1 = [lerp(P0[0], B[0] + nx, p), lerp(P0[1], B[1] + ny, p)];
  g.save(); g.strokeStyle = col; g.lineWidth = 2.4; g.setLineDash([2, 7]); g.beginPath(); g.moveTo(...A); g.lineTo(...P0); g.moveTo(...B); g.lineTo(B[0] + nx, B[1] + ny); g.stroke(); g.setLineDash([]); g.lineWidth = 3; g.beginPath(); g.moveTo(...P0); g.lineTo(...P1); g.stroke();
  for (const [Q, s] of [[P0, 1], [P1, -1]]) { const ux = dx / d * s, uy = dy / d * s; g.beginPath(); g.moveTo(...Q); g.lineTo(Q[0] + ux * 16 - uy * 7, Q[1] + uy * 16 + ux * 7); g.lineTo(Q[0] + ux * 16 + uy * 7, Q[1] + uy * 16 - ux * 7); g.closePath(); g.fillStyle = col; g.fill(); } g.restore();
  if (p > .8) M.texto(txt, (P0[0] + B[0] + nx) / 2 + nx * .9, (P0[1] + B[1] + ny) / 2 + ny * .9 + 12, 38, { peso: 800, align: 'center', fondo: true }); }
function raiz(x, y, size, txt, p = 1) { if (p <= 0) return; const g = M.g; g.save(); g.globalAlpha = clamp(p * 2); g.font = `700 ${size}px Inter`; const w = g.measureText(txt).width; g.strokeStyle = PP.tinta; g.lineWidth = size * .07; g.lineJoin = 'round'; g.beginPath();
  g.moveTo(x, y - size * .35); g.lineTo(x + size * .18, y - size * .45); g.lineTo(x + size * .38, y + size * .08); g.lineTo(x + size * .62, y - size * .9); g.lineTo(x + size * .7 + w + 8, y - size * .9); g.stroke(); g.fillStyle = PP.tinta; g.fillText(txt, x + size * .72, y); g.restore(); return x + size * .72 + w; }
function ecuacion(txt, x, y, size, p, o = {}) { if (p <= 0) return; const g = M.g; g.save(); g.globalAlpha = clamp(p * 2); if (o.marca) { g.font = `800 ${size}px Inter`; const w = g.measureText(txt).width; g.fillStyle = PP.nuevo[0]; g.fillRect(x - 12, y - size * .9, w + 24, size * 1.2); g.strokeStyle = PP.tinta; g.lineWidth = 2.6; g.strokeRect(x - 12, y - size * .9, w + 24, size * 1.2); } M.texto(txt, x, y, size, { peso: o.peso || 700 }); g.restore(); }
function espejoIso(cx, cy, s, r, o = {}) { M.usar(gm, { cx, cy, s }); M.disco(0, r, 0, r, Object.assign({ brillo: true, fill: PP.espejo[0] }, o)); }
const OPC = [['A', 'Diámetro vs. diagonal', 'diag'], ['B', 'Diámetro vs. altura', 'alto'], ['C', 'Área vs. área', 'area'], ['D', 'Contorno vs. contorno', 'borde']];
function icono(tipo, x, y, nuevo) { const g = M.g; g.save(); g.lineWidth = 3; g.strokeStyle = PP.tinta;
  // puerta pequeña de frente (1 : 2,4) y espejo
  g.fillStyle = tipo === 'area' ? PP.nuevo[1] : '#FFFFFF'; g.fillRect(x + 90, y - 96, 40, 96); g.strokeRect(x + 90, y - 96, 40, 96);
  g.beginPath(); g.arc(x + 30, y - 50, 46, 0, 7); g.fillStyle = tipo === 'area' ? PP.nuevo[1] : PP.espejo[0]; g.fill(); g.stroke();
  g.lineWidth = 6; g.strokeStyle = PP.nuevo[2]; g.beginPath();
  if (tipo !== 'area' && tipo !== 'borde') { g.moveTo(x - 16, y - 50); g.lineTo(x + 76, y - 50); }
  if (tipo === 'diag') { g.moveTo(x + 90, y); g.lineTo(x + 130, y - 96); } if (tipo === 'alto') { g.moveTo(x + 138, y); g.lineTo(x + 138, y - 96); } g.stroke();
  if (tipo === 'borde') { g.beginPath(); g.arc(x + 30, y - 50, 46, 0, 7); g.stroke(); g.strokeRect(x + 90, y - 96, 40, 96); } g.restore(); }
function opcion(i, x, y, w, h, p, o = {}) { if (p <= 0) return; const [l, txt, tipo] = OPC[i], g = M.g; g.save(); g.globalAlpha = clamp(p * 2.5); g.fillStyle = o.fondo || '#FBFAF6'; g.fillRect(x, y, w, h); g.lineWidth = o.ok != null ? 4 : 2.6; g.strokeStyle = o.ok === true ? PP.azul : o.ok === false ? PP.rojo : PP.tinta; g.strokeRect(x, y, w, h);
  M.texto(l, x + 22, y + h / 2 + 26, 72, { peso: 800 }); icono(tipo, x + 120, y + h - 20); M.texto(o.txt || txt, x + 300, y + h / 2 + 12, o.size || 32, { peso: 600 }); g.restore(); if (o.ok != null) M.verdicto(o.ok, x + w - 40, y + 40, 26, o.pv ?? 1); }
CUSTOM.push(t0 => {
  const t = mtime(t0), g = gm; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1080, 960); if (t < 5) return; M.usar(g, {}); M.papel(t);
  if ((t > tTurno - .1 && t < tTurno1 - .1) || t > F(47).t0 - .3) return;
  // 0 · el error típico: «más alto que la puerta… ¿no pasa?»
  if (t < F(2).t0) { cabecera('MANUAL DE MONTAJE · ESPEJO CIRCULAR', 'Hoja 0'); puertaIso(600, 860, 2.0); espejoIso(300, 900, 2.0, 125, { giro: 0 });
    M.recuadro(660, 220, 360, 150, false, tw2(t, 6.3), () => M.texto('¿no pasa?', 695, 315, 54, { peso: 800 })); }
  // 1 · piezas
  else if (t < F(4).t0) { cabecera('MANUAL DE MONTAJE · ESPEJO CIRCULAR', 'Hoja 1 · Piezas');
    M.piezas(80, 230, 440, 420, '1×', () => espejoIso(300, 590, 1.2, 125), tw2(t, F(2).t0 + .3)); M.piezas(560, 230, 440, 420, '1×', () => puertaIso(760, 600, 1.0), tw2(t, F(3).t0 + .6));
    M.texto('espejo', 300, 700, 34, { peso: 600, align: 'center' }); if (t > F(3).t0 + .6) M.texto('marco de puerta', 780, 700, 34, { peso: 600, align: 'center' }); }
  // 2 · el espejo: diámetro 2,5 m; grosor despreciable
  else if (t < F(5).t0) { cabecera('ESPEJO CIRCULAR', 'Hoja 2'); espejoIso(470, 860, 1.55, 125, {}); M.usar(g, { cx: 470, cy: 860, s: 1.55 });
    const p = tw2(t, F(4).t0 + .1, .8); M.linea3([-125 * p, 125, 0], [125 * p, 125, 0], { col: PP.nuevo[2], lw: 7 }); if (p > .9) M.texto('Ø 2,5 m', 470, 560, 50, { peso: 800, align: 'center', fondo: true });
    M.lupa(860, 330, 120, M.pt(125, 125, 0), () => { g.fillStyle = PP.espejo[0]; g.fillRect(740, 200, 240, 260); g.fillStyle = '#C9A44A'; g.fillRect(848, 200, 22, 260); g.strokeStyle = PP.tinta; g.lineWidth = 3; g.strokeRect(848, 200, 22, 260); }, tw2(t, tDelg - .2, .5));
    if (t > tDelg + .4) M.texto('grosor ≈ 0', 860, 500, 38, { peso: 700, align: 'center' }); }
  // 3 · llevarlo hasta la puerta por la guía
  else if (t < F(6).t0) { cabecera('TRASLADO', 'Hoja 3'); puertaIso(760, 780, 1.2); const u = smooth(tw2(t, F(5).t0 + .5, 2.4)); M.usar(g, { cx: 300, cy: 800, s: 1.2 }); M.linea3([0, 0, 0], [170, 0, -170], { punteada: true, lw: 3 });
    espejoIso(300 + u * 180, 800 - u * 0, 1.2, 105, {}); M.flecha([200, 360], [440, 300], 24, '#FFFFFF', tw2(t, F(5).t0 + .3, .6)); }
  // 4 · la puerta: 1 m de ancho y 2,40 m de alto
  else if (t < F(7).t0) { cabecera('MARCO DE LA PUERTA', 'Hoja 4'); puertaIso(470, 860, 2.05); M.usar(g, { cx: 470, cy: 860, s: 2.05 });
    cota([0, 0, 14], [100, 0, 14], '1 m', 46, tw2(t, palabra('metro', F(6).t0) - .1, .5)); cota([100, 0, 0], [100, 240, 0], '2,40 m', 60, tw2(t, palabra('alto', F(6).t0) - .9, .6)); }
  // 5 · sí inclinar / no doblar
  else if (t < F(9).t0) { cabecera('ADVERTENCIA', 'Hoja 5'); const pi = tw2(t, F(7).t0 + .2), pd = tw2(t, palabra('doblar', F(8).t0) - .2), pg = tw2(t, palabra('inclinar', F(8).t0) - .2);
    M.recuadro(70, 230, 450, 560, true, pi, () => { espejoIso(295, 690, 1.15, 110, { inc: pg > 0 ? Math.sin((t - palabra('inclinar', F(8).t0)) * 2.4) * .4 : 0 }); M.giro(295, 450, 150, -2.4, -.8, '#FFFFFF', pg); M.texto(pg > 0 ? 'inclinar' : 'rígido', 295, 760, 40, { peso: 700, align: 'center' }); });
    M.recuadro(560, 230, 450, 560, false, pd, () => { const g2 = M.g; g2.save(); g2.lineWidth = 3; g2.strokeStyle = PP.tinta; g2.fillStyle = PP.espejo[0]; g2.beginPath(); g2.moveTo(660, 640); g2.quadraticCurveTo(785, 330, 910, 640); g2.quadraticCurveTo(785, 420, 660, 640); g2.fill(); g2.stroke(); g2.restore(); M.texto('doblar', 785, 760, 40, { peso: 700, align: 'center' }); }); }
  // 6 · la pregunta y las opciones
  else if (t < tP1) { cabecera('PREGUNTA', 'Hoja 6'); M.texto('¿Qué procedimiento decide si pasa?', 540, 262, 44, { peso: 800, align: 'center' }); for (let i = 0; i < 4; i++) opcion(i, 60, 300 + i * 152, 960, 140, tw2(t, F(10 + 2 * i).t0, .3)); }
  // 7 · PASO 1: de canto; la línea más larga del espejo es el diámetro
  else if (t < F(22).t0) { cabecera('MONTAJE', 'Paso 1 de 3'); M.paso(1, 60, 330, tw2(t, F(19).t0)); const gi = smooth(tw2(t, F(20).t0 + .8, 1.8));
    espejoIso(560, 860, 1.6, 125, { giro: gi * Math.PI / 2 }); M.giro(560, 380, 170, -2.6, -.6, '#FFFFFF', tw2(t, F(20).t0 + .3, .8));
    if (t > F(21).t0 - .3) { M.usar(g, { cx: 560, cy: 860, s: 1.6 }); const p = tw2(t, F(21).t0 - .3, .8), c = Math.cos(gi * Math.PI / 2), s2 = Math.sin(gi * Math.PI / 2); M.linea3([-125 * c, 125 - 125 * p * 0, 125 * s2], [125 * c * (2 * p - 1), 125, -125 * s2 * (2 * p - 1)], { col: PP.nuevo[2], lw: 8 });
      if (p > .9) { M.texto('diámetro', 860, 760, 40, { peso: 700, align: 'center' }); M.texto('2,5 m', 860, 820, 56, { peso: 800, align: 'center' }); } } }
  // 8 · PASO 2: la diagonal de la puerta con Pitágoras
  else if (t < F(28).t0) { cabecera('MONTAJE', 'Paso 2 de 3'); M.paso(2, 60, 330, tw2(t, F(22).t0)); puertaIso(300, 800, 1.9); M.usar(g, { cx: 300, cy: 800, s: 1.9 });
    const pd = tw2(t, palabra('diagonal', F(23).t0) - .2, .9); if (pd > 0) M.linea3([0, 0, 14], [100, 240, 14], { col: PP.nuevo[2], lw: 9, p: pd });
    if (t > F(24).t0) { cota([0, 0, 14], [100, 0, 14], '1', 40, tw2(t, F(24).t0 + .1, .4)); cota([100, 0, 0], [100, 240, 0], '2,4', 50, tw2(t, F(24).t0 + .3, .4)); if (pd >= 1) { const A = M.pt(50, 120, 14); M.texto('d', A[0] - 30, A[1] - 10, 44, { peso: 800, fondo: true }); } }
    const x0 = 640; ecuacion('d² = 1² + 2,4²', x0, 420, 50, tw2(t, F(25).t0, .4)); ecuacion('d² = 1 + 5,76', x0, 510, 50, tw2(t, palabra('seis', F(25).t0) - .9, .4)); ecuacion('d² = 6,76', x0, 600, 50, tw2(t, palabra('seis', F(25).t0) - .1, .4), { marca: false });
    if (t > F(26).t0) { const g2 = M.g; M.texto('d =', x0, 720, 50, { peso: 700 }); raiz(x0 + 96, 720, 50, '6,76', tw2(t, F(26).t0, .4)); }
    if (t > F(27).t0) ecuacion('d = 2,6 m', x0, 830, 58, tw2(t, F(27).t0, .3), { marca: true, peso: 800 }); }
  // 9 · PASO 3: comparar dos piezas: el diámetro (amarillo) es más corto que la diagonal
  else { if (t < tTurno) { cabecera('MONTAJE', 'Paso 3 de 3'); M.paso(3, 60, 330, tw2(t, F(28).t0)); const pa = tw2(t, F(29).t0, .6), pb = tw2(t, F(29).t0 + .4, .6);
      M.usar(g, { cx: 200, cy: 430, s: 1.7 }); if (pb > 0) M.caja(0, 0, 0, 260 * smooth(pb), 10, 14, PP.blanco); M.usar(g, { cx: 200, cy: 580, s: 1.7 }); if (pa > 0) M.caja(0, 0, 0, 250 * smooth(pa), 10, 14, PP.nuevo);
      { const gg = M.g; gg.save(); gg.setLineDash([2, 8]); gg.lineWidth = 2.6; gg.strokeStyle = PP.tinta; gg.beginPath(); gg.moveTo(200, 380); gg.lineTo(200, 640); gg.stroke(); gg.restore(); }
      if (pb >= 1) M.texto('diagonal  2,6 m', 600, 660, 40, { peso: 700 }); if (pa >= 1) M.texto('diámetro  2,5 m', 600, 800, 40, { peso: 700 });
      if (t > F(30).t0 + .3) { M.texto('2,5 < 2,6', 560, 330, 76, { peso: 800 }); M.verdicto(true, 960, 300, 46, tw2(t, F(30).t1 - .2, .4)); if (t > F(30).t1) M.texto('pasa de canto, inclinado', 760, 420, 36, { peso: 700, align: 'center' }); } }
    // 10 · el error de Néstor: comparar con la altura
    else if (t < F(37).t0) { cabecera('ERROR FRECUENTE', 'Hoja 7'); const pe = tw2(t, palabra('altura', F(34).t0), .4), px = tw2(t, F(35).t0, .4);
      M.recuadro(70, 210, 940, 340, false, pe, () => { puertaIso(170, 520, .95); espejoIso(370, 520, .95, 125, {}); M.texto('comparar con la altura', 500, 300, 40, { peso: 700 }); M.texto('2,5 > 2,40', 500, 380, 56, { peso: 800 }); if (px > 0) M.texto('→ «no pasa»', 500, 460, 44, { peso: 700, col: PP.rojo }); });
      M.recuadro(70, 590, 940, 330, true, tw2(t, F(36).t0 + .2, .4), () => { M.texto('pero se compara con la diagonal', 110, 690, 40, { peso: 700 }); M.texto('2,5 < 2,6 → sí pasa', 110, 780, 56, { peso: 800 }); M.texto('al inclinarlo, sobran 0,10 m', 110, 860, 36, { peso: 600 }); }); }
    // 11 · advertencia: no cortar el marco; de canto sobran 10 cm
    else if (t < F(40).t0) { cabecera('ADVERTENCIA', 'Hoja 8'); puertaIso(300, 860, 1.75); M.usar(g, { cx: 300, cy: 860, s: 1.75 }); const a = Math.atan2(240, 100), L2 = 125;
      M.linea3([50 - Math.cos(a) * L2, 120 - Math.sin(a) * L2, 14], [50 + Math.cos(a) * L2, 120 + Math.sin(a) * L2, 14], { col: PP.nuevo[2], lw: 11 });
      M.lupa(700, 360, 150, M.pt(100, 240, 14), () => { const g2 = M.g; g2.fillStyle = '#FFFFFF'; g2.fillRect(550, 210, 300, 300); g2.fillStyle = PP.blanco[1]; g2.fillRect(780, 250, 40, 260); g2.fillRect(550, 250, 270, 40); g2.strokeStyle = PP.tinta; g2.lineWidth = 3; g2.beginPath(); g2.moveTo(550, 250); g2.lineTo(820, 250); g2.lineTo(820, 510); g2.moveTo(550, 290); g2.lineTo(780, 290); g2.lineTo(780, 510); g2.stroke();
        const ux = Math.cos(1.176), uy = -Math.sin(1.176), ex = 752, ey = 352; g2.save(); g2.translate(ex, ey); g2.rotate(Math.atan2(uy, ux)); g2.fillStyle = PP.nuevo[1]; g2.fillRect(-320, -11, 320, 22); g2.strokeRect(-320, -11, 320, 22); g2.restore();
        g2.strokeStyle = PP.azul; g2.lineWidth = 5; g2.beginPath(); g2.moveTo(ex + ux * 8, ey + uy * 8); g2.lineTo(780 - 4, 290 + 4); g2.stroke(); M.texto('10 cm', 600, 360, 44, { peso: 800, col: PP.azul }); }, tw2(t, F(37).t0 + .4, .5));
      M.recuadro(600, 600, 420, 300, false, tw2(t, palabra('marco', F(37).t0) - .1, .4), () => { const g2 = M.g; g2.save(); g2.translate(810, 760); g2.rotate(-.3); g2.fillStyle = '#ECE8DF'; g2.fillRect(-120, -18, 200, 36); g2.strokeStyle = PP.tinta; g2.lineWidth = 3; g2.strokeRect(-120, -18, 200, 36); g2.fillStyle = '#FFFFFF'; g2.fillRect(80, -26, 56, 52); g2.strokeRect(80, -26, 56, 52); g2.restore(); M.texto('no cortar el marco', 810, 870, 34, { peso: 700, align: 'center' }); });
      if (t > F(39).t0) M.verdicto(true, 300, 380, 50, tw2(t, F(39).t0, .4)); }
    // 12 · la respuesta: A ✓; B, C y D ✗ con su porqué
    else { cabecera('RESPUESTA', 'Hoja 9'); const R = { 1: ['B · solo pasarlo derecho;', 'se puede inclinar', F(41).t0], 2: ['C · el área sirve para cubrir;', 'pasa de canto, no de frente', F(43).t0], 3: ['D · el contorno mide el borde,', 'no el espacio al pasar', F(45).t0] };
      for (let i = 0; i < 4; i++) { const r = R[i], fallo = r && t > r[2]; if (i === 0 || !fallo) opcion(i, 60, 210 + i * 180, 960, 160, 1, i === 0 ? { ok: true, pv: tw2(t, F(40).t0 + .3, .4), fondo: '#EAF0F8' } : {});
        else { const g2 = M.g; g2.save(); g2.fillStyle = '#FBF0EE'; g2.fillRect(60, 210 + i * 180, 960, 160); g2.lineWidth = 4; g2.strokeStyle = PP.rojo; g2.strokeRect(60, 210 + i * 180, 960, 160); g2.restore(); M.texto(r[0], 90, 280 + i * 180, 38, { peso: 700 }); M.texto(r[1], 90, 335 + i * 180, 36, { peso: 500 }); M.verdicto(false, 980, 250 + i * 180, 26, tw2(t, r[2], .3)); } } } }
});
pauseCard(ST, tP0, tP1 - .1); sfx('tick', tP0, 1);
(window.ESPERAR = window.ESPERAR || []).push(Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('800 40px Inter'), document.fonts.load('600 40px Inter'), document.fonts.load('700 40px Fredoka')]));

finish({
  EN, tOut: F(47).t0,
  tema: 'Teorema de Pitágoras',
  portada: { bg0: '#FFE3AE', bg1: '#BFE6F2', tema1: 'Teorema', tema2: 'de Pitágoras', historieta: 'El espejo de la milonga',
    gancho1: 'Un espejo más alto', gancho2: 'que la puerta', pregunta: 'RETO 12 · PREGUNTA 07', viva: { dir: 'caja', sello: '¡ENTRA!' } },
});

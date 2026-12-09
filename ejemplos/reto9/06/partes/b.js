/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
//@TREN
  /* ---------- E · la calle de Soacha: nave del banco de alimentos, camión, casas de ladrillo y cerros nublados ---------- */
  const SE = nuevoSet('E', 0), SB = nuevoSet('B', 300);
  const MAD = STD('#ffffff', { map: tMadera('#b08a5a', '#6a4a2a', 6), roughness: .8 });
  const tLad = (() => { const t = lien(256, 256, g => { g.fillStyle = '#c8b8a8'; g.fillRect(0, 0, 256, 256); for (let j = 0; j < 16; j++) for (let i = 0; i < 9; i++) { g.fillStyle = ['#a8543a', '#b45e40', '#9a4a32', '#bc6a48'][(i * 7 + j * 3) % 4]; g.fillRect(i * 32 - (j % 2) * 16 + 1, j * 16 + 1, 30, 14); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  const tZin = (() => { const t = lien(128, 128, g => { for (let i = 0; i < 128; i += 8) { const k = Math.sin(i / 8 * PI) * .5 + .5; g.fillStyle = `rgb(${200 + 30 * k},${214 + 26 * k},${200 + 26 * k})`; g.fillRect(i, 0, 8, 128); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; })();
  /* calle, andén y la nave con lámina acanalada */
  { const t = txSu('#6a6a66', 5, 6000, '40,40,40', '150,150,140'); t.repeat.set(12, 4); suelo(SE, 80, 10, STD('#ffffff', { map: t, roughness: .9 }), 0, 4.5); for (let i = -6; i < 7; i++) en(SE, B(1.6, .01, .14), BLA, i * 4, .012, 4.6, { s: false }); }
  { const t = txSu('#b8b0a4', 9, 5000, '120,110,100', '230,224,214'); t.repeat.set(30, 2); en(SE, B(80, .15, 2.2), STD('#ffffff', { map: t, roughness: .9 }), 0, .075, -1.1); }
  { const m = STD('#ffffff', { map: (() => { const t = tZin.clone(); t.repeat.set(14, 1); t.needsUpdate = true; return t; })(), roughness: .6, metalness: .2 }); en(SE, B(22, 6.5, .3), m, 0, 3.25, -2.35); en(SE, B(22.6, .35, 1.0), STD('#3f8a3a'), 0, 6.6, -2.2); en(SE, B(22, .6, .32), STD('#e8741a'), 0, .3, -2.2); }
  /* portón enrollable abierto, interior en penumbra con cajas, y puerta peatonal */
  en(SE, B(3.4, 3.6, .2), NEG, -3, 1.8, -2.25); en(SE, B(3.6, .5, .45), STD('#5a6064', { metalness: .4 }), -3, 3.75, -2.1);
  { const L = []; for (let i = 0; i < 9; i++) L.push([-4.1 + (i % 3) * .75, .25 + Math.floor(i / 3) * .5, -2.9 - .3 * hT(i), 1, .2 * hT(i * 3), '#c49a64']); fijo(SE, B(.6, .45, .5), STD('#ffffff', { roughness: .85 }), L); }
  en(SE, B(1.0, 2.2, .1), STD('#2f6fb0'), 3.0, 1.1, -2.17); en(SE, B(.06, .3, .06), MET, 2.65, 1.1, -2.08);
  const LET = cartel(SE, 9.0, 1.1, -1.5, 5.2, -2.12, letra('BANCO DE ALIMENTOS · SOACHA', '#fffaf2', '#3f8a3a'), '#3f8a3a', .25);
  /* camión de donaciones */
  const camion = (pa, x, z, ry) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; pa.add(g); en(g, B(4.2, 2.3, 2.1), BLA, -.6, 1.7, 0); en(g, B(4.24, .3, 2.14), STD('#3f8a3a'), -.6, 1.4, 0); en(g, B(1.5, 1.7, 2.0), STD('#e8741a'), 2.25, 1.35, 0); en(g, B(.05, .7, 1.7), STD('#9ac0d8', { roughness: .1, metalness: .3 }), 3.0, 1.75, 0, { s: false }); en(g, B(4.9, .3, 1.9), NEG, .1, .6, 0); for (const [wx, wz] of [[-1.8, .95], [-1.8, -.95], [2.2, .95], [2.2, -.95]]) { const r = en(g, Cy(.42, .42, .3, 18), NEG, wx, .42, wz); r.rotation.x = PI / 2; } cartel(g, 3.2, .6, -.6, 2.15, 1.06, letra('DONACIONES', '#3f8a3a', '#fffaf2'), '#ffffff', .15, 512); return g; };
  const CAM = camion(SE, -8.5, 1.6, PI);
  /* casas de ladrillo a los lados, con techo de lámina y ventanas */
  for (const [x, w, h, z] of [[-15, 6, 6.5, -3], [-21.5, 6.5, 8.6, -3.4], [15.2, 7, 7.4, -3.2], [22, 6, 9.2, -3.6], [-28, 7, 6.2, -3], [28.5, 6.5, 7.0, -3]]) { const m = STD('#ffffff', { map: (() => { const t = tLad.clone(); t.repeat.set(w / 2, h / 2); t.needsUpdate = true; return t; })(), roughness: .9 }); en(SE, B(w, h, 4), m, x, h / 2, z - 2); en(SE, B(w + .3, .2, 4.4), STD('#8a9294', { metalness: .3 }), x, h + .1, z - 2); for (let f = 0; f < Math.floor(h / 2.6); f++) for (let c = 0; c < 2; c++) en(SE, B(1.0, 1.1, .06), STD(f % 2 ? '#c8dce8' : '#b8ccd8', { roughness: .15, metalness: .3 }), x - w / 4 + c * w / 2, 1.6 + f * 2.6, z + .02, { s: false }); }
  /* árboles de la calle y postes */
  for (const [x, z, s] of [[-34, 0, 1.1], [34, 0, 1], [-18, .2, 1.0], [18.5, .2, .9]]) { en(SE, cap([x, 0, z], [x + .1, 2.4 * s, z], .14, .09, 1, 8), STD('#6a5440'), 0, 0, 0); const L = []; for (let i = 0; i < 46; i++) { const a = hT(i + x) * 7, b = hT(i * 3 + x) * 2.6, r = 1.1 * s; L.push([x + r * Math.sin(b) * Math.cos(a), 3.0 * s + r * Math.cos(b) * .75, z + r * Math.sin(b) * Math.sin(a), 1.1 + .6 * hT(i * 7), a, VE1[i % 4]]); } fijo(SE, tinte(new THREE.IcosahedronGeometry(.42, 0), [.62, .8, .55]), mVeg, L); }
  for (const x of [-6.5, 8.5, -24, 25]) { en(SE, Cy(.07, .09, 6.2, 8), MET, x, 3.1, -.3); en(SE, B(1.1, .08, .2), MET, x + .5, 6.15, -.3); }
  /* ---------- B · la bodega: piso de concreto, estanterías, mesas de selección, báscula, cuatro puertas de salida ---------- */
  { const t = txSu('#b8b4ac', 11, 9000, '120,116,108', '220,216,208'); t.repeat.set(6, 5); suelo(SB, 18.4, 14.4, STD('#ffffff', { map: t, roughness: .7 })); for (const z of [-5, -1, 3]) en(SB, B(18, .005, .1), AMA, 0, .004, z, { s: false }); }
  { const m = STD('#ffffff', { map: (() => { const t = tZin.clone(); t.repeat.set(8, 1); t.needsUpdate = true; return t; })(), roughness: .7 }), mb = STD('#eae6dc', { roughness: .9 }); en(SB, B(18.4, 6, .2), mb, 0, 3, -7.1); en(SB, B(.2, 6, 14.4), m, -9.2, 3, 0); en(SB, B(.2, 6, 14.4), m, 9.2, 3, 0); en(SB, B(18.4, .2, 14.4), STD('#d8d4cc'), 0, 6.1, 0); en(SB, B(18.4, 1.0, .22), STD('#3f8a3a'), 0, .5, -7.0);
    /* muro del frente con el portón abierto (luz del día) */
    en(SB, B(2.6, 6, .2), mb, -8.0, 3, 7.1); en(SB, B(12.2, 6, .2), mb, 3.1, 3, 7.1); en(SB, B(3.4, 2.4, .2), mb, -5.0, 4.8, 7.1); en(SB, new THREE.PlaneGeometry(3.4, 3.6), STD('#ffffff', { emissive: '#eef2f2', emissiveIntensity: 1.1, roughness: 1 }), -5.0, 1.8, 7.3, { s: false }).rotation.y = PI; }
  /* claraboyas y tubos fluorescentes */
  for (let i = 0; i < 4; i++) for (const x of [-5, 0, 5]) en(SB, B(2.6, .06, .16), STD('#ffffff', { emissive: '#f4fbff', emissiveIntensity: 2.2 }), x, 5.95, -5 + i * 3.4, { s: false });
  const LZB = [[-4.5, -3], [4.5, -3], [-4.5, 3.5], [4.5, 3.5]].map(([x, z]) => luz(SB, '#f4f8ff', 3.2, 14, x, 5.4, z));
  /* cuatro puertas de salida con su letrero y su color (comedores, hogares, albergues, compostaje) */
  const XP = [-6, -2, 2, 6], LET4 = ['COMEDORES', 'HOGARES', 'ALBERGUES', 'COMPOSTAJE'];
  const PUE = XP.map((x, i) => { en(SB, B(2.0, 2.7, .1), STD(COL[i], { roughness: .6 }), x, 1.35, -6.95); const h1 = en(SB, B(1.6, 2.4, .06), STD('#ffffff', { emissive: '#ffffff', emissiveIntensity: .0, roughness: .9, color: '#5a5e60' }), x, 1.2, -6.88); cartel(SB, 2.2, .5, x, 3.05, -6.9, letra(LET4[i], COL[i], '#ffffff'), COL[i], .3, 512); return h1; });
  /* reloj de pared */
  const REL = relojC(SB, 0, 2.85, -6.95, .36, '#3f8a3a');
  /* estanterías metálicas con cajas en el muro derecho */
  { const L = [], LC = []; for (const z0 of [-4.6, -1.2, 2.2]) { for (const [dx, dz] of [[-.45, -1.45], [.45, -1.45], [-.45, 1.45], [.45, 1.45]]) L.push([8.4 + dx, 1.6, z0 + dz, 1, 0, '#3a6ab0']); for (let k = 0; k < 4; k++) { en(SB, B(1.0, .05, 3.0), STD('#e8741a', { metalness: .3, roughness: .5 }), 8.4, .35 + k * .9, z0); for (let j = 0; j < 4; j++) if (hT(z0 * 3 + k * 7 + j) > .2) LC.push([8.4, .58 + k * .9, z0 - 1.05 + j * .7, .9 + .2 * hT(k + j), .1 * hT(j * 9), ['#c49a64', '#b88a54', '#d4aa74'][(k + j) % 3]]); } } fijo(SB, B(.06, 3.2, .06), MET, L); fijo(SB, B(.62, .45, .55), STD('#ffffff', { roughness: .85 }), LC); }
  /* pilas de cajas frente a cada puerta (más alta la de comedores) */
  { const LC = []; [[-6, 9], [-2, 6], [2, 3]].forEach(([x, n], q) => { for (let i = 0; i < n; i++) LC.push([x - .35 + (i % 2) * .7, .23 + Math.floor(i / 2) * .46, -5.6 + .2 * hT(i + q), 1, .1 * hT(i * 3 + q), ['#c49a64', '#b88a54', '#d4aa74'][i % 3]]); }); fijo(SB, B(.62, .45, .55), STD('#ffffff', { roughness: .85 }), LC); }
  /* canecas verdes de compostaje junto a su puerta y junto a la mesa */
  const caneca = (pa, x, z) => { en(pa, Cy(.32, .27, .85, 18), STD('#2e7a3a', { roughness: .6 }), x, .43, z); en(pa, Cy(.35, .35, .07, 18), STD('#23602c'), x, .88, z); };
  for (const [x, z] of [[5.4, -5.6], [6.2, -5.6], [7.0, -5.6], [4.3, 1.9]]) caneca(SB, x, z);
  /* mesa de selección con canastas de verduras */
  const mesa = (pa, x, z, w = 2.6, d = 1.0) => { en(pa, B(w, .06, d), MAD, x, .9, z); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(pa, B(.06, .9, .06), MET, x + a * (w / 2 - .1), .45, z + b * (d / 2 - .1)); };
  mesa(SB, 2.0, 2.0); mesa(SB, 2.0, -1.6);
  const canasta = (pa, x, y, z, c) => { en(pa, B(.55, .28, .38), STD(c, { roughness: .6 }), x, y + .14, z); };
  [[1.1, 2.0, '#2f6fb0'], [2.0, 2.0, '#2f6fb0'], [2.9, 2.0, '#c8102e'], [1.3, -1.6, '#2f6fb0'], [2.5, -1.6, '#2f6fb0']].forEach(([x, z, c]) => canasta(SB, x, .93, z, c));
  /* verduras: tomates, ahuyamas, plátanos y papas (en las canastas) */
  { const T = [], A = [], P = []; for (let i = 0; i < 40; i++) { const q = i % 5, [x, z] = [[1.1, 2.0], [2.0, 2.0], [2.9, 2.0], [1.3, -1.6], [2.5, -1.6]][q]; T.push([x + (hT(i) - .5) * .4, 1.25 + .05 * hT(i * 3), z + (hT(i * 5) - .5) * .26, 1, hT(i) * 6, q === 2 ? '#7a5a2a' : ['#d8301c', '#c82a18', '#e04a20'][i % 3]]); } fijo(SB, new THREE.SphereGeometry(.05, 10, 8), STD('#ffffff', { roughness: .45 }), T);
    for (let i = 0; i < 7; i++) A.push([.2 + i * .32, 1.06, -1.6 + (i % 2 ? .25 : -.2), .9 + .2 * hT(i), hT(i) * 6, ['#e8741a', '#d8661a', '#6a8a3a'][i % 3]]); fijo(SB, (() => { const g = new THREE.SphereGeometry(.15, 16, 12); g.scale(1, .78, 1); const p = g.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), a = Math.atan2(z, x), r = 1 - .06 * Math.pow(Math.abs(Math.cos(a * 5)), .5); p.setX(k, x * r); p.setZ(k, z * r); } g.computeVertexNormals(); return g; })(), STD('#ffffff', { roughness: .5 }), A);
    for (let i = 0; i < 10; i++) P.push([3.4 + (i % 5) * .12, 1.0, 2.0 + Math.floor(i / 5) * .16 - .1, 1, .3 * hT(i), '#f2c230']); fijo(SB, (() => { const g = new THREE.TorusGeometry(.12, .025, 6, 10, 1.6); g.rotateX(PI / 2); return g; })(), STD('#ffffff', { roughness: .6 }), P); }
  /* báscula de piso con su pantalla, estiba y gato hidráulico */
  en(SB, B(1.4, .08, 1.4), STD('#5a6064', { metalness: .5, roughness: .4 }), -3.5, .04, 0.2); en(SB, Cy(.04, .04, 1.2, 8), MET, -2.6, .6, -.5);
  const PBA = P3D.pantalla(256, 96), mPBA = STD('#ffffff', { map: PBA.tex, emissive: '#ffffff', emissiveMap: PBA.tex, emissiveIntensity: .9 }); const BAS = en(SB, B(.5, .26, .12), [NEG, NEG, NEG, NEG, mPBA, NEG], -2.6, 1.3, -.5); BAS.rotation.y = -2.4;
  const pBas = (t, k) => PBA.dib('b' + k, (g, w, hh) => { g.fillStyle = '#0a1a10'; g.fillRect(0, 0, w, hh); g.fillStyle = '#5aff7a'; g.font = '700 64px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; if (k > 0) g.fillText(`${k} kg`, w / 2, hh / 2 + 4); });
  en(SB, B(1.2, .14, 1.2), MAD, -3.5, .15, .2);
  const CJ = [...Array(10)].map((_, i) => en(SB, B(.5, .36, .45), STD(['#c49a64', '#b88a54', '#d4aa74'][i % 3], { roughness: .85 }), -3.5 - .27 + (i % 2) * .54, .4 + Math.floor(i / 4) * .38, .2 - .24 + (Math.floor(i / 2) % 2) * .48));
  const GAT = new THREE.Group(); SB.add(GAT); en(GAT, B(.55, .1, 1.1), STD('#c8102e', { metalness: .3 }), 0, .1, 0); en(GAT, cap([0, .15, .5], [0, 1.1, .75], .03, .03, 1, 8), NEG, 0, 0, 0); en(GAT, B(.4, .05, .05), NEG, 0, 1.12, .76); GAT.position.set(-6, 0, -3.6);
  /* pancarta y plantas en la entrada */
  cartel(SB, 5.2, .9, 3.5, 4.6, -6.98, letra('CADA ALIMENTO TIENE A DÓNDE IR', '#e8741a', '#ffffff'), '#e8741a', .3);
  /* atril con el tablero en blanco de Jacinta (lo voltea al dibujar) */
  const ATR = new THREE.Group(); SB.add(ATR); ATR.position.set(-2.4, 0, 4.4); for (const s of [-1, 1]) en(ATR, cap([s * .35, 0, -.15], [s * .2, 1.9, 0], .02, .02, 1, 6), MAD, 0, 0, 0); en(ATR, cap([0, 0, .4], [0, 1.7, 0], .02, .02, 1, 6), MAD, 0, 0, 0); en(ATR, B(.95, .04, .1), MAD, 0, .82, .04);
  /* carteles: el de Maxi (3 porciones, sin compostaje) y el de Jacinta (4 porciones); solo íconos y palabras, sin números */
  const icono = (g, k, x, y, s) => { g.save(); g.translate(x, y); g.fillStyle = '#ffffff'; g.strokeStyle = '#ffffff'; g.lineWidth = s * .12; if (k === 0) { g.beginPath(); g.arc(0, 0, s * .45, 0, 7); g.stroke(); g.beginPath(); g.arc(0, 0, s * .25, 0, 7); g.stroke(); } else if (k === 1) { g.beginPath(); g.moveTo(-s * .45, 0); g.lineTo(0, -s * .45); g.lineTo(s * .45, 0); g.lineTo(s * .3, 0); g.lineTo(s * .3, s * .4); g.lineTo(-s * .3, s * .4); g.lineTo(-s * .3, 0); g.closePath(); g.fill(); } else if (k === 2) { g.fillRect(-s * .5, 0, s, s * .18); g.fillRect(-s * .5, -s * .25, s * .1, s * .55); g.fillRect(-s * .38, -s * .14, s * .3, s * .14); g.fillRect(s * .4, -s * .1, s * .1, s * .4); } else { g.beginPath(); g.moveTo(0, s * .45); g.quadraticCurveTo(s * .55, 0, 0, -s * .5); g.quadraticCurveTo(-s * .55, 0, 0, s * .45); g.fill(); } g.restore(); };
  const torta = (P, tit) => (g, w, hh) => { g.fillStyle = '#fffaf2'; g.fillRect(0, 0, w, hh); g.fillStyle = '#3f8a3a'; g.fillRect(0, 0, w, hh * .17); g.fillStyle = '#ffffff'; g.font = `700 ${hh * .075}px Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(tit, w / 2, hh * .085); const cx = w * .36, cy0 = hh * .58, r = hh * .34; let a0 = -PI / 2; P.forEach(([v, k]) => { const a1 = a0 + v * 2 * PI; g.fillStyle = COL[k]; g.beginPath(); g.moveTo(cx, cy0); g.arc(cx, cy0, r, a0, a1); g.closePath(); g.fill(); g.strokeStyle = '#fffaf2'; g.lineWidth = 6; g.stroke(); const am = (a0 + a1) / 2; icono(g, k, cx + Math.cos(am) * r * .6, cy0 + Math.sin(am) * r * .6, hh * .09); a0 = a1; });
    P.forEach(([, k], i) => { const y = hh * .32 + i * hh * .15; g.fillStyle = COL[k]; g.fillRect(w * .7, y - hh * .04, hh * .08, hh * .08); g.fillStyle = '#24301e'; g.font = `600 ${hh * .055}px Poppins`; g.textAlign = 'left'; g.fillText(NOM[k], w * .7 + hh * .11, y + 2); }); };
  const CAR = { M: cartel(SB, 1.5, 1.1, -1.4, 2.0, 6.92, torta([[.5, 0], [.35, 1], [.15, 2]], 'DESTINO DE LO DONADO'), '#ffffff', .25, 1024), J: cartel(SB, 1.5, 1.1, -1.4, 2.0, 6.92, torta([[.4, 0], [.28, 1], [.12, 2], [.2, 3]], 'DESTINO DE LO DONADO'), '#ffffff', .25, 1024) };
  CAR.M.rotation.y = CAR.J.rotation.y = PI;
  const TAB = cartel(SB, .95, .72, 0, 1.2, .0, (g, w, hh) => { g.fillStyle = '#fffaf2'; g.fillRect(0, 0, w, hh); g.strokeStyle = '#3f8a3a'; g.lineWidth = 8; g.strokeRect(10, 10, w - 20, hh - 20); }, '#e8e4dc', .15, 512); ATR.add(TAB); TAB.position.set(0, 1.22, .07); TAB.rotation.x = -.12;
  /* utilería que se mueve: la ahuyama de Maxi, el marcador, el tablero que carga Jacinta y la caja que llevan */
  const AHU = sue(g => { const m = en(g, (() => { const q = new THREE.SphereGeometry(.24, 22, 16); q.scale(1.12, .8, 1.12); const p = q.attributes.position; for (let k = 0; k < p.count; k++) { const x = p.getX(k), z = p.getZ(k), a = Math.atan2(z, x), r = 1 - .07 * Math.pow(Math.abs(Math.cos(a * 5)), .5); p.setX(k, x * r); p.setZ(k, z * r); } q.computeVertexNormals(); return tinte(q, (nx, ny, nz, x, y, z) => { const s = hT(Math.floor(x * 30) + Math.floor(z * 30) * 7); return s > .86 ? [.45, .35, .2] : y > .1 ? [.55, .7, .35] : [1, 1, 1]; }); })(), STD('#e0701a', { vertexColors: true, roughness: .55 }), 0, 0, 0); void m; en(g, Cy(.03, .04, .1, 8), STD('#5a6a2a'), 0, .22, 0); });
  const MAR = sue(g => { const m = en(g, Cy(.012, .012, .14, 8), STD('#c8102e'), 0, 0, 0); m.rotation.x = PI / 2; });
  const CJM = [0, 1, 2].map(() => sue(g => en(g, B(.5, .36, .45), STD('#c49a64', { roughness: .85 }), 0, 0, 0)));
  const ETQ = [...Array(4)].map(() => etiq(.5, .16));
  const LUZD = [0, 1].map(() => luz(SB, '#ffe8b0', 0, 3, 0, 1.2, 0));
  const TOM = sue(g => en(g, new THREE.SphereGeometry(.05, 10, 8), STD('#6a4a1a', { roughness: .6 }), 0, 0, 0)), HOJ = sue(g => { const m = en(g, new THREE.PlaneGeometry(.9, .62), STD('#fffaf2', { roughness: .9 }), 0, 0, 0, { s: false }); m.rotation.x = -PI / 2; });

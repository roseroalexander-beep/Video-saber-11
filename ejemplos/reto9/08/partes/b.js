/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
//@TREN
  /* ---------- E · calle de Guayaquil bajo la lluvia: casas de colores con soportales, palmeras, la imprenta ---------- */
  const SE = nuevoSet('E', 0), SI = nuevoSet('I', 300);
  const MAD = STD('#ffffff', { map: tMadera('#a07850', '#5a3a22', 6), roughness: .75 });
  { const t = txSu('#4a4e54', 5, 8000, '30,32,36', '120,126,134'); t.repeat.set(14, 4); suelo(SE, 70, 12, STD('#ffffff', { map: t, roughness: .25, metalness: .15 }), 0, 4.5); for (let i = -7; i < 8; i++) en(SE, B(1.6, .01, .14), BLA, i * 4, .012, 4.4, { s: false }); }
  { const t = txSu('#a8a49c', 9, 4000, '110,106,100', '210,206,198'); t.repeat.set(30, 2); en(SE, B(70, .16, 2.4), STD('#ffffff', { map: t, roughness: .4, metalness: .1 }), 0, .08, -1.2); }
  /* casas con soportal: planta baja con columnas y un piso alto pintado */
  const casa = (x, w, c, letrero) => { const g = new THREE.Group(); g.position.set(x, 0, -2.4); SE.add(g); en(g, B(w, 3.4, 4), STD(c, { roughness: .85 }), 0, 4.7, -1.4); en(g, B(w, .25, 4.2), STD('#f4efe6'), 0, 6.5, -1.4); en(g, B(w, 3.0, .3), STD('#efe6d6'), 0, 1.5, -3.2); en(g, B(w, .35, 1.2), STD(c, { roughness: .85 }), 0, 3.1, .0); for (let k = 0; k <= Math.round(w / 2.4); k++) en(g, Cy(.12, .14, 2.95, 12), STD('#f4efe6'), -w / 2 + .2 + k * (w - .4) / Math.round(w / 2.4), 1.47, .45); for (const dx of [-w / 3.2, 0, w / 3.2]) { en(g, B(1.0, 1.4, .06), STD('#3a5a7a', { roughness: .2, metalness: .3 }), dx, 4.7, .62); en(g, B(1.2, .1, .3), STD('#f4efe6'), dx, 3.95, .7); } if (letrero) cartel(g, w * .7, .55, 0, 2.6, -3.0, letra(letrero, '#1e3a6a', '#fffaf2'), '#1e3a6a', .25); return g; };
  [[-18, 8, '#f0a080'], [-9.5, 8, '#6ab0d8', 0], [0, 9, '#f6c860', 'IMPRENTA BRAILLE'], [9.5, 8, '#9ad08a'], [18, 8, '#f07a6a']].forEach(([x, w, c, l]) => casa(x, w, c, l));
  for (const x of [-6, 6, -14, 14]) { en(SE, cap([x, 0, .5], [x + .1, 4.6, .5], .14, .1, [.55, .5, .42], 8), STD('#ffffff', { vertexColors: true, roughness: .8 }), 0, 0, 0); const L = []; for (let i = 0; i < 9; i++) { const q = new THREE.PlaneGeometry(.35, 2.2, 1, 6); q.translate(0, 1.1, 0); const p = q.attributes.position; for (let k = 0; k < p.count; k++) { const y = p.getY(k); p.setZ(k, .5 * y * y / 2.2); p.setX(k, p.getX(k) * (1 - y / 2.6)); } q.rotateX(-.5); q.rotateY(i * .7); q.translate(x + .1, 4.5, .5); L.push(tinte(q, (a, b, c, xx, yy) => .55 + .2 * (yy - 4.5))); } en(SE, uneC(L), STD('#3e7a44', { vertexColors: true, roughness: .8, side: THREE.DoubleSide }), 0, 0, 0); }
  /* charcos que reflejan y la lluvia (gotas que caen) */
  for (const [x, z, r] of [[-3, 2.2, 1.0], [4.2, 3.4, 1.4], [-8, 5.0, 1.2], [1.0, 6.5, .9]]) { const m = en(SE, new THREE.CircleGeometry(r, 24), STD('#6a7a8c', { roughness: .02, metalness: .6, transparent: true, opacity: .7 }), x, .015, z, { s: false }); m.rotation.x = -PI / 2; m.scale.y = .6; }
  const LLU = suave(220, .025, '#dce8f4');
  /* ---------- I · la imprenta: máquina braille, mesas, ventana con lluvia, repisas con libros, reloj ---------- */
  { const t = tMadera('#c89a68', '#8a5e3a', 10); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 3); suelo(SI, 12.4, 9.4, STD('#ffffff', { map: t, roughness: .55 })); }
  { const mb = STD('#f4e6cc', { roughness: .95 }), mz = STD('#1e3a6a', { roughness: .8 }); en(SI, B(12.4, 6, .2), mb, 0, 3, -4.7); en(SI, B(12.4, 1.0, .22), mz, 0, .5, -4.6); en(SI, B(.2, 6, 9.4), mb, 6.1, 3, 0); en(SI, B(12.4, 6, .2), mb, 0, 3, 4.7); en(SI, B(12.4, .2, 9.4), STD('#f8f0e2'), 0, 6.1, 0); en(SI, B(12.4, .12, .1), STD('#e8705a'), 0, 1.02, -4.58);
    /* muro izquierdo con ventanal: hueco a 1,0–2,8 m */
    en(SI, B(.2, 1.0, 9.4), mb, -6.1, .5, 0); en(SI, B(.2, 3.2, 9.4), mb, -6.1, 4.4, 0); en(SI, B(.2, 1.8, 2.7), mb, -6.1, 1.9, -3.35); en(SI, B(.2, 1.8, 2.7), mb, -6.1, 1.9, 3.35); for (const z of [-2, -.67, .67, 2]) en(SI, B(.12, 1.8, .06), NEG, -6.05, 1.9, z); en(SI, B(.3, .08, 4.1), STD('#f4efe6'), -5.95, .98, 0); }
  const PV = P3D.pantalla(512, 256), mVid = STD('#ffffff', { map: PV.tex, emissive: '#ffffff', emissiveMap: PV.tex, emissiveIntensity: .62, roughness: .1 }), VENT = en(SI, new THREE.PlaneGeometry(4.0, 1.8), mVid, -6.0, 1.9, 0, { s: false }); VENT.rotation.y = PI / 2;
  const pVid = t => PV.dib('v' + Math.floor(t * 12), (g, w, hh) => { const gr = g.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#c8d6e6'); gr.addColorStop(1, '#a8b8c8'); g.fillStyle = gr; g.fillRect(0, 0, w, hh); const CC = ['#e8b4a0', '#8ab8d0', '#f2d08a', '#b4d0a0', '#e88a7a', '#f4efe6']; for (let i = 0; i < 7; i++) { g.fillStyle = CC[i % 6]; g.globalAlpha = .75; g.fillRect(i * 78 - 10, hh * .32 + 26 * hT(i), 70, hh); g.globalAlpha = .5; g.fillStyle = '#3a5a7a'; for (let k = 0; k < 2; k++) g.fillRect(i * 78 + 8 + k * 28, hh * .45 + 26 * hT(i), 16, 22); g.globalAlpha = 1; } for (let i = 0; i < 90; i++) { const x = w * hT(i * 7), r = 1.5 + 3 * hT(i * 3); g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(x, hh * hT(i * 11), r, 0, 7); g.fill(); } for (let i = 0; i < 16; i++) { const y = ((t * (60 + 60 * hT(i)) + hT(i * 5) * 400) % 320) - 40, x = w * hT(i * 13); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y - 40); g.lineTo(x, y); g.stroke(); } });
  const LZV = luz(SI, '#dce6f2', 1.1, 7, -4.8, 2.2, 0);
  for (let i = 0; i < 3; i++) for (const x of [-3, 1.5]) en(SI, B(2.2, .05, .2), STD('#ffffff', { emissive: '#fff8ee', emissiveIntensity: 1.8 }), x, 5.95, -3 + i * 3, { s: false });
  /* la máquina braille contra el muro del fondo */
  const XM = .4, ZM = -3.7;
  { en(SI, B(1.6, .85, .75), STD('#e8e6e0', { roughness: .5 }), XM, .43, ZM); en(SI, B(1.66, .1, .8), STD('#1e3a6a', { roughness: .4 }), XM, .88, ZM); en(SI, B(1.5, .4, .6), STD('#d8d6d0', { roughness: .45 }), XM, 1.13, ZM - .05); en(SI, Cy(.08, .08, 1.3, 18), STD('#f6f2ea'), XM, 1.42, ZM - .25).rotation.z = PI / 2; en(SI, B(.5, .2, .06), STD('#2a2a2a'), XM + .45, 1.2, ZM + .26); for (let i = 0; i < 4; i++) en(SI, Cy(.025, .025, .02, 12), STD(['#2e8a4e', '#f6b829', '#c8102e', '#2456a0'][i], { emissive: ['#2e8a4e', '#f6b829', '#c8102e', '#2456a0'][i], emissiveIntensity: .4 }), XM + .3 + i * .07, 1.21, ZM + .3).rotation.x = PI / 2; }
  /* el cabezal con 6 punzones (posiciones 1-2-3 y 4-5-6) para el turno */
  en(SI, B(.2, .02, .26), STD('#1e3a6a', { roughness: .4 }), XM - .42, 1.335, ZM + .2); const PUN = [0, 1, 2, 3, 4, 5].map(k => en(SI, Cy(.02, .02, .08, 16), STD('#d8b060', { metalness: .8, roughness: .25 }), XM - .45 + Math.floor(k / 3) * .065, 1.31, ZM + .13 + (k % 3) * .065));
  /* hoja que sale de la máquina, con puntos en relieve */
  const tPag = lien(512, 720, g => { g.fillStyle = '#fbf8f0'; g.fillRect(0, 0, 512, 720); g.fillStyle = 'rgba(120,110,100,.55)'; for (let r = 0; r < 22; r++) for (let c = 0; c < 16; c++) { const L = Object.values(BR)[(r * 7 + c * 3) % 10]; L.forEach(p => { const dx = p > 3 ? 9 : 0, dy = ((p - 1) % 3) * 9; g.beginPath(); g.arc(30 + c * 29 + dx, 40 + r * 30 + dy, 3, 0, 7); g.fill(); }); } });
  const PAG = sue(g => { const m = en(g, new THREE.PlaneGeometry(.21, .297), STD('#ffffff', { map: tPag, roughness: .9, side: THREE.DoubleSide }), 0, 0, 0, { s: false }); m.rotation.x = -PI / 2; });
  /* mesas: la de Evelio (lectura) y la de Priscila (computador, teléfono, la bandeja de piezas) */
  const mesa = (x, z, w = 1.8, d = .8, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; SI.add(g); en(g, B(w, .05, d), MAD, 0, .76, 0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(g, B(.05, .76, .05), NEG, a * (w / 2 - .06), .38, b * (d / 2 - .06)); return g; };
  const ME = mesa(2.6, -1.2), MP = mesa(-4.0, 1.4, 1.8, .8, PI / 2);
  { en(ME, B(.3, .02, .42), STD('#fbf8f0'), -.3, .79, 0); en(ME, B(.32, .06, .44), STD('#1e3a6a'), .45, .81, -.1); en(ME, B(.3, .05, .42), STD('#c8102e'), .45, .86, -.1); }
  { en(MP, B(.55, .35, .04), NEG, 0, 1.0, -.2); en(MP, B(.5, .3, .01), STD('#9ac8e8', { emissive: '#9ac8e8', emissiveIntensity: .5 }), 0, 1.0, -.175, { s: false }); en(MP, B(.4, .02, .14), NEG, 0, .79, .12); en(MP, B(.16, .05, .2), STD('#2a2a2a'), .62, .8, .05); }
  const TEL = sue(g => en(g, B(.05, .19, .04), STD('#2a2a2a'), 0, 0, 0));
  /* bandeja de piezas (8 × 8 casillas) y las piezas: cilindro con 6 posiciones; la 64 es lisa (el espacio) */
  const BAN = new THREE.Group(); SI.add(BAN); BAN.position.set(-3.75, .79, 1.0); en(BAN, B(.44, .03, .44), STD('#1e3a6a', { roughness: .5 }), 0, 0, 0);
  const PZ = []; for (let k = 0; k < 64; k++) { const g = new THREE.Group(); g.position.set(-.19 + (k % 8) * .054, .035, -.19 + Math.floor(k / 8) * .054); BAN.add(g); en(g, Cy(.02, .02, .04, 12), STD('#e8d8a8', { metalness: .4, roughness: .35 }), 0, 0, 0); if (k < 63) { const pts = [1, 2, 3, 4, 5, 6].filter(p => ((k + 1) >> (p - 1)) & 1); pts.forEach(p => en(g, new THREE.SphereGeometry(.0045, 6, 5), STD('#8a6a2a', { metalness: .5 }), (p > 3 ? .006 : -.006), .021, -.009 + ((p - 1) % 3) * .009, { s: false })); } PZ.push(g); }
  const P64 = sue(g => { en(g, Cy(.02, .02, .04, 16), STD('#e8d8a8', { metalness: .4, roughness: .35 }), 0, 0, 0); });
  const LUP = sue(g => { const a = en(g, new THREE.TorusGeometry(.05, .007, 8, 24), STD('#2a2a2a'), 0, 0, 0); void a; en(g, new THREE.CircleGeometry(.05, 24), STD('#d8eef8', { transparent: true, opacity: .35, roughness: .05 }), 0, 0, 0, { s: false }); en(g, Cy(.008, .01, .1, 8), STD('#5a3a22'), 0, -.1, 0); });
  const CAJ = sue(g => { en(g, B(.5, .25, .4), STD('#c49a64', { roughness: .85 }), 0, 0, 0); en(g, B(.52, .02, .1), STD('#d8c8a8'), 0, .13, 0); });
  /* repisas con libros braille (lomos gruesos) en el muro derecho */
  { const L = []; for (let k = 0; k < 4; k++) { en(SI, B(.4, .04, 3.6), MAD, 5.8, .5 + k * .5, 0); for (let j = 0; j < 22; j++) if (hT(k * 31 + j) > .12) L.push([5.8, .5 + k * .5 + .19, -1.65 + j * .155, .9 + .2 * hT(j + k), 0, ['#1e3a6a', '#e8705a', '#2e8a4e', '#f2c230', '#6a3ab8', '#f4efe6'][(j + k * 2) % 6]]); } fijo(SI, B(.3, .34, .12), STD('#ffffff', { roughness: .7 }), L); }
  /* reloj de pared y la puerta */
  const REL = relojC(SI, -2.2, 2.9, -4.58, .3, '#1e3a6a');
  { en(SI, B(1.2, 2.3, .08), STD('#1e3a6a', { roughness: .6 }), 4.2, 1.15, 4.6); en(SI, Cy(.03, .03, .12, 8), STD('#c8a050', { metalness: .7 }), 3.75, 1.1, 4.52).rotation.x = PI / 2; }
  cartel(SI, 2.6, .5, 2.6, 3.4, -4.58, letra('LEER CON LAS MANOS', '#e8705a', '#ffffff'), '#e8705a', .25);
  /* paraguas de Micaela */
  const PAR = sue(g => { const c = en(g, new THREE.ConeGeometry(.5, .25, 10, 1, true), STD('#e8705a', { roughness: .6, side: THREE.DoubleSide }), 0, .9, 0); void c; en(g, Cy(.008, .008, .9, 6), NEG, 0, .45, 0); });
  const ETQ = [...Array(3)].map(() => etiq(.5, .16));

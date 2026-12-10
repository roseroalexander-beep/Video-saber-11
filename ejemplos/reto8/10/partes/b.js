/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@CAMPO
  const MET = STD('#b8bcc2', { metalness: .6, roughness: .32 }), NEG = pieza('#1c1e22', { roughness: .45 }), MAD = pieza('#7a5434', { roughness: .8 });
  const tPa = lien(512, 512, g => { const r = P3D.azar(5); g.fillStyle = '#8a9a5a'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 7000; i++) { g.fillStyle = ['rgba(170,160,90,.35)', 'rgba(90,110,60,.3)', 'rgba(200,190,130,.25)'][i % 3]; g.fillRect(r() * 512, r() * 512, 3, 3); } }, 40, 40);
  /* ---------------------------- K · el kiosco comunal: olla, sirena, mesa de las cuatro veredas ---------------------------- */
  const SK = nuevoSet('K', 0);
  suelo(SK, 400, 400, STD('#ffffff', { map: tPa, roughness: .95 }), 0, 0, 0);
  { const tc = lien(256, 64, g => { const r = P3D.azar(2); g.fillStyle = '#a88a62'; g.fillRect(0, 0, 256, 64); for (let i = 0; i < 900; i++) { g.fillStyle = r() < .5 ? 'rgba(80,60,40,.25)' : 'rgba(230,210,170,.3)'; g.fillRect(r() * 256, r() * 64, 3, 2); } }, 30, 1); const c = suelo(SK, 2.2, 60, STD('#ffffff', { map: tc, roughness: 1 }), 14, 14, .005); c.rotation.z = -.85; }
  paramo(SK, 700, 9, 110, 7); paramo(SK, 500, 110, 260, 8, 1);
  fijo(SK, new THREE.IcosahedronGeometry(1, 0), STD('#8a8a84', { roughness: .9, flatShading: true }), Array.from({ length: 30 }, (_, i) => [-30 + 70 * hash(i + 3), .2, -25 + 60 * hash(i + 9), .3 + .6 * hash(i), hash(i * 2) * 6, '#ffffff']));
  /* kiosco con techo de zinc */
  const tZi = lien(256, 64, g => { for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#a8b0b8' : '#8a929a'; g.fillRect(i * 16, 0, 16, 64); } }, 6, 1);
  for (const x of [-2.4, 2.4]) for (const z of [-1.85, 1.85]) en(SK, B(.14, 2.7, .14), MAD, x, 1.35, z); { const t = en(SK, B(5.8, .05, 4.6), STD('#ffffff', { map: tZi, metalness: .4, roughness: .45 }), 0, 2.78, 0); t.rotation.x = .08; }
  en(SK, B(5.4, .1, 4.2), pieza('#9a948a', { roughness: .95 }), 0, .05, 0);
  const RELO = relojC(SK, 2.4, 2.15, 1.93, .2, '#8a3a1c');
  /* fogón de leña con la olla */
  const FOX = -1.2, FOZ = -.6; fijo(SK, new THREE.IcosahedronGeometry(1, 1), STD('#7a7670', { roughness: .9, flatShading: true }), Array.from({ length: 12 }, (_, i) => [FOX + .48 * Math.cos(i * PI / 6), .17, FOZ + .48 * Math.sin(i * PI / 6), .13, i, '#ffffff']));
  for (let i = 0; i < 4; i++) { const l = en(SK, Cy(.05, .05, .9, 8), pieza('#5a3a22'), FOX + .25 * Math.cos(i * 1.6), .14, FOZ + .25 * Math.sin(i * 1.6)); l.rotation.set(PI / 2, 0, i * 1.6); }
  const LLA = [0, 1, 2, 3, 4].map(i => en(SK, new THREE.ConeGeometry(.09, .4, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? '#ffb030' : '#ff6a18', toneMapped: false, transparent: true, opacity: .85 }), FOX + .14 * Math.cos(i * 1.3), .32, FOZ + .14 * Math.sin(i * 1.3), { s: false }));
  const FUE = new THREE.PointLight('#ff9a40', 3, 5, 2); FUE.position.set(FOX, .5, FOZ); SK.add(FUE);
  const OLLA = new THREE.Group(); OLLA.position.set(FOX, .42, FOZ); SK.add(OLLA); en(OLLA, Cy(.42, .37, .52, 28), MET, 0, .26, 0); const bo = en(OLLA, new THREE.TorusGeometry(.42, .02, 8, 36), MET, 0, .52, 0); bo.rotation.x = PI / 2; for (const s of [-1, 1]) { const a = en(OLLA, new THREE.TorusGeometry(.06, .012, 6, 12, PI), MET, s * .44, .44, 0); a.rotation.set(0, PI / 2, s > 0 ? -PI / 2 : PI / 2); }
  const CALDO = en(OLLA, new THREE.CircleGeometry(.4, 28), STD('#c89a48', { roughness: .3 }), 0, .47, 0, { s: false }); CALDO.rotation.x = -PI / 2;
  const BUR = pool(new THREE.SphereGeometry(.03, 8, 6), STD('#e8c878', { roughness: .2 }), 16); POOLS.push(BUR);
  const VAP = suave(18, .085, '#ffffff'); POOLS.push(VAP);
  const CUC = new THREE.Group(); sc.add(CUC); en(CUC, Cy(.014, .016, .95, 8), MAD, 0, .47, 0); en(CUC, new THREE.SphereGeometry(.07, 12, 8, 0, 2 * PI, PI / 2, PI / 2), MAD, 0, 0, 0);
  /* la sirena de manivela sobre un poste */
  const SIX = -3.6, SIZ = 1.2; en(SK, Cy(.06, .075, 3.4, 12), pieza('#8a929a', { metalness: .4 }), SIX, 1.7, SIZ); const SIR = new THREE.Group(); SIR.position.set(SIX, 3.35, SIZ); SK.add(SIR); en(SIR, Cy(.2, .2, .3, 20), pieza('#c81e2e', { metalness: .3, roughness: .4 }), 0, 0, 0).rotation.x = PI / 2; const cor = en(SIR, Cy(.07, .32, .55, 24, 1, true), pieza('#e8e4dc', { side: THREE.DoubleSide, metalness: .3 }), 0, 0, .42); cor.rotation.x = PI / 2;
  en(SK, B(.2, .3, .22), pieza('#c81e2e', { metalness: .3, roughness: .4 }), SIX + .17, 1.15, SIZ); const MAN = new THREE.Group(); MAN.position.set(SIX + .28, 1.15, SIZ); SK.add(MAN); en(MAN, B(.03, .025, .2), MET, 0, 0, .09); en(MAN, Cy(.018, .018, .1, 8), NEG, .05, 0, .18).rotation.z = PI / 2;
  const OND = pool(new THREE.TorusGeometry(1, .02, 6, 48), new THREE.MeshBasicMaterial({ color: '#ffe8a0', transparent: true, opacity: .55, toneMapped: false, depthWrite: false }), 12); POOLS.push(OND);
  /* la mesa larga de las cuatro veredas: P, R, S, T */
  const MX = [3.9, 5.2, 6.5, 7.8], MZ = -2.5; en(SK, B(4.9, .06, 1.0), pieza('#8a5a34', { roughness: .7 }), 5.85, .8, MZ); for (const x of [3.6, 8.1]) for (const z of [-2.9, -2.1]) en(SK, B(.08, .78, .08), MAD, x, .39, z); for (const z of [-1.75, -3.25]) { en(SK, B(4.9, .05, .3), MAD, 5.85, .45, z); for (const x of [3.6, 8.1]) en(SK, B(.08, .43, .08), MAD, x, .215, z); }
  ['P', 'R', 'S', 'T'].forEach((k, i) => { en(SK, Cy(.15, .12, .025, 20), pieza('#f4f0e6', { roughness: .35 }), MX[i], .845, MZ + .15); en(SK, Cy(.008, .008, .4, 6), MAD, MX[i], 1.0, MZ - .38); cartel(SK, .26, .2, MX[i] + .14, 1.08, MZ - .38, (g, w, h) => { g.fillStyle = ['#2f7a4a', '#c8102e', '#1e4fa8', '#e8ad2e'][i]; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = '800 170px Poppins'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(k, w / 2, h * .55); }, '#ffffff', .15); });
  const SOPA = pool(Cy(.12, .09, .07, 16), pieza('#f4f0e6', { roughness: .35 }), 6); POOLS.push(SOPA); const SOPC = pool(new THREE.CircleGeometry(.105, 16), STD('#c89a48', { roughness: .3 }), 6); POOLS.push(SOPC);
  const MAIZ = pool(new THREE.SphereGeometry(.012, 6, 4), STD('#f2c21e', { roughness: .4 }), 40); POOLS.push(MAIZ);
  /* el mapa en un caballete (mira hacia +x: desde la cámara casi nunca se lee) */
  const MAPA = new THREE.Group(); MAPA.position.set(3.4, 0, 3.6); MAPA.rotation.y = PI / 2; SK.add(MAPA); for (const s of [-1, 1]) { const p = en(MAPA, B(.05, 1.7, .05), MAD, s * .42, .82, -.08); p.rotation.x = .1; } const pt = en(MAPA, B(.05, 1.6, .05), MAD, 0, .78, -.42); pt.rotation.x = -.35;
  cartel(MAPA, 1.0, .75, 0, 1.25, 0, (g, w, h) => { g.fillStyle = '#f7f0e0'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(31,58,58,.35)'; g.lineWidth = 3; const c = w / 12; for (let i = 0; i <= 12; i++) { g.beginPath(); g.moveTo(i * c, 0); g.lineTo(i * c, h); g.stroke(); } for (let j = 0; j <= 8; j++) { g.beginPath(); g.moveTo(0, j * c); g.lineTo(w, j * c); g.stroke(); } [[5, 6, '#c8102e'], [8, 2, '#2f7a4a'], [10, 5, '#c8102e'], [1, 4, '#1e4fa8'], [6, 3, '#e8ad2e']].forEach(([i, j, col]) => { g.fillStyle = col; g.beginPath(); g.arc(i * c, j * c, 16, 0, 7); g.fill(); }); }, '#1f3a3a', .05);
  /* veredas lejanas en las lomas (decorado) y gente que llega */
  [[-30, -70], [20, -88], [58, -62], [-62, -46]].forEach(([x, z], i) => { casa(SK, x, 5.3, z, 1.2 + .15 * i, i); en(SK, new THREE.SphereGeometry(1, 16, 10), STD(['#7a9a5a', '#8aa462', '#6a8a50', '#90a868'][i]), x, -6, z).scale.set(22, 11.6, 16); });
  const PUB = corredores(16); POOLS.push(PUB);
  /* ---------------------------- R · el papal de don Abelardo ---------------------------- */
  const SR = nuevoSet('R', 400);
  const tTi = lien(512, 512, g => { const r = P3D.azar(17); g.fillStyle = '#6a4a32'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 6000; i++) { g.fillStyle = r() < .5 ? 'rgba(40,25,15,.3)' : 'rgba(150,110,80,.25)'; g.fillRect(r() * 512, r() * 512, 3, 3); } }, 30, 30);
  suelo(SR, 40, 30, STD('#ffffff', { map: tTi, roughness: 1 }), 0, 0, .004); suelo(SR, 400, 400, STD('#ffffff', { map: tPa, roughness: .95 }), 0, 0, 0);
  fijo(SR, B(1, 1, 1), STD('#7a5638', { roughness: 1 }), Array.from({ length: 11 }, (_, i) => [0, .1, -7 + i * 1.4, [36, .22, .42], 0, '#ffffff'])); en(SR, new THREE.IcosahedronGeometry(.3, 0), STD('#8a8a84', { roughness: .9, flatShading: true }), 1.0, .12, 1.15);
  fijo(SR, new THREE.IcosahedronGeometry(1, 0), STD('#4f8a3a', { roughness: .8, flatShading: true }), Array.from({ length: 260 }, (_, i) => [-17 + 34 * hash(i + 1), .3, -7 + Math.round(10 * hash(i + 5)) * 1.4, .16 + .08 * hash(i + 2), hash(i) * 6, ['#ffffff', '#d8f0c8', '#c0e0b0'][i % 3]]).filter(q => Math.hypot(q[0], q[2] - .7) > 1.6));
  casa(SR, -9, 0, -12, 1, .5); paramo(SR, 500, 18, 200, 19);
  for (let i = 0; i < 14; i++) en(SR, Cy(.05, .06, 1.2, 6), MAD, -18 + i * 2.6, .6, 9);
  const AZA = new THREE.Group(); sc.add(AZA); en(AZA, Cy(.018, .02, 1.15, 8), MAD, 0, .575, 0); en(AZA, B(.2, .02, .16), MET, 0, 1.15, .07);
  const GAL = gallo();
  /* ---------------------------- M · la vereda vista desde el aire (escala 1:20: 1 cuadro = 25 m de escena) ---------------------------- */
  const SM = nuevoSet('M', 3000);
  const tCam = lien(1024, 1024, g => { const r = P3D.azar(23); g.fillStyle = '#8a9a5a'; g.fillRect(0, 0, 1024, 1024); for (let i = 0; i < 260; i++) { g.save(); g.translate(r() * 1024, r() * 1024); g.rotate((r() - .5) * .6); g.fillStyle = ['#a8b46a', '#7a9a4a', '#c8b878', '#6a8a42', '#9aa858', '#b8a868'][i % 6]; g.fillRect(-20 - 30 * r(), -15 - 25 * r(), 40 + 60 * r(), 30 + 50 * r()); g.restore(); } g.strokeStyle = 'rgba(150,120,80,.7)'; g.lineWidth = 4; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(512, 512); let x = 512, y = 512; for (let j = 0; j < 12; j++) { x += 40 * Math.cos(k + .3 * Math.sin(j)); y += 40 * Math.sin(k + .3 * Math.cos(j)); g.lineTo(x, y); } g.stroke(); } }, 1, 1);
  suelo(SM, 1000, 1000, STD('#ffffff', { map: tCam, roughness: 1 }), 0, 0, 0); paramo(SM, 700, 15, 480, 31, 1, .12);
  const GRI = suelo(SM, 400, 300, new THREE.MeshBasicMaterial({ map: lien(1024, 768, g => { g.clearRect(0, 0, 1024, 768); g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 768); g.stroke(); } for (let j = 0; j <= 12; j++) { g.beginPath(); g.moveTo(0, j * 64); g.lineTo(1024, j * 64); g.stroke(); } }, 1, 1), transparent: true, opacity: .5, depthWrite: false }), 25, -50, .3);
  const PV = { P: [75, -100], R: [125, -25], S: [-100, -50], T: [25, -75] }; for (const k in PV) casa(SM, PV[k][0], 0, PV[k][1], .22, hash(k.charCodeAt(0)) * 6); casa(SM, 0, 0, 0, .12, 0); en(SM, Cy(.05, .05, 1.2, 6), pieza('#c81e2e'), 0, .6, 1.2);
  const RNG = en(sc, new THREE.TorusGeometry(125, .45, 6, 240), new THREE.MeshBasicMaterial({ color: '#f2c21a', toneMapped: false, transparent: true }), 3000, .6, 0, { s: false }); RNG.rotation.x = PI / 2; const RNG2 = en(sc, new THREE.TorusGeometry(125, 2.6, 6, 200), RNG.material, 3000, .8, 0, { s: false }); RNG2.rotation.x = PI / 2;
  const LIN = en(sc, B(1, .5, .7), new THREE.MeshBasicMaterial({ color: '#c8102e', toneMapped: false }), 0, .7, 0, { s: false }), GAP = en(sc, B(1, .7, 1.0), new THREE.MeshBasicMaterial({ color: '#2fd0e0', toneMapped: false }), 0, .8, 0, { s: false });

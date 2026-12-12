/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const NEG = mt('#24262c', { roughness: .5 }), MAD = STD('#ffffff', { map: tMadera('#c9a27a', '#8a5a34', 5), roughness: .62 }), MAO = STD('#ffffff', { map: tMadera('#7a5234', '#4a2e1a', 4), roughness: .7 }), AZM = mt('#2f5f8a', { roughness: .55 }), r0 = P3D.azar(606);
  const SEDA = ['#c8102e', '#d9a21b', '#2f8a4a', '#8a1c3a', '#f2e4c8', '#e8741a', '#6a3a8a', '#2f6fb8'];
  /* tela de seda tejida: base, franjas y rombos, con el cruce de hilos */
  const tSeda = (c1, c2, c3, k = 1) => lz(256, 256, (g, w, hh) => { g.fillStyle = c1; g.fillRect(0, 0, w, hh); g.fillStyle = c2; for (const y of [26, 222]) g.fillRect(0, y, w, 12); g.fillStyle = c3; for (let i = 0; i < 6; i++) { const x = 22 + i * 42, y = 128; g.beginPath(); g.moveTo(x, y - 18 * k); g.lineTo(x + 14, y); g.lineTo(x, y + 18 * k); g.lineTo(x - 14, y); g.fill(); }
    for (let y = 0; y < hh; y += 3) { g.fillStyle = `rgba(255,255,255,${.05 + .05 * (y % 6 === 0)})`; g.fillRect(0, y, w, 1); } for (let x = 0; x < w; x += 3) { g.fillStyle = 'rgba(0,0,0,.05)'; g.fillRect(x, 0, 1, hh); } });
  const TELAS = [tSeda('#c8102e', '#d9a21b', '#f6e2b8'), tSeda('#d9a21b', '#c8102e', '#8a1c3a'), tSeda('#2f8a4a', '#f2e4c8', '#d9a21b'), tSeda('#8a1c3a', '#f2b233', '#f6e2b8'), tSeda('#f2e4c8', '#c8102e', '#2f8a4a'), tSeda('#6a3a8a', '#d9a21b', '#f2e4c8'), tSeda('#2f6fb8', '#f2e4c8', '#c8102e')];
  const MTELA = TELAS.map(t => STD('#ffffff', { map: t, roughness: .38, metalness: .05, side: THREE.DoubleSide }));
  /* madeja de seda: un lazo alargado y retorcido */
  const GMAD = new THREE.CapsuleGeometry(.03, .21, 4, 12); GMAD.rotateZ(PI / 2); GMAD.scale(1, 1, .85);
  const MSK = STD('#ffffff', { map: lz(128, 32, (g, w, hh) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, hh); g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 3; for (let x = -hh; x < w; x += 7) { g.beginPath(); g.moveTo(x, hh); g.lineTo(x + hh, 0); g.stroke(); } }), roughness: .45, metalness: .04 });
  const SKE = pool(GMAD, MSK, 120); POOLS.push(SKE);
  /* teja de barro para los aleros */
  const tTeja = lz(256, 256, (g, w, hh) => { g.fillStyle = '#9a3a22'; g.fillRect(0, 0, w, hh); for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) { const x = i * 32 + (j % 2) * 16, y = j * 32; const q = g.createLinearGradient(x - 14, 0, x + 14, 0); q.addColorStop(0, '#8a3220'); q.addColorStop(.5, '#c8603a'); q.addColorStop(1, '#8a3220'); g.fillStyle = q; g.beginPath(); g.ellipse(x, y + 16, 14, 18, 0, 0, 7); g.fill(); } });

  /* ---------------------------- E · el taller por fuera: casa de bahareque, corredor y moreras ---------------------------- */
  const STE = nuevoSet('E', 0);
  mete(STE, () => { P3D.suelo(P, '#88a868'); P3D.casa(P, { x: 0, z: -5, ancho: 8.4, alto: 3.0, fondo: 5, muro: '#f4efe4', zocalo: '#2f5f8a', puerta: '#2f5f8a', ventanas: [.1, .62] }); });
  en(STE, B(8.9, .14, 1.9), mt('#cdbba2', { roughness: .9 }), 0, .07, -1.6); en(STE, B(8.9, .16, .14), mt('#b3a089'), 0, .08, -.62);
  for (const x of [-4.15, -1.4, 1.4, 4.15]) { en(STE, Cy(.075, .085, 2.55, 10), MAO, x, 1.35, -.78); en(STE, Cy(.13, .13, .12, 10), mt('#d8ccb8'), x, .2, -.78); }
  en(STE, B(8.95, .13, .15), MAO, 0, 2.62, -.78); { const a = en(STE, B(9.3, .07, 2.3), STD('#ffffff', { map: rep(tTeja, 6, 1.4), roughness: .75 }), 0, 2.86, -1.62); a.rotation.x = .2; }
  barra(STE, [-4.15, 2.16, -.95], [4.15, 2.16, -.95], .007, NEG);
  cartel(STE, 3.3, .52, 0, 2.3, -.7, (g, w, hh) => { g.fillStyle = '#2f5f8a'; g.fillRect(0, 0, w, hh); g.strokeStyle = '#d9a21b'; g.lineWidth = hh * .06; g.strokeRect(hh * .08, hh * .08, w - hh * .16, hh * .84); TXT(g, 'COOPERATIVA DE SEDA', w / 2, hh * .4, hh * .3, '#fffaf0', w * .86); TXT(g, 'TIMBÍO · CAUCA', w / 2, hh * .74, hh * .2, '#f2c75a', w * .6); }, '#24486a', .3);
  /* moreras (el alimento del gusano de seda) en surcos, y un camino de tierra hasta el corredor */
  { const GH = new THREE.IcosahedronGeometry(1, 1), GT = Cy(.045, .07, 1, 6), H = [], T = [];
    const morera = (x, z, s) => { T.push([x, .42 * s, z, [s, .84 * s, s], 0, '#6a4a30']); for (let k = 0; k < 6; k++) { const a = k * 1.1 + r0() * .5, d = (.18 + .16 * r0()) * s; H.push([x + d * Math.cos(a), (.95 + .45 * r0()) * s, z + d * Math.sin(a), [.34 * s, .3 * s, .34 * s], r0() * 3, ['#5c9a4a', '#4e8a40', '#6aa854'][k % 3]]); } };
    for (let z = 1.5; z <= 16; z += 1.6) for (const x of [-12.4, -11, -9.6, -8.2, -6.8, 6.8, 8.2, 9.6, 11, 12.4]) morera(x + .3 * (r0() - .5), z + .3 * (r0() - .5), .9 + .3 * r0());
    for (let z = -9; z <= -1; z += 1.6) for (const x of [-11, -9.6, -8.2, -6.8, 6.8, 8.2, 9.6, 11]) morera(x, z, .95 + .25 * r0());
    fijo(STE, GH, mt('#ffffff', { roughness: .85 }), H); fijo(STE, GT, mt('#ffffff', { roughness: .9 }), T);
    const cm = en(STE, new THREE.PlaneGeometry(2.2, 18), mt('#b49a76', { roughness: 1 }), 0, .012, 8.4, { s: false }); cm.rotation.x = -PI / 2; cm.receiveShadow = true; }
  /* matas de flores junto al corredor */
  { const F = [], L = []; for (let i = 0; i < 40; i++) { const x = (i < 20 ? -1 : 1) * (1.4 + 2.6 * r0()), z = -.25 + .3 * r0(); F.push([x, .2 + .08 * r0(), z, .028 + .02 * r0(), 0, ['#c8102e', '#f2c75a', '#e86aa8', '#ffffff'][i % 4]]); L.push([x, .1, z, [.09, .1, .09], i, '#4e8a40']); } fijo(STE, new THREE.SphereGeometry(1, 8, 6), mt('#ffffff', { roughness: .7 }), F); fijo(STE, new THREE.IcosahedronGeometry(1, 0), mt('#ffffff', { roughness: .85 }), L); }

  /* ---------------------------- T · el taller por dentro ---------------------------- */
  const OB = 200, STT = nuevoSet("T", OB), WT = (x, y, z) => V3(OB + x, y, z);
  suelo(STT, 7.4, 6.6, STD('#ffffff', { map: rep(tMadera('#c4945e', '#86562e', 9), 3, 3), roughness: .7 }), 0, 0);
  const tMuro = lz(512, 512, (g, w, hh) => { g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, w, hh); g.fillStyle = '#2f5f8a'; g.fillRect(0, hh * .78, w, hh * .22); g.fillStyle = '#d9a21b'; g.fillRect(0, hh * .78 - 8, w, 8); const r = P3D.azar(5); for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,70,50' : '255,255,255'},${r() * .05})`; g.fillRect(r() * w, r() * hh, 3, 3); } });
  const muro = (w, hh, x, y, z, ry, y0 = 0) => { const t = rep(tMuro, w / 3, hh / 3); t.offset.y = y0 / 3; const m = en(STT, new THREE.PlaneGeometry(w, hh), STD('#ffffff', { map: t, roughness: .95 }), x, y, z); m.rotation.y = ry; m.receiveShadow = true; return m; };
  /* pared del fondo (z = −3) con la ventana entre x = −2,7 y −0,5, y de 1,0 a 2,2 m */
  muro(7.4, 1.0, 0, .5, -3, 0); muro(7.4, .9, 0, 2.65, -3, 0, 2.2); muro(.9, 1.2, -3.25, 1.6, -3, 0, 1.0); muro(4.1, 1.2, 1.65, 1.6, -3, 0, 1.0);
  muro(6.6, 3.1, -3.7, 1.55, 0, PI / 2); muro(6.6, 3.1, 3.7, 1.55, 0, -PI / 2);
  for (const [x, w] of [[-2.7, .12], [-.5, .12]]) en(STT, B(w, 1.3, .2), AZM, x, 1.6, -2.98); for (const y of [1.0, 2.2]) en(STT, B(2.34, .1, .22), AZM, -1.6, y, -2.97); en(STT, B(.05, 1.2, .05), AZM, -1.6, 1.6, -2.97); en(STT, B(2.2, .05, .05), AZM, -1.6, 1.6, -2.97);
  /* afuera de la ventana: montañas verdes del Cauca, moreras y nubes */
  { const t = lz(1024, 600, (g, w, hh) => { const q = g.createLinearGradient(0, 0, 0, hh); q.addColorStop(0, '#a9bccc'); q.addColorStop(.45, '#dfe5e8'); q.addColorStop(1, '#e8ece4'); g.fillStyle = q; g.fillRect(0, 0, w, hh); g.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(80 + i * 120, 90 + 30 * Math.sin(i * 2), 120, 32, 0, 0, 7); g.fill(); }
      [['#7aa07a', .42, .06], ['#5a8a5c', .55, .05], ['#3f7448', .7, .04]].forEach(([c, b, a]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, hh); for (let x = 0; x <= w; x += 16) g.lineTo(x, hh * (b + a * Math.sin(x * .008 + b * 9) + .025 * Math.sin(x * .031))); g.lineTo(w, hh); g.fill(); });
      for (let i = 0; i < 60; i++) { g.fillStyle = ['#4e8a40', '#5c9a4a', '#6aa854'][i % 3]; g.beginPath(); g.arc((i * 47) % w, hh * (.82 + .1 * ((i * 13) % 7) / 7), 14, 0, 7); g.fill(); } });
    en(STT, new THREE.PlaneGeometry(5.5, 3.2), STD('#ffffff', { map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .85, roughness: 1 }), -1.6, 1.6, -4.2, { s: false }); }
  luz(STT, '#f4f0e8', 1.6, 6, -1.6, 1.8, -2.2);
  /* techo con vigas de madera */
  en(STT, B(7.4, .05, 6.6), mt('#efe6d6', { roughness: .9 }), 0, 3.12, 0, { s: false }); for (let z = -2.7; z <= 3; z += .9) en(STT, B(7.4, .15, .14), MAO, 0, 3.02, z);
  luz(STT, '#fff0dc', 1.7, 7, 0, 2.7, 0); luz(STT, '#fff0dc', 1.1, 6, 2.4, 2.6, -1.2);
  /* estantería de madejas en la pared del fondo (x de 0,4 a 3,4) */
  { const S = []; for (const y of [1.0, 1.45, 1.9, 2.35]) { en(STT, B(3.0, .04, .34), MAD, 1.9, y, -2.82); for (let i = 0; i < 36; i++) for (let k = 0; k < 2; k++) S.push([.5 + i * .08 + k * .04, y + .05 + k * .055, -2.8, 1, PI / 2 + .08 * Math.sin(i * 3 + k), SEDA[(Math.floor(i / 4) * 3 + Math.round(y * 7)) % SEDA.length], 0, 0]); } for (const x of [.4, 3.4]) en(STT, B(.05, 1.6, .36), MAD, x, 1.75, -2.82); fijo(STT, GMAD, MSK, S); }
  /* reloj de pared: sábado por la tarde */
  const REL = relojC(STT, -.05, 2.55, -2.95, .2, '#8a3a1c'); REL.hora(16 * 60 + 5);
  /* barra con bufandas y chales colgados en la pared derecha */
  for (let i = 0; i < 6; i++) { const m = en(STT, new THREE.PlaneGeometry(i % 2 ? .5 : .3, 1.15), MTELA[i % MTELA.length], 3.62, 1.55, -1.9 + i * .62, { s: false }); m.rotation.y = -PI / 2; } barra(STT, [3.64, 2.15, -2.2], [3.64, 2.15, 1.5], .02, MAO);
  /* el telar de doña Aurora (grupo en −1,0; −1,3): la tejedora se sienta del lado −x y mira a +x */
  const LO = new THREE.Group(); STT.add(LO); LO.position.set(-1.0, 0, -1.3);
  { for (const x of [-.82, .8]) for (const z of [-.62, .62]) en(LO, B(.08, 1.7, .08), MAD, x, .85, z); for (const z of [-.62, .62]) { en(LO, B(1.7, .08, .08), MAD, 0, 1.66, z); en(LO, B(1.7, .07, .07), MAD, 0, .25, z); } en(LO, B(.08, .08, 1.32), MAD, .02, 1.66, 0);
    const pecho = en(LO, Cy(.055, .055, 1.2, 18), STD('#ffffff', { map: rep(TELAS[0], 1, 3), roughness: .4 }), -.74, .84, 0); pecho.rotation.x = PI / 2; en(LO, Cy(.05, .05, 1.2, 14), MAD, .74, .9, 0).rotation.x = PI / 2;
    const tela = en(LO, new THREE.PlaneGeometry(.36, 1.0), STD('#ffffff', { map: rep(TELAS[0], .6, 1), roughness: .38, side: THREE.DoubleSide }), -.56, .885, 0); tela.rotation.x = -PI / 2;
    const tUrd = lz(64, 512, (g, w, hh) => { g.clearRect(0, 0, w, hh); for (let y = 0; y < hh; y += 4) { g.fillStyle = y % 8 ? '#c8102e' : '#d9a21b'; g.fillRect(0, y, w, 2); } }), urd = en(LO, new THREE.PlaneGeometry(1.1, 1.0), STD('#ffffff', { map: tUrd, transparent: true, alphaTest: .3, roughness: .4, side: THREE.DoubleSide }), .17, .9, 0, { s: false }); urd.rotation.x = -PI / 2;
    for (const x of [.05, .2]) { en(LO, B(.035, .035, 1.08), MAO, x, 1.22, 0); en(LO, B(.035, .035, 1.08), MAO, x, .72, 0); const lz2 = en(LO, new THREE.PlaneGeometry(1.06, .48), STD('#ffffff', { map: lz(256, 64, (g, w, hh) => { g.clearRect(0, 0, w, hh); for (let i = 0; i < w; i += 5) { g.fillStyle = '#e8e0cc'; g.fillRect(i, 0, 1.4, hh); } }), transparent: true, alphaTest: .3, side: THREE.DoubleSide }), x, .97, 0, { s: false }); lz2.rotation.y = PI / 2; }
    /* banca de la tejedora */
    en(LO, B(.42, .06, 1.0), MAD, -1.02, .44, 0); for (const z of [-.42, .42]) en(LO, B(.36, .42, .06), MAD, -1.02, .21, z); }
  /* batán (peine que aprieta la trama): pivote arriba, se mece hacia la tejedora */
  const BAT = new THREE.Group(); LO.add(BAT); BAT.position.set(-.34, 1.6, 0); { en(BAT, B(.06, .06, 1.28), MAD, 0, 0, 0); for (const z of [-.58, .58]) en(BAT, B(.04, .7, .04), MAD, 0, -.35, z); en(BAT, B(.07, .1, 1.18), MAO, 0, -.7, 0); en(BAT, new THREE.PlaneGeometry(1.1, .09), STD('#ffffff', { map: lz(256, 32, (g, w, hh) => { g.clearRect(0, 0, w, hh); for (let i = 0; i < w; i += 3) { g.fillStyle = '#5a4a3a'; g.fillRect(i, 0, 1, hh); } }), transparent: true, alphaTest: .3, side: THREE.DoubleSide }), 0, -.58, 0, { s: false }).rotation.y = PI / 2; }
  const LAN = en(LO, B(.05, .035, .26), MAO, -.42, .9, 0); en(LAN, Cy(.012, .012, .12, 8), mt('#f2e4c8'), 0, .025, 0).rotation.x = PI / 2;
  /* mesa de trabajo (1,3; −1,2), con la silla de Mayerly detrás (z = −1,9, mira a +z) */
  const MX = [1.3, -1.2]; en(STT, B(1.6, .05, .85), MAD, MX[0], .76, MX[1]); for (const x of [-.74, .74]) for (const z of [-.36, .36]) en(STT, B(.06, .74, .06), MAD, MX[0] + x, .37, MX[1] + z);
  en(STT, B(.44, .04, .42), MAD, 1.3, .46, -1.95); for (const x of [-.19, .19]) for (const z of [-.18, .18]) en(STT, B(.04, .46, .04), MAD, 1.3 + x, .23, -1.95 + z); en(STT, B(.44, .5, .04), MAD, 1.3, .73, -2.16);
  /* cuaderno abierto (solo renglones y garabatos: los números van arriba) y lápiz */
  const CUA = new THREE.Group(); STT.add(CUA); CUA.position.set(1.28, .787, -1.47);
  { const pg = lz(256, 360, (g, w, hh) => { g.fillStyle = '#fffdf4'; g.fillRect(0, 0, w, hh); g.strokeStyle = '#a8c4e0'; g.lineWidth = 2; for (let y = 40; y < hh; y += 22) { g.beginPath(); g.moveTo(10, y); g.lineTo(w - 10, y); g.stroke(); } g.strokeStyle = '#e8a0a0'; g.beginPath(); g.moveTo(34, 0); g.lineTo(34, hh); g.stroke(); g.strokeStyle = 'rgba(60,60,90,.55)'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); for (let x = 44; x < 44 + 90 + 40 * (k % 3); x += 6) g.lineTo(x, 58 + k * 44 + 3 * Math.sin(x * .3)); g.stroke(); } });
    for (const s of [-1, 1]) { const p = en(CUA, new THREE.PlaneGeometry(.2, .28), STD('#ffffff', { map: pg, roughness: .9 }), s * .102, .004, 0, { s: false }); p.rotation.set(-PI / 2, 0, s * .03); } en(CUA, B(.41, .006, .29), mt('#c8102e'), 0, 0, 0); }
  const LAP = en(STT, Cy(.005, .005, .17, 6), mt('#f2c230'), 1.42, .8, -1.38); LAP.rotation.set(0, 0, PI / 2);
  /* canasto con madejas, taza de tinto, montón de bufandas dobladas */
  { const cs = en(STT, Cy(.2, .15, .18, 18, 1, true), STD('#ffffff', { map: lz(128, 64, (g, w, hh) => { g.fillStyle = '#b8935a'; g.fillRect(0, 0, w, hh); g.strokeStyle = '#8a6a3a'; g.lineWidth = 3; for (let x = 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, hh); g.stroke(); } }), roughness: .9, side: THREE.DoubleSide }), 1.9, .87, -1.0); void cs; en(STT, Cy(.15, .15, .02, 18), mt('#8a6a3a'), 1.9, .785, -1.0); }
  en(STT, Cy(.04, .033, .09, 14), mt('#f3efe6', { roughness: .3 }), .7, .83, -.95); en(STT, Cy(.036, .036, .005, 14), mt('#3a2214'), .7, .872, -.95);
  /* el piso del turno: 8 bufandas en fila y 3 chales (utilería que solo aparece en el turno) */
  const DOBL = (pa, w, hh, d, m, x, y, z, ry = 0) => { const g = en(pa, B(w, hh, d), m, x, y, z); g.rotation.y = ry; return g; };
  const TUR = sue(g => { for (let i = 0; i < 8; i++) DOBL(g, .15, .035, .3, MTELA[i % MTELA.length], OB + MX[0] - .66 + i * .19, .8, MX[1] - .18); for (let i = 0; i < 3; i++) DOBL(g, .34, .06, .24, MTELA[(i * 2 + 1) % MTELA.length], OB + MX[0] - .45 + i * .45, .815, MX[1] + .2); });
  /* montón normal de prendas dobladas sobre la mesa (fuera del turno) */
  const MON = sue(g => { for (let i = 0; i < 4; i++) DOBL(g, .3, .035, .22, MTELA[(i + 2) % MTELA.length], OB + .72, .8 + i * .036, -1.42, .05 * i); });
  /* el perro de la casa y la madeja roja que termina destejiendo */
  const RO = P3D.ani.perro({ color: '#d2a468', claro: '#f6e6c8', oscuro: '#5a3a1e' }); sc.add(RO.raiz); RO.raiz.scale.setScalar(.9);
  const CAN2 = [-.62, -.35]; en(STT, Cy(.2, .17, .22, 18, 1, true), STD('#ffffff', { map: lz(128, 64, (g, w, hh) => { g.fillStyle = '#c9a26a'; g.fillRect(0, 0, w, hh); g.strokeStyle = '#8a6a3a'; g.lineWidth = 3; for (let x = 0; x < w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 8, hh); g.stroke(); } }), roughness: .9, side: THREE.DoubleSide }), CAN2[0], .11, CAN2[1]); en(STT, Cy(.17, .17, .02, 18), mt('#8a6a3a'), CAN2[0], .01, CAN2[1]);
  { const S = []; for (let i = 0; i < 9; i++) S.push([CAN2[0] + .08 * Math.cos(i * .9), .18 + .035 * (i % 3), CAN2[1] + .08 * Math.sin(i * .9), .85, i * .7, i < 3 ? '#c8102e' : SEDA[i % 4], .3, .2 * i]); fijo(STT, GMAD, MSK, S); }
  /* hilo rojo: del canasto a la boca del perro; se revela con drawRange */
  const HIL = (() => { const P0 = [[CAN2[0], .2, CAN2[1]], [-.45, .02, -.18], [-.25, .01, -.02], [-.02, .01, .12], [.22, .01, .3], [.45, .01, .42], [.66, .01, .55], [.84, .02, .68], [.96, .3, .78]].map(([x, y, z]) => V3(OB + x, y, z)), cur = new THREE.CatmullRomCurve3(P0), g = new THREE.TubeGeometry(cur, 120, .006, 6), m = new THREE.Mesh(g, mt('#c8102e', { roughness: .45 })); m.castShadow = true; sc.add(m); return { m, cur, n: g.index.count, ver: u => { m.visible = u > .005; g.setDrawRange(0, Math.floor(g.index.count * cl(u) / 6) * 6); } }; })();

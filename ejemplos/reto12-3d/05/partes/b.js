/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  /* ---------- piezas comunes ---------- */
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .7 }, o));
  const BLA = mt('#f8f6f0', { roughness: .4 }), NEG = mt('#20262c', { roughness: .5 }), MET = mt('#d0d8dc', { roughness: .25, metalness: .75 });
  const ST1 = nuevoSet('S', 0);
  /* ---------- la piscina de clavados: travertino, agua turquesa y baldosa azul ---------- */
  const PX0 = -10, PX1 = 10, PZ0 = -8, PZ1 = 8, WY = -.28;
  const tTra = lien(512, 512, q => { const r = P3D.azar(3); q.fillStyle = '#efe4cc'; q.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 128) for (let x = 0; x < 512; x += 256) { const o = (y / 128) % 2 ? 128 : 0; q.fillStyle = ['#f2e8d2', '#ebdfc4', '#f4ead8'][(x / 256 + y / 128) % 3 | 0]; q.fillRect(x + o + 2, y + 2, 252, 124); for (let i = 0; i < 40; i++) { q.fillStyle = `rgba(170,140,100,${r() * .18})`; q.fillRect(x + o + r() * 250, y + r() * 124, 10 + r() * 60, 1.5); } } }, 14, 14);
  const MTR = STD('#ffffff', { map: tTra, roughness: .7 });
  { const g = new THREE.Group(); ST1.add(g); const ANC = 60; suelo(g, ANC * 2, PZ0 + ANC, MTR, 0, (PZ0 - ANC) / 2); suelo(g, ANC * 2, ANC - PZ1, MTR, 0, (PZ1 + ANC) / 2); suelo(g, ANC - PX1, PZ1 - PZ0, MTR, (PX1 + ANC) / 2, 0); suelo(g, ANC + PX0, PZ1 - PZ0, MTR, (PX0 - ANC) / 2, 0);
    const tAz = lien(256, 256, q => { q.fillStyle = '#1aa0d8'; q.fillRect(0, 0, 256, 256); q.strokeStyle = 'rgba(255,255,255,.45)'; q.lineWidth = 3; for (let i = 0; i <= 256; i += 32) { q.beginPath(); q.moveTo(i, 0); q.lineTo(i, 256); q.moveTo(0, i); q.lineTo(256, i); q.stroke(); } }, 8, 2);
    const MAZ = STD('#ffffff', { map: tAz, roughness: .3 }); en(g, B(PX1 - PX0, 2.4, .1), MAZ, 0, -1.2, PZ0); en(g, B(PX1 - PX0, 2.4, .1), MAZ, 0, -1.2, PZ1); en(g, B(.1, 2.4, PZ1 - PZ0), MAZ, PX0, -1.2, 0); en(g, B(.1, 2.4, PZ1 - PZ0), MAZ, PX1, -1.2, 0); suelo(g, PX1 - PX0, PZ1 - PZ0, MAZ, 0, 0, -2.4);
    /* borde de rebalse y franja azul */ for (const z of [PZ0, PZ1]) en(g, B(PX1 - PX0 + .6, .08, .3), mt('#2f6fb0', { roughness: .4 }), 0, .02, z + (z < 0 ? -.15 : .15)); for (const x of [PX0, PX1]) en(g, B(.3, .08, PZ1 - PZ0), mt('#2f6fb0', { roughness: .4 }), x + (x < 0 ? -.15 : .15), .02, 0);
    /* escalerilla de salida */ for (const s of [-1, 1]) { const m = en(g, new THREE.TorusGeometry(.35, .03, 8, 18, PI), MET, 4 + s * .28, .35, PZ1 - .3); m.rotation.y = PI / 2; en(g, Cy(.03, .03, 1.6, 8), MET, 4 + s * .28, -.45, PZ1 - .3 - .35); }
    fusiona(g, ST1); }
  const AGU = AG.agua({ A: { colSol: '#fffbe8', int: 2.2, env: 1.2, cenit: '#3f8ee0', medio: '#8cc8f0', hor: '#e8f4f4', nubes: .6, colNube: '#ffffff' }, ds: V3(-.3, .9, .4).normalize() }, { x0: PX0, x1: PX1, z0: PZ0, z1: PZ1, y: WY, hondo: '#0a78b8', claro: '#5ad8ec', olas: .22, esc: 2.4 }); ST1.add(AGU);
  /* ---------- la torre de clavados: plataformas de 3, 5, 7,5 y 10 m ---------- */
  const TZ = -11, TOP = 10;
  { const g = new THREE.Group(); ST1.add(g); const MC = STD('#ffffff', { map: txSu('#f4f2ec', 41, 2600, '150,140,120', '255,255,255'), roughness: .8 }), MR = mt('#e03a2e', { roughness: .45 }), MV = mt('#2f8a4a', { roughness: .45 }), MA = mt('#2f6fb0', { roughness: .45 });
    for (const x of [-2.6, 2.6]) en(g, B(1.0, TOP, 1.4), MC, x, TOP / 2, TZ - .4); en(g, B(6.2, .5, 1.4), MC, 0, TOP - .25, TZ - .4);
    [[3, -3.6, 3.0, MV], [5, 3.6, 3.2, MA], [7.5, -3.4, 3.4, MR], [TOP, 0, 3.6, MA]].forEach(([y, x, L, m]) => { en(g, B(x ? 2.0 : 3.2, .3, L), MC, x, y - .15, TZ + L / 2 - .4); en(g, B(x ? 2.0 : 3.2, .06, L - .1), m, x, y + .02, TZ + L / 2 - .35); en(g, B(.06, .9, L - .2), MET, x + (x ? (x < 0 ? -1 : 1) : 1) * (x ? 1.0 : 1.6), y + .45, TZ + L / 2 - .5); });
    for (let i = 0; i < 26; i++) en(g, B(.9, .08, .3), MC, -.9 + .02 * (i % 2), .3 + i * .38, TZ - 1.4 + .0 * i);
    fusiona(g, ST1); }
  /* ---------- la mesa de los jueces y sus cartas ---------- */
  const JX = 12.4, JZ = [-3, -2, -1, 0, 1, 2, 3];
  { const g = new THREE.Group(); ST1.add(g); en(g, B(.8, .78, 7.6), mt('#2f6fb0', { roughness: .5 }), JX - .65, .39, 0); en(g, B(.85, .05, 7.7), BLA, JX - .65, .8, 0); for (const z of JZ) { en(g, B(.45, .45, .45), NEG, JX + .1, .23, z); en(g, B(.45, .5, .06), NEG, JX + .32, .7, z); } fusiona(g, ST1); }
  cartel(ST1, 7.4, .42, JX - 1.07, .45, 0, letra('JUECES · ROMA 2026', '#ffffff', '#2f6fb0'), '#2f6fb0', .3).rotation.y = -PI / 2;
  const tCarta = n => lz(256, 320, q => { q.fillStyle = '#fffaf0'; q.fillRect(0, 0, 256, 320); q.strokeStyle = '#2f6fb0'; q.lineWidth = 16; q.strokeRect(8, 8, 240, 304); if (n !== null) { q.fillStyle = '#1a2c44'; q.font = `800 ${String(n).length > 2 ? 120 : 160}px Poppins`; q.textAlign = 'center'; q.fillText(nf(n), 128, 220); } });
  const tDorso = tCarta(null); { const c = tDorso.image.getContext('2d'); c.fillStyle = '#2f6fb0'; c.fillRect(24, 24, 208, 272); c.fillStyle = '#fffaf0'; c.font = '800 70px Poppins'; c.textAlign = 'center'; c.fillText('FINA', 128, 185); tDorso.needsUpdate = true; }
  const TXC = {}, txc = n => TXC[n] || (TXC[n] = tCarta(n)), MDOR = STD('#ffffff', { map: tDorso, roughness: .6 }), CARTA = (n) => { const g = new THREE.Group(); ST1.add(g); const caras = [mt('#fffaf0'), mt('#fffaf0'), mt('#fffaf0'), mt('#fffaf0'), STD('#ffffff', { map: txc(n), roughness: .6 }), MDOR]; g.m = en(g, B(.32, .4, .012), caras, 0, 0, 0); g.mat = caras[4]; g.pon = v => { if (g.n === v) return; g.n = v; g.mat.map = txc(v); g.mat.needsUpdate = true; }; g.n = n; en(g, Cy(.012, .012, .22, 6), NEG, 0, -.3, -.01); return g; };
  const CJ = [...NOT, 7].map(n => CARTA(n));
  const JUE = gente(6);
  /* ---------- tribunas, banderas y la pantalla gigante ---------- */
  const PUB = gente(220); const SPUB = []; { const r = P3D.azar(19), CC = ['#f2c230', '#2f6fb0', '#d8302a', '#2f8a4a', '#ffffff', '#f07818', '#6ec0f0', '#e05a8a'], CK = ['#d8a878', '#b8865a', '#8a5a3a', '#c99870', '#6a4430', '#f0c8a0'];
    for (let f = 0; f < 10; f++) for (let i = 0; i < 22; i++) { const z = -14 + i * 1.3 + (f % 2) * .6, x = -14.5 - f * 1.1, y = .4 + f * .7; SPUB.push([x, y, z, CC[(i * 3 + f * 5) % 8], CK[(i + f * 2) % 6], r() * 6.28]); } }
  { const g = new THREE.Group(); ST1.add(g); const tGr = lien(256, 128, q => { q.fillStyle = '#e8e4dc'; q.fillRect(0, 0, 256, 128); q.fillStyle = 'rgba(0,0,0,.12)'; q.fillRect(0, 100, 256, 28); }, 8, 1);
    for (let f = 0; f < 11; f++) en(g, B(1.1, .7, 30), STD('#ffffff', { map: tGr, roughness: .8 }), -14.5 - f * 1.1, .05 + f * .7, 0);
    for (let i = 0; i < 6; i++) en(g, Cy(.12, .12, 11, 10), MET, -26.2, 5.5, -13 + i * 5.2); en(g, B(1.0, .2, 30), mt('#f4f2ec'), -21, 11.2, 0).rotation.z = -.32; { const m = en(g, B(13, .12, 30), STD('#ffffff', { map: lien(256, 64, q => { q.fillStyle = '#f6f4ee'; q.fillRect(0, 0, 256, 64); q.fillStyle = '#2f6fb0'; q.fillRect(0, 0, 256, 10); }, 1, 8), roughness: .6 }), -20, 10.2, 0); m.rotation.z = -.28; }
    fusiona(g, ST1); }
  const PANT = P3D.pantalla(1024, 512), PAN = new THREE.Group(); PAN.position.set(2, 6.8, 15); PAN.rotation.y = PI; ST1.add(PAN);
  { en(PAN, B(9.4, 4.9, .4), NEG, 0, 0, -.25); en(PAN, new THREE.PlaneGeometry(9.0, 4.5), STD('#ffffff', { map: PANT.tex, emissive: '#ffffff', emissiveMap: PANT.tex, emissiveIntensity: .9, roughness: .4 }), 0, 0, -.02, { s: false }); for (const x of [-3.5, 3.5]) en(ST1, B(.4, 4.6, .4), MET, 2 + x, 2.3, 15.3); }
  /* la pantalla: marcador en vivo (nombres y bandera; los números de la cuenta van arriba) */
  const pinta = (modo, k = 0) => PANT.dib(modo + Math.round(k * 20), (q, w, hh) => { const gr = q.createLinearGradient(0, 0, 0, hh); gr.addColorStop(0, '#0e2a5a'); gr.addColorStop(1, '#1a4a8a'); q.fillStyle = gr; q.fillRect(0, 0, w, hh); q.fillStyle = '#ffd84a'; q.fillRect(0, 0, w, 56); q.fillStyle = '#0e2a5a'; q.font = '800 40px Poppins'; q.textAlign = 'center'; q.fillText('FINAL · PLATAFORMA 10 M', w / 2, 42);
    const band = (x, y, s) => { [['#fcd116', .5], ['#003893', .25], ['#ce1126', .25]].reduce((a, [c, f]) => { q.fillStyle = c; q.fillRect(x, y + a * s, s * 1.5, f * s); return a + f; }, 0); };
    if (modo === 'isa') { band(90, 140, 160); q.fillStyle = '#fff'; q.font = '800 110px Poppins'; q.textAlign = 'left'; q.fillText('ISAAC', 380, 260); q.font = '700 56px Poppins'; q.fillText('COLOMBIA', 384, 340); }
    else if (modo === 'carga') { q.strokeStyle = 'rgba(255,255,255,.25)'; q.lineWidth = 26; q.beginPath(); q.arc(w / 2, 290, 110, 0, 7); q.stroke(); q.strokeStyle = '#ffd84a'; q.beginPath(); q.arc(w / 2, 290, 110, k * 6.28, k * 6.28 + 2); q.stroke(); q.fillStyle = '#fff'; q.font = '700 44px Poppins'; q.fillText('JUEZ 7…', w / 2, 470); }
    else if (modo === 'diez') { const s = 1 + .08 * Math.sin(k * 20); q.save(); q.translate(w / 2, 300); q.scale(s, s); q.fillStyle = '#ffd84a'; q.font = '900 260px Poppins'; q.fillText('10', 0, 90); q.restore(); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.28 + k; q.strokeStyle = '#ffd84a'; q.lineWidth = 10; q.beginPath(); q.moveTo(w / 2 + 220 * Math.cos(a), 300 + 160 * Math.sin(a)); q.lineTo(w / 2 + 280 * Math.cos(a), 300 + 200 * Math.sin(a)); q.stroke(); } }
    else if (modo === 'gana') { band(140, 150, 140); q.fillStyle = '#fff'; q.font = '800 96px Poppins'; q.textAlign = 'left'; q.fillText('¡CAMPEÓN!', 400, 250); q.font = '700 54px Poppins'; q.fillText('ISAAC · COL', 404, 340); }
    else { q.fillStyle = '#fff'; q.font = '800 90px Poppins'; q.fillText('ROMA 2026', w / 2, 290); } });
  /* ---------- Roma al fondo: edificios terracota, cúpula, cipreses y pinos ---------- */
  { const g = new THREE.Group(); ST1.add(g); const CO = ['#e8a070', '#f0c890', '#d88a5a', '#f4dcb0', '#e8b880'], r = rand(5); const tV = lien(256, 256, q => { q.fillStyle = '#ffffff'; q.fillRect(0, 0, 256, 256); q.fillStyle = 'rgba(60,50,40,.55)'; for (let y = 24; y < 256; y += 64) for (let x = 20; x < 256; x += 56) q.fillRect(x, y, 22, 34); }, 1, 1);
    for (let i = 0; i < 26; i++) { const a = -.2 + i * .12, d = 46 + 14 * r(), x = 18 + d * Math.cos(a) * .6, z = -30 + i * 3.4 + 4 * r(), w = 5 + 4 * r(), hh = 6 + 8 * r(); en(g, B(w, hh, 5), STD(CO[i % 5], { map: tV, roughness: .8 }), x + 12, hh / 2, z); en(g, B(w + .4, .5, 5.4), mt('#b85a32'), x + 12, hh + .25, z); }
    for (let i = 0; i < 12; i++) { const x = -50 + i * 8, z = 46 + 8 * r(), hh = 7 + 6 * r(); en(g, B(6, hh, 5), STD(CO[(i + 2) % 5], { map: tV, roughness: .8 }), x, hh / 2, z); }
    en(g, new THREE.SphereGeometry(7, 28, 14, 0, PI * 2, 0, PI / 2), mt('#9ab0b8', { roughness: .4, metalness: .3 }), 40, 14, 40); en(g, Cy(7.4, 7.4, 6, 28), mt('#f0e0c0'), 40, 11, 40); en(g, Cy(1, 1, 3, 12), mt('#f0e0c0'), 40, 22, 40); en(g, Cy(8.5, 8.5, 8, 28), mt('#e8d0a8'), 40, 4, 40);
    const MCI = mt('#2a5a2a', { roughness: .85 }), MPI = mt('#3a7a34', { roughness: .85 }), MTR = mt('#6a5040');
    for (let i = 0; i < 30; i++) { const s = i % 3, x = i < 15 ? 22 + 2.4 * i * .9 * (i % 2 ? 1 : -.4) : -40 + (i - 15) * 6, z = i < 15 ? -20 + i * 3.6 : 30 + 6 * r(); if (s === 0) { en(g, Cy(.15, .2, 2, 6), MTR, x, 1, z); en(g, new THREE.ConeGeometry(1.1, 8, 10), MCI, x, 5.5, z).scale.set(1, 1, 1); } else { en(g, Cy(.25, .35, 7, 8), MTR, x, 3.5, z); en(g, new THREE.SphereGeometry(3.6, 14, 8), MPI, x, 8, z).scale.set(1, .4, 1); } }
    fusiona(g, ST1); }
  /* ---------- podio, mástiles, banca del equipo y la caneca ---------- */
  const POD = [-6.5, 11.5];
  { const g = new THREE.Group(); ST1.add(g); [[0, .75, '#ffd84a'], [-1.3, .5, '#d8dce0'], [1.3, .35, '#e0a070']].forEach(([x, hh, c]) => { en(g, B(1.3, hh, 1.1), BLA, POD[0] + x, hh / 2, POD[1]); en(g, B(1.32, .1, 1.12), mt(c, { roughness: .3, metalness: .4 }), POD[0] + x, hh - .04, POD[1]); });
    for (const x of [-1.6, 0, 1.6]) en(g, Cy(.05, .06, 7, 10), MET, POD[0] + x, 3.5, POD[1] + 2.4);
    en(g, B(2.6, .08, .5), mt('#2f8a4a'), 6.4, .45, 11.0); for (const x of [5.3, 7.5]) en(g, B(.08, .45, .45), MET, x, .22, 11.0); fusiona(g, ST1); }
  const CANE = new THREE.Group(); CANE.position.set(8.6, 0, 10.6); ST1.add(CANE); en(CANE, new THREE.CylinderGeometry(.26, .22, .8, 20, 1, true), mt('#2f8a4a', { side: THREE.DoubleSide }), 0, .4, 0); en(CANE, new THREE.TorusGeometry(.26, .025, 6, 20).rotateX(PI / 2), mt('#1f6a3a'), 0, .8, 0); en(CANE, Cy(.22, .22, .02, 20), mt('#1f6a3a'), 0, .01, 0);
  const banderaTex = (a, b, c, hz) => lz(256, 168, q => { if (hz) { [[a, .5], [b, .25], [c, .25]].reduce((y, [k, f]) => { q.fillStyle = k; q.fillRect(0, y * 168, 256, f * 168); return y + f; }, 0); } else { [a, b, c].forEach((k, i) => { q.fillStyle = k; q.fillRect(i * 256 / 3, 0, 256 / 3 + 1, 168); }); } });
  const TCOL = banderaTex('#fcd116', '#003893', '#ce1126', 1), TITA = banderaTex('#009246', '#ffffff', '#ce2b37', 0);
  const telas = [], tela = (tex, w, hh) => { const geo = new THREE.PlaneGeometry(w, hh, 12, 6); geo.translate(w / 2, 0, 0); const m = new THREE.Mesh(geo, STD('#ffffff', { map: tex, roughness: .8, side: THREE.DoubleSide })); m.castShadow = true; m.base = geo.attributes.position.array.slice(); ST1.add(m); telas.push(m); return m; };
  const ondea = (m, t, f = 1) => { const p = m.geometry.attributes.position, b = m.base; for (let i = 0; i < p.count; i++) { const x = b[i * 3], y = b[i * 3 + 1]; p.setZ(i, f * x * (.12 * Math.sin(t * 5 - x * 4 + y) + .05 * Math.sin(t * 9 - x * 7))); } p.needsUpdate = true; m.geometry.computeVertexNormals(); };
  const MAST = [tela(TITA, 1.2, .8), tela(TCOL, 1.4, .93), tela(TITA, 1.2, .8)];
  const BAND = tela(TCOL, 1.5, 1.0); BAND.visible = false;
  const BTR = [0, 1, 2, 3, 4, 5].map(i => tela(i % 2 ? TITA : TCOL, .7, .46));
  /* utilería: toalla, lápiz, papel arrugado, medalla, confeti, salpicadura, burbujas */
  const TOAL = sue(g => { const geo = new THREE.PlaneGeometry(.42, .62, 8, 10), p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, -.25 * Math.cos(x * 5) - .05 * y); } geo.computeVertexNormals(); en(g, geo, STD('#ffffff', { map: lz(64, 64, q => { q.fillStyle = '#f2c230'; q.fillRect(0, 0, 64, 64); q.fillStyle = '#2f6fb0'; q.fillRect(0, 50, 64, 8); }), roughness: .95, side: THREE.DoubleSide }), 0, 0, 0); });
  const LAP = sue(g => { en(g, Cy(.004, .004, .15, 6), mt('#e8a818'), 0, 0, 0); });
  const PAPEL = sue(g => en(g, new THREE.IcosahedronGeometry(.06, 1), mt('#fffaf0', { roughness: .9 }), 0, 0, 0));
  const MED = sue(g => { en(g, Cy(.05, .05, .01, 20).rotateX(PI / 2), mt('#ffd84a', { roughness: .2, metalness: .8 }), 0, 0, 0); });
  const CONF = pool(B(.06, .002, .03), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 260); CONF.m.castShadow = false; POOLS.push(CONF);
  const GOTA = pool(new THREE.SphereGeometry(.05, 8, 6), STD('#e8f8ff', { roughness: .05, transparent: true, opacity: .85 }), 120); GOTA.m.castShadow = false; POOLS.push(GOTA);
  const ESP = suave(30, .5, '#ffffff'); POOLS.push(ESP);
  const ARO = pool(new THREE.TorusGeometry(1, .02, 4, 30).rotateX(PI / 2), STD('#f0fbff', { roughness: .1 }), 30); ARO.m.castShadow = false; POOLS.push(ARO);

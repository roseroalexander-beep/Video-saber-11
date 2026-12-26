/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const rand = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const fusiona = (gr, pa) => { gr.updateMatrixWorld(true); const M = new Map(); gr.traverse(o => { if (!o.isMesh) return; const k = o.material.uuid; if (!M.has(k)) M.set(k, { m: o.material, L: [] }); const q = o.geometry.clone().applyMatrix4(o.matrixWorld); if (!q.attributes.uv) q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(q.attributes.position.count * 2), 2)); if (!q.attributes.normal) q.computeVertexNormals(); M.get(k).L.push(q); }); gr.parent && gr.parent.remove(gr); const inv = new THREE.Matrix4().copy(pa.matrixWorld).invert(); M.forEach(({ m, L }) => { const g = une(L).applyMatrix4(inv); const q = new THREE.Mesh(g, m); q.castShadow = true; q.receiveShadow = true; pa.add(q); }); };
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .7 }, o));
  /* ---------- texturas: adobe blanco, teja, ladrillo, empedrado ---------- */
  const tAdobe = lien(512, 512, g => { const r = P3D.azar(3); g.fillStyle = '#f6f2e8'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(${r() < .5 ? '200,180,150' : '255,255,255'},${r() * .14})`; g.beginPath(); g.ellipse(r() * 512, r() * 512, 3 + r() * 16, 2 + r() * 8, r() * 3, 0, 7); g.fill(); } const q = g.createLinearGradient(0, 380, 0, 512); q.addColorStop(0, 'rgba(160,120,80,0)'); q.addColorStop(1, 'rgba(160,120,80,.18)'); g.fillStyle = q; g.fillRect(0, 380, 512, 132); }, 2, 1);
  const MAD = STD('#ffffff', { map: tAdobe, roughness: .92 });
  const tTeja = lien(512, 512, g => { g.fillStyle = '#b8502c'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = (y / 32 % 2) * 21; x < 512; x += 42) { const q = g.createLinearGradient(x, 0, x + 40, 0); q.addColorStop(0, '#9a3a1c'); q.addColorStop(.5, '#e0784a'); q.addColorStop(1, '#9a3a1c'); g.fillStyle = q; g.beginPath(); g.ellipse(x + 20, y + 16, 20, 18, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(60,20,10,.35)'; g.fillRect(x, y + 30, 42, 3); } }, 6, 4);
  const MTE = STD('#ffffff', { map: tTeja, roughness: .75, side: THREE.DoubleSide });
  const tLad = (rx, ry) => lien(512, 512, g => { const r = P3D.azar(11); g.fillStyle = '#d8c8b0'; g.fillRect(0, 0, 512, 512); for (let y = 0; y < 512; y += 32) for (let x = (y / 32 % 2) * 32 - 32; x < 512; x += 64) { g.fillStyle = ['#b85a34', '#c8683c', '#a84c2a', '#cf7448'][Math.floor(r() * 4)]; g.fillRect(x + 3, y + 3, 58, 26); } }, rx, ry);
  const MLA = STD('#ffffff', { map: tLad(2, 2), roughness: .85 }), MLA2 = STD('#ffffff', { map: tLad(1, 1), roughness: .85 });
  const tEmp = lien(512, 512, g => { const r = P3D.azar(5); g.fillStyle = '#8a8478'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 520; i++) { const x = r() * 512, y = r() * 512, a = 10 + r() * 12; g.fillStyle = ['#a8a090', '#968e80', '#b8b0a0', '#7c766a'][i % 4]; g.beginPath(); g.ellipse(x, y, a, a * .8, r() * 3, 0, 7); g.fill(); g.strokeStyle = 'rgba(40,36,30,.35)'; g.lineWidth = 2; g.stroke(); } }, 10, 10);
  const MEM = STD('#ffffff', { map: tEmp, roughness: .9 });
  const MMA = STD('#ffffff', { map: tMadera('#8a5a36', '#4a2a14', 13), roughness: .75 }), MMC = STD('#ffffff', { map: tMadera('#b88a5a', '#6a4424', 17, 1, 1, 6), roughness: .7 });
  const VERDE = mt('#1f8a5a', { roughness: .5 }), AZUL = mt('#2f6fb0', { roughness: .5 }), NEG = mt('#24262a', { roughness: .45, metalness: .5 }), HIE = mt('#3a3c40', { roughness: .4, metalness: .7 });
  const MCOB = STD('#d8723c', { roughness: .28, metalness: .85 }), MEST = STD('#c4cdd4', { roughness: .22, metalness: .9 }), MBRO = STD('#e0a84a', { roughness: .22, metalness: .9 }), MBRO2 = STD('#9a8a70', { roughness: .55, metalness: .5 });
  const ST1 = nuevoSet('T', 0), ST2 = nuevoSet('E', 200);
  /* ======================== EL TALLER (T) ======================== */
  const WX0 = -6, WX1 = 6, WZ0 = -6.5, WZ1 = 2.0, WH = 3.7;
  suelo(ST1, WX1 - WX0, WZ1 - WZ0, STD('#ffffff', { map: tLad(6, 4), roughness: .9 }), 0, (WZ0 + WZ1) / 2, .005);
  suelo(ST1, 160, 60, MEM, 0, WZ1 + 30, 0); suelo(ST1, 160, 80, mt('#6a9a4a', { roughness: .95 }), 0, WZ0 - 40, -.01);
  { const g = new THREE.Group(); ST1.add(g); en(g, B(WX1 - WX0, WH, .3), MAD, 0, WH / 2, WZ0); for (const x of [WX0, WX1]) en(g, B(.3, WH, WZ1 - WZ0), MAD, x, WH / 2, (WZ0 + WZ1) / 2);
    en(g, B(WX1 - WX0 + .4, .3, .3), MMA, 0, WH - .15, WZ1); for (const x of [WX0 + .15, -2.1, 2.1, WX1 - .15]) en(g, B(.28, WH, .28), MMA, x, WH / 2, WZ1);
    for (const x of [WX0, WX1]) en(g, B(.32, .5, WZ1 - WZ0 + .3), mt('#2f6fb0'), x, .25, (WZ0 + WZ1) / 2);
    en(g, B(WX1 - WX0, .5, .32), mt('#2f6fb0'), 0, .25, WZ0);
    const a = Math.atan2(1.5, (WZ1 - WZ0) / 2 + .6), L = ((WZ1 - WZ0) / 2 + .9) / Math.cos(a); for (const s of [-1, 1]) { const m = en(g, B(WX1 - WX0 + 1.0, .06, L), MTE, 0, WH + .75, (WZ0 + WZ1) / 2 + s * L * Math.cos(a) / 2); m.rotation.x = s * a; }
    for (let i = 0; i < 7; i++) en(g, B(.14, .18, WZ1 - WZ0), MMA, WX0 + 1 + i * 1.7, WH - .1, (WZ0 + WZ1) / 2);
    /* puertas abiertas de tablas verdes */ for (const s of [-1, 1]) { const p = en(g, B(1.7, 3.0, .08), VERDE, s * 3.0, 1.5, WZ1 + .9); p.rotation.y = s * 1.2; }
    fusiona(g, ST1); }
  cartel(ST1, 4.6, .7, 0, WH + .25, WZ1 + .2, letra('FUNDICIÓN DE CAMPANAS · NOBSA', '#1f8a5a', '#fffaf0', '#f2c230'), '#1f8a5a', .25);
  /* el horno de ladrillo con la boca al rojo y su chimenea */
  const HX = -3.4, HZ = -5.4;
  { const g = new THREE.Group(); ST1.add(g); en(g, B(2.1, 1.8, 1.7), MLA, HX, .9, HZ); const sh = new THREE.Shape(); sh.moveTo(-1.05, 0); sh.lineTo(1.05, 0); sh.lineTo(1.05, .5); sh.absarc(0, .5, 1.05, 0, PI, false); sh.lineTo(-1.05, 0); const d = en(g, new THREE.ExtrudeGeometry(sh, { depth: 1.7, bevelEnabled: false, curveSegments: 18 }), MLA2, HX, 1.8, HZ - .85); d.scale.set(1, .55, 1);
    en(g, B(.7, 4.0, .7), MLA, HX - .4, 3.6, HZ - .3); en(g, B(.9, .15, .9), mt('#5a4a40'), HX - .4, 5.65, HZ - .3); en(g, B(2.3, .14, 1.9), mt('#6a5a50'), HX, 1.82, HZ); fusiona(g, ST1); }
  const tFuego = P3D.pantalla(256, 256); const fuego = t => tFuego.dib('f' + Math.floor(t * 12), (g, w, hh) => { const q = g.createRadialGradient(w / 2, hh * .8, 10, w / 2, hh * .7, w * .7); q.addColorStop(0, '#fff6c0'); q.addColorStop(.3, '#ffb030'); q.addColorStop(.7, '#e04a10'); q.addColorStop(1, '#5a1004'); g.fillStyle = q; g.fillRect(0, 0, w, hh); const r = P3D.azar(Math.floor(t * 12) + 3); for (let i = 0; i < 26; i++) { const x = r() * w, hh2 = 40 + r() * 120; g.fillStyle = `rgba(255,${200 + r() * 55},${80 + r() * 80},${.25 + r() * .3})`; g.beginPath(); g.moveTo(x - 14, hh); g.quadraticCurveTo(x + 10 * Math.sin(t * 9 + i), hh - hh2, x + 14, hh); g.fill(); } });
  const BOCA = (() => { const s = new THREE.Shape(); s.moveTo(-.45, 0); s.lineTo(.45, 0); s.lineTo(.45, .45); s.absarc(0, .45, .45, 0, PI, false); s.lineTo(-.45, 0); const m = en(ST1, new THREE.ShapeGeometry(s, 16), STD('#ffffff', { map: tFuego.tex, emissive: '#ffffff', emissiveMap: tFuego.tex, emissiveIntensity: 1.6, roughness: 1 }), HX, .3, HZ + .86, { s: false }); return m; })();
  en(ST1, B(.8, .9, .6), MLA2, HX + 1.45, .45, HZ + .95);
  const LHOR = luz(ST1, '#ff8a30', 6, 9, HX, 1.0, HZ + 1.6);
  /* fuelle de madera y cuero */
  const FUE = new THREE.Group(); FUE.position.set(HX - 1.6, 0, HZ + 1.2); ST1.add(FUE);
  { en(FUE, B(.9, .5, .5), MMA, 0, .25, 0); const cu = en(FUE, B(.85, .3, .45), mt('#7a4a2a', { roughness: .9 }), 0, .62, 0); FUE.cu = cu; const tp = en(FUE, B(.95, .05, .55), MMA, 0, .8, 0); FUE.tp = tp; const pal = en(FUE, Cy(.025, .025, .9, 6), MMA, .7, .82, 0); pal.rotation.z = PI / 2; FUE.pal = pal; en(FUE, Cy(.05, .04, .9, 8).rotateZ(PI / 2), HIE, -.75, .3, .45); }
  const bombea = k => { FUE.tp.position.y = .8 - .22 * k; FUE.cu.scale.y = 1 - .7 * k; FUE.cu.position.y = .62 - .11 * k; FUE.pal.position.y = .82 - .22 * k; };
  /* crisol de grafito con el metal fundido, en su soporte; las tenazas */
  const CRI = new THREE.Group(); ST1.add(CRI);
  const MFUN = STD('#ffb040', { emissive: '#ff7a10', emissiveIntensity: 2.2, roughness: .3, metalness: .2 });
  { en(CRI, new THREE.CylinderGeometry(.24, .17, .42, 24, 1, true), STD('#3a3634', { roughness: .8, side: THREE.DoubleSide }), 0, .21, 0); en(CRI, Cy(.17, .17, .02, 24), mt('#3a3634'), 0, .01, 0); const m = en(CRI, Cy(.225, .225, .02, 24), MFUN, 0, .36, 0, { s: false }); CRI.metal = m; }
  const SOP = new THREE.Group(); SOP.position.set(-1.6, 0, -4.4); ST1.add(SOP); { for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(SOP, Cy(.02, .02, .7, 6), HIE, a * .2, .35, b * .2); en(SOP, new THREE.TorusGeometry(.24, .025, 8, 24).rotateX(PI / 2), HIE, 0, .7, 0); }
  const TEN = sue(g => { for (const s of [-1, 1]) { const b = en(g, Cy(.012, .012, 1.3, 6), HIE, s * .03, 0, 0); b.rotation.z = s * .06; } en(g, new THREE.TorusGeometry(.26, .018, 6, 24, PI).rotateX(PI / 2), HIE, 0, -.68, 0); });
  /* la mesa de trabajo con los lingotes (60 de cobre y 18 de estaño, de 1 kg) */
  const MX = 1.2, MZ = -2.0, MY = .86;
  { const g = new THREE.Group(); ST1.add(g); en(g, B(2.6, .1, 1.1), MMC, MX, MY - .05, MZ); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(g, B(.1, MY - .1, .1), MMA, MX + a * 1.2, (MY - .1) / 2, MZ + b * .45); en(g, B(2.4, .06, .9), MMA, MX, .25, MZ); fusiona(g, ST1); }
  const geoLin = (() => { const g = B(.2, .055, .075); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { if (p.getY(i) > 0) { p.setX(i, p.getX(i) * .86); p.setZ(i, p.getZ(i) * .78); } } g.computeVertexNormals(); return g; })();
  const LCU = pool(geoLin, MCOB, 80), LSN = pool(geoLin, MEST, 30); POOLS.push(LCU, LSN);
  /* pila de la mesa: k lingotes en filas de 5 y pisos */
  const pila = (P, n, x0, z0, ry = 0, x1 = 0, sep = .2) => { for (let i = 0; i < n; i++) { const c = i % 5, f = Math.floor(i / 5) % 4, piso = Math.floor(i / 20); P.pon(x0 + (c - 2) * sep * Math.cos(ry) + (f - 1.5) * .085 * Math.sin(ry), MY + .03 + piso * .058, z0 + (f - 1.5) * .085 * Math.cos(ry) - (c - 2) * sep * Math.sin(ry), 1, [0, ry + (piso % 2 ? .04 : -.03), 0]); } };
  /* la balanza de plataforma con su carátula sin números */
  const BAL = new THREE.Group(); BAL.position.set(3.5, 0, -3.5); ST1.add(BAL);
  { en(BAL, B(.7, .12, .7), HIE, 0, .06, 0); en(BAL, B(.62, .03, .62), mt('#4a6a7a', { metalness: .5 }), 0, .135, 0); en(BAL, B(.08, 1.1, .08), HIE, 0, .65, -.3); const t = lz(256, 256, g => { g.fillStyle = '#fbf6ea'; g.beginPath(); g.arc(128, 128, 124, 0, 7); g.fill(); g.strokeStyle = '#2a2320'; g.lineWidth = 6; g.stroke(); for (let i = 0; i < 40; i++) { const a = -PI * .8 + i / 39 * PI * 1.6; g.lineWidth = i % 5 ? 2 : 5; g.beginPath(); g.moveTo(128 + 104 * Math.sin(a), 128 - 104 * Math.cos(a)); g.lineTo(128 + (i % 5 ? 92 : 84) * Math.sin(a), 128 - (i % 5 ? 92 : 84) * Math.cos(a)); g.stroke(); } g.fillStyle = '#c8102e'; g.fillRect(128 + 60 * Math.sin(PI * .6) - 6, 128 - 60 * Math.cos(PI * .6) - 6, 12, 12); });
    en(BAL, Cy(.2, .2, .06, 28).rotateX(PI / 2), HIE, 0, 1.28, -.3); en(BAL, new THREE.CircleGeometry(.18, 28), STD('#ffffff', { map: t, roughness: .5 }), 0, 1.28, -.265, { s: false }); }
  const AGU_B = en(BAL, B(.012, .15, .006), mt('#c8102e'), 0, 1.28, -.255, { s: false }); AGU_B.geometry.translate(0, .075, 0);
  /* el foso de arena con el molde, el tecle y la campana grande */
  const FX = -.5, FZ = -4.0;
  { const g = new THREE.Group(); ST1.add(g); en(g, B(1.6, .3, 1.6), mt('#6a5a48', { roughness: 1 }), FX, .15, FZ); en(g, B(1.4, .02, 1.4), mt('#b89a70', { roughness: 1 }), FX, .3, FZ); en(g, B(.16, .16, 7.6), MMA, FX, 3.4, -2.7); fusiona(g, ST1); }
  const perfil = (r, hh) => [[0, hh], [r * .32, hh], [r * .38, hh * .95], [r * .42, hh * .8], [r * .5, hh * .55], [r * .62, hh * .3], [r * .82, hh * .1], [r, 0], [r * .96, -.02 * hh], [r * .9, .02 * hh], [r * .58, hh * .3], [r * .46, hh * .55], [r * .37, hh * .85], [0, hh * .9]].map(([x, y]) => new THREE.Vector2(x, y));
  const campana = (pa, r, hh, mat) => { const g = new THREE.Group(); pa.add(g); const b = en(g, new THREE.LatheGeometry(perfil(r, hh), 40), mat, 0, -hh, 0); b.material.side = THREE.DoubleSide; en(g, new THREE.TorusGeometry(r * .16, r * .05, 8, 16), mat, 0, r * .1, 0); const ba = en(g, new THREE.SphereGeometry(r * .12, 12, 8), HIE, 0, -hh * .85, 0); g.badajo = ba; g.cuerpo = b; return g; };
  const CAMP = campana(ST1, .36, .5, MBRO); CAMP.position.set(FX, .3, FZ);
  const CADE = en(ST1, Cy(.015, .015, 1, 6), HIE, FX, 3, FZ, { s: false }); CADE.geometry.translate(0, -.5, 0);
  const MOLD = en(ST1, new THREE.LatheGeometry(perfil(.4, .55), 32), mt('#c8a878', { roughness: 1 }), FX, .3, FZ); MOLD.position.y = .3 - .55; MOLD.scale.set(1, 1, 1);
  /* la campanita de prueba (la que suena a olla) */
  const CAMPI = campana(ST1, .12, .17, MBRO.clone()); CAMPI.visible = false;
  const SOPC = new THREE.Group(); SOPC.position.set(MX, MY, MZ); ST1.add(SOPC); SOPC.visible = false; { for (const s of [-1, 1]) en(SOPC, B(.04, .66, .04), MMA, s * .2, .33, 0); en(SOPC, B(.46, .04, .04), MMA, 0, .66, 0); en(SOPC, B(.5, .03, .18), MMA, 0, .015, 0); }
  const MART = sue(g => { en(g, Cy(.014, .014, .34, 6), MMA, 0, 0, 0); en(g, B(.1, .045, .045), HIE, 0, .17, 0); });
  /* estante con campanas ya hechas */
  { const g = new THREE.Group(); g.position.set(4.9, 0, -5.5); ST1.add(g); for (const s of [-1, 1]) en(g, B(.12, 2.4, .12), MMA, s * .9, 1.2, 0); en(g, B(2.0, .12, .14), MMA, 0, 2.35, 0); [[-.55, .16, .22], [0, .22, .3], [.55, .14, .2]].forEach(([x, r, hh]) => { const c = campana(g, r, hh, MBRO); c.position.set(x, 2.25, 0); }); }
  /* cuaderno de la receta del abuelo, calendario de la semana y la carretilla */
  const tCua = lz(512, 320, g => { g.fillStyle = '#f4ecd6'; g.fillRect(0, 0, 512, 320); g.strokeStyle = '#2a2320'; g.lineWidth = 4; const camp = (x, y, s) => { g.beginPath(); g.moveTo(x - 30 * s, y + 40 * s); g.quadraticCurveTo(x - 26 * s, y - 30 * s, x, y - 34 * s); g.quadraticCurveTo(x + 26 * s, y - 30 * s, x + 30 * s, y + 40 * s); g.closePath(); g.stroke(); }; camp(130, 140, 1.5); camp(380, 150, 1.1); g.fillStyle = '#c8643c'; g.font = '700 30px Kalam, Poppins'; g.fillText('Receta del abuelo', 40, 40); g.strokeStyle = '#5a4a40'; g.lineWidth = 2; for (let y = 240; y < 310; y += 18) { g.beginPath(); g.moveTo(40, y); for (let x = 40; x < 470; x += 10) g.lineTo(x, y - 3 * Math.sin(x * .2 + y)); g.stroke(); } });
  const CUAD = new THREE.Group(); CUAD.position.set(MX + .8, MY + .01, MZ + .25); ST1.add(CUAD); { en(CUAD, B(.42, .012, .27), STD('#ffffff', { map: tCua, roughness: .8 }), 0, .006, 0); }
  cartel(ST1, 1.6, .6, 1.8, 2.3, WZ0 + .18, (g, w, hh) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, hh); const D = ['LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB', 'DOM']; g.font = '700 70px Poppins'; g.textAlign = 'center'; D.forEach((d, i) => { const x = 75 + i * 125; g.fillStyle = i ? '#2a2320' : '#c8102e'; g.fillText(d, x, hh * .62); }); g.strokeStyle = '#c8102e'; g.lineWidth = 12; g.beginPath(); g.ellipse(75, hh * .5, 70, 80, 0, 0, 7); g.stroke(); }, '#c8643c', .15);
  const CARR = new THREE.Group(); ST1.add(CARR); { en(CARR, B(.7, .28, .5), mt('#2f6fb0', { roughness: .45, metalness: .3 }), 0, .45, 0); for (const s of [-1, 1]) en(CARR, Cy(.02, .02, 1.0, 6).rotateX(PI / 2), HIE, s * .2, .5, -.55); const r = en(CARR, Cy(.16, .16, .06, 16).rotateZ(PI / 2), NEG, 0, .16, .32); CARR.rueda = r; for (const s of [-1, 1]) en(CARR, Cy(.015, .015, .4, 6), HIE, s * .22, .2, -.15); }
  /* la olla de sancocho (remate): la campanita boca arriba con vapor */
  const OLLA = new THREE.Group(); ST1.add(OLLA); OLLA.visible = false;
  { const c = campana(OLLA, .12, .17, MBRO2); c.rotation.x = PI; c.position.y = .0; en(OLLA, Cy(.1, .1, .01, 18), mt('#e8c060', { roughness: .4 }), 0, .14, 0, { s: false }); for (const [x, z] of [[.03, .02], [-.04, -.01], [0, -.05]]) en(OLLA, new THREE.SphereGeometry(.025, 8, 6), mt(x > 0 ? '#f2d060' : '#5a8a3a'), x, .15, z); }
  /* chispas y humo del horno */
  const CHI = pool(new THREE.SphereGeometry(.012, 6, 4), new THREE.MeshBasicMaterial({ color: '#ffd070' }), 120); CHI.m.castShadow = false; POOLS.push(CHI);
  const HUM = suave(16, .22, '#f4ece4'); POOLS.push(HUM);
  const ONDA = pool(new THREE.TorusGeometry(1, .012, 6, 40), new THREE.MeshBasicMaterial({ color: '#f2c230', transparent: true, opacity: .6, depthWrite: false }), 12); ONDA.m.castShadow = false; POOLS.push(ONDA);
  /* la calle de Nobsa: casas blancas con puertas verdes y techos de teja */
  const casa = (pa, x0, x1, z0, z1, alt, puerta, ventanas, zoc = '#1f8a5a') => { const g = new THREE.Group(); pa.add(g); const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; en(g, B(w, alt, d), MAD, cx, alt / 2, cz); en(g, B(w + .02, .5, d + .02), mt(zoc, { roughness: .6 }), cx, .25, cz); const a = .42, L = (d / 2 + .5) / Math.cos(a); for (const s of [-1, 1]) { const m = en(g, B(w + .5, .06, L), MTE, cx, alt + d * .2, cz + s * L * Math.cos(a) / 2); m.rotation.x = s * a; } const fz = z0 - .03; en(g, B(1.0, 2.1, .08), mt(zoc), puerta, 1.05, fz); ventanas.forEach(xv => { en(g, B(.9, 1.1, .08), mt(zoc), xv, 1.6, fz); en(g, B(.7, .9, .05), mt('#2a3a3a', { roughness: .2 }), xv, 1.6, fz - .03, { s: false }); en(g, B(1.0, .08, .25), MAD, xv, 1.0, fz - .1); }); fusiona(g, pa); };
  [[-16, -10.4, '#1f8a5a'], [-10.2, -4.6, '#c8102e'], [-4.4, 1.2, '#1f8a5a'], [1.4, 7.0, '#2f6fb0'], [7.2, 12.8, '#1f8a5a'], [13, 18.6, '#c8102e']].forEach(([a, b, c], i) => casa(ST1, a, b, 9.0 + .3 * (i % 2), 13.5, 3.3 + .3 * (i % 2), a + 1.5, [a + 3.2, a + 4.6], c));
  /* faroles y macetas de geranios en la calle */
  for (const x of [-8, 0, 8]) { en(ST1, Cy(.05, .07, 3.0, 8), NEG, x, 1.5, 8.2); en(ST1, B(.3, .4, .3), mt('#fff4d0', { emissive: '#ffd890', emissiveIntensity: .2 }), x, 3.1, 8.2); }
  for (let i = 0; i < 10; i++) { const x = -15 + i * 3.3; en(ST1, Cy(.18, .14, .3, 10), mt('#b8502c'), x, 1.15, 8.75); en(ST1, new THREE.IcosahedronGeometry(.22, 1), mt(i % 2 ? '#e0405a' : '#f06a8a', { roughness: .8 }), x, 1.38, 8.75); }
  /* cerros verdes de Boyacá con potreros */
  { const gr = new THREE.Group(); ST1.add(gr); const MV1 = mt('#4f8a3a', { roughness: .95 }), MV2 = mt('#6aa04a', { roughness: .95 }), MTR = mt('#6a5a48'); for (let i = 0; i < 30; i++) { const x = -40 + i * 2.9 + 2 * hash(i), z = -12 - 6 * hash(i * 3), s = .8 + .6 * hash(i * 5); en(gr, Cy(.12 * s, .18 * s, 3 * s, 6), MTR, x, 1.5 * s, z); en(gr, new THREE.IcosahedronGeometry(1.3 * s, 1), i % 2 ? MV1 : MV2, x, 3.4 * s, z).scale.set(1, 1.3, 1); } fusiona(gr, ST1); }
  /* ======================== LA ESCUELA RURAL (E) ======================== */
  { const g = new THREE.Group(); ST2.add(g); suelo(g, 120, 120, STD('#ffffff', { map: lien(256, 256, q => { const r = P3D.azar(8); q.fillStyle = '#6aaa4a'; q.fillRect(0, 0, 256, 256); for (let i = 0; i < 2400; i++) { q.fillStyle = ['rgba(120,190,80,.5)', 'rgba(60,120,40,.45)', 'rgba(170,210,100,.35)'][i % 3]; q.fillRect(r() * 256, r() * 256, 1.5, 4 + r() * 5); } }, 30, 30), roughness: .95 }), 0, 0, 0);
    const SX0 = -5, SX1 = 5, SZ0 = -4.5, SZ1 = 0, SA = 3.2; en(g, B(SX1 - SX0, SA, SZ1 - SZ0), MAD, 0, SA / 2, (SZ0 + SZ1) / 2); en(g, B(SX1 - SX0 + .02, .7, SZ1 - SZ0 + .02), mt('#2f6fb0', { roughness: .6 }), 0, .35, (SZ0 + SZ1) / 2);
    const a = .4, L = ((SZ1 - SZ0) / 2 + .6) / Math.cos(a); for (const s of [-1, 1]) { const m = en(g, B(SX1 - SX0 + .6, .06, L), MTE, 0, SA + .95, (SZ0 + SZ1) / 2 + s * L * Math.cos(a) / 2); m.rotation.x = s * a; }
    en(g, B(1.2, 2.2, .1), mt('#2f6fb0'), 0, 1.1, SZ1 + .02); for (const x of [-3.2, -1.8, 1.8, 3.2]) { en(g, B(1.0, 1.2, .1), mt('#2f6fb0'), x, 1.8, SZ1 + .02); en(g, B(.8, 1.0, .05), mt('#2a3a4a', { roughness: .2 }), x, 1.8, SZ1 + .06, { s: false }); }
    /* espadaña: muro con arco sobre la fachada */ const sh = new THREE.Shape(); sh.moveTo(-1.0, 0); sh.lineTo(1.0, 0); sh.lineTo(1.0, 1.7); sh.lineTo(0, 2.3); sh.lineTo(-1.0, 1.7); sh.lineTo(-1.0, 0); const ho = new THREE.Path(); ho.moveTo(-.48, .35); ho.lineTo(.48, .35); ho.lineTo(.48, 1.15); ho.absarc(0, 1.15, .48, 0, PI, false); ho.lineTo(-.48, .35); sh.holes.push(ho); const es = en(g, new THREE.ExtrudeGeometry(sh, { depth: .35, bevelEnabled: false, curveSegments: 16 }), MAD, 0, SA + .2, SZ1 - .35); en(g, B(2.1, .12, .45), mt('#b8502c'), 0, SA + .25, SZ1 - .18);
    cartel(g, 3.4, .5, 0, 2.55, SZ1 + .06, letra('ESCUELA RURAL LA ESPERANZA', '#fffaf0', '#2f6fb0', '#2f6fb0'), '#ffffff', .12);
    /* asta con la bandera de Colombia */ en(g, Cy(.04, .05, 6, 8), mt('#e8e8e8', { metalness: .6, roughness: .3 }), 6.4, 3, 1.0);
    fusiona(g, ST2); }
  const BAND = (() => { const geo = new THREE.PlaneGeometry(1.5, 1.0, 12, 6); geo.translate(.75, 0, 0); const t = lz(96, 64, g => { g.fillStyle = '#fcd116'; g.fillRect(0, 0, 96, 32); g.fillStyle = '#003893'; g.fillRect(0, 32, 96, 16); g.fillStyle = '#ce1126'; g.fillRect(0, 48, 96, 16); }); const m = en(ST2, geo, STD('#ffffff', { map: t, roughness: .7, side: THREE.DoubleSide }), 6.44, 5.4, 1.0, { s: false }); m.base = geo.attributes.position.array.slice(); return m; })();
  const ondea = (m, t) => { const p = m.geometry.attributes.position, b = m.base; for (let i = 0; i < p.count; i++) { const x = b[i * 3]; p.setZ(i, .12 * x * Math.sin(t * 4 - x * 4)); } p.needsUpdate = true; m.geometry.computeVertexNormals(); };
  const CES = campana(ST2, .36, .5, MBRO); CES.position.set(0, 4.9, -.18);
  const CUER = en(ST2, Cy(.012, .012, 1, 6), mt('#e8dcc0'), .3, 0, .1, { s: false }); CUER.geometry.translate(0, .5, 0);
  { const gr = new THREE.Group(); ST2.add(gr); const MV1 = mt('#3f7a3a'), MV2 = mt('#5a9a4a'), MTR = mt('#7a6a58'); for (const [x, z, s] of [[-10, -6, 1.2], [-13, 1, 1.0], [10, -7, 1.1], [13, 2, 1.0], [-8, 8, .9], [9, 9, 1.0], [0, -14, 1.4], [-18, -10, 1.3], [18, -9, 1.2]]) { en(gr, Cy(.2 * s, .3 * s, 7 * s, 8), MTR, x, 3.5 * s, z); for (let k = 0; k < 4; k++) en(gr, new THREE.IcosahedronGeometry(1.4 * s, 1), k % 2 ? MV1 : MV2, x + (k - 1.5) * .8 * s, (6.5 + k % 2) * s, z + .4 * Math.sin(k * 2)).scale.set(1, 1.4, 1); } fusiona(gr, ST2); }
  const SOLR = pool(new THREE.PlaneGeometry(.06, 3.4), new THREE.MeshBasicMaterial({ color: '#fff0b0', transparent: true, opacity: .22, depthWrite: false, side: THREE.DoubleSide }), 14); SOLR.m.castShadow = false; POOLS.push(SOLR);

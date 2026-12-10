/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
//@TREN
  /* ---------- A · la montaña de Socorro: tres apiarios, la mesa bajo el roble, el camino, la bodega ---------- */
  const SA = nuevoSet('A', 0), SBo = nuevoSet('B', 300);
  const MAD = STD('#ffffff', { map: tMadera('#a8784a', '#5a3a1e', 6), roughness: .75 });
  { const t = txSu('#7aa04e', 21, 14000, '60,100,40', '170,200,110'); t.repeat.set(20, 20); suelo(SA, 120, 120, STD('#ffffff', { map: t, roughness: .95 }), 0, -20); }
  /* lomas cercanas (para que la montaña se sienta) */
  for (const [x, z, sx, sy, c] of [[-26, -34, 22, 7, '#6a9a4c'], [10, -42, 28, 10, '#5e8e46'], [34, -24, 16, 6, '#74a254'], [-40, -6, 14, 5, '#6c9c4e']]) { const g = new THREE.SphereGeometry(1, 28, 14, 0, 2 * PI, 0, PI / 2); g.scale(sx, sy, sx * .7); en(SA, g, STD(c, { roughness: .95 }), x, 0, z, { s: false }); }
  /* camino de tierra que sube a la mesa */
  { const t = txSu('#b89a6a', 7, 5000, '140,110,70', '220,200,160'); t.repeat.set(2, 12); const p = en(SA, new THREE.PlaneGeometry(1.6, 26), STD('#ffffff', { map: t, roughness: .95 }), 6.5, .01, 9, { s: false }); p.rotation.x = -PI / 2; p.rotation.z = .5; }
  /* quebrada de El Río */
  { const p = en(SA, new THREE.PlaneGeometry(40, 1.6), STD('#5a9ac8', { roughness: .08, metalness: .3, emissive: '#2a5a8a', emissiveIntensity: .15 }), 4, .02, -15.5, { s: false }); p.rotation.x = -PI / 2; }
  /* la colmena: dos alzas, tapa y base sobre patas */
  const gCol = uneC([bx(.5, .28, .42, 0, .5, 0, 1), bx(.5, .26, .42, 0, .78, 0, [.92, .92, .9]), bx(.56, .05, .48, 0, .935, 0, [.75, .75, .75]), bx(.5, .05, .44, 0, .34, 0, [.6, .55, .5]), bx(.04, .32, .04, -.2, .16, -.16, [.45, .35, .25]), bx(.04, .32, .04, .2, .16, -.16, [.45, .35, .25]), bx(.04, .32, .04, -.2, .16, .16, [.45, .35, .25]), bx(.04, .32, .04, .2, .16, .16, [.45, .35, .25]), bx(.14, .02, .03, 0, .38, .22, [.2, .15, .1])]);
  const COLC = ['#f6f2e6', '#f2d070', '#a8d0e8', '#f6f2e6', '#e8b890'], CL = [];
  const apiario = (x0, z0, cols, filas, dx = .95, dz = 1.2, ry = 0) => { for (let f = 0; f < filas; f++) for (let c = 0; c < cols; c++) { const x = x0 + c * dx + (f % 2) * .2, z = z0 + f * dz; CL.push([x, 0, z, 1, ry + (hT(x * 3 + z) - .5) * .25, COLC[Math.floor(hT(x + z * 7) * 5)]]); } return [x0 + (cols - 1) * dx / 2, z0 + (filas - 1) * dz / 2]; };
  const CEN = [apiario(-5.6, -5.4, 5, 2), apiario(-14.5, -11.2, 5, 4, 1.0, 1.15), apiario(1.5, -13.6, 6, 5, 1.0, 1.0)];
  fijo(SA, gCol, VC({ roughness: .7 }), CL);
  /* letreros de madera de cada apiario */
  const letrero = (x, z, tx, ry = 0) => { const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; SA.add(g); en(g, B(.08, 1.3, .08), MAD, -.55, .65, 0); en(g, B(.08, 1.3, .08), MAD, .55, .65, 0); cartel(g, 1.4, .42, 0, 1.15, .05, letra(tx, '#c88a10', '#fffaf0'), '#5a3a1e', .25, 512); return g; };
  letrero(-1.2, -5.6, 'EL ROBLE', -.5); letrero(-12.4, -6.6, 'LA LOMA', .1); letrero(4.0, -8.6, 'EL RÍO', -.1);
  /* el roble grande sobre la mesa y otros árboles */
  const arbol = (x, z, s = 1, c = ['#3e7a34', '#4a8a3c', '#2e6a2c']) => { en(SA, cap([x, 0, z], [x + .2 * s, 3.2 * s, z], .3 * s, .18 * s, [.42, .32, .22], 10), STD('#ffffff', { vertexColors: true, roughness: .9 }), 0, 0, 0); const L = []; for (let i = 0; i < 70; i++) { const a = hT(i + x) * 7, b = hT(i * 3 + z) * 2.3, r = 2.0 * s * (.7 + .3 * hT(i * 5)); L.push([x + r * Math.sin(b) * Math.cos(a), 3.6 * s + r * Math.cos(b) * .6, z + r * Math.sin(b) * Math.sin(a), (.9 + .5 * hT(i * 7)) * s, a, c[i % 3]]); } fijo(SA, tinte(new THREE.IcosahedronGeometry(.6, 0), 1), STD('#ffffff', { vertexColors: true, roughness: .85 }), L); };
  arbol(-1.6, -1.4, 1.15); arbol(-9, -2, .9); arbol(-20, -16, 1.1); arbol(12, -10, .95); arbol(16, 2, .8); arbol(-17, 4, 1.0);
  /* flores: cafetos y matas florecidas para las abejas */
  { const L = []; for (let i = 0; i < 420; i++) { const x = -26 + 44 * hT(i * 3), z = -22 + 30 * hT(i * 7); if (Math.abs(x - 6.5) < 1.5 && z > -2) continue; L.push([x, .1 + .1 * hT(i), z, .6 + .8 * hT(i * 11), 0, ['#f2d84a', '#e8e0f8', '#c87ad8', '#ffffff', '#f6a040'][i % 5]]); } fijo(SA, tinte(new THREE.IcosahedronGeometry(.09, 0), 1), STD('#ffffff', { vertexColors: true, roughness: .8 }), L, false); const M = []; for (let i = 0; i < 120; i++) M.push([-26 + 44 * hT(i * 13), .25, -22 + 30 * hT(i * 17), .8 + .6 * hT(i), hT(i) * 6, ['#4a8a3c', '#3a7a30', '#5a9a44'][i % 3]]); fijo(SA, tinte(new THREE.IcosahedronGeometry(.35, 0), 1), STD('#ffffff', { vertexColors: true, roughness: .9 }), M); }
  /* mesa de madera bajo el roble: contrato, esfero, cuaderno, frascos de miel */
  const MESA = [.2, .4];
  { en(SA, B(1.8, .06, .9), MAD, MESA[0], .78, MESA[1]); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(SA, B(.06, .78, .06), MAD, MESA[0] + a * .82, .39, MESA[1] + b * .38); const L = []; for (let i = 0; i < 6; i++) L.push([MESA[0] + .45 + (i % 3) * .14, .88, MESA[1] - .25 + Math.floor(i / 3) * .14, 1, 0, '#d8900a']); fijo(SA, Cy(.05, .05, .14, 14), STD('#ffffff', { roughness: .1, metalness: .1, transparent: true, opacity: .9 }), L); for (const b of [-.6, .6]) en(SA, B(.4, .45, .4), MAD, MESA[0] + b * 1.5, .22, MESA[1]); }
  /* la bodega (casita de bahareque con techo de teja) */
  { en(SA, B(3.2, 2.6, 2.6), STD('#f2e8d4', { roughness: .95 }), 5.6, 1.3, -3.6); const t = en(SA, new THREE.CylinderGeometry(.01, 2.4, 1.2, 4, 1), STD('#b4502c', { roughness: .8 }), 5.6, 3.2, -3.6); t.rotation.y = PI / 4; t.scale.set(1.0, 1, .85); en(SA, B(.9, 1.9, .08), MAD, 5.6, .95, -2.28); }
  /* abejas: puntos dorados que zumban alrededor de las colmenas y la mesa */
  const ABP = suave(140, .03, '#f2b020');
  /* ---------- B · la bodega por dentro: baldes de miel, frascos, centrífuga ---------- */
  { const t = txSu('#a8784a', 11, 5000, '120,80,40', '200,160,110'); t.repeat.set(3, 3); suelo(SBo, 6.4, 5.4, STD('#ffffff', { map: t, roughness: .8 })); const mw = STD('#f2e4c8', { roughness: .95 }); en(SBo, B(6.4, 3.2, .2), mw, 0, 1.6, -2.7); en(SBo, B(.2, 3.2, 5.4), mw, -3.2, 1.6, 0); en(SBo, B(.2, 3.2, 5.4), mw, 3.2, 1.6, 0); en(SBo, B(6.4, 3.2, .2), mw, 0, 1.6, 2.7); en(SBo, B(6.4, .2, 5.4), MAD, 0, 3.2, 0); en(SBo, new THREE.PlaneGeometry(1.2, .9), STD('#ffffff', { emissive: '#fff4d8', emissiveIntensity: 1.1 }), 3.08, 1.9, .6, { s: false }).rotation.y = -PI / 2; }
  { const L = [], J = []; for (let k = 0; k < 3; k++) { en(SBo, B(4.6, .05, .55), MAD, -.4, .45 + k * .75, -2.3); for (let i = 0; i < 14; i++) L.push([-2.45 + i * .31, .64 + k * .75, -2.3, 1, 0, '#f4f0e8']); } for (let i = 0; i < 4; i++) L.push([-2.6 + i * .34, .18, -1.4, 1, 0, '#f4f0e8']); fijo(SBo, (() => { const g = Cy(.14, .12, .36, 16); return g; })(), STD('#ffffff', { roughness: .4 }), L); for (const q of L) J.push([q[0], q[1] + .02, q[2] + .135, 1, 0, '#f2b020']); fijo(SBo, B(.16, .14, .005), STD('#ffffff', { roughness: .6 }), J, false); }
  { en(SBo, Cy(.45, .45, .9, 24), STD('#c8ccd0', { metalness: .7, roughness: .3 }), 1.8, .45, .9); en(SBo, Cy(.05, .05, .5, 8), STD('#2a2a2a'), 1.8, 1.1, .9).rotation.z = PI / 2; const L = []; for (let i = 0; i < 18; i++) L.push([-.8 + (i % 6) * .16, .93, .9 + Math.floor(i / 6) * .16, 1, 0, '#d8900a']); en(SBo, B(1.2, .05, .7), MAD, -.4, .86, 1.0); for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) en(SBo, B(.05, .86, .05), MAD, -.4 + a * .55, .43, 1.0 + b * .3); fijo(SBo, Cy(.05, .05, .14, 12), STD('#ffffff', { roughness: .1, transparent: true, opacity: .9 }), L); }
  /* utilería que se mueve */
  const CON = sue(g => { const m = en(g, new THREE.PlaneGeometry(.3, .4), STD('#ffffff', { map: lien(256, 340, q => { q.fillStyle = '#fbf8f0'; q.fillRect(0, 0, 256, 340); q.fillStyle = '#23301c'; q.font = '700 26px Poppins'; q.textAlign = 'center'; q.fillText('CONTRATO', 128, 40); q.fillStyle = 'rgba(35,48,28,.35)'; for (let i = 0; i < 12; i++) q.fillRect(28, 70 + i * 18, 200 - 30 * hT(i), 5); q.strokeStyle = 'rgba(35,48,28,.6)'; q.lineWidth = 2; q.beginPath(); q.moveTo(40, 310); q.lineTo(140, 310); q.stroke(); }), roughness: .9, side: THREE.DoubleSide }), 0, 0, 0, { s: false }); m.rotation.x = -PI / 2; });
  const ESF = sue(g => { const m = en(g, Cy(.006, .006, .14, 8), STD('#1e3a6a'), 0, 0, 0); m.rotation.z = PI / 2; });
  const TAC = sue(g => { const m = en(g, B(.06, .004, .004), STD('#c8102e'), 0, 0, 0, { s: false }); void m; });
  const AHU = sue(g => { en(g, Cy(.07, .09, .14, 12), STD('#9aa0a4', { metalness: .6, roughness: .4 }), 0, 0, 0); en(g, new THREE.ConeGeometry(.07, .08, 12), STD('#9aa0a4', { metalness: .6, roughness: .4 }), 0, .11, 0); });
  const ABN = sue(g => { en(g, (() => { const q = new THREE.SphereGeometry(.009, 10, 8); q.scale(1.6, 1, 1); return tinte(q, (a, b, c, x) => Math.sin(x * 900) > .3 ? [.15, .1, .05] : [1, 1, 1]); })(), STD('#e8a818', { vertexColors: true, roughness: .5 }), 0, 0, 0); for (const s of [-1, 1]) { const w = en(g, new THREE.CircleGeometry(.01, 10), STD('#ffffff', { transparent: true, opacity: .6, side: THREE.DoubleSide }), -.002, .008, s * .008, { s: false }); w.rotation.x = s * .8; } });
  const ETQ = [...Array(4)].map(() => etiq(.6, .18));

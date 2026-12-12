/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const NEG = mt('#24282c', { roughness: .45 }), BLA = mt('#f6f8f6', { roughness: .35 }), ACE = mt('#cdd5d8', { roughness: .28, metalness: .75 }), VID = STD('#e8f6fa', { roughness: .03, metalness: .05, transparent: true, opacity: .25, depthWrite: false }), r0 = P3D.azar(707);
  /* rastreador: tres materiales que brillan (raíz, tallo, hojas); su brillo sigue la cantidad que queda */
  const GR = STD('#e8f4e4', { emissive: '#3ff0c0', emissiveIntensity: 0, roughness: .6 }), GS = STD('#5fa840', { emissive: '#3ff0c0', emissiveIntensity: 0, roughness: .55 }), GL = STD('#3ff0c0', { emissive: '#3ff0c0', emissiveIntensity: 0, roughness: .5, transparent: true, opacity: 0, depthWrite: false });
  const HOJ = STD('#4f9a3a', { roughness: .55, side: THREE.DoubleSide });
  /* hoja de maíz: cinta larga que se angosta y se dobla hacia abajo */
  const hojaG = (L, w, cae) => { const g = new THREE.PlaneGeometry(w, L, 1, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = Math.max(0, p.getY(i) + L / 2), u = Math.min(1, y / L); p.setX(i, p.getX(i) * (1 - .85 * Math.pow(u, 1.6)) + .004 * Math.sin(u * 9)); p.setY(i, y * (1 - .35 * cae * u)); p.setZ(i, cae * L * u * u * .9); } g.computeVertexNormals(); return g; };
  /* planta de maíz de laboratorio: tallo, 8 hojas con su vena (que brilla) y raíces dentro del frasco */
  const maiz = (pa, x, y, z, H = .95) => { const g = new THREE.Group(); g.position.set(x, y, z); pa.add(g); en(g, Cy(.012, .02, H, 10), GS, 0, H / 2, 0);
    for (let i = 0; i < 8; i++) { const h0 = .12 + i * H * .1, L = .42 + .2 * Math.sin(i * .6 + .4) - i * .015, a = i * 2.4, q = new THREE.Group(); q.position.set(0, h0, 0); q.rotation.y = a; g.add(q); const m = new THREE.Mesh(hojaG(L, .065, .55 + .2 * (i % 2)), HOJ); m.rotation.x = -.45 - .08 * (i % 3); m.castShadow = true; q.add(m); const v = new THREE.Mesh(hojaG(L * .96, .01, .55 + .2 * (i % 2)), GL); v.rotation.x = m.rotation.x; v.position.z = .002; q.add(v); }
    { const s = new THREE.Mesh(new THREE.ConeGeometry(.03, .14, 8), mt('#d9c07a')); s.position.y = H + .06; g.add(s); }
    for (let i = 0; i < 14; i++) { const a = i * 2.39, P0 = [V3(0, 0, 0)]; for (let k = 1; k <= 5; k++) P0.push(V3(.018 * k * Math.cos(a + k * .4) + .008 * Math.sin(k * 3 + i), -.045 * k, .018 * k * Math.sin(a + k * .4))); const r = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P0), 16, .0035, 5), GR); g.add(r); } return g; };

  /* ---------------------------- L · el laboratorio, al mediodía ---------------------------- */
  const STL = nuevoSet('L', 0);
  suelo(STL, 8.4, 6.6, STD('#ffffff', { map: rep(tBaldosa('#eef2ee', '#e2e8e4', '#cfd8d2', 4, 6, 5), 3, 3), roughness: .3 }), 0, 0);
  const tMuro = lz(512, 512, (g, w, hh) => { g.fillStyle = '#f7f9f6'; g.fillRect(0, 0, w, hh); g.fillStyle = '#d8ecd0'; g.fillRect(0, hh * .74, w, hh * .26); g.fillStyle = '#4f9a3a'; g.fillRect(0, hh * .74 - 8, w, 8); const r = P3D.azar(9); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(0,0,0,${r() * .025})`; g.fillRect(r() * w, r() * hh, 3, 3); } });
  const muro = (w, hh, x, y, z, ry, y0 = 0) => { const t = rep(tMuro, w / 3, hh / 3); t.offset.y = y0 / 3; const m = en(STL, new THREE.PlaneGeometry(w, hh), STD('#ffffff', { map: t, roughness: .9 }), x, y, z); m.rotation.y = ry; m.receiveShadow = true; return m; };
  /* pared del fondo (z = −3) con un ventanal entre x = −3,4 y 0,2 y de 0,9 a 2,5 m */
  muro(8.4, .9, 0, .45, -3, 0); muro(8.4, .6, 0, 2.8, -3, 0, 2.5); muro(.8, 1.6, -3.8, 1.7, -3, 0, .9); muro(3.8, 1.6, 2.1, 1.7, -3, 0, .9); muro(6.6, 3.1, -4.2, 1.55, 0, PI / 2); muro(6.6, 3.1, 4.2, 1.55, 0, -PI / 2);
  for (const x of [-3.4, -1.6, .2]) en(STL, B(.08, 1.6, .14), BLA, x, 1.7, -2.98); for (const y of [.9, 2.5]) en(STL, B(3.7, .08, .16), BLA, -1.6, y, -2.97);
  /* afuera: el maizal y la cordillera bajo el sol del mediodía */
  { const t = lz(1024, 520, (g, w, hh) => { const q = g.createLinearGradient(0, 0, 0, hh); q.addColorStop(0, '#5f9ee0'); q.addColorStop(.5, '#bfe0f4'); q.addColorStop(1, '#e8f2e0'); g.fillStyle = q; g.fillRect(0, 0, w, hh); g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(120 + i * 170, 70 + 20 * Math.sin(i * 2), 90, 24, 0, 0, 7); g.fill(); }
      [['#8aa8b8', .36, .05], ['#6f9a70', .48, .04]].forEach(([c, b, a]) => { g.fillStyle = c; g.beginPath(); g.moveTo(0, hh); for (let x = 0; x <= w; x += 16) g.lineTo(x, hh * (b + a * Math.sin(x * .007 + b * 9) + .02 * Math.sin(x * .03))); g.lineTo(w, hh); g.fill(); });
      for (let j = 0; j < 7; j++) for (let i = 0; i < 70; i++) { const x = i * 15 + (j % 2) * 7, y = hh * (.6 + j * .06), s = 6 + j * 3; g.strokeStyle = ['#4f9a3a', '#5fa840', '#3f8a32'][(i + j) % 3]; g.lineWidth = 1.5 + j * .4; g.beginPath(); g.moveTo(x, y + s); g.lineTo(x - s * .5, y - s * .3); g.moveTo(x, y + s); g.lineTo(x + s * .6, y - s * .2); g.moveTo(x, y + s); g.lineTo(x + s * .1, y - s * .8); g.stroke(); } });
    en(STL, new THREE.PlaneGeometry(7, 3.6), STD('#ffffff', { map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .9, roughness: 1 }), -1.6, 1.7, -4.6, { s: false }); }
  /* techo blanco con paneles de luz */
  en(STL, B(8.4, .05, 6.6), mt('#f4f6f4', { roughness: .9 }), 0, 3.08, 0, { s: false }); for (const [x, z] of [[-2, -1], [2, -1], [-2, 1.4], [2, 1.4]]) en(STL, B(1.2, .03, .6), STD('#ffffff', { emissive: '#f4fbff', emissiveIntensity: 1.3 }), x, 3.05, z, { s: false });
  luz(STL, '#f8fbff', 1.6, 7, -2, 2.8, -.6); luz(STL, '#f8fbff', 1.6, 7, 2, 2.8, -.6); luz(STL, '#fff6e4', 1.4, 6, -1.6, 2.0, -2.2);
  /* mesón central (0; −0,6) de 2,6 × 0,9, cubierta a 0,92 m */
  const MZ = -.6, YM = .92; en(STL, B(2.6, .05, .9), mt('#f2f4f2', { roughness: .22 }), 0, YM - .025, MZ); en(STL, B(2.5, .86, .82), BLA, 0, .45, MZ); for (let i = 0; i < 4; i++) { en(STL, B(.6, .02, .02), mt('#4f9a3a'), -.93 + i * .62, .8, MZ + .42); en(STL, B(.005, .78, .005), mt('#d8dcd8'), -1.24 + i * .62, .45, MZ + .415); }
  /* el frasco con la planta de maíz (−0,45; −0,6) */
  const FX = [-.45, MZ]; en(STL, Cy(.11, .11, .26, 30, 1, true), VID, FX[0], YM + .13, FX[1], { s: false }); en(STL, Cy(.105, .105, .2, 30), STD('#cfeef4', { roughness: .05, transparent: true, opacity: .35, depthWrite: false }), FX[0], YM + .1, FX[1], { s: false }); en(STL, Cy(.115, .115, .015, 30), mt('#e8ece8'), FX[0], YM + .007, FX[1]);
  en(STL, Cy(.118, .118, .03, 30, 1, true), mt('#2f8a4a'), FX[0], YM + .26, FX[1]); const PLA = maiz(STL, FX[0], YM + .26, FX[1], .95);
  /* el sensor (0,25; −0,8): caja con pantalla, cable al frasco */
  const SEN = new THREE.Group(); STL.add(SEN); SEN.position.set(.3, YM, -.78); SEN.rotation.y = -.35; en(SEN, B(.26, .16, .14), mt('#3a4450', { roughness: .4 }), 0, .08, 0); const PAN = P3D.pantalla(512, 300); en(SEN, new THREE.PlaneGeometry(.21, .12), STD('#ffffff', { map: PAN.tex, emissive: '#ffffff', emissiveMap: PAN.tex, emissiveIntensity: .8, roughness: .3 }), 0, .09, .071, { s: false }); en(SEN, Cy(.008, .008, .05, 8), mt('#1fbf8f', { emissive: '#1fbf8f', emissiveIntensity: 1 }), .1, .17, .03);
  barra(STL, [.12, YM + .05, -.74], [FX[0] + .1, YM + .2, FX[1] - .02], .005, NEG);
  /* la pantalla del sensor: curva que baja (sin números) o la lectura del turno */
  const pantalla = (modo, k = 1) => PAN.dib(modo + Math.round(k * 40), (g, w, hh) => { g.fillStyle = '#0f2a24'; g.fillRect(0, 0, w, hh); g.strokeStyle = 'rgba(63,240,192,.25)'; g.lineWidth = 2; for (let x = 0; x < w; x += 64) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, hh); g.stroke(); } for (let y = 0; y < hh; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    if (modo === 'L') { g.fillStyle = '#3ff0c0'; g.font = '700 56px Poppins'; g.textAlign = 'center'; g.fillText('DÍA 28', w / 2, 100); g.font = '700 120px Poppins'; g.fillText('20 u', w / 2, 236); return; }
    g.strokeStyle = '#3ff0c0'; g.lineWidth = 6; g.beginPath(); for (let x = 0; x <= w; x += 4) { const u = ((x / w + k * .025) * 5) % 1; g.lineTo(x, hh / 2 - (u > .42 && u < .5 ? 90 * Math.sin((u - .42) / .08 * PI) : 0) + (u > .5 && u < .56 ? 40 * Math.sin((u - .5) / .06 * PI) : 0)); } g.stroke(); });
  pantalla('C', 1);
  /* gotero de Nelcy y la gota verde */
  const GOT = new THREE.Group(); sc.add(GOT); en(GOT, Cy(.007, .004, .12, 10), VID, 0, -.06, 0, { s: false }); en(GOT, Cy(.0065, .004, .1, 10), STD('#1fbf8f', { emissive: '#1fbf8f', emissiveIntensity: .8 }), 0, -.06, 0); en(GOT, new THREE.SphereGeometry(.014, 12, 10), mt('#2f8a4a', { roughness: .5 }), 0, .01, 0); GOT.visible = false;
  const GOTA = en(sc, new THREE.SphereGeometry(.008, 10, 8), STD('#3ff0c0', { emissive: '#3ff0c0', emissiveIntensity: 1.6 }), 0, -10, 0, { s: false });
  /* utilería del mesón: matraces, gradilla con tubos, libreta, tableta */
  for (const [x, c, hgt] of [[.85, '#3f8ac8', .16], [1.0, '#e8a818', .12], [1.12, '#1fbf8f', .14]]) { en(STL, Cy(.035, .05, hgt, 18), VID, x, YM + hgt / 2, MZ - .15, { s: false }); en(STL, Cy(.032, .046, hgt * .55, 18), STD(c, { roughness: .1, transparent: true, opacity: .75 }), x, YM + hgt * .28, MZ - .15, { s: false }); }
  en(STL, B(.3, .06, .1), mt('#e8ece8'), .95, YM + .03, MZ + .15); for (let i = 0; i < 6; i++) en(STL, Cy(.01, .01, .13, 10), VID, .84 + i * .045, YM + .1, MZ + .15, { s: false });
  /* mesón lateral derecho con la impresora (x = 3,7) */
  en(STL, B(.8, .05, 2.4), mt('#f2f4f2', { roughness: .22 }), 3.75, .9, .2); en(STL, B(.76, .85, 2.3), BLA, 3.77, .45, .2); { const im = en(STL, B(.42, .2, .4), mt('#e4e8ea', { roughness: .4 }), 3.72, 1.02, -.5); void im; en(STL, B(.3, .02, .02), NEG, 3.52, 1.08, -.5); }
  /* puerta a la derecha del frente (x = 4,2; z = 2,1) */
  en(STL, B(.06, 2.2, 1.0), mt('#4f9a3a', { roughness: .5 }), 4.17, 1.1, 2.1); en(STL, B(.04, .04, .14), ACE, 4.12, 1.05, 1.7);
  /* estantería con frascos de colores en la pared izquierda */
  { const S = []; for (const y of [1.3, 1.75, 2.2]) { en(STL, B(.32, .03, 2.6), BLA, -4.0, y, -.3); for (let i = 0; i < 12; i++) S.push([-4.0, y + .09, -1.45 + i * .2, [.05, .07 + .05 * hash(i + y * 7), .05], 0, ['#3f8ac8', '#e8a818', '#1fbf8f', '#c8102e', '#f6f8f6'][(i + Math.round(y * 3)) % 5]]); } fijo(STL, Cy(1, 1, 1.9, 14), STD('#ffffff', { roughness: .15, transparent: true, opacity: .8 }), S); }
  /* macetas con maíz en germinación junto a la ventana */
  for (let i = 0; i < 5; i++) { const x = -3.0 + i * .62; en(STL, B(.5, .6, .4), mt('#e8ece8'), x, .3, -2.55); en(STL, Cy(.12, .1, .18, 16), mt('#b86a3a'), x, .69, -2.55); maiz(STL, x, .76, -2.55, .45 + .1 * (i % 2)).scale.setScalar(.8); }
  /* la planta que Andrés se llevaría al campo (solo en la cámara lenta) */
  const LLE = new THREE.Group(); sc.add(LLE); en(LLE, Cy(.11, .11, .26, 30, 1, true), VID, 0, .13, 0, { s: false }); en(LLE, Cy(.105, .105, .2, 30), STD('#cfeef4', { roughness: .05, transparent: true, opacity: .35, depthWrite: false }), 0, .1, 0, { s: false }); en(LLE, Cy(.115, .115, .015, 30), mt('#e8ece8'), 0, .007, 0); en(LLE, Cy(.118, .118, .03, 30, 1, true), mt('#2f8a4a'), 0, .26, 0); maiz(LLE, 0, .26, 0, .95); LLE.visible = false;
  /* el letrero que Andrés ya imprimió: «¡CERO! Planta lista para el campo» (se enrolla y se desenrolla) */
  const tLet = lz(1024, 400, (g, w, hh) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, hh); g.fillStyle = '#2f8a4a'; g.fillRect(0, 0, w, 40); g.fillRect(0, hh - 40, w, 40); g.fillStyle = '#c8102e'; g.font = '800 170px Poppins'; g.textAlign = 'center'; g.fillText('¡CERO!', w / 2, 210); g.fillStyle = '#173a2c'; g.font = '700 62px Poppins'; g.fillText('PLANTA LISTA PARA EL CAMPO', w / 2, 320); });
  const LET = new THREE.Group(); sc.add(LET); const LETm = en(LET, new THREE.PlaneGeometry(.75, .3), STD('#ffffff', { map: tLet, roughness: .7, side: THREE.DoubleSide }), 0, 0, 0, { s: false }); const ROL = en(LET, Cy(.02, .02, .3, 12), mt('#f2ead8', { roughness: .7 }), 0, 0, 0); LET.visible = false;
  /* letrero: k = 1 abierto, 0 enrollado (el rollo va al borde izquierdo) */
  const letrero = (pos, ry, k, rx = 0) => { LET.visible = true; LET.position.copy(pos); LET.rotation.set(rx, ry, 0, 'YXZ'); const w = .75 * Math.max(.02, k); LETm.scale.x = Math.max(.02, k); LETm.position.x = -.375 + w / 2; LETm.material.map.repeat.x = Math.max(.02, k); LETm.material.map.offset.x = 0; ROL.position.set(-.375 + w, 0, .01); ROL.scale.setScalar(1 + 1.6 * (1 - k)); };
  /* nota adhesiva «ESPERAR» */
  const NOTA = en(sc, new THREE.PlaneGeometry(.08, .08), STD('#ffffff', { map: lz(128, 128, (g, w, hh) => { g.fillStyle = '#ffe36a'; g.fillRect(0, 0, w, hh); g.fillStyle = '#173a2c'; g.font = '700 26px Poppins'; g.textAlign = 'center'; g.fillText('ESPERAR', w / 2, 72); }), roughness: .8, side: THREE.DoubleSide }), 0, -10, 0, { s: false });

  /* ---------------------------- X · afuera: el laboratorio entre maizales de Palmira ---------------------------- */
  const OX = 300, STX = nuevoSet('X', OX), WX = (x, y, z) => V3(OX + x, y, z);
  mete(STX, () => { P3D.suelo(P, '#9cbc74'); });
  /* edificio del laboratorio: bloque blanco con franja verde y un letrero */
  { const b = en(STX, B(10, 3.4, 6), mt('#f6f8f4', { roughness: .8 }), 0, 1.7, -5); void b; en(STX, B(10.06, .5, 6.06), mt('#4f9a3a', { roughness: .6 }), 0, .25, -5); en(STX, B(10.4, .14, 6.4), mt('#e4e8e2'), 0, 3.45, -5);
    for (const x of [-3.6, -1.2, 3.6]) { en(STX, B(1.6, 1.2, .06), STD('#bfe0ec', { roughness: .05, metalness: .2 }), x, 1.9, -1.98); en(STX, B(1.7, .08, .12), BLA, x, 1.27, -1.94); }
    en(STX, B(1.2, 2.3, .06), mt('#4f9a3a', { roughness: .5 }), 1.2, 1.15, -1.98); en(STX, B(2.4, .1, 1.2), BLA, 1.2, 2.5, -1.45);
    cartel(STX, 4.2, .6, 0, 2.95, -1.92, (g, w, hh) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, hh); g.fillStyle = '#4f9a3a'; g.fillRect(0, 0, hh * .9, hh); TXT(g, 'LABORATORIO DE SUELOS Y PLANTAS', w * .56, hh * .4, hh * .28, '#173a2c', w * .78); TXT(g, 'PALMIRA · VALLE DEL CAUCA', w * .56, hh * .74, hh * .2, '#2f8a4a', w * .6); }, '#2f8a4a', .25); }
  /* maizal: plantas iguales unidas en una sola malla, sembradas en surcos */
  { const L = [cy(.02, .03, 1.9, 0, .95, 0, [.42, .6, .26])]; for (let i = 0; i < 9; i++) { const g = hojaG(.8 - i * .04, .09, .6); g.rotateX(-.5); g.translate(0, 0, 0); g.rotateY(i * 2.4); g.translate(0, .3 + i * .17, 0); L.push(tinte(g, [[.31, .6, .23], [.37, .66, .25], [.27, .54, .2]][i % 3])); } L.push(tinte(new THREE.ConeGeometry(.05, .28, 6).translate(0, 2.0, 0), [.85, .75, .45]));
    const GMZ = uneC(L), S = []; for (let z = 6; z <= 26; z += .75) for (let x = -14; x <= 14; x += .55) { if (Math.abs(x - 1.2) < 1.5) continue; S.push([x + .15 * (r0() - .5), 0, z + .15 * (r0() - .5), .85 + .3 * r0(), r0() * 6]); } for (let z = -14; z <= -2.5; z += .75) for (const x of [-12.5, -11.9, -11.3, -10.7, -10.1, -9.5, -8.9, -8.3, -7.7, 7.7, 8.3, 8.9, 9.5, 10.1, 10.7, 11.3, 11.9, 12.5]) S.push([x, 0, z, .9 + .25 * r0(), r0() * 6]);
    fijo(STX, GMZ, STD('#ffffff', { vertexColors: true, roughness: .8, side: THREE.DoubleSide }), S);
    const cm = en(STX, new THREE.PlaneGeometry(2.6, 26), mt('#c4ad86', { roughness: 1 }), 1.2, .012, 11, { s: false }); cm.rotation.x = -PI / 2; cm.receiveShadow = true; }

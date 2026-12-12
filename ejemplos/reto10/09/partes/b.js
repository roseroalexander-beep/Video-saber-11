/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  const NEG = mt('#1e1c1a', { roughness: .4 }), MAD = STD('#ffffff', { map: tMadera('#c9a27a', '#8a5a34', 5), roughness: .62 }), MAO = STD('#ffffff', { map: tMadera('#7a5234', '#4a2e1a', 4), roughness: .7 }), r0 = P3D.azar(909);
  /* el grabado: cactus a la izquierda, pájaro que mira a la derecha, sol arriba a la derecha (espejo = al revés) */
  const motivo = (g, w, hh, esp, col) => { g.save(); if (esp) { g.translate(w, 0); g.scale(-1, 1); } g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
    const sx = w * .78, sy = hh * .2, sr = w * .085; g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill(); g.lineWidth = w * .018; for (let k = 0; k < 12; k++) { const a = k * PI / 6; g.beginPath(); g.moveTo(sx + Math.cos(a) * sr * 1.3, sy + Math.sin(a) * sr * 1.3); g.lineTo(sx + Math.cos(a) * sr * 1.75, sy + Math.sin(a) * sr * 1.75); g.stroke(); }
    const cx = w * .2, cb = hh * .86; g.lineWidth = w * .07; g.beginPath(); g.moveTo(cx, cb); g.lineTo(cx, hh * .36); g.stroke(); g.lineWidth = w * .045; g.beginPath(); g.moveTo(cx, hh * .66); g.lineTo(cx - w * .08, hh * .66); g.lineTo(cx - w * .08, hh * .5); g.moveTo(cx, hh * .58); g.lineTo(cx + w * .08, hh * .58); g.lineTo(cx + w * .08, hh * .44); g.stroke();
    const bx = w * .55, by = hh * .56; g.beginPath(); g.ellipse(bx, by, w * .12, hh * .085, -.1, 0, 7); g.fill(); g.beginPath(); g.arc(bx + w * .12, by - hh * .07, w * .05, 0, 7); g.fill(); g.beginPath(); g.moveTo(bx + w * .165, by - hh * .08); g.lineTo(bx + w * .23, by - hh * .06); g.lineTo(bx + w * .165, by - hh * .045); g.fill(); g.beginPath(); g.moveTo(bx - w * .1, by); g.lineTo(bx - w * .2, by - hh * .07); g.lineTo(bx - w * .19, by + hh * .05); g.fill();
    g.lineWidth = w * .012; g.beginPath(); g.moveTo(bx - w * .02, by + hh * .08); g.lineTo(bx - w * .03, by + hh * .17); g.moveTo(bx + w * .04, by + hh * .08); g.lineTo(bx + w * .05, by + hh * .17); g.stroke();
    g.lineWidth = w * .02; g.beginPath(); g.moveTo(w * .05, hh * .88); for (let x = w * .05; x < w * .95; x += w * .05) g.lineTo(x, hh * (.88 + .015 * Math.sin(x * .1))); g.stroke(); g.lineWidth = w * .025; g.strokeRect(w * .03, hh * .03, w * .94, hh * .94); g.restore(); };
  const papel = (esp, tinta = 1) => lz(512, 400, (g, w, hh) => { g.fillStyle = '#f6f1e4'; g.fillRect(0, 0, w, hh); if (tinta) { g.globalAlpha = tinta; motivo(g, w, hh, esp, '#1a1614'); g.globalAlpha = 1; } const r = P3D.azar(7); for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(246,241,228,${r() * .5})`; g.fillRect(r() * w, r() * hh, 3, 3); } });
  const plancha = (esp, tinta) => lz(512, 400, (g, w, hh) => { g.fillStyle = tinta ? '#1a1614' : '#d8b48a'; g.fillRect(0, 0, w, hh); if (!tinta) { for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(120,80,40,${.1 + .1 * Math.sin(i)})`; g.lineWidth = 2; g.beginPath(); g.moveTo(0, i * 10); g.bezierCurveTo(w * .3, i * 10 + 6, w * .7, i * 10 - 6, w, i * 10); g.stroke(); } motivo(g, w, hh, esp, 'rgba(110,70,36,.85)'); } else motivo(g, w, hh, esp, 'rgba(70,64,58,1)'); });
  const TPJ = plancha(true, false), TPJt = plancha(true, true), TPR = plancha(false, false), TPRt = plancha(false, true), TPOK = papel(false), TPMAL = papel(true), TP0 = papel(false, 0);
  /* ---------------------------- T · el taller del mestre Josué ---------------------------- */
  const STT = nuevoSet('T', 0);
  suelo(STT, 7, 6, STD('#ffffff', { map: rep(tBaldosa('#c8805a', '#b8704a', '#9a5a3a', 4, 6, 5), 3, 3), roughness: .8 }), 0, 0);
  const tMuro = lz(512, 512, (g, w, hh) => { g.fillStyle = '#e8c890'; g.fillRect(0, 0, w, hh); g.fillStyle = '#0b8a96'; g.fillRect(0, hh * .8, w, hh * .2); const r = P3D.azar(5); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() < .5 ? '140,90,40' : '255,240,210'},${r() * .08})`; g.fillRect(r() * w, r() * hh, 4, 4); } });
  const muro = (w, hh, x, y, z, ry, y0 = 0) => { const t = rep(tMuro, w / 3, hh / 3); t.offset.y = y0 / 3; const m = en(STT, new THREE.PlaneGeometry(w, hh), STD('#ffffff', { map: t, roughness: .95 }), x, y, z); m.rotation.y = ry; m.receiveShadow = true; return m; };
  /* pared del fondo (z = −2,4) con ventana (x de −2,4 a −0,8; y de 1,0 a 2,1) */
  muro(7, 1.0, 0, .5, -2.4, 0); muro(7, .9, 0, 2.55, -2.4, 0, 2.1); muro(1.1, 1.1, -2.95, 1.55, -2.4, 0, 1.0); muro(4.3, 1.1, 1.35, 1.55, -2.4, 0, 1.0); muro(6, 3, -3.5, 1.5, .6, PI / 2); muro(6, 3, 3.5, 1.5, .6, -PI / 2);
  for (const x of [-2.4, -.8]) en(STT, B(.1, 1.2, .18), mt('#0b8a96'), x, 1.55, -2.38); for (const y of [1.0, 2.1]) en(STT, B(1.7, .1, .2), mt('#0b8a96'), -1.6, y, -2.37);
  { const t = lz(1024, 600, (g, w, hh) => { const q = g.createLinearGradient(0, 0, 0, hh); q.addColorStop(0, '#4f94dc'); q.addColorStop(.6, '#cfe4f0'); q.addColorStop(1, '#f2e0b8'); g.fillStyle = q; g.fillRect(0, 0, w, hh); g.fillStyle = '#c8a46e'; g.beginPath(); g.moveTo(0, hh); for (let x = 0; x <= w; x += 16) g.lineTo(x, hh * (.62 + .05 * Math.sin(x * .006) + .02 * Math.sin(x * .03))); g.lineTo(w, hh); g.fill(); g.fillStyle = '#d8b884'; g.fillRect(0, hh * .78, w, hh * .22);
      g.fillStyle = '#4f7a4a'; for (let i = 0; i < 9; i++) { const x = 60 + i * 115, b = hh * (.86 + .04 * (i % 2)), s = 30 + 12 * (i % 3); g.fillRect(x - s * .12, b - s * 2.2, s * .24, s * 2.2); g.fillRect(x - s * .55, b - s * 1.4, s * .16, s * .8); g.fillRect(x - s * .55, b - s * .75, s * .5, s * .14); g.fillRect(x + s * .38, b - s * 1.7, s * .16, s * .9); g.fillRect(x + s * .05, b - s * .95, s * .5, s * .14); } });
    en(STT, new THREE.PlaneGeometry(5, 3), STD('#ffffff', { map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .9, roughness: 1 }), -1.6, 1.6, -3.4, { s: false }); }
  luz(STT, '#fff4e0', 1.7, 6, -1.6, 1.8, -1.8); luz(STT, '#fff0d8', 1.6, 7, .4, 2.6, .4);
  en(STT, B(7, .05, 6), mt('#d8b890', { roughness: .9 }), 0, 3.0, .6, { s: false }); for (let z = -2.2; z <= 3.4; z += .8) en(STT, Cy(.07, .07, 7, 8), MAO, 0, 2.9, z).rotation.z = PI / 2;
  /* mesa de impresión (0; −0,3) y la de Raíssa al lado (1,7; −0,5) */
  const YM = .85; en(STT, B(1.8, .06, .9), MAO, 0, YM - .03, -.3); for (const x of [-.82, .82]) for (const z of [-.68, .08]) en(STT, B(.07, YM - .06, .07), MAO, x, (YM - .06) / 2, z);
  en(STT, B(1.1, .05, .7), MAD, 1.75, .8, -.5); for (const x of [1.25, 2.25]) for (const z of [-.8, -.2]) en(STT, B(.06, .78, .06), MAD, x, .39, z);
  /* vidrio con tinta negra y el rodillo */
  en(STT, B(.32, .01, .24), STD('#cfe4ea', { roughness: .05, transparent: true, opacity: .5 }), -.72, YM + .005, -.42, { s: false }); en(STT, B(.26, .004, .18), mt('#141210', { roughness: .15 }), -.72, YM + .012, -.42, { s: false });
  const ROD = new THREE.Group(); sc.add(ROD); { const c = en(ROD, Cy(.03, .03, .14, 16), mt('#141210', { roughness: .2 }), 0, 0, 0); c.rotation.z = PI / 2; for (const x of [-.075, .075]) en(ROD, B(.008, .07, .01), ACE2(), x, .035, 0); en(ROD, Cy(.012, .014, .12, 10), MAD, 0, .12, 0); }
  function ACE2() { return mt('#9aa4a8', { metalness: .6, roughness: .3 }); }
  /* la plancha de Josué: gira sobre su borde derecho (eje a lo largo de z), como una página */
  const PIV = new THREE.Group(); sc.add(PIV); const PJ = en(PIV, B(.4, .03, .3), [MAD, MAD, STD('#ffffff', { map: TPJ, roughness: .7 }), MAD, MAD, MAD], -.2, .015, 0); PJ.material[2].map.rotation = 0;
  const PJtop = PJ.material[2]; const pPJ = (tinta) => { PJtop.map = tinta ? TPJt : TPJ; PJtop.needsUpdate = true; };
  /* el papel donde imprime (0; −0,3) */
  const PAP = en(sc, new THREE.PlaneGeometry(.45, .35), STD('#ffffff', { map: TP0, roughness: .9 }), 0, YM + .002, -.3, { s: false }); PAP.rotation.x = -PI / 2;
  const papelCon = tx => { PAP.material.map = tx; PAP.material.needsUpdate = true; };
  /* la plancha de Raíssa y su hoja (mesa de al lado) */
  const PR = en(STT, B(.36, .03, .27), [MAD, MAD, STD('#ffffff', { map: TPR, roughness: .7 }), MAD, MAD, MAD], 1.55, .83, -.55); const PRtop = PR.material[2];
  const PAR = en(sc, new THREE.PlaneGeometry(.42, .33), STD('#ffffff', { map: TPMAL, roughness: .9 }), 0, -10, 0, { s: false }); { const k = en(PAR, new THREE.PlaneGeometry(.42, .33), mt('#efe8d8', { roughness: .95 }), 0, 0, -.001, { s: false }); k.rotation.y = PI; }
  /* pila de hojas impresas por Raíssa (todas al revés) */
  for (let i = 0; i < 14; i++) en(STT, B(.42, .004, .33), mt('#f6f1e4'), 2.02 + .004 * Math.sin(i), .825 + i * .005, -.5 + .006 * Math.cos(i * 2));
  /* gubias y cuchillas sobre la mesa */
  const GUB = new THREE.Group(); sc.add(GUB); en(GUB, Cy(.012, .014, .1, 10), MAD, 0, .05, 0); en(GUB, Cy(.004, .004, .07, 6), ACE2(), 0, -.035, 0);
  for (let i = 0; i < 4; i++) { const g = en(STT, Cy(.01, .012, .12, 8), MAD, .5 + i * .05, YM + .012, .0); g.rotation.z = PI / 2; }
  /* láminas secándose en cuerdas: otros grabados (un pez, una guitarra, una luna) */
  const otro = k => lz(256, 200, (g, w, hh) => { g.fillStyle = '#f6f1e4'; g.fillRect(0, 0, w, hh); g.fillStyle = '#1a1614'; g.strokeStyle = '#1a1614'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, hh - 12); if (k === 0) { g.beginPath(); g.ellipse(w * .45, hh * .5, w * .25, hh * .18, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(w * .68, hh * .5); g.lineTo(w * .85, hh * .35); g.lineTo(w * .85, hh * .65); g.fill(); } else if (k === 1) { g.beginPath(); g.arc(w * .4, hh * .62, w * .14, 0, 7); g.fill(); g.fillRect(w * .48, hh * .2, w * .05, hh * .4); } else { g.beginPath(); g.arc(w * .5, hh * .5, w * .2, 0, 7); g.fill(); g.fillStyle = '#f6f1e4'; g.beginPath(); g.arc(w * .58, hh * .44, w * .17, 0, 7); g.fill(); } });
  const OTROS = [0, 1, 2].map(k => STD('#ffffff', { map: otro(k), roughness: .9, side: THREE.DoubleSide }));
  for (const [z, y] of [[-1.6, 2.35], [.6, 2.35]]) { barra(STT, [-3.4, y + .12, z], [3.4, y + .12, z], .004, NEG); for (let i = 0; i < 9; i++) { const m = en(STT, new THREE.PlaneGeometry(.36, .28), OTROS[(i + (z > 0 ? 1 : 0)) % 3], -2.8 + i * .7, y - .03, z, { s: false }); m.rotation.y = .04 * Math.sin(i * 3); } }
  /* estante con planchas viejas, ventilador y una jarra */
  en(STT, B(.32, 1.6, 1.4), MAO, -3.3, .8, -1.2); for (let i = 0; i < 8; i++) en(STT, B(.03, .3, .4), MAD, -3.22, 1.0 + .45 * Math.floor(i / 4), -1.7 + (i % 4) * .3);
  /* el pájaro de la ventana: sale volando hacia atrás (la broma) */
  const PAJ = new THREE.Group(); sc.add(PAJ); const PMc = mt('#3a3430', { roughness: .6 }); { const b = en(PAJ, new THREE.SphereGeometry(.06, 16, 12), PMc, 0, 0, 0); b.scale.set(1.5, .9, .9); en(PAJ, new THREE.SphereGeometry(.04, 14, 10), PMc, .08, .04, 0); const pk = en(PAJ, new THREE.ConeGeometry(.012, .04, 8), mt('#e8a818'), .125, .035, 0); pk.rotation.z = -PI / 2; const c = en(PAJ, new THREE.ConeGeometry(.04, .1, 4), PMc, -.12, .01, 0); c.rotation.z = PI / 2; c.scale.set(1, 1, .3); }
  const ALA = [-1, 1].map(s => { const g = new THREE.Group(); PAJ.add(g); g.position.set(0, .02, s * .03); const m = en(g, new THREE.PlaneGeometry(.1, .14), STD('#4a4440', { side: THREE.DoubleSide, roughness: .6 }), 0, 0, s * .07); m.rotation.x = PI / 2; return g; });
  const pajaro = (pos, ry, aleteo) => { PAJ.visible = true; PAJ.position.copy(pos); PAJ.rotation.set(0, ry, 0); ALA.forEach((g, i) => g.rotation.x = (i ? 1 : -1) * .9 * Math.sin(aleteo)); };
  /* ---------------------------- F · la calle de la feria en Bezerros ---------------------------- */
  const OF = 300, STF = nuevoSet('F', OF);
  mete(STF, () => { P3D.suelo(P, '#d8bc8e'); P3D.calle(P, { z: 1.4, ancho: 7 }); P3D.casa(P, { x: 0, z: -6.1, ancho: 8, alto: 3.6, fondo: 5, muro: '#f2d27a', zocalo: '#0b8a96', puerta: '#c8102e', ventanas: [.12] }); P3D.filaCasas(P, { desde: -40, hasta: -4.3, z: -6.1 }); P3D.filaCasas(P, { desde: 4.3, hasta: 40, z: -6.1 }); P3D.filaCasas(P, { desde: -40, hasta: 40, z: 9.5 }); });
  cartel(STF, 4.4, .7, 0, 3.25, -3.5, (g, w, hh) => { g.fillStyle = '#0b8a96'; g.fillRect(0, 0, w, hh); TXT(g, 'ATELIÊ DE XILOGRAVURA', w / 2, hh * .55, hh * .44, '#fffaf0', w * .9); }, '#086a74', .25);
  /* banderitas de feria cruzando la calle */
  { const F2 = []; for (const z of [-2, 1.5, 5]) { barra(STF, [-12, 4.2, z], [12, 4.2, z], .01, NEG); for (let i = 0; i < 40; i++) F2.push([-11.8 + i * .6, 4.0, z, [.24, .32, 1], 0, ['#c8102e', '#0b8a96', '#f2b233', '#2f8a4a', '#e8741a'][i % 5]]); } const g = new THREE.ConeGeometry(.5, 1, 3); g.rotateX(PI); g.scale(1, 1, .05); fijo(STF, g, mt('#ffffff', { roughness: .6, side: THREE.DoubleSide }), F2); }
  /* puesto con láminas (de espaldas) y cactus en la calle */
  en(STF, B(2.4, .06, .8), MAO, 3.2, .85, -2.2); for (const x of [2.1, 4.3]) en(STF, B(.06, .85, .06), MAO, x, .42, -2.2); for (let i = 0; i < 5; i++) { const m = en(STF, new THREE.PlaneGeometry(.36, .28), OTROS[i % 3], 2.3 + i * .45, 1.25, -2.6, { s: false }); void m; } barra(STF, [2.0, 1.45, -2.6], [4.4, 1.45, -2.6], .005, NEG);
  const cactus = (x, z, s) => { const M = mt('#4f7a4a', { roughness: .7 }); en(STF, Cy(.12 * s, .14 * s, 1.8 * s, 10), M, x, .9 * s, z); en(STF, Cy(.07 * s, .08 * s, .6 * s, 8), M, x - .22 * s, 1.15 * s, z); en(STF, Cy(.07 * s, .07 * s, .2 * s, 8), M, x - .13 * s, .9 * s, z).rotation.z = PI / 2; en(STF, Cy(.07 * s, .08 * s, .5 * s, 8), M, x + .22 * s, 1.3 * s, z); en(STF, Cy(.07 * s, .07 * s, .2 * s, 8), M, x + .13 * s, 1.1 * s, z).rotation.z = PI / 2; };
  cactus(-5.5, -2.8, 1.2); cactus(6.5, -3.0, 1.0); cactus(-8.5, -2.5, 1.3);

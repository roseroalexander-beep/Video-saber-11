/* ============================== película 3D ============================== */
//@PEL
//@PEL2
//@PEL3
  const mt = (c, o = {}) => STD(c, Object.assign({ roughness: .6 }, o));
  const lz = (w, hh, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = hh; fn(c.getContext('2d'), w, hh); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const NEG = mt('#22282e', { roughness: .5 }), ACE = mt('#cdd5d8', { roughness: .28, metalness: .75 }), BLA = mt('#f6f4ee', { roughness: .5 }), MAD = STD('#ffffff', { map: tMadera('#c9a27a', '#8a5a34', 5), roughness: .6 });
  /* ---------------------------- E · la calle de Sogamoso al atardecer ---------------------------- */
  const STE = nuevoSet('E', 0);
  mete(STE, () => { P3D.suelo(P); P3D.calle(P, { z: 1.4, ancho: 7 }); P3D.casa(P, { x: 0, z: -6.1, ancho: 9, alto: 4.1, fondo: 5, muro: '#dff1ea', zocalo: '#138a86', puerta: '#0f5f66', ventanas: [] }); P3D.filaCasas(P, { desde: -44, hasta: -4.6, z: -6.1 }); P3D.filaCasas(P, { desde: 4.6, hasta: 44, z: -6.1 }); P3D.filaCasas(P, { desde: -40, hasta: 40, z: 9.5 }); });
  const huella = (g, cx, cy, s, c) => { g.fillStyle = c; g.beginPath(); g.ellipse(cx, cy + s * .18, s * .32, s * .26, 0, 0, 7); g.fill(); [[-.36, -.14], [-.13, -.34], [.13, -.34], [.36, -.14]].forEach(([a, b]) => { g.beginPath(); g.ellipse(cx + a * s, cy + b * s, s * .11, s * .14, 0, 0, 7); g.fill(); }); };
  cartel(STE, 4.6, .8, 0, 3.35, -3.5, (g, w, hh) => { g.fillStyle = '#138a86'; g.fillRect(0, 0, w, hh); huella(g, hh * .62, hh * .55, hh * .7, '#fffaf0'); TXT(g, 'CLÍNICA VETERINARIA', w * .56, hh * .54, hh * .42, '#fffaf0', w * .78); }, '#0c5f5d', .35);
  /* ventanas encendidas de la clínica y una lámpara en la puerta */
  for (const x of [-3, 3]) { const v = en(STE, B(1.4, 1.2, .06), STD('#ffe2a8', { emissive: '#ffcf7a', emissiveIntensity: 1.1 }), x, 1.9, -3.56, { s: false }); en(STE, B(1.5, .08, .1), BLA, x, 1.27, -3.5); void v; }
  luz(STE, '#ffcf8a', 3, 7, 0, 2.8, -2.6);
  /* ---------------------------- C · la clínica por dentro ---------------------------- */
  const OC = 300, STC = nuevoSet('C', OC);
  const tPiso = tBaldosa('#eef5f1', '#dcebe4', '#c3d6cc', 4, 6, 5); suelo(STC, 6.4, 5.4, STD('#ffffff', { map: tPiso, roughness: .32 }), 0, 0);
  const tMuro = lien(512, 512, g => { g.fillStyle = '#f6f6ee'; g.fillRect(0, 0, 512, 512); g.fillStyle = '#bfe3d6'; g.fillRect(0, 512 * .6, 512, 512 * .4); g.fillStyle = '#138a86'; g.fillRect(0, 512 * .6 - 10, 512, 10); const r = P3D.azar(3); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '0,0,0' : '255,255,255'},${r() * .04})`; g.fillRect(r() * 512, r() * 512, 3, 3); } }, 1, 1);
  const muro = (w, x, z, ry, y0 = 0, hh = 2.8) => { const t = rep(tMuro, w / 2.8, hh / 2.8); t.offset.y = 0; const m = en(STC, new THREE.PlaneGeometry(w, hh), STD('#ffffff', { map: t, roughness: .9 }), x, y0 + hh / 2, z); m.rotation.y = ry; return m; };
  /* fondo (z = −2.5), frente (z = 2.5), derecha (x = 3) y la pared izquierda con la ventana (x = −3) */
  muro(6, 0, -2.5, 0); muro(6, 0, 2.5, PI); muro(5, 3, 0, -PI / 2);
  { const mz = (w, z, y0, hh) => { const t = rep(tMuro, w / 2.8, hh / 2.8); t.offset.y = y0 / 2.8; const m = en(STC, new THREE.PlaneGeometry(w, hh), STD('#ffffff', { map: t, roughness: .9 }), -3, y0 + hh / 2, z); m.rotation.y = PI / 2; };
    mz(5, 0, 0, 1.0); mz(5, 0, 2.25, .55); mz(1.3, -1.85, 1.0, 1.25); mz(1.9, 1.55, 1.0, 1.25);
    /* muros gruesos (sombra) alrededor de la ventana */
    for (const [z, w] of [[-1.85, 1.3], [1.55, 1.9]]) en(STC, B(.12, 1.25, w), mt('#f0f0e8'), -3.06, 1.625, z); en(STC, B(.12, 1.0, 5), mt('#e0efe8'), -3.06, .5, 0); en(STC, B(.12, .55, 5), mt('#f0f0e8'), -3.06, 2.525, 0);
    en(STC, B(.08, .06, 1.8), BLA, -2.98, 1.0, -.3); en(STC, B(.08, .06, 1.8), BLA, -2.98, 2.25, -.3); en(STC, B(.08, 1.3, .06), BLA, -2.98, 1.62, -.3); en(STC, B(.2, .04, 1.9), BLA, -2.92, .99, -.3); }
  /* afuera de la ventana: Sogamoso al atardecer (pintado) */
  { const t = lz(1024, 640, (g, w, hh) => { const q = g.createLinearGradient(0, 0, 0, hh); q.addColorStop(0, '#7f9cc0'); q.addColorStop(.35, '#f3c28a'); q.addColorStop(.6, '#ffb25e'); q.addColorStop(1, '#e07a3a'); g.fillStyle = q; g.fillRect(0, 0, w, hh); g.fillStyle = 'rgba(255,240,200,.9)'; g.beginPath(); g.arc(w * .62, hh * .58, 46, 0, 7); g.fill(); g.fillStyle = '#8a6a72'; g.beginPath(); g.moveTo(0, hh * .62); for (let x = 0; x <= w; x += 32) g.lineTo(x, hh * (.55 + .07 * Math.sin(x * .011) + .03 * Math.sin(x * .037))); g.lineTo(w, hh); g.lineTo(0, hh); g.fill(); g.fillStyle = '#6a4a4a'; g.beginPath(); g.moveTo(0, hh * .72); for (let x = 0; x <= w; x += 24) g.lineTo(x, hh * (.68 + .04 * Math.sin(x * .02 + 1))); g.lineTo(w, hh); g.lineTo(0, hh); g.fill(); const r = P3D.azar(9); for (let i = 0; i < 26; i++) { const x = r() * w, ww = 50 + r() * 80, y = hh * (.76 + r() * .1); g.fillStyle = ['#c0603a', '#a8503a', '#d9a46a'][i % 3]; g.fillRect(x, y, ww, hh - y); g.fillStyle = '#8a3a2a'; g.beginPath(); g.moveTo(x - 6, y); g.lineTo(x + ww / 2, y - 22); g.lineTo(x + ww + 6, y); g.fill(); g.fillStyle = 'rgba(255,214,140,.9)'; if (i % 2) g.fillRect(x + ww * .3, y + 14, 12, 14); } });
    const m = en(STC, new THREE.PlaneGeometry(6, 3.75), STD('#ffffff', { map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .9, roughness: 1 }), -4.3, 1.6, -.3, { s: false }); m.rotation.y = PI / 2; }
  /* techo y lámparas */
  en(STC, B(6.2, .05, 5.2), mt('#f4f2ea'), 0, 2.83, 0, { s: false }); for (const x of [-1.3, 1.3]) en(STC, B(1.2, .03, .3), STD('#ffffff', { emissive: '#fff6e8', emissiveIntensity: 1.4 }), x, 2.8, -.2, { s: false });
  luz(STC, '#fff2e0', 2.2, 7, -1.3, 2.6, .2); luz(STC, '#fff2e0', 2.2, 7, 1.3, 2.6, .2);
  /* mesa de examen de acero (−0,7; −0,4) */
  const MX = [-.7, -.4]; en(STC, B(1.3, .05, .66), ACE, MX[0], .82, MX[1]); en(STC, Cy(.08, .1, .76, 16), ACE, MX[0], .4, MX[1]); en(STC, Cy(.3, .32, .04, 24), ACE, MX[0], .02, MX[1]); en(STC, B(1.3, .02, .66), mt('#7ec8b6', { roughness: .5 }), MX[0], .855, MX[1]);
  /* mostrador de Julián (1,8; −0,9): Julián detrás, el monitor de espaldas a la cámara */
  const MO = [1.8, -.9]; en(STC, B(1.7, .06, .62), MAD, MO[0], .98, MO[1]); en(STC, B(1.66, .95, .5), mt('#e9f4ef', { roughness: .7 }), MO[0], .475, MO[1] + .04); en(STC, B(1.7, .08, .02), mt('#138a86'), MO[0], .7, MO[1] + .3);
  { const g = new THREE.Group(); STC.add(g); g.position.set(MO[0] + .25, 1.01, MO[1] - .12); en(g, B(.5, .3, .025), NEG, 0, .3, 0); en(g, B(.46, .26, .005), STD('#bfe8e0', { emissive: '#9fe0d6', emissiveIntensity: .5 }), 0, .3, -.015, { s: false }); en(g, Cy(.02, .02, .14, 8), NEG, 0, .08, .03); en(g, B(.18, .015, .12), NEG, 0, .008, .03); g.rotation.y = PI; en(STC, B(.42, .015, .14), mt('#e4e8ea'), MO[0] + .25, 1.02, MO[1] + .14); }
  const CALC = new THREE.Group(); STC.add(CALC); CALC.position.set(MO[0] - .42, 1.01, MO[1] + .1); en(CALC, B(.09, .015, .14), mt('#2a3440'), 0, 0, 0); en(CALC, B(.07, .004, .03), STD('#cfe8b8', { emissive: '#b8e0a0', emissiveIntensity: .4 }), 0, .009, -.045, { s: false }); for (let i = 0; i < 12; i++) en(CALC, B(.016, .006, .016), mt('#e8ecef'), -.024 + (i % 3) * .024, .009, -.01 + Math.floor(i / 3) * .022, { s: false }); CALC.rotation.y = .2;
  /* nevera de vacunas en el fondo (0,2; −2,2), puerta de vidrio que se abre */
  const NV = [.2, -2.18], NVG = new THREE.Group(); STC.add(NVG); NVG.position.set(NV[0], 0, NV[1]);
  en(NVG, B(.74, 1.8, .06), mt('#9fb4c0', { roughness: .5 }), 0, .9, -.27); for (const x of [-.35, .35]) en(NVG, B(.04, 1.8, .6), BLA, x, .9, 0); en(NVG, B(.74, .1, .6), BLA, 0, 1.75, 0); en(NVG, B(.74, .2, .6), mt('#e8ece8'), 0, .1, 0); for (const y of [.62, .92, 1.22]) en(NVG, B(.66, .015, .5), mt('#dfe8ec', { roughness: .3 }), 0, y, 0);
  en(NVG, B(.66, .02, .02), STD('#ffffff', { emissive: '#e8f4ff', emissiveIntensity: .5 }), 0, 1.68, .2, { s: false }); luz(NVG, '#e8f4ff', .35, 1.6, 0, 1.5, .1);
  const PUE = new THREE.Group(); NVG.add(PUE); PUE.position.set(-.37, 0, .31); en(PUE, B(.74, 1.55, .02), STD('#d8eef6', { roughness: .05, metalness: .1, transparent: true, opacity: .22, depthWrite: false }), .37, .95, 0, { s: false }); for (const [x, y, w, hh] of [[.37, .17, .74, .04], [.37, 1.72, .74, .04], [.01, .95, .03, 1.55], [.73, .95, .03, 1.55]]) en(PUE, B(w, hh, .03), BLA, x, y, 0); en(PUE, B(.02, .3, .03), ACE, .66, 1.0, .03);
  cartel(STC, .9, .22, NV[0], 1.98, -2.47, letra('VACUNAS', '#138a86', '#fffaf0'), '#0c5f5d', .25, 512);
  /* frascos: VID (vidrio) y TAP (tapa de color por instancia) */
  const VID = pool(Cy(.017, .017, .065, 12), STD('#eef6fa', { roughness: .05, transparent: true, opacity: .55, depthWrite: false }), 60), TAP = pool(Cy(.024, .024, .028, 12), mt('#ffffff', { roughness: .4 }), 60); POOLS.push(VID, TAP); VID.m.castShadow = false;
  const frasco = (x, y, z, c, ry = 0, rx = 0) => { const q = new THREE.Euler(rx, ry, 0), d = V3(0, .0435, 0).applyEuler(q); VID.pon(x, y + .0325 * Math.cos(rx), z, 1, [rx, ry, 0]); TAP.pon(x + d.x, y + .0325 * Math.cos(rx) + d.y, z + d.z, 1, [rx, ry, 0], c); };
  /* la estantería de la nevera: fila de rabia (arriba), moquillo y parvovirus; hoy faltan 3 de rabia y 3 de parvovirus */
  const nevera = modo => [[1.228, CR, 3], [.928, CM, 0], [.628, CP, 3]].forEach(([y, c, falta]) => { const man = modo === 'manana'; for (let i = 0; i < 8; i++) { if (!man && i >= 8 - falta) continue; frasco(OC + NV[0] - .24 + i * .068, y, NV[1] - .05 + (i % 2) * .03, man ? CM : c); } });
  /* afiche, reloj de pared, repisa con bultos de concentrado, caneca de riesgo biológico, plantas */
  cartel(STC, .7, .9, -2.0, 1.75, -2.47, (g, w, hh) => { g.fillStyle = '#fffaf0'; g.fillRect(0, 0, w, hh); g.fillStyle = '#c8102e'; g.fillRect(0, 0, w, hh * .2); TXT(g, 'CUIDA A TU MASCOTA', w / 2, hh * .1, hh * .085, '#fffaf0', w * .9); g.fillStyle = '#f7c6c6'; g.beginPath(); g.moveTo(w / 2, hh * .82); g.bezierCurveTo(w * .1, hh * .55, w * .25, hh * .25, w / 2, hh * .42); g.bezierCurveTo(w * .75, hh * .25, w * .9, hh * .55, w / 2, hh * .82); g.fill(); huella(g, w / 2, hh * .55, hh * .22, '#c8102e'); }, '#c8102e', .15, 512);
  const REL = relojC(STC, -.95, 2.15, -2.47, .22, '#138a86');
  en(STC, B(1.2, .04, .3), MAD, 2.3, 1.55, -2.35); for (let i = 0; i < 3; i++) en(STC, B(.26, .36, .14), mt(['#e8741a', '#2f8a4a', '#c8102e'][i]), 1.88 + i * .4, 1.75, -2.33);
  en(STC, Cy(.16, .14, .42, 18), mt('#c8102e', { roughness: .4 }), 2.6, .21, .9); en(STC, Cy(.165, .165, .04, 18), mt('#f2f2f2'), 2.6, .44, .9);
  { const pl = (x, z) => { en(STC, Cy(.15, .12, .32, 14), mt('#d27a4a'), x, .16, z); for (let k = 0; k < 7; k++) { const h = en(STC, new THREE.SphereGeometry(.12, 10, 8), mt(k % 2 ? '#3f8a4a' : '#5aa45a', { roughness: .8 }), x + .1 * Math.cos(k * 1.7), .45 + .08 * (k % 3), z + .1 * Math.sin(k * 1.7)); h.scale.set(1, 1.5, .6); h.rotation.y = k; } }; pl(-2.6, -2.1); pl(2.65, 2.1); }
  /* puerta de la recepción (frente) */
  en(STC, B(1.0, 2.1, .06), mt('#0f5f66', { roughness: .5 }), 1.6, 1.05, 2.47); en(STC, B(.12, .03, .04), ACE, 1.2, 1.05, 2.42);
  /* utilería: el registro (papel), el pedido, el bolígrafo, la bandeja con frascos usados, el premio para Rocco */
  const tPed = (moq) => lz(256, 340, (g, w, hh) => { g.fillStyle = '#fffdf6'; g.fillRect(0, 0, w, hh); g.fillStyle = '#138a86'; g.fillRect(0, 0, w, 44); g.fillStyle = '#fffaf0'; g.font = '700 26px Poppins'; g.textAlign = 'center'; g.fillText('PEDIDO', w / 2, 31); [[CR, !moq], [CM, moq], [CP, !moq]].forEach(([c, on], i) => { const y = 84 + i * 82; g.fillStyle = c; g.fillRect(24, y, 38, 46); g.fillStyle = '#fff'; g.fillRect(31, y + 14, 24, 28); g.strokeStyle = '#9aa8b0'; g.lineWidth = 3; g.strokeRect(78, y + 8, 30, 30); if (on) { g.strokeStyle = '#c8102e'; g.lineWidth = 7; g.beginPath(); g.moveTo(82, y + 22); g.lineTo(92, y + 34); g.lineTo(112, y + 4); g.stroke(); } g.fillStyle = '#cfd6da'; g.fillRect(124, y + 18, 100, 8); }); g.fillStyle = '#cfd6da'; for (let i = 0; i < 3; i++) g.fillRect(24, 330 - 24 - i * 18, 200 - i * 40, 6); });
  const MPJ = STD('#ffffff', { map: tPed(true), roughness: .8, side: THREE.DoubleSide }), MPM = STD('#ffffff', { map: tPed(false), roughness: .8, side: THREE.DoubleSide });
  const PEDJ = sue(g => { en(g, new THREE.PlaneGeometry(.21, .28), MPJ, 0, 0, 0, { s: false }).rotation.x = -PI / 2; }), PEDM = sue(g => { en(g, new THREE.PlaneGeometry(.21, .28), MPM, 0, 0, 0, { s: false }).rotation.x = -PI / 2; });
  const TAB = sue(g => { en(g, B(.26, .012, .34), mt('#7a5a3a'), 0, 0, 0); en(g, new THREE.PlaneGeometry(.21, .28), MPJ, 0, .008, .01, { s: false }).rotation.x = -PI / 2; en(g, B(.08, .02, .03), ACE, 0, .012, -.15); });
  const BOL = sue(g => { en(g, Cy(.005, .005, .14, 6), mt('#2f6fb8'), 0, 0, 0); });
  const BAN = sue(g => { en(g, B(.34, .02, .22), ACE, 0, 0, 0); for (const [x, z, w, d] of [[0, .11, .34, .01], [0, -.11, .34, .01], [.17, 0, .01, .22], [-.17, 0, .01, .22]]) en(g, B(w, .03, d), ACE, x, .02, z); });
  const PRE = sue(g => { const m = en(g, new THREE.TorusGeometry(.018, .009, 8, 14, PI * 1.4), mt('#b07a3a'), 0, 0, 0); m.rotation.z = .6; });
  /* Rocco: perro de pelaje café con hocico oscuro (el de la ilustración) */
  const RO = P3D.ani.perro({ color: '#c98a4a', claro: '#f2dcb8', oscuro: '#3a2414' }); sc.add(RO.raiz); RO.raiz.scale.setScalar(1.15);

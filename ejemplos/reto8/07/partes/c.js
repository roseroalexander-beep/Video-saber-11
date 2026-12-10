  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    el: { cuerpo: 'h', piel: 'clara', pelo: '#d8d4cc', peinado: 'corto', barba: 'pelo', semilla: 61, ropa: { sup: { tipo: 'camisa', color: '#2f4a6e', cuello: 'camisa', manga: 'larga' }, inf: { tipo: 'pantalon', color: '#2a2a30' }, pies: { tipo: 'zapato', color: '#1a1a1a' }, cabeza: { tipo: 'gorra', color: '#1f2a44' } } },
    ga: { cuerpo: 'h', piel: 'media', pelo: 'castano', peinado: 'rizado', semilla: 72, ropa: { sup: { tipo: 'buzo', color: '#e8862a', cuello: 'capota' }, inf: { tipo: 'jean', color: '#3d5a8a' }, pies: { tipo: 'tenis', color: '#f2f2f2' }, extra: { mochila: '#2a5a8a' } } },
    ol: { cuerpo: 'm', piel: 'clara', pelo: '#d6d2ca', peinado: 'mono', gafas: true, aretes: true, semilla: 81, ropa: { sup: { tipo: 'blusa', color: '#5a8ab8' }, inf: { tipo: 'falda', color: '#6a3a4a' }, pies: { tipo: 'zapato', color: '#3a2a22' } } } }, P), { el: ELE, ga: GA, ol: OL } = R; ACT.push(ELE, GA, OL);
  const vW = P3D.medirVelocidad(ELE, 'walk'), vR = P3D.medirVelocidad(ELE, 'run');
  ELE.tramos = [['idle', -2, tTel, .1], ['run', tTel, 92.1, .2, 3.2 / vR], ['idle', 92.1, 108.4, .25], ['agree', 108.4, 110.2, .25], ['idle', 110.2, 999, .25]];
  GA.tramos = [['idle', -2, tG3 + .5, .1], ['agree', tG3 + .5, tG3 + 2.2, .2], ['idle', tG3 + 2.2, 999, .25]];
  OL.tramos = [['walk', -2, 82.5, .1, 1.1 / vW], ['idle', 82.5, 93.0, .25], ['walk', 93.0, 96.5, .25, 1.4 / vW], ['run', 96.5, 101.6, .25, 1.6], ['idle', 101.6, 105.4, .3], ['walk', 105.4, 106.6, .25, .9 / vW], ['idle', 106.6, 999, .25]];
  ELE.gestos = [[-2, tCam, 'preocupacion'], [tCam, tVia, 'concentracion'], [tGas, tPreg, 'concentracion'], [tB, tC, 'preocupacion'], [tPero, tCor, 'sorpresa'], [tCor, tSub, 'concentracion'], [tSub, 104.0, 'alegria'], [104.0, 105.4, 'sorpresa'], [105.4, 999, 'alegria']];
  GA.gestos = [[-2, tG1, 'concentracion'], [tG1, tPreg, 'alegria'], [tA, tB, 'alegria'], [tS2, tCer, 'alegria'], [tPero, tMit, 'alegria'], [tMit, tOlg, 'preocupacion'], [tOlg, 97.0, 'sorpresa'], [tSub, 103.6, 'alegria'], [103.6, 105.5, 'neutro'], [105.5, 999, 'preocupacion']];
  OL.gestos = [[-2, 999, 'alegria']];
  GA.habla = [[tG1 + .2, tG1 + 3.0], [tG2, tG2 + 2.0], [tG3 + .2, tG3 + 2.8]]; ELE.habla = [[tCor + .1, tCor + 2.6]]; OL.habla = [[94.6, 95.6], [105.0, 106.0]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head');
  const seg = (m, a, b) => { const d = b.clone().sub(a); m.visible = true; m.scale.y = d.length(); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  const enVia = s => B0.clone().addScaledVector(DV, s), POL = V3(52.4, 38.3, 0), S0 = 2, ST = 60.5;
  /* ---------------------------- V · el cerro ---------------------------- */
  ESCENA.V = t => { [AUR, LIBG, CELG, CAB, VERT, VIAL, CORT, ...BOL].forEach(o => { o.visible = false; });
    /* gente que sube a pie por la escalera (hasta que el ascensor funciona) */
    for (let i = 0; i < 12; i++) { const x = ((t * .5 + 4.3 * i + 7 * hash(i)) % 50) - .6, y = Math.max(.1, .75 * x) + .1; SUB.pon(x, y, 3.0 + .35 * Math.sin(i * 2.1), PI / 2, .95 + .1 * hash(i * 3), { m: 'camina', f: t * 5.5 + i * 2 }, ['#c8443c', '#2f5f9a', '#e8b04a', '#f0ece2', '#3a3f4c', '#5a8a5a', '#b06a9a', '#2a8f86'][i % 8], ['#f0c8a4', '#c89a78', '#a87a58', '#7a5238'][i % 4]); }
    /* el carro: abajo hasta 100,6; sube; baja con doña Olga (114,5–124) */
    const sC = t < 100.6 ? S0 : t < 114.5 ? lp(S0, ST, sm(100.6, 103.2, t)) : lp(ST, S0, sm(114.5, 124, t)), pc = enVia(sC); CAR.position.copy(pc); CAR.updateMatrixWorld(true); const ab = U(103.3, 103.8, t) * (1 - U(110.3, 110.8, t)); PUE.forEach((p, i) => { p.position.z = (i ? .47 : -.47) + (i ? 1 : -1) * .5 * ab; p.visible = ab < .6; });
    if (t > tSub - .3) seg(CAB, CAR.localToWorld(V3(1.4, 2.0, 0)), POL);
    /* la vibración del camión que espera */
    CAM.position.y = .02 * Math.sin(t * 40); ROL[0].visible = t < 99.0; ROL[1].visible = t >= 99.0; ROL[0].position.set(-6.3, .5, -6.0); ROL[1].position.set(-6.4, .9, -6.0);
    /* Eleuterio */
    const enCar = t >= tSub - .1 && t < 113.9, piso = pc.y + .12;
    let ex = -1.2, ez = 5.0, er = -.9, ey = 0; if (t < tCam) { ex = -2.4; ez = -.8; er = -2.27; ey = .2; } else if (enE(t, [tAlf, tGas])) { ex = -.9; ez = 4.6; er = 1.3; } else if (t >= tTel && t < tSub - .1) { const u = cl((t - tTel) / 1.4), q = u < .4 ? [lp(-1.2, .2, u / .4), lp(5.0, 3.6, u / .4)] : u < .75 ? [lp(.2, -.6, (u - .4) / .35), lp(3.6, 0, (u - .4) / .35)] : [lp(-.6, -1.6, (u - .75) / .25), lp(0, -2.55, (u - .75) / .25)]; ex = q[0]; ez = q[1]; er = u < .4 ? 2.4 : u < .75 ? PI + .2 : PI; ey = u > .55 ? .2 : 0; } if (enCar) { ex = pc.x - .3; ez = pc.z - .45; ey = piso; er = PI / 2; }
    pon(ELE, ex, ez, er, ey); ELE.pose(t);
    /* Gaspar */
    let gx = -2.4, gz = 5.0, gr = .9, gy = 0; if (enCar) { gx = pc.x + .5; gz = pc.z + .3; gy = piso; gr = PI / 2; } if (t >= 113.9) { gx = 52.0; gz = 2.4; gy = 36.95; gr = -2.3; }
    pon(GA, gx, gz, gr, gy); GA.pose(t);
    /* doña Olga: llega a la escalera (76,6–82,5), sube saludando (93–96,5), corre (96,5–101,6) y espera arriba */
    let ox = -2.6, oz = 4.6, or = 1.2, oy = 0, vis = t >= 76.6; if (t < 82.5) { const u = sm(76.6, 82.5, t); ox = lp(-9, -1.0, u); oz = lp(8, 3.4, u); or = 2.1; } else if (t < 93.0) { ox = -1.0; oz = 3.4; or = PI / 2; } else if (t < 101.6) { const u = t < 96.5 ? lp(0, .1, sm(93.0, 96.5, t)) : lp(.1, 1, sm(96.5, 101.6, t)); ox = lp(-1.0, 48.2, u); oz = 3.2; or = PI / 2; oy = Math.max(.05, .75 * ox + .12); } else if (t < 105.4) { ox = 50.9; oz = -1.3; oy = 36.95; or = -1.2; } else if (t < 113.9) { const u = sm(105.4, 106.6, t); ox = lp(50.9, pc.x + .9, u); oz = lp(-1.3, pc.z - .2, u); oy = lp(36.95, piso, u); or = -PI / 2 - .4; } else { ox = pc.x + .9; oz = pc.z - .2; oy = piso; or = PI / 2; }
    OL.raiz.visible = vis; if (vis) { pon(OL, ox, oz, or, oy); OL.pose(t); }
    const fG = fr(GA), rG = de(GA), cG = cb(GA), s2G = sp2(GA), fE = fr(ELE), rE = de(ELE), cE = cb(ELE), s2E = sp2(ELE), fO = fr(OL), rO = de(OL), s2O = sp2(OL);
    /* Gaspar: libreta y celular; el puño arriba; las manos al aire */
    if (t < tPreg + 4 || enE(t, [tA, tB])) { LIBG.visible = true; const l = s2G.clone().addScaledVector(fG, .28).addScaledVector(rG, -.1).add(V3(0, -.08, 0)); LIBG.position.copy(l); LIBG.lookAt(cG); man(GA, 'I', l.clone().addScaledVector(rG, -.06), 1, 'agarre'); CELG.visible = true; const c = s2G.clone().addScaledVector(fG, .3).addScaledVector(rG, .12).add(V3(0, -.02 + (enE(t, [tG2, tG3 + .5]) ? .1 : 0), 0)); CELG.position.copy(c); CELG.lookAt(cG); man(GA, 'D', c.clone().add(V3(0, -.03, 0)), 1, 'agarre'); }
    if (enE(t, [tG3 + .5, tG3 + 2.2])) man(GA, 'D', cG.clone().addScaledVector(rG, .25).add(V3(0, .25, 0)), pico(t, tG3 + .5, 1.7), 'puno');
    if (enE(t, [tMit, tOlg])) for (const s of [1, -1]) man(GA, s > 0 ? 'D' : 'I', cG.clone().addScaledVector(rG, s * .12).addScaledVector(fG, .08).add(V3(0, .05, 0)), pico(t, tMit, 4.2) > .25 ? 1 : pico(t, tMit, 4.2) * 4, 'abierta');
    /* Eleuterio: señala la vía, el reloj, el teléfono */
    if (enE(t, [tAlf + .3, tGas])) man(ELE, 'D', s2E.clone().addScaledVector(fE, .35).addScaledVector(rE, .15).add(V3(0, .45, 0)), pico(t, tAlf + .3, 4.0) > .3 ? 1 : pico(t, tAlf + .3, 4.0) * 3, 'senalar');
    if (enE(t, [16.3, 18.6])) man(ELE, 'I', s2E.clone().addScaledVector(fE, .3).add(V3(0, .1, 0)), pico(t, 16.3, 2.3) > .3 ? 1 : pico(t, 16.3, 2.3) * 3, 'relajada');
    if (enE(t, [92.2, tSub - .2])) { AUR.visible = true; const o = cE.clone().addScaledVector(rE, .1).addScaledVector(fE, .04).add(V3(0, .02, 0)); AUR.position.copy(o); AUR.lookAt(o.clone().add(rE)); man(ELE, 'D', o.clone().add(V3(0, -.03, 0)), 1, 'agarre'); }
    /* doña Olga: las bolsas del mercado; saluda; acaricia la mejilla de Gaspar */
    if (vis) { const sal = enE(t, [94.3, 95.9]) ? pico(t, 94.3, 1.6) : 0, cari = enE(t, [107.0, 108.0]) ? pico(t, 107.0, 1.0) : 0; BOL.forEach((b, i) => { const s = i ? -1 : 1; b.visible = true; let h = s2O.clone().addScaledVector(rO, s * .3).add(V3(0, -.42, 0)); if (i === 0 && sal > 0) h = h.lerp(cb(OL).clone().addScaledVector(rO, .3).add(V3(0, .3, 0)), sal); if (i === 1 && cari > 0) h = h.lerp(cG.clone().addScaledVector(rG, .1), cari); man(OL, s > 0 ? 'D' : 'I', h, 1, 'agarre'); b.position.copy(mh(OL, s > 0 ? 'D' : 'I')).add(V3(0, -.05, 0)); b.rotation.set(0, or, 0); }); }
    /* miradas */
    let mG = cE, kG = .6; if (t < tPreg + 4) { mG = LIBG.position; kG = .7; } if (enE(t, [tOlg, 97.0])) { mG = cb(OL); kG = .8; } if (enE(t, [103.9, tResp])) { mG = P.cam.position; kG = U(103.9, 104.2, t); } if (enE(t, [tResp, 110.5])) { mG = cb(OL); kG = .8; } if (t >= 113.9) { mG = CAR.position; kG = .7; } P3D.mirarA(GA, mG, kG);
    let mE = cG, kE = .6; if (t < tCam) mE = TAM.getWorldPosition(V3()); if (enE(t, [tVia, tGas])) mE = V3(20, 15, 0); if (enE(t, [tOlg, tCor])) { mE = cb(OL); kE = .8; } if (enE(t, [92.2, tSub - .2]) && !enE(t, [tOlg, tCor])) mE = TELF.getWorldPosition(V3()); P3D.mirarA(ELE, mE, kE);
    if (vis) P3D.mirarA(OL, enE(t, [94.0, 96.4]) ? cG : enE(t, [101.6, 105.4]) ? CAR.position.clone().add(V3(0, 1.5, 0)) : t >= 106.6 ? cG : fO.clone().multiplyScalar(5).add(cb(OL)), .7);
    /* turno: la altura de 36 m, la vía de 60 m y los 21,6 m pedidos */
    if (enE(t, [tCer - .2, tPero])) { VERT.visible = VIAL.visible = CORT.visible = true; VERT.scale.y = U(83.0, 83.6, t) + .001; VERT.position.set(48, .35 + 18 * VERT.scale.y, -2.2); const m = enVia(30); VIAL.position.set(m.x, m.y, -2.2); VIAL.rotation.set(0, 0, ANG); VIAL.scale.x = U(83.7, 84.3, t) + .001; const c = enVia(10.8); CORT.position.set(c.x, c.y, -2.4); CORT.rotation.set(0, 0, ANG); CORT.scale.x = U(84.5, 85.1, t) + .001;
      EP(2, '36 m', 55, 18, -2.2, '#1e4fa8', K1(t, 83.3), 7.5); EP(3, '60 m', 20, 24.5, -2.2, '#9a7a10', K1(t, 84.0), 7.5); EP(4, '21,6 m', 13, 3.0, -2.4, '#c8102e', K1(t, 84.8), 7.5); }
  };
  /* ---------------------------- planos ---------------------------- */
  const pV = (a, pA, mA, f, pB_, mB, f2, o) => [a, 'V', 'tarde', pA, mA, f, pB_, mB, f2, Object.assign({ m: 6, z: mA[2], cara: .8 }, o)];
  PLANOS = [
    pV(4.2, [-1.6, 1.6, 6.6], [-2.4, 1.4, 5.0], 36, [-1.62, 1.6, 6.55], [-2.4, 1.4, 5.0], 35, { m: 4, z: 5, x: -2.4 }),
    pV(tVal, [60, 50, 40], [-10, 8, -5], 46, [56, 47, 37], [-10, 8, -5], 46, { m: 40, z: 0, x: 20 }),
    pV(tAsc, [9, 9, 13], [-1, 2, 0], 42, [8.6, 8.8, 12.5], [-1, 2, 0], 42, { m: 12, z: 2 }),
    pV(tEle, [-4.4, 1.85, 2.4], [-2.8, 1.3, -1.0], 46, [-4.38, 1.85, 2.36], [-2.8, 1.3, -1.0], 45, { m: 4, z: -1, x: -2.6 }),
    pV(tCam, [1.5, 2.8, -17.5], [-7.6, 1.6, -8.6], 46, [1.3, 2.8, -17.2], [-7.6, 1.6, -8.6], 45, { m: 8, z: -9, x: -7 }),
    pV(tVia, [5, 4, 6], [20, 15, 0], 44, [40, 34, 8], [52, 38, 0], 44, { m: 20, z: 0, x: 24 }),
    pV(tAlf, [-3.6, 1.8, 7.2], [3, 3.5, 1], 44, [-3.5, 1.8, 7.1], [3, 3.5, 1], 43, { m: 8, z: 4, x: -1 }),
    pV(tGas, [-1.8, 1.65, 7.6], [-1.8, 1.4, 5.0], 40, [-1.8, 1.65, 7.5], [-1.8, 1.4, 5.0], 39, { m: 4, z: 5, x: -1.8 }),
    pV(tG1, [-1.7, 1.65, 6.2], [-2.4, 1.6, 5.0], 32, [-1.71, 1.65, 6.18], [-2.4, 1.6, 5.0], 31, { m: 3, z: 5, x: -2.4 }),
    pV(tG2, [-1.9, 1.65, 6.2], [-1.2, 1.6, 5.0], 32, [-1.89, 1.65, 6.18], [-1.2, 1.6, 5.0], 31, { m: 3, z: 5, x: -1.2 }),
    pV(tG3, [-1.5, 1.7, 7.0], [-2.3, 1.5, 5.0], 38, [-1.52, 1.7, 6.95], [-2.3, 1.5, 5.0], 37, { m: 3, z: 5, x: -2.3 }),
    pV(tPreg, [11, 11, 15], [0, 2, 1], 40, [10.6, 10.8, 14.5], [0, 2, 1], 40, { m: 12, z: 1 }),
    pV(tA, [-1.7, 1.65, 6.2], [-2.4, 1.6, 5.0], 30, [-1.71, 1.65, 6.18], [-2.4, 1.6, 5.0], 29, { m: 3, z: 5, x: -2.4 }),
    pV(tB, [-1.9, 1.65, 6.2], [-1.2, 1.6, 5.0], 30, [-1.89, 1.65, 6.18], [-1.2, 1.6, 5.0], 29, { m: 3, z: 5, x: -1.2 }),
    pV(tC, [24, 16, -48], [24, 18, 0], 44, [24.5, 16, -47], [24, 18, 0], 44, { m: 30, z: 0, x: 24 }),
    pV(tD, [-1.0, 2.6, .8], [-3.6, .8, -1.8], 50, [-1.02, 2.6, .78], [-3.6, .8, -1.8], 49, { m: 4, z: -1.8, x: -3.6 }),
    pV(tS1, [-18.5, 2.8, -2.0], [-8.2, 1.5, -8.6], 44, [-18.3, 2.8, -2.2], [-8.2, 1.5, -8.6], 43, { m: 8, z: -8, x: -8 }),
    pV(tS2, [13, 13, 15], [6, 6, 3], 40, [12.6, 12.8, 14.6], [6, 6, 3], 40, { m: 12, z: 3, x: 6 }),
    pV(tEnt, [-3.0, 1.7, 10.5], [-4.5, 1.2, 6.0], 42, [-2.6, 1.7, 10.3], [-1.8, 1.2, 4.0], 42, { m: 6, z: 5, x: -4 }),
    pV(tCer, [24, 16, -80], [24, 18, 0], 42, [24, 16, -79], [24, 18, 0], 42, { m: 40, z: 0, x: 24 }),
    pV(tPero, [-1.7, 1.65, 6.2], [-2.4, 1.6, 5.0], 32, [-1.71, 1.65, 6.18], [-2.4, 1.6, 5.0], 31, { m: 3, z: 5, x: -2.4 }),
    pV(tMit, [-1.9, 1.65, 6.2], [-1.2, 1.6, 5.0], 32, [-1.89, 1.65, 6.18], [-1.2, 1.6, 5.0], 31, { m: 3, z: 5, x: -1.2 }),
    pV(tTel, [2.2, 2.2, 6.4], [-.4, 1.2, 2.0], 44, [2.1, 2.2, 6.2], [-1.0, 1.2, -.5], 44, { m: 8, z: 2, x: -.5 }),
    pV(tOlg, [1.6, 2.4, 8.2], [-.6, 1.6, 4.0], 44, [1.8, 2.6, 8.2], [.6, 2.0, 3.6], 44, { m: 6, z: 4, x: -.5 }),
    pV(tCor, [-.4, 1.65, -1.4], [-1.6, 1.55, -2.55], 36, [-.42, 1.65, -1.42], [-1.6, 1.55, -2.55], 35, { m: 3, z: -2.5, x: -1.6 }),
    pV(99.2, [18, 16, 20], [30, 23, 3], 40, [19, 17, 20], [34, 26, 3], 40, { m: 16, z: 3, x: 30 }),
    pV(tSub, [6, 7, 10], [1, 2, 0], 42, [7, 8.5, 10], [4, 4, 0], 42, { m: 10, z: 0, x: 2 }),
    pV(102.3, [45, 39.5, 9], [50.5, 37.8, 1.0], 42, [45.3, 39.5, 8.8], [50.5, 37.8, 1.0], 42, { m: 8, z: 1, x: 49 }),
    pV(103.9, [51.2, 38.3, 1.6], [48.9, 38.2, .15], 36, [51.2, 38.3, 1.58], [48.9, 38.2, .15], 35, { m: 3, z: .3, x: 49 }),
    pV(tResp, [51.8, 38.4, 3.6], [49.3, 37.8, .4], 40, [51.78, 38.4, 3.55], [49.3, 37.8, .4], 40, { m: 5, z: .5, x: 50 }),
    pV(tRc, [46.5, 38.9, 4.6], [48.8, 37.8, .3], 40, [46.55, 38.9, 4.55], [48.8, 37.8, .3], 40, { m: 5, z: .5, x: 48.5 }),
    pV(tOut, [58, 44, 20], [20, 15, -5], 46, [57, 43.5, 19], [16, 12, -5], 46, { m: 40, z: 0, x: 30 }),
    pV(120.5, [47.5, 38.8, 6.8], [52.0, 37.8, 2.4], 40, [47.3, 38.8, 6.7], [52.0, 37.8, 2.4], 40, { m: 6, z: 2.4, x: 51 }) ];
  fotoPortada = P.foto(() => { dibujar(104.3); dibujar(104.3); return 104.3; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

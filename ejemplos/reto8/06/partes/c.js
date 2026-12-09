  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ca: { cuerpo: 'm', piel: 'triguena', pelo: '#6a5a50', peinado: 'mono', gafas: true, aretes: true, semilla: 30, ropa: { sup: { tipo: 'blusa', color: '#7a2a5a' }, inf: { tipo: 'falda', color: '#1f1f2a' }, pies: { tipo: 'zapato', color: '#2a1e16' } } },
    fa: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', barba: 'pelo', semilla: 44, ropa: { sup: { tipo: 'camisa', color: '#c8a26a', cuello: 'camisa', manga: 'remangada' }, inf: { tipo: 'jean', color: '#2f4a6e' }, pies: { tipo: 'botas', color: '#5a3a22' }, extra: { correa: true } } } }, P), { ca: CA, fa: FA } = R; ACT.push(CA, FA);
  const vW = P3D.medirVelocidad(FA, 'walk');
  FA.tramos = [['idle', -2, 89.6, .1], ['walk', 89.6, 90.6, .25, 1.3 / vW], ['idle', 90.6, 102.5, .25], ['walk', 102.5, 103.4, .25, 2.4 / vW], ['idle', 103.4, 113.0, .25], ['walk', 113.0, 114.0, .25, 1.4 / vW], ['idle', 114.0, 127.8, .25], ['agree', 127.8, 129.6, .25], ['idle', 129.6, 999, .25]];
  CA.tramos = [['idle', -2, 108.0, .1], ['agree', 108.0, 109.4, .25], ['idle', 109.4, 127.6, .25], ['headShake', 127.6, 129.2, .25], ['idle', 129.2, 999, .25]];
  FA.gestos = [[-2, tAfi, 'concentracion'], [tAfi, tPreg, 'alegria'], [tA, tB, 'alegria'], [tPero, tNar, 'alegria'], [tNar, 98.6, 'concentracion'], [98.6, tSil, 'sorpresa'], [tSil, tCej, 'neutro'], [tAju, tQui, 'concentracion'], [tQui, 124.0, 'alegria'], [124.0, 127.4, 'neutro'], [127.4, 999, 'alegria']];
  CA.gestos = [[-2, tCar, 'neutro'], [tCar, tNad, 'concentracion'], [tNad, tTij, 'preocupacion'], [tB, tC, 'concentracion'], [tS2, tS3, 'preocupacion'], [98.6, tCej, 'sorpresa'], [tCej, tAju, 'concentracion'], [tQui, 999, 'alegria']];
  CA.habla = [[tCar + .4, tCar + 2.2]]; FA.habla = [[tAfi + .9, tAfi + 3.2]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head'), ven = (L, t) => Math.max(0, ...L.map(([a, b]) => U(a - .3, a, t) * (1 - U(b, b + .35, t))));
  const SITIOS = []; for (let k = 0; k < 5; k++) for (let i = 0; i < 12; i++) SITIOS.push([-5.2 + i * .95 + (k % 2) * .45 + .2 * Math.sin(i * 3 + k), 4.2 + k * .95 + .2 * Math.cos(i * 5), i + k * 12]);
  const CAMIS = ['#c8443c', '#2f5f9a', '#e8b04a', '#f0ece2', '#3a3f4c', '#5a8a5a', '#b06a9a', '#d8622f', '#2a8f86'], PIEL = ['#f0c8a4', '#c89a78', '#a87a58', '#7a5238'];
  const HAT = V3(1.62, 0, .9), QH = new THREE.Quaternion(), sobreCabeza = (per, alto) => { const b = per.huesos.Head; b.updateWorldMatrix(true, false); b.getWorldQuaternion(QH); const up = V3(0, 1, 0).applyQuaternion(QH); return V3().setFromMatrixPosition(b.matrixWorld).addScaledVector(up, alto); };
  /* ---------------------------- P · la plaza ---------------------------- */
  ESCENA.P = t => { [TRA, NIV, CAN, SOMF, LIBR, REF, ARC].forEach(o => { o.visible = false; }); SOMF.visible = true;
    /* el cielo se oscurece; los bombillos se encienden en orden (8,9–10,3) */
    BOM.forEach((p, i) => { const on = t > 8.9 + 1.4 * hash(i * 5) + (i % 23) * .02; (on ? BON : BOF).pon(p[0], p[1], p[2], 1); }); const kl = U(8.9, 10.4, t); LZS.forEach((l, i) => { l.intensity = (i < 2 ? 28 : i === 2 ? 18 : 10) * kl + (i === 3 ? 8 * U(107.2, 109, t) : 0); });
    /* el público frente a la tarima */
    const fe = enE(t, [107.4, 112.5], [127.6, 131]) ? 1 : 0; SITIOS.forEach(([x, z, i]) => { const f = fe && hash(i * 7) < .85 ? 'festeja' : (hash(i * 3) < .25 ? 'mano' : 'quieto'); PUB.pon(x, 0, z, PI + (hash(i) - .5) * .4, .92 + .14 * hash(i * 5), { m: f, f: hash(i * 11) * 6 + t * (f === 'festeja' ? 1 : .25) }, CAMIS[i % 9], PIEL[i % 4]); });
    /* la tarima: inclinada 4° hasta que Fáber ajusta la pata 1 (103,6–106,3) */
    const kA = U(103.6, 106.3, t), G = tarima(kA); TAR.updateMatrixWorld(true);
    /* el telón sube (107,2–109) */
    const kt = U(107.2, 109.0, t); TEL.scale.y = 1 - .92 * kt; TEL.position.y = 4.45;
    /* naranjas: canasta en la tarima; una rueda sola (93,3–97,6), cae (97,6–98,5) en el sombrero */
    const sobre = (u, z = .45) => TAR.localToWorld(V3(lp(-1.25, 1.25, u), .1 + .045, z)); CAN.visible = true; CAN.position.copy(TAR.localToWorld(V3(-.85, .1, -.35))); CAN.rotation.set(0, 0, -G.inc);
    for (let i = 0; i < 3; i++) { const p = TAR.localToWorld(V3(-.85 + (i - 1) * .06, .19 + (i === 1 ? .05 : 0), -.35 + (i === 2 ? .05 : 0))); NAR.pon(p.x, p.y, p.z, 1); }
    let pn; if (t < 93.3) pn = sobre(.12); else if (t < 97.6) { const u = (t - 93.3) / 4.3; pn = sobre(.12 + .88 * u * u); } else if (t < 98.5) { const u = (t - 97.6) / .9, a = sobre(1.0), b = HAT.clone().add(V3(0, .1, 0)); pn = a.clone().lerp(b, u); pn.y = lp(a.y, b.y, u * u) + .25 * u * (1 - u); } else pn = HAT.clone().add(V3(0, .1 + .03 * Math.max(0, Math.sin((t - 98.5) * 14)) * Math.exp(-(t - 98.5) * 4), 0));
    if (t > 116.4) pn = null; if (pn) NAR.pon(pn.x, pn.y, pn.z, 1, [0, 0, t > 93.3 && t < 97.6 ? -(t - 93.3) * (t - 93.3) * 4 : 0]);
    /* Carlota */
    let cx = 2.2, cz = 2.0, cr = -2.08; if (t < tNad) cr = PI * .15; if (t >= tNad && t < tPreg) cr = -2.2; if (t >= tPero && t < tAju + .3) { cx = 3.0; cz = -.2; cr = -1.65; } if (t >= tCej && t < tAju + .3) cr = .08; if (t >= tAju + .3) { cx = 2.5; cz = 1.0; cr = -1.9; } pon(CA, cx, cz, cr); CA.pose(t);
    /* Fáber: posiciones según el momento */
    let fx = -.6, fz = 1.8, fry = 1.5, ag = 0; if (t < tCae) { fx = -1.25; fz = 1.5; fry = 2.3; ag = .55; } else if (enE(t, [tFab, tArr])) { fx = -1.45; fz = 1.6; fry = 2.6; } else if (enE(t, [tArr, tAba])) { fx = -1.55; fz = 1.45; fry = 2.9; } else if (enE(t, [tAba, tCru])) { fx = -1.3; fz = 1.55; fry = 2.7; ag = .6; } else if (enE(t, [tCru, tAfi])) { fx = -.25; fz = 1.6; fry = PI; ag = .35; }
    else if (t >= tPero && t < tAju) { const u = sm(89.6, 90.6, t), w = sm(91.4, 91.9, t); fx = lp(lp(-.6, 1.3, u), .75, w); fz = lp(lp(1.8, 1.5, u), 1.8, w); fry = t < 89.6 ? 1.5 : t < 90.6 ? 1.8 : t < 91.4 ? 2.6 : lp(2.6, 1.35, U(91.4, 92.0, t)); if (enE(t, [90.6, 91.45])) ag = .7 * pico(t, 90.6, .85); }
    else if (t >= tAju && t < tQui) { const u = sm(102.5, 103.4, t); fx = lp(.75, -1.15, u); fz = lp(1.8, 1.45, u); fry = t < 103.4 ? -1.6 : 2.6; if (t > 103.4) ag = .7 * U(103.4, 103.7, t) * (1 - U(106.3, 106.8, t)); }
    else if (t >= tQui && t < 113.0) { fx = -1.15; fz = 1.45; fry = 2.9; } else if (t >= 113.0) { const u = sm(113.0, 114.0, t); fx = lp(-1.15, 1.3, u); fz = lp(1.45, 1.5, u); fry = t < 114.0 ? 1.6 : t < 117.0 ? 2.4 : .35; if (enE(t, [116.0, 117.0])) ag = .75 * pico(t, 116.0, 1.0); }
    pon(FA, fx, fz, fry); FA.pose(t); if (ag > 0) P3D.agachar(FA, 1, ag * .5, ag * .6);
    const fF = fr(FA), rF = de(FA), cF = cb(FA), s2F = sp2(FA), fC = fr(CA), rC = de(CA), cC = cb(CA), s2C = sp2(CA);
    /* medir con el transportador */
    const mide = enE(t, [4.2, tCae]) ? V3(G.F1[0] + .15, .14, .96) : enE(t, [tFab, tArr]) ? sp2(FA).addScaledVector(fr(FA), .34).add(V3(0, .08, 0)) : enE(t, [tArr, tAba]) ? V3(G.T2[0] + .2, G.T2[1] - .14, .96) : enE(t, [tAba, tCru]) ? V3(G.F1[0] + .15, .14, .96) : enE(t, [tCru, tAfi]) ? V3(XC[0], XC[1], .97) : null;
    if (mide) { TRA.visible = true; TRA.position.copy(mide); TRA.rotation.set(0, 0, 0); man(FA, 'D', mide.clone().add(V3(.04, -.05, .03)), 1, 'agarre'); man(FA, 'I', mide.clone().add(V3(-.1, .0, .04)), 1, 'abierta'); P3D.mirarA(FA, mide, 1); }
    /* Fáber: pulgar arriba; brazos cruzados; ajustar la pata 1; recoger el sombrero */
    if (enE(t, [tAfi + .6, tPreg])) man(FA, 'D', s2F.clone().addScaledVector(fF, .3).addScaledVector(rF, .15).add(V3(0, .28, 0)), pico(t, tAfi + .6, 3.6) > .3 ? 1 : pico(t, tAfi + .6, 3.6) * 3, 'pulgar');
    const cruz = enE(t, [91.9, tAju]) ? U(91.9, 92.3, t) : 0; if (cruz > 0) { man(FA, 'D', s2F.clone().addScaledVector(fF, .2).addScaledVector(rF, -.14).add(V3(0, -.1, 0)), cruz, 'relajada'); man(FA, 'I', s2F.clone().addScaledVector(fF, .23).addScaledVector(rF, .14).add(V3(0, -.07, 0)), cruz, 'relajada'); }
    if (enE(t, [103.5, 106.5])) { const p = V3(G.F1[0] + .05, .18, .97); man(FA, 'D', p.clone().add(V3(.08 * Math.sin(t * 3), 0, 0)), 1, 'abierta'); man(FA, 'I', p.clone().add(V3(-.12, .1, 0)), 1, 'abierta'); }
    /* el sombrero de Fáber: en la cabeza, al piso (90,6–91,4), de vuelta con la naranja adentro */
    const enCab = sobreCabeza(FA, .16), qCab = QH.clone(); let sp = enCab, srx = 0, sry = fry, enLa = t < 89.0 || t >= 123.6;
    if (t >= 89.0 && t < 91.4) { const u = sm(89.0, 89.8, t), v = sm(90.6, 91.35, t), mano = s2F.clone().addScaledVector(fF, .3).addScaledVector(rF, .12); sp = enCab.clone().lerp(mano, u).lerp(HAT, v); srx = PI * v; man(FA, 'D', sp.clone().add(V3(0, .04, 0)), Math.max(u, 1 - v) > .2 ? 1 : 0, 'agarre'); }
    else if (t >= 91.4 && t < 116.5) { sp = HAT; srx = PI; }
    else if (t >= 116.5 && t < 123.6) { const v = sm(116.5, 117.2, t), u = sm(123.0, 123.6, t), mano = s2F.clone().addScaledVector(fF, .3).addScaledVector(rF, .12); sp = HAT.clone().lerp(mano, v).lerp(enCab.clone().add(V3(0, .07, 0)), u); srx = PI * (1 - v); if (v > 0) man(FA, 'D', sp.clone().add(V3(0, .05, 0)), 1 - u * .8, 'agarre'); }
    else if (t >= 123.6) { const lv = pico(t, 126.4, 1.3); sp = enCab.clone().add(V3(0, .07 * (t < 126.9 ? 1 : 0), 0)).add(V3(0, .25 * lv, 0)).addScaledVector(fF, .12 * lv); srx = -.4 * lv; if (lv > 0) man(FA, 'D', sp.clone().add(V3(0, .05, 0)), lv, 'agarre'); }
    SOMF.position.copy(sp); if (enLa && t < 126.4 || (t >= 126.4 && pico(t, 126.4, 1.3) === 0)) SOMF.quaternion.copy(qCab); else SOMF.rotation.set(srx, sry, 0); if (t >= 98.5 && t < 116.4) { } if (t >= 116.4 && t < 126.9) { const o = SOMF.localToWorld(V3(0, .06, 0)); if (t < 123.6) NAR.pon(o.x, o.y, o.z, 1); }
    if (t >= 126.9 && t < 128.4) { const u = (t - 126.9) / 1.5, a = cF.clone().add(V3(0, .2, 0)), c = s2F.clone().addScaledVector(fF, .32).add(V3(0, .05, 0)); const q = a.clone().lerp(c, u); q.y += .35 * Math.sin(PI * u); NAR.pon(q.x, q.y, q.z, 1); if (u > .6) man(FA, 'I', q.clone().add(V3(0, -.04, 0)), U(.6, .8, u), 'agarre'); } else if (t >= 128.4) { const q = s2F.clone().addScaledVector(fF, .32).add(V3(0, .05, 0)); NAR.pon(q.x, q.y, q.z, 1); man(FA, 'I', q.clone().add(V3(0, -.04, 0)), 1, 'agarre'); }
    /* Carlota: aplaude, señala la tarima, mira el reloj, levanta la ceja */
    if (enE(t, [12.4, 13.6], [108.0, 109.6])) { const a = t < 50 ? 12.4 : 108.0, c = s2C.clone().addScaledVector(fC, .3).add(V3(0, .05, 0)), d = .06 + .06 * Math.abs(Math.sin((t - a) * 12)); man(CA, 'D', c.clone().addScaledVector(rC, d), 1, 'abierta'); man(CA, 'I', c.clone().addScaledVector(rC, -d), 1, 'abierta'); }
    if (enE(t, [13.8, 15.6], [70.4, 73.0])) { const w = s2C.clone().addScaledVector(fC, .3).add(V3(0, .08, 0)); man(CA, 'I', w, 1, 'relajada'); }
    if (enE(t, [16.6, 19.6])) man(CA, 'D', s2C.clone().addScaledVector(fC, .35).addScaledVector(rC, .1).add(V3(0, .25, 0)), pico(t, 16.6, 3.0) > .3 ? 1 : pico(t, 16.6, 3.0) * 3, 'senalar');
    if (enE(t, [tB, tC])) { man(CA, 'D', cC.clone().addScaledVector(fC, .12).add(V3(0, -.1, 0)), 1, 'puno'); man(CA, 'I', s2C.clone().addScaledVector(fC, .2).addScaledVector(rC, .05).add(V3(0, -.12, 0)), 1, 'relajada'); }
    if (!enE(t, [12.4, 13.6], [108.0, 109.6], [13.8, 15.6], [70.4, 73.0], [16.6, 19.6], [tB, tC])) { LIBR.visible = true; const l = s2C.clone().addScaledVector(fC, .25).addScaledVector(rC, -.12).add(V3(0, -.12, 0)); LIBR.position.copy(l); LIBR.lookAt(cC); man(CA, 'I', l.clone().addScaledVector(rC, -.05), 1, 'agarre'); }
    if (enE(t, [tCej, tAju + .3])) P3D.inclinar(CA, .1 * U(tCej, tCej + .2, t));
    /* miradas: una sola por persona */
    let mF = cC, kF = .6; if (mide) { mF = null; } else if (enE(t, [tNar, 99.6])) { mF = pn || HAT; kF = .9; } else if (enE(t, [99.6, tCej])) { mF = P.cam.position; kF = U(99.6, 99.9, t); } else if (enE(t, [103.4, 106.5])) { mF = V3(G.F1[0], .2, .95); kF = .9; } else if (enE(t, [107.2, 110.5])) { mF = V3(0, 3.5, -1); kF = .7; } else if (enE(t, [127.0, 128.6])) { mF = cF.clone().add(V3(0, .6, .2)); kF = .8; } if (mF) P3D.mirarA(FA, mF, kF);
    let mC = enE(t, [tCar, tNad]) ? V3(0, 1.6, 7) : enE(t, [tNad, tTij]) ? V3(0, 1.9, .5) : cF, kC = .6; if (enE(t, [tCej - .05, tAju + .3])) { mC = P.cam.position; kC = U(tCej - .05, tCej + .2, t); } if (enE(t, [tNar, 99.0])) mC = pn || HAT; if (enE(t, [107.2, 110.5])) mC = V3(0, 3.5, -1); P3D.mirarA(CA, mC, kC);
    /* turno: la tarima está inclinada 4° (nivel de burbuja, línea horizontal y arco) */
    if (enE(t, [tEsc - .2, tPero])) { NIV.visible = REF.visible = ARC.visible = true; NIV.position.copy(TAR.localToWorld(V3(.1, .1, .55))); NIV.rotation.set(0, 0, -G.inc); NIV.burb.position.x = -.04; REF.position.set(lp(G.T2[0], G.T1[0], .5), G.T2[1] + .1, 1.08); REF.scale.x = U(85.6, 86.2, t); ARC.position.set(G.T2[0], G.T2[1] + .1, 1.08); ARC.rotation.set(0, 0, -4 * D2R); ARC.scale.setScalar(4.2 * U(86.2, 86.7, t)); EP(0, 'inclinada 4°', .2, 2.65, 1.0, '#c8102e', K1(t, 86.4), .3); }
  };
  /* ---------------------------- planos ---------------------------- */
  const pP = (a, pA, mA, f, pB_, mB, f2, o) => [a, 'P', 'plaza', pA, mA, f, pB_, mB, f2, Object.assign({ m: 6, z: mA[2], cara: .8 }, o)];
  PLANOS = [
    pP(4.2, [-.1, 1.0, 3.0], [-.9, .5, 1.0], 44, [-.15, 1.0, 2.9], [-.9, .5, 1.0], 43, { m: 4, z: 1, x: -.9 }),
    pP(tCae, [9, 4.5, 13], [-1, 2, -6], 46, [8.2, 4.2, 12], [-1, 2, -6], 46, { m: 20, z: 0 }),
    pP(tBom, [6, 2.2, 9], [-2, 3.8, -4], 46, [5.6, 2.2, 8.6], [-2, 3.8, -4], 46, { m: 14, z: 2 }),
    pP(tCar, [2.6, 1.6, 4.2], [2.2, 1.45, 2.0], 36, [2.6, 1.6, 4.0], [2.2, 1.45, 2.0], 35, { m: 4, z: 2, x: 2.2 }),
    pP(tNad, [4.0, 1.7, 3.0], [.5, 1.5, .5], 42, [3.9, 1.7, 2.9], [.5, 1.5, .5], 42, { m: 6, z: 1 }),
    pP(tTij, [.2, 1.1, 3.4], [0, 1.0, .9], 44, [-.2, 1.1, 3.3], [0, 1.0, .9], 43, { m: 6, z: .9 }),
    pP(tFab, [-2.6, 1.5, .3], [-1.3, 1.1, 1.3], 40, [-2.58, 1.5, .32], [-1.3, 1.1, 1.3], 39, { m: 5, z: 1.4, x: -1.3 }),
    pP(tArr, [-2.4, 2.0, .0], [-1.3, 1.9, .9], 38, [-2.38, 2.0, .02], [-1.3, 1.9, .9], 37, { m: 4, z: 1, x: -1.3 }),
    pP(tAba, [-.2, .55, 2.0], [-.85, .3, .95], 38, [-.22, .55, 1.98], [-.85, .3, .95], 37, { m: 3, z: 1, x: -.9 }),
    pP(tCru, [.9, .95, 2.2], [0, .72, .9], 38, [.88, .95, 2.18], [0, .72, .9], 37, { m: 3, z: .9 }),
    pP(tAfi, [1.0, 1.55, 4.0], [.7, 1.45, 1.9], 42, [.98, 1.55, 3.9], [.7, 1.45, 1.9], 41, { m: 5, z: 1.9 }),
    pP(tPreg, [3.5, 2.6, 9], [0, 1.4, 0], 44, [3.3, 2.5, 8.6], [0, 1.4, 0], 44, { m: 12, z: 2 }),
    pP(tA, [.4, 1.6, 2.6], [-.6, 1.55, 1.8], 32, [.38, 1.6, 2.58], [-.6, 1.55, 1.8], 31, { m: 3, z: 1.8, x: -.6 }),
    pP(tB, [1.1, 1.6, 2.7], [2.2, 1.55, 2.0], 32, [1.12, 1.6, 2.68], [2.2, 1.55, 2.0], 31, { m: 3, z: 2, x: 2.2 }),
    pP(tC, [-.1, 2.35, 1.6], [-.75, 2.0, -.2], 34, [-.12, 2.35, 1.55], [-.75, 2.0, -.2], 33, { m: 3, z: -.2, x: -.8 }),
    pP(tD, [.5, .9, 2.0], [0, .72, .9], 30, [.48, .9, 1.98], [0, .72, .9], 29, { m: 3, z: .9 }),
    pP(tS1, [-4, 2.2, 8], [1, 1.2, 3], 44, [-3.8, 2.2, 7.8], [1, 1.2, 3], 44, { m: 10, z: 4 }),
    pP(tS2, [3.2, 1.6, 3.2], [2.2, 1.45, 2.0], 36, [3.18, 1.6, 3.15], [2.2, 1.45, 2.0], 35, { m: 4, z: 2, x: 2.2 }),
    pP(tS3, [.4, 1.6, 3.4], [-.6, 1.4, 1.8], 38, [.38, 1.6, 3.35], [-.6, 1.4, 1.8], 37, { m: 4, z: 1.8, x: -.6 }),
    pP(tEsc, [0, 2.4, 4.4], [0, 1.95, .5], 42, [0, 2.38, 4.3], [0, 1.95, .5], 41, { m: 6, z: .5 }),
    pP(tPero, [-.6, 1.5, 4.0], [1.0, 1.0, 1.2], 42, [-.55, 1.5, 3.95], [1.0, 1.0, 1.2], 41, { m: 6, z: 1.4 }),
    pP(tNar, [-.2, 2.35, 1.7], [-.75, 1.97, .45], 36, [.6, 2.3, 1.7], [.4, 1.92, .45], 36, { m: 4, z: .5 }),
    pP(tRec, [3.0, 1.1, 2.6], [1.2, .7, 1.0], 44, [2.98, 1.1, 2.58], [1.2, .7, 1.0], 44, { m: 4, z: 1 }),
    pP(99.6, [1.35, 1.6, 3.2], [.75, 1.55, 1.8], 32, [1.34, 1.6, 3.18], [.75, 1.55, 1.8], 31, { m: 3, z: 1.8, x: .75 }),
    pP(tCej, [3.1, 1.6, 1.1], [3.0, 1.55, -.2], 30, [3.1, 1.6, 1.08], [3.0, 1.55, -.2], 29, { m: 3, z: -.2, x: 3.0 }),
    pP(tAju, [-2.4, .8, .6], [-1.0, .5, 1.1], 40, [-2.38, .8, .62], [-1.0, .5, 1.1], 39, { m: 4, z: 1, x: -.9 }),
    pP(104.6, [0, 1.3, 3.6], [0, 1.4, .5], 46, [0, 1.3, 3.55], [0, 1.4, .5], 46, { m: 8, z: .5 }),
    pP(tQui, [0, 2.0, 7.5], [0, 2.4, -.5], 44, [0, 2.0, 7.2], [0, 2.4, -.5], 44, { m: 10, z: 2 }),
    pP(tResp, [3.6, 1.8, 3.4], [.8, 1.2, 1.2], 44, [3.55, 1.8, 3.35], [.8, 1.2, 1.2], 44, { m: 8, z: 1.5 }),
    pP(116.0, [2.9, 1.2, 2.2], [1.45, .6, 1.2], 44, [2.88, 1.2, 2.18], [1.45, .6, 1.2], 43, { m: 3, z: 1, x: 1.5 }),
    pP(tOut, [1.6, 1.6, 3.6], [1.3, 1.6, 1.5], 34, [1.6, 1.6, 3.55], [1.3, 1.6, 1.5], 34, { m: 4, z: 1.5, x: 1.3 }),
    pP(126.0, [2.0, 1.6, 3.5], [1.3, 1.5, 1.5], 40, [2.0, 1.6, 3.45], [1.3, 1.5, 1.5], 40, { m: 5, z: 1.5, x: 1.3 }) ];
  fotoPortada = P.foto(() => { dibujar(100.4); dibujar(100.4); return 100.4; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

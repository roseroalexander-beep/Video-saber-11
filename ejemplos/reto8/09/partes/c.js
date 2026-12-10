  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ke: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'rizado', semilla: 111, aretes: true, ropa: { sup: { tipo: 'camisa', color: '#b9a77c', cuello: 'camisa', manga: 'remangada', dentro: true }, inf: { tipo: 'pantalon', color: '#59613f' }, pies: { tipo: 'botas', color: '#2f3a2c', caucho: true }, extra: { mochila: '#8a4a2a', correa: true } } },
    ci: { cuerpo: 'h', piel: 'morena', pelo: '#cfcac2', peinado: 'corto', barba: 'pelo', semilla: 120, ropa: { sup: { tipo: 'camiseta', color: '#e8e2d0', manga: 'corta', cuello: 'redondo' }, inf: { tipo: 'pantalon', color: '#5a5a5a' }, pies: { tipo: 'botas', color: '#4a3424' }, cabeza: { tipo: 'aguadeno', color: '#e6dcc0' } } } }, P), { ke: KE, ci: CI } = R; ACT.push(KE, CI);
  const vW = P3D.medirVelocidad(KE, 'walk');
  KE.tramos = [['idle', -2, tFila + .2, .1], ['walk', tFila + .2, tPas - .1, .3, 2.2 / vW], ['idle', tPas - .1, 99.2, .3], ['walk', 99.2, 100.6, .25, 1.4 / vW], ['idle', 100.6, 999, .25]];
  CI.tramos = [['idle', -2, 999, .1]];
  KE.gestos = [[-2, tKei, 'concentracion'], [tKei, tFila, 'preocupacion'], [tS1, tPlaya, 'concentracion'], [tRadio, t16, 'alegria'], [tSob, tTarde, 'concentracion'], [tTor, 999, 'alegria']];
  CI.gestos = [[-2, tCip, 'concentracion'], [tCip, tSob, 'alegria'], [tSob, tTarde, 'sorpresa'], [tTarde, tEsp, 'preocupacion'], [tEsp, 117.2, 'neutro'], [117.2, 119.3, 'preocupacion'], [119.3, 999, 'alegria']];
  KE.habla = [[tRadio + .3, tRadio + 2.0], [tMue, tMue + 1.8]]; CI.habla = [[tCip + .5, tCip + 2.0]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head');
  /* ---------------------------- A · la playa ---------------------------- */
  ESCENA.A = t => { [RAD, MAR2, LIBK, COT, CIN].forEach(o => { o.visible = false; }); TOR.forEach(q => { q.g.visible = false; });
    TECHO.visible = !enE(t, [tPreg, tA], [t15 - .2, tCip]);
    for (let i = 0; i < 24; i++) { const u = ((t * .08 + hash(i)) % 1); ESP.pon(-60 + 120 * hash(i * 3), -.02, -18.6 - 4.5 * u, 1, [0, 0, 0]); }
    /* la pared de don Cipriano: crece en x = 18 hasta 93; a las 120,2 la tumba con el martillo y en un lapso la levanta en x = 16 */
    const dem = U(tSi + .1, 121.0, t), reb = U(121.1, 122.4, t), wx = t < 121.05 ? 18 : 16, wh = t < tSi ? (t < 71.4 ? lp(.2, .5, sm(4.2, 70, t)) : lp(.5, 1, sm(71.4, 88.3, t))) : t < 121.05 ? 1 - dem : reb;
    WAL.visible = wh > .01; WAL.position.set(wx + .11, .14, 0); WALM.scale.y = Math.max(wh, .001); WALM.position.y = 1.3 * wh;
    if (enE(t, [tSi + .1, 121.9])) for (let i = 0; i < 40; i++) { const ti = tSi + .1 + .85 * hash(i + 1), k = t - ti; if (k < 0) continue; const y0 = .2 + 2.4 * hash(i + 7), y = Math.max(.175, y0 - 4.9 * k * k), sale = (hash(i + 9) - .2) * 1.2 * Math.min(k, Math.sqrt(y0 / 4.9)); ESC.pon(18 + sale, y, -2.5 + 5.2 * hash(i + 2), 1, [y > .18 ? k * 6 : 0, hash(i) * 6, 0]); }
    /* tanques: uno puesto y dos en la arena hasta que llega el dato (86,5) */
    const tres = t >= 88.3; TQ.forEach((q, i) => { q.visible = i === 0 || tres; }); TQP.forEach(q => { q.visible = !tres; });
    /* la lancha: se ve lejos al amanecer, a medio camino y llega a la orilla a las 108 */
    const ul = .45 * sm(tLan - .5, 80, t) + .55 * sm(103.5, tLleg + .3, t); LAN.position.set(lp(-34, 6, ul), -.3 + .05 * Math.sin(t * 1.7), lp(-80, -22.5, ul)); LAN.rotation.set(.03 * Math.sin(t * 1.3), -1.17, .03 * Math.sin(t * 1.1));
    if (t < tTor) for (let i = 0; i < 3; i++) { const p = LAN.localToWorld(V3(-1.2 + i * 1.0, .9, 0)); TOR[i].pose(t, { x: p.x, y: p.y, z: p.z, giro: PI / 2 + i, nada: 0 }); }
    /* Keila */
    let kx = 3.5, kz = 2.4, kr = .6; if (t >= tFila && t < tPas) { const u = sm(tFila + .2, tPas - .1, t); kx = lp(3.0, 12.5, u); kz = 2.0; kr = PI / 2; } if (t >= tPas && t < tPlaya) { kx = 12.5; kz = 2.2; kr = .4; } if (t >= tPlaya && t < tCip) { kx = 4.2; kz = 2.4; kr = .6; }
    if (t >= tCip && t < 99.2) { kx = 14.6; kz = 1.0; kr = 1.9; } if (t >= 99.2 && t < tTarde) { const u = sm(99.2, 100.6, t); kx = lp(14.6, 16.9, u); kz = lp(1.0, .2, u); kr = t < 100.6 ? 1.9 : -.62; } if (t >= tTarde && t < tSi) { kx = 13.6; kz = 3.1; kr = PI / 2; } if (t >= tSi && t < tResp) { kx = 15.4; kz = -1.9; kr = PI / 2; } if (t >= tResp) { kx = 5.5; kz = -.2; kr = 0; }
    pon(KE, kx, kz, kr, .14); KE.pose(t);
    /* don Cipriano */
    let cx = 17.45, cz = .4, cr = PI / 2, ag = 0; if (enE(t, [tPas, tExt])) { cx = 5.5; cz = .8; cr = PI; ag = 1; } if (t >= tCip && t < tSob) { cx = 16.6; cz = 1.6; cr = -.45; } if (t >= tSob && t < tTarde) { cx = 15.4; cz = 2.3; cr = 2.52; } if (t >= tTarde && t < tSi) { cx = 17.6; cz = -.6; cr = -.46; } if (t >= 121.05 && t < tResp) { cx = 15.5; cz = .4; } if (t >= tResp) { cx = 15.5; cz = 1.2; cr = -1.0; }
    pon(CI, cx, cz, cr, .14); CI.pose(t); if (ag > 0) P3D.agachar(CI, 1, .45, .5);
    [KE, CI].forEach(p => SOMB.pon(p.raiz.position.x, .147, p.raiz.position.z, p === CI && ag ? 1.1 : .85));
    const fK = fr(KE), rK = de(KE), cK = cb(KE), s2K = sp2(KE), fC = fr(CI), rC = de(CI), cC = cb(CI), s2C = sp2(CI);
    /* Cipriano pone ladrillos (antes de 93) */
    const tope = .14 + 2.6 * wh + .04; if (t < tCip && !enE(t, [tPas, tExt])) { const b = V3(wx - .14, tope, .4 + .35 * Math.sin(t * .7)); man(CI, 'D', b.clone().add(V3(0, .04 * Math.abs(Math.sin(t * 5)), 0)), 1, 'agarre'); man(CI, 'I', b.clone().add(V3(0, .02, -.32)), 1, 'abierta'); }
    /* la cinta métrica entre el tanque 1 y el tanque 2 */
    if (enE(t, [tPas, tExt])) { CIN.visible = true; CIN.position.set(4.5, .16, 0); CIN.rotation.set(0, 0, 0); man(CI, 'D', V3(6.15, .24, .08), 1, 'agarre'); man(CI, 'I', V3(4.85, .24, .08), 1, 'agarre'); }
    if (enE(t, [tCip + .4, tSob])) man(CI, 'D', s2C.clone().addScaledVector(fC, .25).addScaledVector(rC, .3).add(V3(0, .25, 0)), pico(t, tCip + .4, 5.6) > .3 ? 1 : pico(t, tCip + .4, 5.6) * 3, 'pulgar');
    /* el martillo: lo toma a las 104,6; espera con él; tumba la pared; después lo guarda */
    if (enE(t, [103.9, 104.6])) man(CI, 'D', s2C.clone().addScaledVector(fC, -.22).addScaledVector(rC, .2).add(V3(0, -.38, 0)), pico(t, 103.9, .7) * 1.5 > 1 ? 1 : pico(t, 103.9, .7) * 1.5, 'agarre');
    if (t >= 104.3 && t < tResp) { MAR2.visible = true; let h, rz = .3; if (enE(t, [tSi, 121.05])) { const g = Math.sin(t * 13); h = V3(17.62, 1.25 + .28 * g, .4); rz = 1.0 + .6 * g; man(CI, 'I', V3(17.75, 1.5, -.05), 1, 'abierta'); } else if (t >= 121.05) { h = s2C.clone().addScaledVector(rC, .22).add(V3(0, -.3, 0)); man(CI, 'I', V3(wx - .14, tope, .2 + .3 * Math.sin(t * 3)), 1, 'agarre'); } else h = s2C.clone().addScaledVector(fC, .25).addScaledVector(rC, .22).add(V3(0, -.12 + (enE(t, [116.5, 119.4]) ? .02 * Math.sin(t * 2) : 0), 0)); man(CI, 'D', h, 1, 'agarre'); MAR2.position.copy(mh(CI, 'D')); MAR2.rotation.set(0, cr, rz); }
    if (t >= tResp) man(CI, 'I', V3(15.86, 1.35, 1.25), U(tResp, tResp + .5, t), 'abierta');
    /* Keila: libreta, radio, señala el espacio que sobra */
    if ((t < tPlaya && !enE(t, [tPas, tPreg])) || enE(t, [tFila, tPas])) { LIBK.visible = true; const l = s2K.clone().addScaledVector(fK, .28).addScaledVector(rK, -.08).add(V3(0, -.04, 0)); LIBK.position.copy(l); LIBK.lookAt(cK); man(KE, 'I', l.clone().addScaledVector(rK, -.06), 1, 'agarre'); }
    if (enE(t, [tRadio - .1, t16 + .5])) { RAD.visible = true; const r = cK.clone().addScaledVector(rK, .11).addScaledVector(fK, .05).add(V3(0, .02, 0)), k = U(tRadio, tRadio + .4, t); const p = s2K.clone().addScaledVector(rK, .22).add(V3(0, -.25, 0)).lerp(r, k); RAD.position.copy(p); RAD.rotation.set(0, kr, 0); man(KE, 'D', p.clone().add(V3(0, -.04, 0)), 1, 'agarre'); }
    if (enE(t, [100.7, tTarde])) { const k = Math.min(1, pico(t, 100.7, 6.0) * 3); man(KE, 'D', s2K.clone().addScaledVector(fK, .22).addScaledVector(rK, .55).add(V3(0, -.12, 0)), k, 'abierta'); man(KE, 'I', s2K.clone().addScaledVector(fK, .22).addScaledVector(rK, -.55).add(V3(0, -.12, 0)), k, 'abierta'); }
    /* la tortuga vieja: camina, mira su tanque, mira el pasillo que sobra y se acuesta ahí; duerme; luego se va a su tanque y se mete */
    if (t >= tTor) { let tx = 13, tz = 0, tg = t * .3, m = 0, d = 0, y = .57, nad = 1; if (t < 113.2) { const u = sm(tTor, 113.2, t); tx = lp(12.4, 17.0, u); tz = lp(2.0, .6, u); tg = 1.87; m = enE(t, [110.0, 111.4]) ? -.7 * pico(t, 110.0, 1.4) : enE(t, [111.6, 112.6]) ? .5 * pico(t, 111.6, 1.0) : 0; nad = .6; y = .14; } else if (t < 119.4) { tx = 17.0; tz = .6; tg = 1.87 + .4; d = U(113.2, 114.0, t) * (1 - U(119.0, 119.4, t)); y = .14; nad = 0; } else if (t < 121.0) { const u = sm(119.4, 121.0, t); tx = lp(17.0, 14.75, u); tz = .6; tg = -PI / 2; y = .14; nad = .6; } else if (t < 122.0) { const u = U(121.0, 121.5, t), v = U(121.5, 122.0, t); tx = lp(lp(14.75, 14.2, u), 13.5, v); tz = lp(.6, .3, v); tg = -PI / 2; y = v > 0 ? lp(1.02, .57, v) : lp(.14, 1.02, u); nad = .8; } else { tx = 13 + .35 * Math.sin(t * .4); tz = .35 * Math.cos(t * .4); }
      TOR[0].pose(t, { x: tx, y, z: tz, giro: tg, mira: m, duerme: d, nada: nad }); if (y < .2) SOMB.pon(tx, .147, tz, 1.5); for (let i = 1; i < 3; i++) TOR[i].pose(t, { x: [3, 8][i - 1] + .4 * Math.sin(t * .4 + i), y: .57, z: .4 * Math.cos(t * .35 + i), giro: t * .3 + i, nada: 1 }); }
    /* miradas */
    let mK = cC, kK = .6; if (t < tPlaya && !enE(t, [tFila, tPas])) { mK = LIBK.position; kK = .7; } if (enE(t, [tFila, tPas])) { mK = V3(kx + 2, 1.0, 0); kK = .5; } if (enE(t, [tPlaya, tCip])) { mK = V3(9, 1, -20); kK = .4; } if (t >= tTor && t < tResp) { mK = TOR[0].g.position; kK = .7; } if (enE(t, [tSi, 121.05])) mK = V3(18, 1.2, 0); if (t >= tResp) { mK = V3(8, .8, 0); kK = .5; } P3D.mirarA(KE, mK, kK);
    let mC = V3(wx + 1.5, tope + .3, .4), kC = .6; if (enE(t, [tPas, tExt])) { mC = V3(5.5, .2, 0); kC = .8; } if (enE(t, [tCip, tTarde])) mC = cK; if (t >= tTor && t < tSi) { mC = TOR[0].g.position; kC = .8; } if (enE(t, [117.2, 118.7])) { mC = P.cam.position; kC = U(117.2, 117.45, t); } if (t >= tResp) { mC = V3(16, 1.3, 1.2); } P3D.mirarA(CI, mC, kC);
    /* turno: la sala para 3 tanques mide 16 m */
    if (enE(t, [t15 - .2, tCip])) { COT.visible = true; COT.scale.x = U(88.6, 89.4, t) + .001; COT.position.set(8 * COT.scale.x, .25, 2.9); [0, 1.5, 4.5, 6.5, 9.5, 11.5, 14.5, 16].forEach((x, i) => { if (t > 88.6 + i * .1) MARC.pon(x, .3, 2.9, 1); }); const E = [[2, '1,5', .75], [7, '3', 3.0], [3, '2', 5.5], [8, '3', 8.0], [4, '2', 10.5], [9, '3', 13.0], [5, '1,5', 15.25]]; E.forEach(([i, s, x], k) => EP(i, s, x, .9, 2.9, i >= 7 ? '#1e4fa8' : '#c8102e', K1(t, 89.0 + k * .2), i >= 7 ? .9 : .8)); EP(6, 'sala: 16 m', 8, 2.7, 2.9, '#1f6a3a', K1(t, 90.9), 1.0); }
  };
  /* ---------------------------- planos ---------------------------- */
  const pA = (a, pA_, mA, f, pB_, mB, f2, o) => [a, 'A', 'alba', pA_, mA, f, pB_, mB, f2, Object.assign({ m: 6, z: mA[2], cara: .8 }, o)];
  const KEC = (a, x, z, ry, f = 34) => { const fx = Math.sin(ry), fz = Math.cos(ry); return pA(a, [x + 1.25 * fx, 1.42, z + 1.25 * fz], [x, 1.5, z], f, [x + 1.22 * fx, 1.42, z + 1.22 * fz], [x, 1.5, z], f - 1, { m: 3, z, x }); };
  const MURO = (a, p, m, f) => pA(a, p, m, f, [p[0] - .1, p[1], p[2] - .08], m, f - 1, { m: 4, z: .4, x: 17.6 });
  PLANOS = [
    MURO(4.2, [20.4, 1.7, 1.6], [17.45, 1.3, .4], 40),
    pA(tAma, [-12, 6, 16], [8, 1, -6], 46, [-11, 5.6, 15], [8, 1, -6], 46, { m: 24, z: 0, x: 6 }),
    pA(tLan, [0, 2.2, -16], [-30, .5, -76], 20, [0, 2.2, -16.2], [-28, .5, -74], 20, { m: 30, z: -50, x: -20 }),
    pA(tHora, [22, 2.6, 8], [9, 1, 0], 44, [21.5, 2.5, 7.6], [9, 1, 0], 44, { m: 14, z: 0, x: 10 }),
    KEC(tKei, 3.5, 2.4, .6),
    pA(tFila, [4.6, 1.5, 3.45], [3.2, 1.3, 2.0], 42, [14.0, 1.5, 3.45], [12.6, 1.3, 2.0], 42, { m: 10, z: 2, x: 8 }),
    pA(tPas, [5.5, 1.3, -1.7], [5.5, .5, .6], 48, [5.5, 1.28, -1.65], [5.5, .45, .6], 47, { m: 3, z: 0, x: 5.5 }),
    MURO(tExt, [20.4, 1.7, 1.3], [17.45, 1.35, .4], 38),
    pA(tPreg, [8, 11, 15], [8, .3, .8], 52, [8, 10.6, 14.4], [8, .3, .8], 52, { m: 14, z: 0, x: 8 }),
    KEC(tA, 12.5, 2.2, .4, 32),
    MURO(tB, [20.2, 1.72, -.8], [17.45, 1.4, .3], 36),
    pA(tC, [4.5, 1.5, 2.6], [3.0, .85, 0], 38, [4.48, 1.5, 2.58], [3.0, .85, 0], 37, { m: 4, z: 0, x: 3 }),
    MURO(tD, [20.0, 1.75, 2.2], [17.45, 1.4, .2], 36),
    KEC(tS1, 12.5, 2.2, .4),
    MURO(tS2, [20.4, 1.78, 1.5], [17.45, 1.45, .4], 38),
    pA(tS3, [2, 2.0, -16], [-16, .5, -55], 24, [2, 2.0, -16.2], [-14, .5, -53], 24, { m: 30, z: -40, x: -8 }),
    KEC(tSum, 12.5, 2.2, .4),
    KEC(tPlaya, 4.2, 2.4, .6),
    pA(t15, [8, 11, 15], [8, .3, 1.2], 54, [8, 10.9, 14.8], [8, .3, 1.2], 54, { m: 16, z: 0, x: 8 }),
    pA(tCip, [15.9, 1.45, 3.04], [16.6, 1.45, 1.6], 36, [15.92, 1.45, 3.02], [16.6, 1.45, 1.6], 35, { m: 4, z: 1.6, x: 16.6 }),
    pA(tSob, [13.7, 1.45, 3.3], [16.4, 1.1, .6], 42, [13.75, 1.45, 3.28], [16.4, 1.1, .6], 41, { m: 5, z: 1, x: 16 }),
    pA(tMue, [16.2, 1.55, -1.9], [15.6, 1.4, 2.1], 40, [16.18, 1.55, -1.88], [15.6, 1.4, 2.1], 39, { m: 5, z: 1.2, x: 16 }),
    pA(tTarde, [3.5, 1.6, -14], [4, .5, -26], 40, [3.5, 1.6, -14.2], [5, .5, -24], 40, { m: 14, z: -22, x: 4 }),
    pA(tTor, [15.2, .62, 3.4], [15.5, .38, .8], 46, [15.25, .6, 3.38], [15.6, .38, .8], 45, { m: 5, z: .8, x: 15.8 }),
    pA(tEsp, [15.9, 1.45, 3.4], [17.3, 1.0, .3], 36, [15.92, 1.45, 3.38], [17.3, 1.0, .3], 35, { m: 4, z: 0, x: 17.2 }),
    pA(tSi, [13.8, 1.8, 3.4], [16.9, 1.15, -.2], 46, [13.85, 1.8, 3.38], [16.9, 1.15, -.2], 46, { m: 7, z: 0, x: 16.5 }),
    pA(121.05, [13.4, 1.7, 3.35], [15.2, .9, -.3], 50, [13.45, 1.7, 3.33], [15.2, .9, -.3], 50, { m: 7, z: 0, x: 15 }),
    pA(tResp, [5.5, 1.45, 3.4], [5.5, 1.15, 0], 40, [5.5, 1.45, 3.3], [5.5, 1.15, 0], 39, { m: 5, z: 0, x: 5.5 }),
    pA(tRc, [12.8, 1.6, 3.4], [15.5, 1.25, 1.0], 42, [12.85, 1.6, 3.38], [15.5, 1.25, 1.0], 41, { m: 5, z: 1, x: 15 }),
    pA(tRd, [14.3, 1.45, 2.2], [13, .6, 0], 42, [14.28, 1.45, 2.18], [13, .6, 0], 41, { m: 4, z: 0, x: 13 }),
    pA(tOut, [-6, 4, 14], [9, 1, 0], 46, [-5.5, 3.8, 13.5], [9, 1, 0], 46, { m: 20, z: 0, x: 8 }) ];
  fotoPortada = P.foto(() => { dibujar(117.0); dibujar(117.0); return 117.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

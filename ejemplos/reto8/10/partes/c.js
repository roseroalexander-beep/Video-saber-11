  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ma: { cuerpo: 'm', piel: 'triguena', pelo: '#3a2a1e', peinado: 'trenza', semilla: 131, aretes: true, ropa: { sup: { tipo: 'buzo', color: '#8a2a4a' }, inf: { tipo: 'pantalon', color: '#3a3a4a' }, pies: { tipo: 'botas', color: '#2a2a2a', caucho: true }, extra: { delantal: '#f2e8d0' } } },
    ei: { cuerpo: 'h', piel: 'clara', pelo: '#1e1a16', peinado: 'corto', semilla: 140, ropa: { sup: { tipo: 'buzo', color: '#2f5f8a' }, inf: { tipo: 'jean', color: '#3a4a6a' }, pies: { tipo: 'tenis', color: '#e8e8e8' }, extra: { chaleco: '#2f5f3a' } } },
    ab: { cuerpo: 'h', piel: 'triguena', pelo: '#d8d4cc', peinado: 'corto', barba: 'sombra', semilla: 150, ropa: { sup: { tipo: 'camisa', color: '#e8e2d4', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#4a4238' }, pies: { tipo: 'botas', color: '#1a1a1a', caucho: true }, extra: { ruana: '#6a6a72' }, cabeza: { tipo: 'aguadeno', color: '#3d3a36' } } },
    da: { cuerpo: 'h', piel: 'morena', pelo: '#2a1e16', peinado: 'corto', semilla: 160, ropa: { sup: { tipo: 'camiseta', color: '#e8ad2e', manga: 'corta' }, inf: { tipo: 'pantalon', color: '#2f3a4a' }, pies: { tipo: 'tenis', color: '#c8102e' }, cabeza: { tipo: 'gorra', color: '#2f7a4a' } } } }, P), { ma: MA, ei: EI, ab: AB, da: DA } = R; ACT.push(MA, EI, AB, DA);
  const vR = P3D.medirVelocidad(DA, 'run'), vRA = P3D.medirVelocidad(AB, 'run');
  MA.tramos = [['idle', -2, 999, .1]]; EI.tramos = [['idle', -2, 999, .1]];
  AB.tramos = [['idle', -2, 109.4, .1], ['run', 109.4, 110.1, .15, 3.6 / vRA], ['run', tArr, 111.4, .1, 4.4 / vRA], ['idle', 111.4, 999, .3]];
  DA.tramos = [['idle', -2, 95.5, .1], ['run', 95.5, 98.2, .2, 5.5 / vR], ['run', 115.2, 116.7, .1, 4.6 / vR], ['idle', 116.7, 999, .3]];
  MA.gestos = [[-2, tPreg, 'concentracion'], [tPreg, tOpc, 'preocupacion'], [tOpc, tSue, 'concentracion'], [tSue, tArr, 'neutro'], [tArr, 999, 'alegria']];
  EI.gestos = [[-2, 8, 'concentracion'], [8, tRcer, 'concentracion'], [tRcer, tLleg, 'alegria'], [tLleg, tArr, 'preocupacion'], [tArr, tResp, 'sorpresa'], [tResp, tRd, 'preocupacion'], [tRd, 999, 'alegria']];
  AB.gestos = [[-2, tGal, 'concentracion'], [tGal, tMira, 'sorpresa'], [tMira, 108.5, 'neutro'], [108.5, tArr, 'sorpresa'], [tArr, 999, 'alegria']];
  DA.gestos = [[-2, 95.5, 'alegria'], [95.5, 115.2, 'concentracion'], [115.2, 121, 'preocupacion'], [121, 999, 'alegria']];
  EI.habla = [[93.7, 94.6], [95.2, 95.9]]; MA.habla = [[123.6, 125.0]]; AB.habla = [[112.3, 113.4]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head'), UP = V3(0, 1, 0);
  const COL = ['#3f86d8', '#c8102e', '#e8ad2e', '#2f7a4a', '#8a4ac8', '#e86a2e', '#2fa8a8', '#f2f2f2', '#5a5a8a', '#c84a8a', '#4a8a3a', '#8a6a3a'], PIE = ['#c89a78', '#8a5a3a', '#e0b898', '#a87050', '#6a4a30', '#d8a888'];
  const GU = [[3.4, -3.5, 0], [3.85, -3.6, 0], [4.3, -3.45, 0], [6.05, -3.5, 0], [6.5, -3.62, 0], [6.95, -3.45, 0], [7.45, -3.5, 0], [7.9, -3.6, 0], [8.35, -3.45, 0], [9.0, -2.0, -PI / 2], [9.1, -2.9, -PI / 2], [2.9, -2.2, PI / 2]];
  const RX = 400; let ultCanto = 0;
  /* ---------------------------- K · el kiosco ---------------------------- */
  ESCENA.K = t => { P.lejos.visible = true; [CUC, AZA, RNG, RNG2, LIN, GAP].forEach(o => { o.visible = false; }); GAL.g.visible = false;
    LLA.forEach((f, i) => { const k = .8 + .3 * Math.sin(t * 13 + i * 2) + .15 * Math.sin(t * 29 + i); f.scale.set(1, k, 1); }); FUE.intensity = 2.6 + .6 * Math.sin(t * 17);
    for (let i = 0; i < 12; i++) { const u = (t * 1.4 + hash(i)) % 1, a = hash(i + 1) * 6.3, d = .33 * Math.sqrt(hash(i + 2)); BUR.pon(FOX + d * Math.cos(a), .9 + .012 * Math.sin(u * PI), FOZ + d * Math.sin(a), .4 + .8 * Math.sin(u * PI)); }
    for (let i = 0; i < 16; i++) { const u = (t * .22 + hash(i + 3)) % 1; VAP.pon(FOX + .18 * Math.sin(i * 2 + u * 3) - .35 * u, .98 + 1.7 * u, FOZ + .15 * Math.cos(i * 3), .3 + 1.1 * u); }
    RELO.hora(11 * 60 + 50 + 10 * U(8, tSue, t));
    const cr = enE(t, [tSue, 100.4]) ? (t - tSue) * 11 : 0; MAN.rotation.x = cr;
    if (enE(t, [tSue + .2, 104])) for (let i = 0; i < 7; i++) { const u = ((t - tSue) * .55 + i / 7) % 1; OND.pon(SIX, 3.35, SIZ + .7 + 5 * u, .25 + 2.6 * u, [0, 0, 0]); }
    /* gente de las veredas P, S y T: llegan a las 98,4 */
    if (t >= tLleg) GU.forEach(([x, z, ry], i) => { const u = sm(tLleg + .1 * i, tLleg + 1.9 + .1 * i, t), x0 = x + 9 + 2 * hash(i), z0 = z + 3 * (hash(i + 4) - .5), fe = enE(t, [110.3, 111.9], [tHon, 115.0]) && hash(i * 7) < .9; PUB.pon(lp(x0, x, u), 0, lp(z0, z, u), u < 1 ? -PI / 2 : ry, .93 + .12 * hash(i * 5), { m: u < 1 ? 'camina' : fe ? 'festeja' : hash(i * 3) < .35 ? 'mano' : 'quieto', f: hash(i * 11) * 6 + t * (u < 1 ? 7 : fe ? 9 : 1.4) }, COL[i], PIE[i % 6]); });
    if (t >= tLleg + 1.4) [0, 2, 3].forEach(i => { SOPA.pon(MX[i], .868, MZ + .15, 1); SOPC.pon(MX[i], .9, MZ + .15, 1, [-PI / 2, 0, 0]); });
    /* Maribel */
    let mx = FOX, mz = FOZ + .72, mr = PI, revuelve = true; if (enE(t, [tSir, tCua], [tLim, tArr])) { mx = SIX + .72; mz = SIZ; mr = -PI / 2; revuelve = false; } if (enE(t, [tPreg, tOpc])) { mx = .5; mz = -2.4; mr = PI; revuelve = false; } if (t >= tArr) { mx = 4.6; mz = -1.55; mr = PI; revuelve = false; } if (t >= tHon) { mx = 6.1; mz = -1.6; mr = -2.4; } if (t >= tRd) { mx = 6.0; mz = -.5; mr = 1.2; }
    pon(MA, mx, mz, mr); MA.pose(t); const fM = fr(MA), rM = de(MA), cM = cb(MA), s2M = sp2(MA);
    if (revuelve) { const a = t * 2.6, bw = V3(FOX + .16 * Math.cos(a), .62, FOZ + .16 * Math.sin(a)), dh = V3(.1 * Math.cos(a), 1, .4).normalize(); CUC.visible = true; CUC.position.copy(bw); CUC.quaternion.setFromUnitVectors(UP, dh); man(MA, 'D', bw.clone().addScaledVector(dh, .62), 1, 'agarre'); if (enE(t, [tB, tC])) { const k = pico(t, tB + .3, 1.6); man(MA, 'I', cM.clone().addScaledVector(fM, .14).add(V3(0, -.08, 0)).lerp(s2M.clone().addScaledVector(fM, .3), 1 - k), 1, 'agarre'); } }
    if (enE(t, [tSir, tCua], [tLim, tArr])) { const h = MAN.localToWorld(V3(.1, 0, .18)); man(MA, 'D', h, 1, 'agarre'); }
    if (enE(t, [tPreg, tOpc])) man(MA, 'D', cM.clone().addScaledVector(fM, .12).add(V3(0, .07, 0)), U(tPreg, tPreg + .4, t), 'abierta');
    if (enE(t, [tMaiz - .1, tMaiz + .8])) man(MA, 'D', V3(MX[1], 1.02, MZ + .2), pico(t, tMaiz - .1, .9) * 1.5 > 1 ? 1 : pico(t, tMaiz - .1, .9) * 1.5, 'agarre');
    if (t >= tMaiz) for (let i = 0; i < 30; i++) { const k = cl((t - tMaiz - .02 * i) / .3); if (k <= 0) continue; const a = hash(i + 1) * 6.3, d = .09 * Math.sqrt(hash(i + 2)); MAIZ.pon(lp(MX[1], MX[1] + d * Math.cos(a), k), lp(1.0, .868, k), lp(MZ + .2, MZ + .15 + d * Math.sin(a), k), 1); }
    if (enE(t, [tRd, tRd + 1.6])) man(MA, 'I', cb(EI).add(V3(0, -.28, 0)).addScaledVector(de(EI), .18), pico(t, tRd, 1.6) * 1.5 > 1 ? 1 : pico(t, tRd, 1.6) * 1.5, 'abierta');
    /* Eider */
    let ex = 6.6, ez = 3.6, er = -PI / 2; if (enE(t, [tMapa, tPun])) { ex = 4.0; } if (enE(t, [tRe, tTe])) { ex = 3.7; ez = 6.0; er = -2.2; } if (enE(t, [tEid, tLleg])) { ex = 8.2; } if (t >= tLleg) { ex = 2.6; ez = -1.0; er = 1.6; } if (t >= tArr) { ex = 7.2; ez = -1.3; er = -2.6; } if (t >= tResp) { ex = 6.8; ez = -1.0; er = .3; } if (t >= tRd) er = -1.3;
    pon(EI, ex, ez, er); EI.pose(t); const fE = fr(EI), rE = de(EI), cE = cb(EI), s2E = sp2(EI);
    if (enE(t, [92.1, 93.6], [4.2, 8.0])) P3D.inclinar(EI, .18 * U(92.1, 92.6, t > 9 ? t : 92.6));
    if (enE(t, [tMapa, tPun])) { man(EI, 'D', V3(3.47, 1.55, 3.25), 1, 'abierta'); man(EI, 'I', V3(3.47, 1.55, 3.95), 1, 'abierta'); }
    if (enE(t, [tS1, tS2])) man(EI, 'D', cE.clone().addScaledVector(fE, .58).addScaledVector(rE, .05).add(V3(0, -.02, 0)), U(tS1, tS1 + .4, t), 'pulgar');
    if (enE(t, [tMand, tMand + 2.2])) man(EI, 'D', s2E.clone().addScaledVector(rE, .25).add(V3(.55, .35, .45)), Math.min(1, pico(t, tMand, 2.2) * 2), 'senalar');
    if (enE(t, [tResp, tRd])) man(EI, 'D', cE.clone().add(V3(0, .12, 0)).addScaledVector(rE, .06), Math.min(1, pico(t, tResp, tRd - tResp) * 3), 'abierta');
    /* Darío, el mensajero */
    let dx = 2.0, dz = 4.6, dr = .8, dv = true, dy = 0; if (t >= 95.5 && t < 115.2) { const u = cl((t - 95.5) / 2.7); dx = lp(2.0, 16, u); dz = lp(4.6, 18, u); dr = .8; dv = t < 98.2; } if (t >= 115.2) { const u = cl((t - 115.2) / 1.5); dx = lp(14, 8.0, u); dz = lp(6, -.4, u); dr = -2.4; }
    const jj = enE(t, [tC, tD], [tRe, tTe]) ? Math.abs(Math.sin(t * 5.2)) : 0; dy = .07 * jj;
    if (dv) { pon(DA, dx, dz, dr, dy); DA.pose(t); const fD = fr(DA), rD = de(DA), cD = cb(DA), s2D = sp2(DA);
      if (t < 95.5) { if (jj || enE(t, [tC, tD], [tRe, tTe])) { const k = .5 + .5 * Math.sin(t * 10.4 - PI / 2); man(DA, 'D', s2D.clone().addScaledVector(rD, lp(.3, .32, k)).add(V3(0, lp(-.35, .55, k), 0)), 1, 'abierta'); man(DA, 'I', s2D.clone().addScaledVector(rD, -lp(.3, .32, k)).add(V3(0, lp(-.35, .55, k), 0)), 1, 'abierta'); } else { const k = .5 + .5 * Math.sin(t * 1.3); man(DA, 'D', cD.clone().add(V3(0, .32, 0)).addScaledVector(rD, .12 * k), 1, 'abierta'); man(DA, 'I', cD.clone().add(V3(0, .3, 0)).addScaledVector(rD, -.1), 1, 'abierta'); P3D.inclinar(DA, .08 * Math.sin(t * 1.3)); } }
      if (t >= 116.7) { P3D.agachar(DA, 1, .12, .55); man(DA, 'D', s2D.clone().addScaledVector(fD, .3).addScaledVector(rD, .18).add(V3(0, -.55, 0)), 1, 'abierta'); man(DA, 'I', s2D.clone().addScaledVector(fD, .3).addScaledVector(rD, -.18).add(V3(0, -.55, 0)), 1, 'abierta'); }
      P3D.mirarA(DA, t >= 116.7 ? cE : enE(t, [tMand - .5, 95.5]) ? cE : V3(dx + 3, 1.6, dz + 3), .6); }
    /* don Abelardo llega con el gallo bajo el brazo */
    if (t >= tArr) { const u = cl((t - tArr) / 1.3); let ax = lp(1.0, 5.1, u), az = lp(4.2, -1.6, u), ary = u < 1 ? 2.6 : PI; if (t >= tHon) { ax = 4.3; az = -1.65; ary = 1.02; } pon(AB, ax, az, ary); AB.pose(t); const fA = fr(AB), rA = de(AB), cA = cb(AB), s2A = sp2(AB);
      if (t < 111.75) { const gp = s2A.clone().addScaledVector(rA, -.26).addScaledVector(fA, .02).add(V3(0, -.2, 0)); if (t > 111.3) gp.lerp(V3(MX[1], .83, MZ + .02), U(111.3, 111.75, t)); GAL.pose(t, { x: gp.x, y: gp.y - .18, z: gp.z, giro: u < 1 ? 2.6 : PI, alas: .15 + .1 * Math.sin(t * 20), cab: [.3 * Math.sin(t * 3), 0] }); man(AB, 'I', gp.clone().add(V3(0, -.08, 0)), 1, 'agarre'); } else { const pk = Math.max(0, Math.sin(t * 7)); const cg = enE(t, [133.5, 135.1]) ? pico(t, 133.5, 1.6) : 0; GAL.pose(t, { x: MX[1] + .02, y: .83, z: MZ + .02, giro: PI + .15 * Math.sin(t * .7), baja: t > tMaiz + .3 && !cg ? pk : 0, canta: cg, alas: .9 * cg, salto: .04 * cg, cab: [.2 * Math.sin(t * 1.3), 0] }); }
      if (t >= tRb && t < tRd) { const b = cA.clone().addScaledVector(fA, .22).add(V3(0, -.15, 0)); man(AB, 'D', b.clone().addScaledVector(rA, .07), 1, 'agarre'); man(AB, 'I', b.clone().addScaledVector(rA, -.07), 1, 'agarre'); const q = b.clone().addScaledVector(fA, .03); SOPA.pon(q.x, q.y, q.z, 1.1, [0, 0, 0]); SOPC.pon(q.x, q.y + .036, q.z, 1.1, [-PI / 2, 0, 0]); } else if (t > 111.8) man(AB, 'D', s2A.clone().addScaledVector(fA, .32).add(V3(0, -.2, 0)), U(111.8, 112.2, t) * (1 - U(113.3, 113.6, t)), 'abierta');
      P3D.mirarA(AB, t < 111.8 ? V3(5.2, 1.0, -2.5) : enE(t, [tRb, tRd]) ? V3(5.2, 1.0, -3) : GAL.g.position, .7); }
    /* miradas */
    let mMA = V3(FOX, .8, FOZ), kMA = .6; if (enE(t, [tSir, tCua], [tLim, tArr])) { mMA = MAN.position.clone(); kMA = .5; if (enE(t, [tRpas, tSue])) { mMA = RELO.g.position; } } if (enE(t, [tPreg, tOpc])) { mMA = V3(-40, 8, -150); kMA = .6; } if (t >= tArr) { mMA = GAL.g.position; } if (t >= tRd) mMA = cE; P3D.mirarA(MA, mMA, kMA);
    let mEI = V3(3.4, 1.25, 3.6), kEI = .8; if (enE(t, [tRe, tTe])) mEI = cb(DA); if (enE(t, [tMand, 98])) mEI = V3(16, 1.5, 18); if (t >= tLleg) { mEI = V3(5.2, .9, -2.4); kEI = .6; } if (t >= tArr) mEI = cb(AB); if (t >= tResp) mEI = V3(8, 1.3, -.4); if (t >= tRd) mEI = cM; P3D.mirarA(EI, mEI, kEI);
  };
  /* ---------------------------- R · el papal ---------------------------- */
  ESCENA.R = t => { P.lejos.visible = true; [CUC, RNG, RNG2, LIN, GAP].forEach(o => { o.visible = false; });
    const corre = t >= 109.4; let ax = 0, az = .7, ar = 0; if (corre) { const u = cl((t - 109.4) / .7); ax = lp(0, -2.6, u); az = .7 + .4 * u; ar = -PI / 2; }
    pon(AB, ax, az, ar); AB.pose(t); const fA = fr(AB), rA = de(AB), cA = cb(AB), s2A = sp2(AB);
    /* el azadón: levanta, golpea, arrastra */
    const cava = t < tGal + .3; AZA.visible = t < 109.25; if (AZA.visible) { let bl, gr; if (cava) { const p = (t * .62) % 1, al = p < .55 ? sm(0, .55, p) : p < .65 ? 1 - sm(.55, .65, p) : 0; bl = W(lp(.05, .05, al), lp(.03, .75, al), lp(1.55, 1.25, al) - (p > .65 ? .25 * sm(.65, 1, p) : 0)); gr = s2A.clone().addScaledVector(fA, .25).add(V3(0, lp(-.28, .1, al), 0)); } else { bl = W(.35, .03, 1.5); gr = s2A.clone().addScaledVector(fA, .3).addScaledVector(rA, .15).add(V3(0, -.25, 0)); if (t > 109.0) { bl = W(.6, .03, 1.2); gr = W(.6 - .8, .03 + .2, 1.2 + .3); } }
      const dh = bl.clone().sub(gr), L = dh.length(); dh.normalize(); AZA.position.copy(gr); AZA.quaternion.setFromUnitVectors(UP, dh); AZA.scale.set(1, L / 1.15, 1); if (t < 109.0) { man(AB, 'D', gr, 1, 'agarre'); man(AB, cava ? 'I' : 'D', gr.clone().addScaledVector(dh, .38), cava ? 1 : 0, 'agarre'); } }
    if (enE(t, [tSol, tMira])) man(AB, 'I', cA.clone().addScaledVector(fA, .1).addScaledVector(rA, -.03).add(V3(0, .11, 0)), Math.min(1, pico(t, tSol, tMira - tSol) * 2.5), 'abierta');
    /* el gallo: picotea en la piedra, canta, mira; a las 109,2 queda bajo el brazo */
    if (t < 109.2) { const ca = enE(t, [tGal + .1, tGal + 1.7]) ? pico(t, tGal + .1, 1.6) : 0, pk = t < tGal ? Math.max(0, Math.sin(t * 5)) * (hash(Math.floor(t * .8)) < .7 ? 1 : 0) : 0; GAL.pose(t, { x: RX + 1.0, y: .36, z: 1.15, giro: t < tGal ? .6 * Math.sin(t * .5) - .8 : -1.6, baja: pk, canta: ca, alas: .9 * ca, salto: .04 * ca, cab: [t >= tMira && t < 109.2 ? .5 : 0, 0] }); }
    else { const gp = s2A.clone().addScaledVector(rA, -.26).add(V3(0, -.2, 0)); if (t < 109.45) gp.lerp(W(1.0, .5, 1.15), 1 - U(109.2, 109.45, t)); GAL.pose(t, { x: gp.x, y: gp.y - .18, z: gp.z, giro: ar, alas: .3 + .2 * Math.sin(t * 22) }); man(AB, 'I', gp.clone().add(V3(0, -.08, 0)), 1, 'agarre'); }
    let mA = W(.1, .1, 1.6), kA = .7; if (enE(t, [tGal, tSol])) mA = GAL.g.position.clone().add(V3(0, .3, 0)); if (enE(t, [tSol, tMira])) { mA = cA.clone().add(V3(-160, 150, 120)); kA = .9; } if (enE(t, [tMira, 108.55])) mA = GAL.g.position.clone().add(V3(0, .3, 0)); if (enE(t, [108.55, 109.15])) { mA = P.cam.position; kA = U(108.55, 108.75, t); } if (corre) mA = W(-8, 1.5, 1.5); P3D.mirarA(AB, mA, kA);
  };
  /* ---------------------------- M · la vereda desde el aire (turno: arriba se despeja) ---------------------------- */
  ESCENA.M = t => { P.lejos.visible = false; [CUC, AZA].forEach(o => { o.visible = false; }); GAL.g.visible = false;
    GRI.material.opacity = .45 * U(tMon, tMon + 1, t); const ae = t < t50; RNG.visible = !ae; RNG2.visible = ae; RNG.scale.setScalar(1); RNG2.scale.set(U(84.0, 85.4, t) + .001, U(84.0, 85.4, t) + .001, 1); RNG.material.opacity = 1;
    const dir = V3(125, 0, -25).normalize(), th = Math.atan2(25, 125), k = U(85.0, 85.8, t); LIN.visible = k > 0; LIN.scale.set(127.48 * k + .01, ae ? 3 : 1, ae ? 5 : 1); LIN.position.copy(dir.clone().multiplyScalar(127.48 * k / 2)).add(V3(3000, .7, 0)); LIN.rotation.y = th;
    GAP.visible = t >= t50; GAP.scale.x = 2.48; GAP.position.copy(dir.clone().multiplyScalar(126.24)).add(V3(3000, .8, 0)); GAP.rotation.y = th;
    const LE = { P: [7, '#2f7a4a'], R: [8, '#c8102e'], S: [9, '#1e4fa8'], T: [10, '#e8ad2e'] }; for (const q in LE) EP(LE[q][0], q, PV[q][0], 12, PV[q][1], LE[q][1], K1(t, tMon + .3), t < t50 ? 36 : 1.4);
    if (t < t50) { EP(0, '2.500 m', 45, 22, 92, '#8a6a10', K1(t, 85.2), 26); EP(1, '2.550 m', 62, 26, -2, '#c8102e', K1(t, 85.8), 42); EP(3, 'sirena', 0, 20, 22, '#1f3a3a', K1(t, tMon + .3), 26); }
    else { EP(2, '50 m', 126.6, 2.0, -25.3, '#0f7a8a', K1(t, 88.0), .9); EP(1, '2.550 m', 123.0, 3.4, -24.6, '#c8102e', K1(t, 87.9), .8); }
  };
  /* ---------------------------- planos ---------------------------- */
  const pK = (a, p1, m1, f1, p2, m2, f2, o) => [a, 'K', 'dia', p1, m1, f1, p2, m2, f2, Object.assign({ m: 6, z: m1[2], x: m1[0], cara: .8 }, o)];
  const pR = (a, p1, m1, f1, p2, m2, f2, o) => [a, 'R', 'dia', p1, m1, f1, p2, m2, f2, Object.assign({ m: 5, z: m1[2], x: m1[0], cara: .8 }, o)];
  const pM = (a, p1, m1, f1, p2, m2, f2, o) => [a, 'M', 'mapa', p1, m1, f1, p2, m2, f2, Object.assign({ m: 300, z: -30, x: 30, cara: 0 }, o)];
  PLANOS = [
    pK(4.2, [4.8, 1.5, 5.2], [6.6, 1.55, 3.6], 36, [4.85, 1.5, 5.15], [6.6, 1.55, 3.6], 34, { m: 4 }),
    pK(tFal, [-14, 5, 16], [2, 1, -2], 50, [-13, 4.6, 15], [2, 1, -2], 49, { m: 22 }),
    pK(tOlla, [.15, 1.3, -1.6], [-1.2, 1.15, .05], 40, [.12, 1.3, -1.58], [-1.2, 1.15, .05], 38, { m: 3 }),
    pK(tSir, [-1.8, .95, 3.4], [-3.4, 1.9, 1.2], 46, [-1.85, .95, 3.35], [-3.4, 2.0, 1.2], 45, { m: 5 }),
    pK(tCua, [5.85, 1.6, .6], [5.85, .9, -2.7], 44, [5.85, 1.55, .4], [5.85, .9, -2.7], 42, { m: 5 }),
    pK(tMen, [3.4, 1.4, 6.8], [2.0, 1.1, 4.6], 40, [3.38, 1.4, 6.75], [2.0, 1.1, 4.6], 39, { m: 4 }),
    pK(tAlc, [-2.2, 1.5, 4.6], [-3.6, 3.2, 1.2], 36, [-2.25, 1.5, 4.5], [-3.6, 3.3, 1.2], 34, { m: 5 }),
    pK(tMapa, [3.0, 1.5, 6.3], [3.7, 1.3, 3.6], 40, [3.02, 1.5, 6.25], [3.7, 1.3, 3.6], 39, { m: 4 }),
    pK(tPun, [0, 3.6, 8], [14, 6, -75], 34, [.5, 3.6, 8], [18, 6, -75], 34, { m: 40, z: -40, x: 10 }),
    pK(tPreg, [.5, 1.45, -4.3], [.5, 1.55, -2.4], 36, [.5, 1.45, -4.25], [.5, 1.55, -2.4], 35, { m: 4 }),
    pK(tA, [4.9, 1.5, 4.9], [6.6, 1.55, 3.6], 34, [4.92, 1.5, 4.88], [6.6, 1.55, 3.6], 33, { m: 4 }),
    pK(tB, [.05, 1.38, -1.4], [-1.2, 1.4, .1], 32, [.03, 1.38, -1.38], [-1.2, 1.4, .1], 31, { m: 3 }),
    pK(tC, [3.6, 1.4, 7.0], [2.0, 1.15, 4.6], 42, [3.62, 1.4, 6.95], [2.0, 1.15, 4.6], 41, { m: 4 }),
    pR(tD, [2.6, 1.4, 3.6], [0, 1.0, .7], 40, [2.55, 1.4, 3.55], [0, 1.0, .7], 39),
    pK(tS1, [5.1, 1.55, 5.0], [6.6, 1.6, 3.6], 36, [5.12, 1.55, 4.98], [6.6, 1.6, 3.6], 35, { m: 4 }),
    pK(tS2, [3.2, 1.9, 4.4], [-.8, 1.2, -.3], 46, [3.1, 1.9, 4.3], [-.8, 1.2, -.3], 45, { m: 6 }),
    pK(tPit, [-.25, 1.5, -1.55], [-1.2, .8, -.55], 42, [-.27, 1.5, -1.52], [-1.2, .8, -.55], 41, { m: 3 }),
    pK(tRe, [1.0, 1.5, 7.3], [2.7, 1.2, 5.1], 46, [1.02, 1.5, 7.25], [2.7, 1.2, 5.1], 45, { m: 5 }),
    pR(tTe, [-2.4, 1.2, 3.0], [0, .7, .9], 42, [-2.38, 1.2, 2.95], [0, .7, .9], 41),
    pK(tS3, [12, 3.5, 14], [0, 1.5, 0], 46, [11.5, 3.4, 13.5], [0, 1.5, 0], 46, { m: 18 }),
    pK(tLim, [2.4, 2.12, 2.95], [2.4, 2.15, 1.93], 30, [2.4, 2.12, 2.9], [2.4, 2.15, 1.93], 29, { m: 3 }),
    pK(tRpas, [-1.8, 1.5, 3.4], [-3.0, 1.4, 1.2], 40, [-1.82, 1.5, 3.38], [-3.0, 1.4, 1.2], 39, { m: 4 }),
    pM(tMon, [10, 280, 210], [12, 0, -30], 50, [12, 235, 165], [15, 0, -30], 50),
    pM(t50, [120.8, 5.2, -15], [125.2, .3, -24.6], 40, [121.2, 4.8, -15.6], [125.2, .3, -24.6], 38, { m: 30, z: -20, x: 120 }),
    pK(tEid, [5.8, 1.6, 8.4], [5.8, 1.2, 3.6], 54, [5.82, 1.6, 8.35], [5.8, 1.2, 3.6], 53, { m: 6 }),
    pK(tLej, [7.2, 1.5, 4.75], [8.2, 1.6, 3.6], 34, [7.22, 1.5, 4.72], [8.2, 1.6, 3.6], 33, { m: 4 }),
    pK(tMand, [6.2, 1.6, 8.8], [4.6, 1.1, 4.6], 48, [6.22, 1.6, 8.75], [5.0, 1.1, 4.8], 48, { m: 8 }),
    pK(tSue, [-1.6, 1.3, 4.2], [-3.4, 2.0, 1.2], 46, [-1.62, 1.3, 4.15], [-3.4, 2.1, 1.2], 45, { m: 5 }),
    pK(tLleg, [9.6, 1.7, .4], [7.0, 1.0, -2.7], 44, [6.4, 1.5, -.3], [5.2, .9, -2.8], 40, { m: 6 }),
    pR(tEnR, [2.6, 1.4, 3.6], [0, 1.0, .7], 40, [2.5, 1.4, 3.5], [0, 1.0, .7], 39),
    pR(tGal, [2.7, .55, 1.65], [.6, .8, .95], 46, [2.68, .55, 1.63], [.6, .82, .95], 45, { m: 3, x: 1, z: 1.15 }),
    pR(tSol, [-.5, 1.12, 1.95], [0, 1.62, .7], 36, [-.5, 1.12, 1.92], [0, 1.62, .7], 35, { m: 3 }),
    pR(tMira, [.9, 1.45, 2.3], [.1, 1.45, .7], 36, [.88, 1.45, 2.28], [.1, 1.45, .7], 35, { m: 3 }),
    pK(tArr, [3.0, 1.4, 3.4], [4.2, 1.0, -1.0], 48, [3.05, 1.4, 3.3], [4.6, 1.0, -1.4], 46, { m: 6 }),
    pK(tMaiz, [6.75, 1.32, -1.7], [5.2, 1.0, -2.45], 36, [6.72, 1.32, -1.72], [5.2, 1.0, -2.45], 35, { m: 3 }),
    pK(tHon, [5.2, 1.5, .3], [5.2, .95, -2.5], 48, [5.22, 1.5, .25], [5.2, .95, -2.5], 47, { m: 6 }),
    pK(tResp, [7.6, 1.5, 1.4], [7.0, 1.3, -.8], 46, [7.62, 1.5, 1.35], [7.0, 1.3, -.8], 45, { m: 5 }),
    pK(tRb, [6.0, 1.45, -.55], [4.3, 1.4, -1.65], 36, [5.98, 1.45, -.57], [4.3, 1.4, -1.65], 35, { m: 4 }),
    pK(tRd, [6.4, 1.5, 1.6], [6.4, 1.35, -.6], 40, [6.42, 1.5, 1.55], [6.4, 1.35, -.6], 39, { m: 5 }),
    pK(tOut, [-8, 4.5, 12], [3, 1, -1.5], 48, [-10, 5.2, 14], [3, 1, -1.5], 48, { m: 20 }) ];
  fotoPortada = P.foto(() => { dibujar(114.3); dibujar(114.3); return 114.3; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

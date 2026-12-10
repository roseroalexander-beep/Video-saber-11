  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    am: { cuerpo: 'm', piel: 'clara', pelo: '#7a3a22', peinado: 'cola', semilla: 91, aretes: true, ropa: { sup: { tipo: 'camiseta', color: '#2f3a5a', manga: 'larga', cuello: 'redondo' }, inf: { tipo: 'jean', color: '#2a3a5a' }, pies: { tipo: 'tenis', color: '#e8e8e8' } } },
    th: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'rizado', semilla: 104, ropa: { sup: { tipo: 'buzo', color: '#5a2f8a', cuello: 'capota' }, inf: { tipo: 'jean', color: '#1f2a44' }, pies: { tipo: 'tenis', color: '#f2f2f2' } } } }, P), { am: AM, th: TH } = R; ACT.push(AM, TH);
  const PE = P3D.ani.perro({ color: '#5a3a22', claro: '#d8b890', oscuro: '#2a1a10', silla: .6 }); sc.add(PE.raiz);
  const vW = P3D.medirVelocidad(TH, 'walk');
  TH.tramos = [['idle', -2, 94.1, .1], ['walk', 94.1, 94.6, .2, 1.2 / vW], ['idle', 94.6, 999, .2]];
  AM.tramos = [['idle', -2, 112.0, .1], ['walk', 112.0, 113.0, .25, 1.6 / vW], ['idle', 113.0, 127.0, .25], ['agree', 127.0, 129.0, .25], ['idle', 129.0, 999, .25]];
  TH.gestos = [[-2, tThi, 'concentracion'], [tThi, tNi, 'alegria'], [tS1, tS3, 'concentracion'], [tS3, tPero, 'concentracion'], [tPero, tToca, 'alegria'], [tToca, tSil, 'concentracion'], [tSil, tNada, 'preocupacion'], [tNada, tPue, 'neutro'], [tPue, tCon, 'sorpresa'], [tTer, 999, 'alegria']];
  AM.gestos = [[-2, tAmb, 'concentracion'], [tAmb, tThi, 'alegria'], [tThi, tNi, 'concentracion'], [tB, tC, 'concentracion'], [tSil, tPue, 'preocupacion'], [tPue, tCon, 'sorpresa'], [tBor, 999, 'alegria']];
  TH.habla = [[tThi + .3, tThi + 3.5], [tPero + .2, tPero + 1.8]]; AM.habla = [[tNi, tNi + 1.2], [tOye, tOye + .6]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head');
  /* las notas que toca Thiago: [tiempo, número de la nota (0 = 55 Hz), suena para el oído humano] */
  const NOT = [];
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => NOT.push([4.4 + i * .33, i % 9, true])); [[24.3, 2], [25.1, 3], [25.9, 4], [26.7, 5], [28.5, 0], [31.4, 1], [33.8, 1], [34.7, 2], [37.2, 6]].forEach(([a, n]) => NOT.push([a, n, true]));
  [58.6, 59.65, 60.6, 61.6, 62.8, 64.2, 69.3, 70.35, 71.55].forEach((a, n) => NOT.push([a, n, true])); NOT.push([72.6, 9, false], [89.6, 9, false], [108.2, 8, true], [125.4, 9, false]);
  const notaEn = t => { let q = null; for (const n of NOT) if (t >= n[0] && t < n[0] + 1.3) q = n; return q; };
  const tecla = n => 2 + 2 * n;
  /* ---------------------------- L · el laboratorio ---------------------------- */
  ESCENA.L = t => { AUD.visible = true; PE.raiz.visible = true;
    const q = notaEn(t), f = q ? 55 * Math.pow(2, q[1]) : 0; espectro(t, q && q[2] ? f : (q ? 28160 : 0)); pantallaSin(q ? q[1] + 1 : 0, 0);
    TEC.forEach((k, i) => { const on = q && tecla(q[1]) === i ? 1 - (t - q[0]) / 1.3 : 0; k.material.emissive.setRGB(on * .2, on * .8, on); k.position.y = .06 - .008 * (on > .5 ? 1 : 0); });
    /* anillos de sonido desde los monitores (solo si el oído humano lo oye) */
    CON.forEach((c, i) => { c.position.z = .16 + (q && q[2] ? .006 * Math.sin(t * 60) * (1 - (t - q[0]) / 1.3) : 0); });
    if (q && q[2]) { const u = (t - q[0]) / 1.3, nr = 2 + Math.min(4, q[1]); for (const x of [-1.5, 1.5]) for (let k = 0; k < nr; k++) { const r = (u * 1.6 + k / nr * .6) % 1.6; if (r < .05) continue; OND.pon(x, 1.14, -.72 + r * .1, r * .55, [0, 0, 0]); } }
    /* Thiago */
    let tx = 0, tz = .72, tr = PI, ag = 0; if (enE(t, [tAmb, tNi + 1.0])) tr = PI + .9 * U(tAmb, tAmb + .5, t) * (1 - U(tNi + .7, tNi + 1.0, t)); if (t >= 94.1 && t < tPue) { const u = sm(94.1, 94.6, t); tx = lp(0, 1.15, u); tz = lp(.72, -.3, u); tr = t < tNada ? 2.6 : .3; } if (t >= tPue && t < tBor) { tx = 1.15; tz = -.3; tr = lp(.3, 1.35, U(tPue, tPue + .5, t)); } if (t >= tBor && t < tResp) { tx = lp(1.15, 0, U(tBor - .4, tBor, t)); tz = lp(-.3, .72, U(tBor - .4, tBor, t)); tr = PI; } if (t >= tResp) { tx = 0; tz = .72; tr = lp(PI, PI + .9, U(tResp, tResp + .4, t)); } if (t >= 123.0) tr = PI;
    if (enE(t, [tCab, 94.1])) ag = .8 * pico(t, tCab, .8);
    pon(TH, tx, tz, tr); TH.pose(t); if (ag > 0) P3D.agachar(TH, 1, ag * .5, ag * .6);
    /* Ámbar */
    let ax = -2.2, az = -.75, ar = PI; if (enE(t, [tAmb, tNi + 1.2], [tOido, tPreg], [tPue, tCon], [tOye, tBor])) ar = lp(PI, .98 + 2 * PI, U(tAmb, tAmb + .4, t)) - (t > 30 ? 0 : 0); if (enE(t, [tOido, tPreg], [tPue, tBor])) ar = .98; if (enE(t, [tB, tC])) ar = .98; if (t >= 112.0) { const u = sm(112.0, 113.0, t); ax = lp(-2.2, -.75, u); az = lp(-.75, .95, u); ar = t < 113 ? .75 : 1.7; }
    pon(AM, ax, az, ar); AM.pose(t);
    const fT = fr(TH), rT = de(TH), cT = cb(TH), s2T = sp2(TH), fA = fr(AM), rA = de(AM), cA = cb(AM), s2A = sp2(AM);
    /* manos de Thiago sobre el teclado */
    SIN.updateMatrixWorld(true); const kpos = i => SIN.localToWorld(V3(-.53 + i * .046, .09, .14));
    if (tx === 0 && tz === .72 && tr === PI && !enE(t, [tThi, tNi + 1])) { const iD = q ? tecla(q[1]) : 15, iI = 5; man(TH, 'D', kpos(iD).add(V3(0, q && t - q[0] < .25 ? 0 : .025, 0)), 1, 'relajada'); if (!enE(t, [tToca + .3, tSil], [tS3, tLab])) man(TH, 'I', kpos(iI).add(V3(0, .025, 0)), 1, 'relajada'); }
    if (enE(t, [tThi + .3, tNi])) for (const s of [1, -1]) man(TH, s > 0 ? 'D' : 'I', s2T.clone().addScaledVector(fT, .3).addScaledVector(rT, s * (.35 + .1 * Math.sin(t * 3))).add(V3(0, .15, 0)), 1, 'abierta');
    if (enE(t, [tToca + .3, tSil])) man(TH, 'I', cT.clone().addScaledVector(rT, -.25).add(V3(0, .45, 0)), U(tToca + .3, tToca + .8, t), 'puno');
    if (enE(t, [tS3, tLab])) man(TH, 'I', cT.clone().addScaledVector(fT, .38).addScaledVector(rT, -.12).add(V3(0, -.2, 0)), 1, 'senalar');
    if (enE(t, [tPero, tToca])) man(TH, 'D', SIN.localToWorld(V3(.35 + .03 * Math.sin(t * 9), .1, -.08)), 1, 'senalar');
    if (enE(t, [tCab, 94.1])) man(TH, 'D', SIN.localToWorld(V3(.55, -.35, -.15)), 1, 'agarre');
    if (enE(t, [94.6, tNada])) man(TH, 'D', V3(1.45, 1.25 + .03 * Math.sin(t * 24), -.68), 1, 'senalar');
    /* Ámbar: el dedo arriba, la mano en la oreja, borrar la décima, chocar los cinco */
    AUD.position.copy(s2A.clone().add(V3(0, .26, 0)).addScaledVector(fA, .05)); AUD.rotation.set(0, ar, 0);
    if (enE(t, [tNi, tRep])) man(AM, 'D', cA.clone().addScaledVector(fA, .25).addScaledVector(rA, .15).add(V3(0, .1, 0)), pico(t, tNi, 2.3) > .3 ? 1 : pico(t, tNi, 2.3) * 3, 'senalar');
    if (enE(t, [tOido + .2, tPreg - .3])) man(AM, 'D', cA.clone().addScaledVector(rA, .12).add(V3(0, .02, 0)), pico(t, tOido + .2, 2.4) > .3 ? 1 : pico(t, tOido + .2, 2.4) * 3, 'abierta');
    if (enE(t, [tB, tC])) { man(AM, 'D', s2A.clone().addScaledVector(fA, .2).addScaledVector(rA, -.14).add(V3(0, -.1, 0)), 1, 'relajada'); man(AM, 'I', s2A.clone().addScaledVector(fA, .23).addScaledVector(rA, .14).add(V3(0, -.07, 0)), 1, 'relajada'); }
    if (enE(t, [tBor - .1, tTer + .4])) man(AM, 'D', V3(-2.05, .83, -1.42), pico(t, tBor - .1, 1.0) > .2 ? 1 : pico(t, tBor - .1, 1.0) * 5, 'senalar');
    if (enE(t, [113.3, 114.4])) { const c = cA.clone().lerp(cT, .5).add(V3(0, .25, 0)); man(AM, 'D', c, pico(t, 113.3, 1.1), 'abierta'); man(TH, 'D', c, pico(t, 113.3, 1.1), 'abierta'); }
    /* el perro del vigilante: dormido en la puerta; levanta la cabeza; entra y se sienta junto a Thiago */
    let px = 4.75, pz = 1.0, pg = -PI / 2, sen = 1, baja = .9, lad = 0, mira = 0, v = 0, cola = .2;
    if (enE(t, [72.5, 73.8])) baja = .9 - 1.0 * pico(t, 72.5, 1.3);
    if (t >= tPue) { baja = -.25 * U(tPue, tPue + .6, t); lad = .55 * U(98.4, 99.0, t) * (1 - U(103.5, 104, t)) + .45 * U(108.6, 109, t) * (1 - U(110.5, 111, t)); cola = t > 108.4 ? 1.5 : .4; }
    if (t >= 116.0) { const u = sm(116.0, 118.2, t); px = lp(4.75, 1.0, u); pz = lp(1.0, 1.35, u); pg = -PI / 2 - .3; sen = u > .95 ? 1 : 0; v = u > 0 && u < 1 ? 1.4 : 0; baja = 0; lad = enE(t, [125.6, 128.0]) ? .6 * pico(t, 125.6, 2.4) : 0; mira = enE(t, [118.3, 125]) ? -.3 : 0; cola = 1.4; if (enE(t, [126.2, 127.6])) baja = -.7 * pico(t, 126.2, 1.4); }
    PE.pose(t, { v, x: px, z: pz, giro: pg, sentado: sen, jadea: t > tPue ? 1 : .2, mira, baja, ladea: lad, cola });
    /* miradas: una por persona */
    let mT = kpos(12), kT = .6; if (enE(t, [tThi, tNi + 1])) { mT = cA; kT = .7; } if (enE(t, [tToca + .3, tSil])) { mT = cT.clone().add(V3(0, .5, -1)); kT = .5; } if (enE(t, [tCab, 94.1])) mT = SIN.localToWorld(V3(.55, -.35, -.15)); if (enE(t, [94.6, tNada])) mT = V3(1.5, 1.2, -.9); if (enE(t, [tNada, tPue])) { mT = P.cam.position; kT = U(tNada, tNada + .3, t); } if (enE(t, [tPue, tBor])) { mT = V3(4.6, .6, 1.0); kT = .8; } if (enE(t, [113.0, 116])) mT = cA; if (t >= 116) mT = V3(px, .5, pz); P3D.mirarA(TH, mT, kT);
    let mA = V3(-2.6, 1.05, -1.9), kA2 = .6; if (enE(t, [tAmb, tNi + 1.2], [tOido, tPreg], [tB, tC])) mA = cT; if (enE(t, [tPue, tBor])) mA = V3(4.6, .6, 1.0); if (enE(t, [tBor - .1, tTer + .4])) mA = V3(-2.05, .83, -1.42); if (t >= 113.0) mA = t > 118 ? V3(px, .5, pz) : cT; P3D.mirarA(AM, mA, kA2);
    /* turno: 9 notas y 8 saltos */
    if (enE(t, [tLab - .2, tPero])) { for (let i = 0; i < 9; i++) { const a = 79.4 + i * .17; if (t < a) continue; const s = Math.min(1, (t - a) * 6); NOTA.pon(-1.6 + i * .4, 1.8, .1, s); } for (let i = 0; i < 8; i++) { const a = 80.8 + i * .14; if (t < a) continue; ARCO.pon(-1.4 + i * .4, 1.83, .1, Math.min(1.5, (t - a) * 8) / 1.5 * 1.5, [0, 0, 0]); } EP(0, '9 notas', -.85, 2.32, .1, '#c8102e', K1(t, 80.4), .2); EP(1, '8 saltos', .85, 2.32, .1, '#7a2ad8', K1(t, 81.8), .2); }
  };
  /* ---------------------------- K · el concierto imaginado ---------------------------- */
  ESCENA.K = t => { AUD.visible = false; PE.raiz.visible = false; pon(TH, 0, -3.2, 0, .8); TH.pose(t); man(TH, 'I', cb(TH).addScaledVector(de(TH), -.25).add(V3(0, .45, 0)), 1, 'puno'); pon(AM, 6, -10, 0); AM.pose(t);
    for (let k = 0; k < 6; k++) for (let i = 0; i < 11; i++) { const id = i + k * 11; PUB.pon(600 - 5 + i + (k % 2) * .5, 0, 3.2 + k * 1.1, PI, .95 + .1 * hash(id), { m: 'quieto', f: hash(id) * 6 }, ['#3a3f4c', '#5a4a6a', '#2f3a5a', '#6a3a3a', '#3a5a4a'][id % 5], ['#f0c8a4', '#c89a78', '#a87a58', '#7a5238'][id % 4]); } };
  /* ---------------------------- planos ---------------------------- */
  const pL = (a, pA, mA, f, pB_, mB, f2, o, set = 'L', luz = 'lab') => [a, set, luz, pA, mA, f, pB_, mB, f2, Object.assign({ m: 5, z: mA[2], cara: .8 }, o)];
  PLANOS = [
    pL(4.2, [.35, 1.35, .75], [-.05, .95, .1], 34, [.3, 1.33, .72], [-.05, .95, .1], 33, { m: 3, z: .1 }),
    pL(t10, [3.4, 2.4, 2.8], [-.8, 1.1, -1.0], 46, [3.2, 2.3, 2.6], [-.8, 1.1, -1.0], 46, { m: 8, z: 0 }),
    pL(tSin, [.6, 1.15, .55], [0, .95, 0], 30, [.55, 1.14, .5], [0, .95, 0], 29, { m: 3, z: 0 }),
    pL(tAmb, [-1.12, 1.6, -.02], [-2.2, 1.5, -.75], 34, [-1.14, 1.6, -.04], [-2.2, 1.5, -.75], 33, { m: 3, z: -.75, x: -2.2 }),
    pL(tThi, [-.8, 1.6, 2.4], [-1.1, 1.35, 0], 42, [-.82, 1.6, 2.35], [-1.1, 1.35, 0], 41, { m: 5, z: 0 }),
    pL(tNi, [-1.12, 1.6, -.02], [-2.2, 1.5, -.75], 32, [-1.13, 1.6, -.03], [-2.2, 1.5, -.75], 31, { m: 3, z: -.75, x: -2.2 }),
    pL(tRep, [2.4, 1.3, .9], [1.5, 1.2, -.9], 40, [2.35, 1.3, .85], [1.5, 1.2, -.9], 39, { m: 4, z: -.9, x: 1.5 }),
    pL(tGra, [0, 1.4, 2.6], [0, 1.2, -.9], 46, [0, 1.4, 2.5], [0, 1.2, -.9], 46, { m: 6, z: -.5 }),
    pL(tCada, [-2.4, 1.15, -1.2], [-2.6, 1.05, -1.9], 34, [-2.41, 1.15, -1.22], [-2.6, 1.05, -1.9], 33, { m: 3, z: -1.9, x: -2.6 }),
    pL(t110, [1.0, 1.35, .4], [1.5, 1.15, -.85], 34, [1.01, 1.35, .39], [1.5, 1.15, -.85], 33, { m: 3, z: -.8, x: 1.5 }),
    pL(tOido, [-1.12, 1.6, -.02], [-2.2, 1.55, -.75], 30, [-1.13, 1.6, -.03], [-2.2, 1.55, -.75], 29, { m: 3, z: -.75, x: -2.2 }),
    pL(tPreg, [3.0, 2.2, 3.0], [-.5, 1.0, -.5], 44, [2.9, 2.15, 2.9], [-.5, 1.0, -.5], 44, { m: 8, z: 0 }),
    pL(tA, [0, 1.55, -.55], [0, 1.5, .72], 34, [0, 1.55, -.54], [0, 1.5, .72], 33, { m: 3, z: .7 }),
    pL(tB, [-1.12, 1.6, -.02], [-2.2, 1.5, -.75], 32, [-1.13, 1.6, -.03], [-2.2, 1.5, -.75], 31, { m: 3, z: -.75, x: -2.2 }),
    pL(tC, [.45, 1.15, .45], [.39, .96, .1], 26, [.45, 1.15, .44], [.39, .96, .1], 25, { m: 3, z: .1, x: .4 }),
    pL(tD, [-2.4, 1.15, -1.2], [-2.6, 1.05, -1.9], 34, [-2.41, 1.15, -1.22], [-2.6, 1.05, -1.9], 33, { m: 3, z: -1.9, x: -2.6 }),
    pL(tS1, [0, 1.55, -.55], [0, 1.4, .72], 40, [0, 1.55, -.54], [0, 1.4, .72], 39, { m: 3, z: .7 }),
    pL(60.0, [3.0, 1.2, .3], [4.7, .4, 1.0], 40, [3.02, 1.2, .32], [4.7, .4, 1.0], 39, { m: 4, z: 1, x: 4.5 }),
    pL(62.0, [0, 1.4, 2.6], [0, 1.2, -.9], 46, [0, 1.4, 2.5], [0, 1.2, -.9], 46, { m: 6, z: -.5 }),
    pL(tS2, [-.8, 1.6, 2.4], [-1.0, 1.3, -.2], 44, [-.82, 1.6, 2.35], [-1.0, 1.3, -.2], 43, { m: 6, z: 0 }),
    pL(70.4, [3.3, .8, .4], [4.7, .5, 1.0], 34, [3.31, .8, .41], [4.7, .5, 1.0], 33, { m: 3, z: 1, x: 4.6 }),
    pL(74.0, [0, 1.55, -.55], [0, 1.5, .72], 36, [0, 1.55, -.54], [0, 1.5, .72], 35, { m: 3, z: .7 }),
    pL(tLab, [0, 1.8, 2.6], [0, 1.75, 0], 44, [0, 1.8, 2.55], [0, 1.75, 0], 44, { m: 5, z: 0 }),
    pL(tPero, [.75, 1.45, .9], [.25, 1.05, 0], 36, [.74, 1.45, .88], [.25, 1.05, 0], 35, { m: 3, z: 0 }),
    pL(tToca, [0, 1.55, -.55], [0, 1.6, .72], 40, [0, 1.55, -.54], [0, 1.6, .72], 39, { m: 3, z: .7 }),
    pL(tSil, [2.8, 1.8, 2.6], [0, 1.1, 0], 44, [2.78, 1.8, 2.58], [0, 1.1, 0], 44, { m: 6, z: 0 }),
    pL(tCab, [1.4, 1.1, .6], [.3, .7, 0], 44, [1.38, 1.1, .58], [.3, .7, 0], 43, { m: 3, z: -.1 }),
    pL(tGol, [2.3, 1.4, .6], [1.4, 1.2, -.6], 40, [2.28, 1.4, .58], [1.4, 1.2, -.6], 39, { m: 4, z: -.6, x: 1.4 }),
    pL(tNada, [1.4, 1.6, 1.4], [1.15, 1.55, -.3], 32, [1.4, 1.6, 1.38], [1.15, 1.55, -.3], 31, { m: 3, z: -.3, x: 1.15 }),
    pL(tPue, [3.3, .8, .4], [4.7, .5, 1.0], 34, [3.31, .8, .41], [4.7, .5, 1.0], 33, { m: 3, z: 1, x: 4.6 }),
    pL(tOye, [2.6, 1.6, 2.4], [.6, 1.4, 0], 42, [2.58, 1.6, 2.38], [.6, 1.4, 0], 41, { m: 6, z: 0 }),
    pL(tCon, [0, 2.4, 11], [0, 1.9, -3], 32, [0, 2.35, 10.6], [0, 1.9, -3], 31, { m: 10, z: 0 }, 'K', 'sala'),
    pL(tBor, [-1.4, 1.35, -.8], [-2.0, .9, -1.45], 36, [-1.41, 1.35, -.81], [-2.0, .9, -1.45], 35, { m: 3, z: -1.45, x: -2.0 }),
    pL(tTer, [2.8, 1.6, 2.8], [.8, 1.1, 0], 44, [2.78, 1.6, 2.78], [.8, 1.1, 0], 44, { m: 6, z: 0 }),
    pL(tResp, [-.2, 1.6, 2.6], [-.5, 1.4, .4], 42, [-.22, 1.6, 2.58], [-.5, 1.4, .4], 41, { m: 5, z: .5 }),
    pL(117.0, [-1.9, 1.65, 2.55], [1.5, .95, .0], 54, [-1.88, 1.65, 2.53], [1.5, .95, .0], 53, { m: 5, z: 1, x: 1.5 }),
    pL(tOut, [-1.4, 1.7, 2.6], [1.0, .95, .2], 50, [-1.2, 1.9, 2.5], [1.0, .95, .2], 50, { m: 6, z: .6, x: 1 }) ];
  fotoPortada = P.foto(() => { dibujar(99.5); dibujar(99.5); return 99.5; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

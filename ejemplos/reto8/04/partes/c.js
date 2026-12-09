  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    an: { cuerpo: 'h', piel: 'clara', pelo: '#dcd8d0', peinado: 'corto', barba: 'pelo', semilla: 41, ropa: { sup: { tipo: 'camisa', color: '#7a8f5a', cuello: 'camisa', manga: 'larga', estampa: 'cuadros', color2: '#3d4f2e', esc: .12 }, inf: { tipo: 'pantalon', color: '#4a4438' }, pies: { tipo: 'botas', color: '#4a3424' }, extra: { correa: true }, cabeza: { tipo: 'aguadeno', color: '#e6dcc0', cinta: '#1f1f1f' } } },
    es: { cuerpo: 'm', piel: 'media', pelo: 'castano', peinado: 'cola', semilla: 8, aretes: true, ropa: { sup: { tipo: 'chaqueta', color: '#2f8a7a', interior: { color: '#f2efe6' } }, inf: { tipo: 'pantalon', color: '#3a4250' }, pies: { tipo: 'botas', color: '#5b3d28' } } } }, P), { an: AN, es: ES } = R; ACT.push(AN, ES);
  ES.tramos = [['idle', -2, 61.3, .1], ['sneak_pose', 61.3, 63.9, .35], ['idle', 63.9, 103.0, .35], ['sad_pose', 103.0, 104.5, .3], ['idle', 104.5, 111.0, .3], ['agree', 111.0, 112.9, .25], ['idle', 112.9, 129.2, .25], ['agree', 129.2, 131.2, .25], ['idle', 131.2, 999, .25]];
  AN.tramos = [['idle', -2, tSin + .2, .1], ['headShake', tSin + .2, tSin + 1.9, .25], ['idle', tSin + 1.9, 110.9, .25], ['agree', 110.9, 112.8, .25], ['idle', 112.8, 128.6, .25], ['agree', 128.6, 130.6, .25], ['idle', 130.6, 999, .25]];
  ES.gestos = [[-2, tFot, 'concentracion'], [tFot, tAni, 'alegria'], [tInv, tUna, 'concentracion'], [tB, tC, 'concentracion'], [tS1, tS2, 'concentracion'], [tPero, tDos, 'alegria'], [tC18, tBaja, 'preocupacion'], [103.0, 106.6, 'preocupacion'], [106.6, 107.6, 'alegria'], [107.6, 109.95, 'neutro'], [110.1, 111.0, 'sorpresa'], [111.0, 121.3, 'alegria'], [123.4, 127.2, 'sorpresa'], [127.2, 999, 'alegria']];
  AN.gestos = [[-2, tAni, 'concentracion'], [tAni, tCua, 'alegria'], [tSin, tPreg, 'preocupacion'], [tC, tD, 'concentracion'], [tS2, tS3, 'alegria'], [tEj, tPero, 'concentracion'], [tPero, tDos, 'sorpresa'], [tDos, tUn, 'concentracion'], [tUn, tBaja, 'neutro'], [tSon, 999, 'alegria']];
  ES.habla = [[tTre - .1, tTre + 1.1], [111.2, 112.4], [117.4, 118.6]]; AN.habla = [[tAni + .3, tAni + 2.2], [tCel, tCel + 1.1], [118.8, 120.0]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head'), ven = (L, t) => Math.max(0, ...L.map(([a, b]) => U(a - .35, a, t) * (1 - U(b, b + .45, t))));
  /* lugares: el ave en la rama principal P1, la segunda rama P2, la baranda P3 */
  const P1 = V3(.55, 1.395, -2.2), P2 = V3(-.35, 1.715, -2.55), P3 = V3(.15, 1.1, -1.27), P0 = V3(-1.3, 2.6, -4.3), PF = V3(3.8, 4.2, -7.5);
  const ryE = 2.57, ryEA = 5.03, ryA = 2.6, ryAE = 1.89;
  /* el salto del ave: [inicio, desde, hasta, duración, altura] ('L' = el lente de la cámara) */
  const HOPS = [[9.0, P0, P1, .7, .5], [55.9, P1, P2, .45, .3], [65.4, P2, P1, .45, .25], [122.0, P1, P3, .5, .35], [123.2, P3, 'L', .4, .22], [128.9, 'L', PF, 1.5, 1.2]];
  const qT = new THREE.Quaternion(), orienta = (p, m) => { CAMF.position.copy(p); CAMF.lookAt(m); return CAMF.quaternion.clone(); };
  /* ---------------------------- B · el mirador ---------------------------- */
  ESCENA.B = t => { [CAMF, BIN, TER, POC, CEL, LIB, LAP, GUI].forEach(o => { o.visible = true; }); AVE.g.visible = false;
    /* niebla del valle que se mueve, y la que rodea la rama al comienzo */
    for (let i = 0; i < 44; i++) { const x = -16 + ((hash(i) * 32 + t * (.12 + .1 * hash(i * 9))) % 32), z = -4.5 - 34 * hash(i * 3), y = -2.2 + 3.4 * hash(i * 5) + .25 * Math.sin(t * .3 + i); NIE.pon(x, y, z, 2.2 + 2.5 * hash(i * 7) * (1 - .45 * U(60, 90, t))); } const nb = 1 - U(10.2, 14, t); if (nb > 0) for (let i = 0; i < 10; i++) NIE.pon(-.6 + 2.2 * hash(i * 13) + .2 * Math.sin(t * .5 + i), 1.2 + .9 * hash(i * 17), -2.6 - 1.6 * hash(i * 19), .6 * nb + .2);
    RAY.material.opacity = .2 * U(104.0, 104.5, t) * (1 - U(106.3, 106.8, t)); RAY.visible = RAY.material.opacity > .001;
    /* posiciones de las dos personas */
    const eLado = t < 61.4 ? 0 : U(61.4, 63.7, t), exF = t >= tOut ? 1 : 0, kE = ven([[87.6, 101.0], [109.65, 121.3]], t), kA = ven([[87.5, 101.2], [109.35, 121.3]], t);
    const ex = exF ? -.25 : lp(-.6, -.25, eLado), ez = exF ? -.62 : lp(-.7, -.95, eLado); pon(ES, ex, ez, lp(ryE, ryEA, kE)); ES.pose(t); if (t > 61.3 && t < 63.9) P3D.agachar(ES, pico(t, 61.3, 2.6), .18, .25);
    pon(AN, -1.9, -.4, lp(ryA, ryAE, kA)); AN.pose(t);
    /* el ave */
    let av = P1.clone(), sal = 0, dirV = null; for (const [a, d0, d1, du, al] of HOPS) { if (t < a) break; const A = d0 === 'L' ? null : d0, Bq = d1 === 'L' ? null : d1; const la = () => { CAMF.updateMatrixWorld(true); return CAMF.localToWorld(V3(0, .05, .24)); }; const a0 = A || la(), b0 = Bq || la(); if (t < a + du) { const u = (t - a) / du; av = a0.clone().lerp(b0, sm(0, 1, u)); sal = al * 4 * u * (1 - u); dirV = b0.clone().sub(a0); } else { av = b0.clone(); sal = 0; dirV = null; } }
    const hE = cb(ES), aFr = Math.atan2(hE.x - av.x, hE.z - av.z); let giro = aFr, alas = 0, cab = [.55 * Math.sin(t * .8) + .25 * Math.sin(t * 2.3 + 1), .12 * Math.sin(t * 1.1)], baja = 0;
    if (dirV) { giro = Math.atan2(dirV.x, dirV.z); alas = .55; }
    if (enE(t, [12.9, 15.2], [65.9, 69.3])) cab[0] = 1.25 * U(13.05, 13.4, t) * (1 - U(14.9, 15.2, t)) + (t > 65 ? 1.3 * U(66.0, 66.3, t) : 0);
    if (enE(t, [tUna, tImp])) { cab = [.9 + .3 * Math.sin(t * 6), -.55]; alas = .12 + .05 * Math.sin(t * 11); }
    if (enE(t, [104.0, 107.6])) { alas = U(104.05, 104.5, t) * (1 - U(106.85, 107.2, t)); cab = [0, .1 * alas]; }
    if (t >= 107.35 && t < 122.0) { giro = aFr + PI * U(107.35, 107.8, t); cab = [t > 108.6 && t < 109.3 ? .9 * pico(t, 108.6, .7) : 0, 0]; }
    if (t >= 123.6 && t < 128.9) { giro = aFr; cab = [t > 125.0 && t < 127 ? -.5 * pico(t, 125.0, 2) : .3 * Math.sin(t * 2), -.2]; }
    if (t > 128.9) alas = .9 + .1 * Math.sin(t * 30);
    if (t > 8.95 && t < 130.4) AVE.pose(t, { x: av.x, y: av.y, z: av.z, giro, alas, salto: sal, cab, baja });
    /* la cámara de Estefanía: alzada, en el pecho, colgada, mirando su pantalla o horizontal (final) */
    const alz = ven([[12.9, 15.1], [50.9, 53.3], [65.0, 69.3], [101.3, 103.0], [106.85, 108.25]], t), colg = enE(t, [83.4, 101.0], [113.2, 121.3]), scr = ven([[tInv + .2, tUna - .1]], t);
    const fE = fr(ES), rE = de(ES), s2 = sp2(ES), ojo = hE.clone().addScaledVector(fE, .13).add(V3(0, .06, 0)), bAv = AVE.g.visible ? av.clone().add(V3(0, .15, 0)) : P1.clone().add(V3(0, .15, 0));
    let pC0, qC; if (colg) { pC0 = s2.clone().addScaledVector(fE, .14).add(V3(0, -.14, 0)); qC = orienta(pC0, pC0.clone().addScaledVector(fE, .25).add(V3(0, -1, 0))); }
    else if (exF) { pC0 = s2.clone().addScaledVector(fE, .3).add(V3(0, -.12, 0)); qC = orienta(pC0, pC0.clone().addScaledVector(fE, 1)); }
    else { const pP = s2.clone().addScaledVector(fE, .3).add(V3(0, -.2, 0)), qP = orienta(pP, pP.clone().addScaledVector(fE, 1).add(V3(0, -.55, 0))), pS = s2.clone().addScaledVector(fE, .3).add(V3(0, -.04, 0)), qS = orienta(pS, pS.clone().multiplyScalar(2).sub(hE)), qO = orienta(ojo, bAv); pC0 = pP.clone().lerp(pS, scr).lerp(ojo, alz); qC = qP.clone().slerp(qS, scr).slerp(qO, alz); }
    CAMF.position.copy(pC0); CAMF.quaternion.copy(qC); CAMF.updateMatrixWorld(true);
    if (!colg) { man(ES, 'D', CAMF.localToWorld(V3(.075, -.03, -.01)), 1, 'agarre'); man(ES, 'I', CAMF.localToWorld(V3(-.01, -.06, .17)), 1, 'agarre'); }
    /* Estefanía: «30.000 y listo» con el pulgar; se encoge de hombros con las dos manos */
    if (enE(t, [tTre - .3, tDos + .2])) man(ES, 'D', s2.clone().addScaledVector(fE, .3).addScaledVector(rE, .18).add(V3(0, .25, 0)), pico(t, tTre - .3, 2.3), 'pulgar');
    if (enE(t, [tUn, tBaja])) for (const s of [1, -1]) man(ES, s > 0 ? 'D' : 'I', s2.clone().addScaledVector(fE, .22).addScaledVector(rE, s * .32).add(V3(0, -.05, 0)), pico(t, tUn, 1.9), 'abierta');
    /* Aníbal: binoculares colgados o en los ojos */
    const fA = fr(AN), rA = de(AN), aS = sp2(AN), hA = cb(AN), kb = ven([[tC + .1, tD - .2]], t), bp = aS.clone().addScaledVector(fA, .14).add(V3(0, -.06, 0)).lerp(hA.clone().addScaledVector(fA, .17).add(V3(0, .09, 0)), kb); BIN.position.copy(bp); BIN.lookAt(bp.clone().addScaledVector(fA, 1).add(V3(0, kb > .5 ? 0 : -1.2, 0)));
    if (kb > 0) { man(AN, 'D', bp.clone().addScaledVector(rA, .045).add(V3(0, -.025, 0)), kb, 'agarre'); man(AN, 'I', bp.clone().addScaledVector(rA, -.045).add(V3(0, -.025, 0)), kb, 'agarre'); }
    /* la guía de muestra: Aníbal la enseña (15–20,5) y la hojea (29,4–33,5); Estefanía sostiene la portada (113,5–117) */
    GUI.visible = false; portada(U(114.3, 115.1, t));
    if (enE(t, [tAni, tCua + .5])) { GUI.visible = true; const g = aS.clone().addScaledVector(fA, .32).addScaledVector(rA, -.08).add(V3(0, -.02, 0)); GUI.position.copy(g); GUI.lookAt(P.cam.position); man(AN, 'I', g.clone().addScaledVector(rA, -.07).add(V3(0, -.06, 0)), U(tAni, tAni + .4, t), 'agarre'); if (enE(t, [16.4, 18.6])) man(AN, 'D', g.clone().add(V3(0, .02, 0)).addScaledVector(fA, .03), pico(t, 16.4, 2.2), 'senalar'); }
    if (enE(t, [tImp, tSolo])) { GUI.visible = true; const g = aS.clone().addScaledVector(fA, .3).add(V3(0, -.12, 0)); GUI.position.copy(g); GUI.lookAt(hA); man(AN, 'I', g.clone().addScaledVector(rA, -.08), 1, 'agarre'); man(AN, 'D', g.clone().addScaledVector(rA, .06 + .03 * Math.sin(t * 4)).add(V3(0, .05, 0)), 1, 'agarre'); P3D.mirarA(AN, g, 1); }
    if (enE(t, [113.2, 117.0])) { GUI.visible = true; const g = s2.clone().addScaledVector(fE, .3).add(V3(0, -.05, 0)); GUI.position.copy(g); GUI.lookAt(P.cam.position); GUI.updateMatrixWorld(true); for (const s of [1, -1]) man(ES, s > 0 ? 'D' : 'I', GUI.localToWorld(V3(-s * .11, -.07, -.01)), 1, 'agarre'); }
    /* termo y pocillo (69,6–76,2) */
    TER.position.set(-.85, .49, 2.55); TER.rotation.set(0, 0, 0); POC.position.set(-.6, .49, 2.55); POC.rotation.set(0, 0, 0);
    if (enE(t, [tS2, tS3])) { const c = aS.clone().addScaledVector(fA, .3).addScaledVector(rA, -.1).add(V3(0, -.3, 0)), sb = pico(t, 73.6, 1.6), cz = c.clone().lerp(hA.clone().addScaledVector(fA, .2).add(V3(0, .02, 0)), sb); POC.position.copy(cz).add(V3(0, -.04, 0)); POC.rotation.set(0, 0, 0); man(AN, 'I', cz, 1, 'agarre'); if (t < 73.4) { const vt = pico(t, 70.3, 2.4), tp = c.clone().addScaledVector(rA, .12).add(V3(0, .1, 0)); TER.position.copy(tp); TER.rotation.set(0, AN.raiz.rotation.y, 1.6 * vt); man(AN, 'D', tp.clone().add(V3(0, .1, 0)), 1, 'agarre'); } else man(AN, 'D', aS.clone().addScaledVector(fA, .15).addScaledVector(rA, .2).add(V3(0, -.25, 0)), 0, 'relajada'); for (let i = 0; i < 6; i++) { const u = (t * .45 + i / 6) % 1; VAP.pon(POC.position.x + .03 * Math.sin(i * 2 + t), POC.position.y + .08 + u * .3, POC.position.z, .04 + .06 * u); } P3D.mirarA(AN, cz, .7); }
    /* libreta y lápiz: el ejemplo (83,5–87,8) y las dos cuentas (92,9–100) */
    LIB.visible = LAP.visible = false; const kL = U(84.2, 86.9, t); libreta(kL);
    if (enE(t, [tEj - .2, tBaja])) { LIB.visible = LAP.visible = true; const tu = enE(t, [tEj - .2, tPero]), lp0 = tu ? V3(-1.58, 1.08, -.73) : aS.clone().addScaledVector(fA, .3).add(V3(0, -.14, 0)); LIB.position.copy(lp0); LIB.rotation.set(tu ? 0 : -.55, AN.raiz.rotation.y, 0, 'YXZ'); LIB.updateMatrixWorld(true); man(AN, 'I', LIB.localToWorld(V3(.04, -.035, -.05)), 1, 'abierta');
      const esc = enE(t, [84.2, 86.95]), lin = Math.min(3, Math.floor(kL * 3) + 1), aa = cl(kL * 3 - (lin - 1)), px = esc ? -.095 + (70 + 442 * aa) / 512 * .19 : -.03 + .05 * Math.sin(t * 7), pz = esc ? .13 - (126 + lin * 104) / 680 * .26 : -.02 + .02 * Math.sin(t * 2.3), ti = LIB.localToWorld(V3(-px, .006 + (esc || enE(t, [tDos, 99.0]) ? 0 : .04), pz));
      LAP.position.copy(ti); LAP.quaternion.copy(LIB.quaternion); LAP.rotateX(-.55); LAP.rotateZ(.65); LAP.updateMatrixWorld(true); man(AN, 'D', LAP.localToWorld(V3(0, .1, 0)), 1, 'agarre'); if (!enE(t, [tPero, tDos])) P3D.mirarA(AN, lp0, .9); else P3D.mirarA(AN, cb(ES), .6); }
    /* el celular: la foto escondida (103,6–106,2), se la muestra (109,6–111) y otra al final (127,5–128,4) */
    CEL.visible = false; const kc = ven([[103.9, 105.9], [127.4, 128.4]], t), km = ven([[109.75, 111.0]], t);
    if (kc > 0) { CEL.visible = true; const c = hA.clone().addScaledVector(fA, .32).addScaledVector(rA, .05).add(V3(0, -.08, 0)); CEL.position.copy(c); CEL.lookAt(hA); man(AN, 'D', c.clone().add(V3(0, -.05, 0)), kc, 'agarre'); }
    if (km > 0) { CEL.visible = true; const c = V3(-1.47, 1.38, -.55); CEL.position.copy(c); CEL.lookAt(cb(ES)); man(AN, 'D', c.clone().add(V3(0, -.05, 0)), km, 'agarre'); }
    if (!enE(t, [tImp, tSolo], [tS2, tS3], [tEj - .2, tBaja], [109.4, 111.0])) P3D.mirarA(AN, enE(t, [87.5, 101.2], [111.0, 121.3]) ? cb(ES) : bAv, .6);
    /* a dónde mira Estefanía: un solo objetivo por cuadro (mirarA se suma si se llama dos veces) */
    { let mT = enE(t, [87.6, 101.0], [109.65, 121.3]) ? cb(AN) : bAv.clone(), mk = .7; if (scr > 0) { mT.lerp(CAMF.localToWorld(V3(0, 0, -.06)), scr); mk = lp(.7, 1, scr); } if (enE(t, [113.2, 117.0])) { mT = GUI.position.clone(); mk = .6; } if (km > 0) mT.lerp(CEL.position, km); if (enE(t, [123.4, 124.6], [127.3, 128.9])) { mT = av.clone().add(V3(0, .12, 0)); mk = 1; }
      const kc1 = enE(t, [108.3, 109.45]) ? U(108.3, 108.6, t) : enE(t, [124.6, 127.3]) ? U(124.6, 125.0, t) * (1 - U(127.0, 127.3, t)) : 0; if (kc1 > 0) { mT.lerp(P.cam.position, kc1); mk = lp(mk, 1, kc1); } P3D.mirarA(ES, mT, mk); }
  };
  /* ---------------------------- planos ---------------------------- */
  const pB = (a, pA, mA, f, pB_, mB, f2, o) => [a, 'B', a < 61 ? 'alba' : 'manana', pA, mA, f, pB_, mB, f2, Object.assign({ m: 6, z: mA[2], cara: .8 }, o)];
  PLANOS = [
    pB(4.2, [6.0, 4.2, 5.5], [-1.5, 0, -6], 46, [4.6, 3.2, 3.8], [-1, .4, -5], 45, { m: 20, z: -4 }),
    pB(tSal, [-.2, 1.6, -1.05], [.5, 1.5, -2.2], 34, [-.15, 1.58, -1.1], [.5, 1.48, -2.2], 32, { m: 4, z: -2.2, x: .5 }),
    pB(tFot, [-.77, 1.74, .03], [.5, 1.45, -2.2], 40, [-.8, 1.73, -.05], [.5, 1.45, -2.2], 39, { m: 4, z: -1 }),
    pB(tAni, [-1.6, 1.45, -2.2], [-1.85, 1.35, -.4], 36, [-1.62, 1.45, -2.1], [-1.85, 1.35, -.4], 35, { m: 4, z: -.5, x: -1.9 }),
    pB(tCua, [2.5, 1.55, -.3], [-1.2, 1.3, -.6], 42, [2.3, 1.53, -.2], [-1.2, 1.3, -.6], 41, { m: 6, z: -.6 }),
    pB(tInv, [-.25, 1.48, -1.8], [-.6, 1.38, -.7], 36, [-.28, 1.48, -1.75], [-.6, 1.38, -.7], 35, { m: 4, z: -.7, x: -.6 }),
    pB(tUna, [-.05, 1.5, -1.4], [.55, 1.48, -2.2], 28, [-.03, 1.5, -1.42], [.55, 1.48, -2.2], 27, { m: 3, z: -2.2, x: .5 }),
    pB(tImp, [-1.45, 1.22, -1.6], [-1.9, 1.38, -.45], 38, [-1.47, 1.22, -1.56], [-1.9, 1.38, -.45], 37, { m: 4, z: -.5, x: -1.9 }),
    pB(tSolo, [.6, 2.3, 2.7], [0, 1.2, -4], 46, [.5, 2.2, 2.4], [0, 1.2, -4], 46, { m: 12, z: -1 }),
    pB(tSin, [-1.35, 1.55, -1.95], [-1.9, 1.5, -.4], 36, [-1.37, 1.55, -1.9], [-1.9, 1.5, -.4], 35, { m: 4, z: -.4, x: -1.9 }),
    pB(tPreg, [2.3, 1.5, -2.7], [-.4, 1.35, -1.0], 40, [2.1, 1.48, -2.5], [-.4, 1.35, -1.0], 40, { m: 8, z: -1.5 }),
    pB(tOpc, [-.05, 1.55, -1.4], [.55, 1.53, -2.2], 25, [-.03, 1.55, -1.42], [.55, 1.53, -2.2], 24, { m: 3, z: -2.2, x: .5 }),
    pB(tB, [-.45, 1.62, -1.95], [-.6, 1.6, -.7], 30, [-.46, 1.62, -1.9], [-.6, 1.6, -.7], 29, { m: 4, z: -.7, x: -.6 }),
    pB(tC, [-1.6, 1.62, -1.85], [-1.9, 1.6, -.4], 30, [-1.62, 1.62, -1.8], [-1.9, 1.6, -.4], 29, { m: 4, z: -.4, x: -1.9 }),
    pB(tD, [2.8, 2.0, -.8], [0, 1.5, -2.4], 40, [2.7, 1.95, -.85], [0, 1.5, -2.4], 40, { m: 8, z: -2 }),
    pB(tS1, [-2.7, 1.3, -1.15], [-.4, 1.0, -.95], 40, [-2.6, 1.28, -1.1], [-.4, 1.0, -.95], 40, { m: 6, z: -1 }),
    pB(tN, [1.8, 1.4, -.3], [-.1, 1.35, -1.8], 42, [1.7, 1.38, -.35], [-.1, 1.35, -1.8], 42, { m: 6, z: -1.5 }),
    pB(tS2, [-1.1, 1.45, -1.75], [-1.85, 1.3, -.45], 40, [-1.12, 1.45, -1.71], [-1.85, 1.3, -.45], 39, { m: 4, z: -.4, x: -1.9 }),
    pB(tS3, [1.4, 1.5, -.6], [-.25, 1.35, -.95], 38, [1.36, 1.5, -.62], [-.25, 1.35, -.95], 37, { m: 4, z: -.95 }),
    pB(tEj, [-1.62, 1.72, -.65], [-1.58, 1.08, -.73], 32, [-1.62, 1.71, -.65], [-1.58, 1.08, -.73], 31, { m: 3, z: -.6, x: -1.8, cara: .3 }),
    pB(tPero, [-.8, 1.6, 1.9], [-1.07, 1.35, -.67], 42, [-.83, 1.59, 1.8], [-1.07, 1.35, -.67], 41, { m: 5, z: -.7 }),
    pB(tDos, [-2.9, 1.6, .9], [-1.3, 1.3, -.6], 40, [-2.85, 1.59, .86], [-1.3, 1.3, -.6], 39, { m: 5, z: -.6 }),
    pB(tC18, [-.9, 1.6, -1.9], [-.3, 1.55, -.95], 32, [-.88, 1.6, -1.88], [-.3, 1.55, -.95], 31, { m: 4, z: -.95 }),
    pB(tUn, [-.8, 1.6, 1.9], [-1.07, 1.35, -.67], 42, [-.83, 1.59, 1.8], [-1.07, 1.35, -.67], 41, { m: 5, z: -.7 }),
    pB(tBaja, [2.6, 1.45, -1.25], [.1, 1.35, -1.6], 42, [2.5, 1.44, -1.25], [.1, 1.35, -1.6], 41, { m: 6, z: -1.5 }),
    pB(104.0, [-.1, 1.55, -1.35], [.55, 1.55, -2.2], 32, [-.06, 1.55, -1.4], [.55, 1.55, -2.2], 31, { m: 3, z: -2.2, x: .5 }),
    pB(105.97, [2.6, 1.45, -1.25], [.1, 1.35, -1.6], 42, [2.55, 1.44, -1.25], [.1, 1.35, -1.6], 41, { m: 6, z: -1.5 }),
    pB(108.0, [.15, 1.6, -1.85], [-.3, 1.52, -.95], 34, [.14, 1.6, -1.82], [-.3, 1.52, -.95], 33, { m: 4, z: -.95 }),
    pB(tSon, [-.8, 1.6, 1.9], [-1.07, 1.35, -.67], 42, [-.83, 1.59, 1.8], [-1.07, 1.35, -.67], 41, { m: 5, z: -.7 }),
    pB(109.8, [-1.2, 1.47, -.63], [-1.47, 1.38, -.55], 30, [-1.21, 1.47, -.63], [-1.47, 1.38, -.55], 29, { m: 3, z: -.6, x: -1.4, cara: .3 }),
    pB(110.65, [-.8, 1.6, 1.9], [-1.07, 1.35, -.67], 42, [-.83, 1.59, 1.8], [-1.07, 1.35, -.67], 41, { m: 5, z: -.7 }),
    pB(tResp, [-1.2, 1.4, -.62], [-.5, 1.4, -.88], 44, [-1.19, 1.4, -.63], [-.5, 1.4, -.88], 43, { m: 4, z: -.85, cara: .4 }),
    pB(117.0, [-.6, 1.7, 2.2], [-1.07, 1.3, -.67], 44, [-.62, 1.69, 2.1], [-1.07, 1.3, -.67], 43, { m: 6, z: -.7 }),
    pB(tOut, [1.6, 1.45, -1.9], [-.3, 1.2, -1.0], 38, [1.55, 1.44, -1.85], [-.3, 1.2, -1.0], 37, { m: 5, z: -1.2 }),
    pB(124.3, [.35, 1.4, -1.8], [-.05, 1.38, -.95], 38, [.33, 1.4, -1.77], [-.05, 1.38, -.95], 37, { m: 4, z: -.95 }),
    pB(127.4, [1.9, 1.7, -2.6], [-.9, 1.3, -.6], 44, [1.85, 1.69, -2.55], [-.9, 1.3, -.6], 44, { m: 8, z: -1 }) ];
  fotoPortada = P.foto(() => { dibujar(104.9); dibujar(104.9); return 104.9; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

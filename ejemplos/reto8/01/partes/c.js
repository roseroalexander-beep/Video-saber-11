  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    mi: { cuerpo: 'm', piel: 'triguena', pelo: 'negro', peinado: 'mono', aretes: true, semilla: 12, ropa: { sup: { tipo: 'camisa', color: '#eef3f6', cuello: 'camisa', manga: 'larga', dentro: true }, inf: { tipo: 'pantalon', color: '#2f3f5a' }, pies: { tipo: 'botas', color: '#4a3424' }, extra: { chaleco: '#f28a1c' }, cabeza: { tipo: 'casco', color: '#f6f6f2' } } },
    ab: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', semilla: 21, ropa: { sup: { tipo: 'polo', color: '#7fc4e8', manga: 'corta', cuello: 'polo' }, inf: { tipo: 'jean', color: '#2f4a6e' }, pies: { tipo: 'tenis', color: '#ffffff' }, extra: { chaleco: '#b8e02a' }, cabeza: { tipo: 'casco', color: '#f2c22e' } } },
    ca: { cuerpo: 'h', piel: 'clara', pelo: '#b9b4ac', peinado: 'corto', barba: 'pelo', semilla: 33, ropa: { sup: { tipo: 'camisa', color: '#fbfbf8', cuello: 'camisa', manga: 'corta' }, inf: { tipo: 'pantalon', color: '#1f2a44' }, pies: { tipo: 'zapato', color: '#14181c' }, cabeza: { tipo: 'gorra', color: '#1f2a44' } } } }, P), { mi: MI, ab: AB, ca: CA } = R; ACT.push(MI, AB, CA);
  MI.tramos = [['idle', -2, tResp + .3, .1], ['agree', tResp + .3, tResp + 3.2, .2], ['idle', tResp + 3.2, 999, .2]]; AB.tramos = [['idle', -2, tPun, .1], ['agree', tPun, tPri + 1.2, .2], ['idle', tPri + 1.2, tEnv + .2, .2], ['sad_pose', tEnv + .2, tQui + .6, .25], ['idle', tQui + .6, tResp + .5, .25], ['agree', tResp + .5, tResp + 3.4, .2], ['idle', tResp + 3.4, 999, .2]]; CA.tramos = [['idle', -2, 999, .1]];
  MI.gestos = [[-2, tReg, 'concentracion'], [tPre, tOpc, 'preocupacion'], [tS1, tS2, 'concentracion'], [tS2, tS3, 'preocupacion'], [tS3, tEnE, 'concentracion'], [tEnE, tAbd, 'alegria'], [tAso, tArr, 'sorpresa'], [tArr, tEnv, 'alegria'], [tEnv, tResp, 'concentracion'], [tResp, 999, 'alegria']];
  AB.gestos = [[-2, tS2, 'concentracion'], [tS2, tS3, 'alegria'], [tAbd, tLoq, 'alegria'], [tEnv, tResp, 'preocupacion'], [tResp, 999, 'alegria']];
  CA.gestos = [[-2, tSin, 'neutro'], [tSin, tReg, 'preocupacion'], [tB, tP0, 'preocupacion'], [tLoq, tCap, 'alegria'], [tCap, tSeg, 'concentracion'], [tSeg, tBoc, 'sorpresa'], [tBoc, tAso, 'preocupacion'], [tQui, tCom, 'neutro'], [tOut, 999, 'alegria']];
  MI.habla = [[17.9, 19.6], [tS1 + .3, tPri + 1.5], [tMir + .1, tSub + 2], [tResp + .2, tResp + 3.4]]; AB.habla = [[tResp + .4, tResp + 3.6]]; CA.habla = [[tSin + .3, tSin + 1.2], [tSeg + 1.2, tSeg + 1.8]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2');
  const zsB = t => t < 114.6 ? 0 : 1.35 * Math.pow(t - 114.6, 1.25), barco = t => { BB.visible = true; BB.position.set(0, yW(t) + .03 * Math.sin(t * 1.3), zsB(t)); BB.rotation.set(.004 * Math.sin(t * .9), 0, .006 * Math.sin(t * 1.1)); BB.updateMatrixWorld(true); };
  const CAB = [0, 1, 2, 3].map(() => en(SE, Cy(.035, .035, 1, 6), NEG, 0, 0, 0, { s: false }));
  const cable = (m, a, b) => { const d = b.clone().sub(a); m.scale.y = d.length(); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  /* ---------------------------- E · la esclusa ---------------------------- */
  const nada = () => { CHA.visible = TAZ.visible = TA.visible = TC.visible = false; };
  ESCENA.E = t => { nada(); barco(t); AGc.position.y = yW(t); tAg.offset.set(t * .006, t * .011); tAl.offset.set(t * .004, t * .009); puerta(1, t < 12.4 ? 1 : 1 - U(12.4, 14.8, t)); puerta(0, U(110.9, 113.6, t)); RELE.hora(lp(712, 728, cl((t - 5) / 120)));
    MU.forEach((g, i) => { const z = Math.min(g.z0 + zsB(t), g.z0 > 0 ? 20.5 : 15.6); g.position.z = z; g.position.y = .87; cable(CAB[i], V3(g.s * 7.0, 2.0, z + (g.z0 > 0 ? -1.6 : 1.6)), BB.localToWorld(V3(g.s * 3.2, 2.1, g.z0 > 0 ? 9 : -7))); });
    const ri = t > SUB[0] && t < SUB[1] ? (nivel(8 * cl((t + .05 - SUB[0]) / (SUB[1] - SUB[0]))) - nivel(8 * cl((t - .05 - SUB[0]) / (SUB[1] - SUB[0])))) * 2.4 : 0; if (t > 78.6 && t < SUB[1] + .3) burbujas(t, cl(t < SUB[0] ? .45 * cl((t - 78.6) / 1.2) : .15 + ri * .9), yW(t)); gaviotas(t, 4, 14, 2, 16, 7);
    /* turno: lo que sube el agua cada 2 minutos, junto a la regla */
    if (t > SUB[0] && t < tAbd) { [['+4 m', 2, -7.5], ['+3 m', 4, -4.0], ['+2 m', 6, -1.5], ['+0 m', 8, .4]].forEach(([tx, m, y], i) => { const a = SUB[0] + (SUB[1] - SUB[0]) * m / 8 - .12; if (t > a) EP(2 + i, tx, 4.2, y, 15.9, i === 3 ? '#1e4fa8' : '#c8102e', K1(t, a), .8); }); if (t > SUB[1] + .25) EP(0, '9 metros más arriba', 1.6, 2.9, 15.6, '#1f7a4a', K1(t, SUB[1] + .25), .8); }
    /* Migdalia se asoma desde el balcón de la torre */
    if (enE(t, [tAso, tArr])) { const k = U(tAso, tAso + .35, t); pon(MI, -11.05, 8.0, PI / 2, 9.69); MI.pose(t); P3D.inclinar(MI, .30 * k); man(MI, 'D', V3(-10.2, 10.66, 8.35), 1, 'agarre'); man(MI, 'I', V3(-10.2, 10.66, 7.62), 1, 'agarre'); P3D.mirarA(MI, V3(0, 1.5, 0), k); }
    /* final: el capitán en el alerón del puente */
    if (t > tOut - .1) { const w = BB.localToWorld(V3(4.05, 6.51, -8.35)); pon(CA, w.x, w.z, PI / 2 - .35, w.y); CA.pose(t); const sa = pico(t, tOut + .2, 3.4), k = U(130.9, 131.45, t); if (sa > .01) man(CA, 'D', P3D.huesoEn(CA, 'Head').addScaledVector(fr(CA), .18).addScaledVector(de(CA), .30 + .08 * Math.sin(t * 9)).add(V3(0, .22, 0)), Math.min(1, sa * 3), 'abierta'); ponChaleco(t, k, w.clone().add(V3(.5, .55, .5)), 1); if (t > 131.7) P3D.mirarA(CA, P.cam.position, U(131.7, 132.1, t)); } };
  /* ---------------------------- chaleco salvavidas: 0 en el gancho, 1 puesto ---------------------------- */
  const GANCHO = V3(O.P + 1.05, 1.62, .42);
  function ponChaleco(t, k, desde = GANCHO, tam = 1) { CHA.visible = true; const c = sp2(CA).add(V3(0, -.13, 0)).addScaledVector(fr(CA), .015), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, CA.raiz.rotation.y, 0)), q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(.12, -.4, .05)), e = spring(k * 1.15, 14, .5); CHA.position.copy(desde).lerp(c, cl(e)); CHA.quaternion.copy(q0).slerp(q, cl(e)); CHA.scale.setScalar(tam * (1 + .08 * Math.sin(PI * cl(k)))); }
  /* ---------------------------- P · el puente ---------------------------- */
  const tazaMano = (t, k = 0) => { const h = P3D.huesoEn(CA, 'Head'), bas = sp2(CA).addScaledVector(fr(CA), .30).addScaledVector(de(CA), -.17).add(V3(0, -.20, 0)), boca = h.clone().addScaledVector(fr(CA), .13).add(V3(0, -.08, 0)), T = bas.lerp(boca, k); man(CA, 'I', T, 1, 'agarre'); TAZ.visible = true; TAZ.position.copy(mh(CA, 'I')).addScaledVector(fr(CA), .02).add(V3(0, .03, 0)); TAZ.rotation.set(-.5 * k, CA.raiz.rotation.y + PI / 2, 0); return TAZ.position.clone(); };
  ESCENA.P = t => { nada(); vistaP(t > 87.7 ? 1 : 0); pon(CA, -.15, .6, 0); const hop = enE(t, [101.2, 101.6]) ? .08 * pico(t, 101.2, .4) : 0; CA.raiz.position.y = hop; const sq = enE(t, [101.55, 101.8]) ? .05 * pico(t, 101.55, .25) : 0; CA.raiz.scale.set(1 + sq, 1 - sq, 1 + sq); CA.pose(t); TC.visible = true; TAZ.visible = CHA.visible = false;
    /* taza: en la mano hasta la bocina; después, en la consola */
    const sorbo = pico(t, 20.7, 1.5) + pico(t, 45.6, 1.7) + pico(t, 95.1, 1.5); let tz = null; if (t < 102.25) tz = tazaMano(t, cl(sorbo)); else { TAZ.visible = true; TAZ.position.set(O.P + .55, 1.1, 2.25); TAZ.rotation.set(0, 0, 0); }
    if (enE(t, [101.15, 102.3])) for (let i = 0; i < 40; i++) { const u = t - 101.15 - hash(i) * .06; if (u < 0) continue; const p = (tz || TAZ.position).clone(); p.x += (hash(i * 3) - .5) * .5 * u; p.z += (.15 + hash(i * 5) * .4) * u; p.y += (.9 + hash(i * 7)) * u - 4.9 * u * u; if (p.y > .02) CAF.pon(p.x, p.y, p.z, 1 + hash(i) * .6); }
    /* reloj de pulsera: mira la hora, impaciente */
    const rel = Math.max(pico(t, 20.3, 2.0), enE(t, [48.4, 55.29]) ? pico(t, 48.4, 6.0) : 0); if (rel > .01) { const w = P3D.huesoEn(CA, 'Head').addScaledVector(fr(CA), .36).addScaledVector(de(CA), .08).add(V3(0, -.13, 0)); man(CA, 'D', w, cl(rel * 2.5), 'relajada'); P3D.mirarA(CA, w, cl(rel * 2.5)); }
    /* tableta: suena en la consola, la toma, la mira */
    const tom = U(96.2, 96.6, t), suel = U(100.8, 101.0, t), alza = 0; if (t < 96.2 || t > 101.0) { TC.position.set(O.P - .55, 1.07, 2.2); TC.rotation.set(-PI / 2, 0, 0); TC.children[1].material.emissiveIntensity = t > 94.9 && t < 96.2 ? .6 + .6 * Math.max(0, Math.sin(t * 9)) : .3; } else { const T = sp2(CA).addScaledVector(fr(CA), .30).addScaledVector(de(CA), .20).add(V3(0, -.10 + alza, 0)), D = V3(O.P - .55, 1.1, 2.2); man(CA, 'D', D.lerp(T, tom * (1 - suel)), 1, 'agarre'); TC.position.copy(mh(CA, 'D')).addScaledVector(fr(CA), .03).add(V3(0, .05, 0)); TC.lookAt(P3D.huesoEn(CA, 'Head')); P3D.mirarA(CA, TC.position, tom * (1 - U(98.3, 98.6, t))); if (t > 98.3) P3D.mirarA(CA, P3D.huesoEn(CA, 'Head').addScaledVector(fr(CA), 2).add(V3(0, .25, 0)), U(98.3, 98.6, t)); }
    /* bocina */ const ti = U(100.95, 101.15, t) * (1 - U(101.6, 101.9, t)), ja = U(101.15, 101.35, t) * (1 - U(101.6, 101.9, t)); CORm.position.y = -1.0 - .26 * ja; CORl.scale.y = 1 + .26 * ja; CORl.position.y = -.5 - .13 * ja; if (ti > .01) man(CA, 'D', COR.getWorldPosition(V3(0, 0, 0)).add(V3(0, -1.0 - .26 * ja, 0)), ti, 'agarre');
    /* chaleco: gancho → puesto (102,45) → gancho (109,6) */
    const k1 = U(102.45, 102.85, t), k2 = U(109.6, 110.15, t), ag = pico(t, 102.15, .5); if (ag > .01) man(CA, 'I', GANCHO.clone().add(V3(0, .08, 0)), ag, 'agarre'); ponChaleco(t, t < 109.6 ? k1 : 1 - k2); const ci = pico(t, 102.65, .5) + pico(t, 109.3, .55); if (ci > .01) { const c = sp2(CA).addScaledVector(fr(CA), .24).add(V3(0, -.12, 0)); man(CA, 'D', c.clone().addScaledVector(de(CA), .07), ci, 'agarre'); man(CA, 'I', c.clone().addScaledVector(de(CA), -.07), ci, 'agarre'); }
    /* silencio: mira a la cámara, resignado; después, muy digno, se acomoda la gorra */
    if (enE(t, [103.15, 104.1])) P3D.mirarA(CA, P.cam.position, U(103.15, 103.45, t)); const go = pico(t, 110.15, .75); if (go > .01) man(CA, 'D', P3D.huesoEn(CA, 'Head').addScaledVector(fr(CA), .16).addScaledVector(de(CA), .05).add(V3(0, .13, 0)), go, 'abierta'); if (enE(t, [110.1, 111.2])) P3D.mirarA(CA, P3D.huesoEn(CA, 'Head').addScaledVector(fr(CA), 2).add(V3(0, .9, 0)), pico(t, 110.1, 1.1)); };
  /* ---------------------------- S · la sala de control ---------------------------- */
  const palanca = (i, k) => { PAL[i].b.rotation.x = -.55 + 1.1 * k; }, pomo = i => PAL[i].b.localToWorld(V3(0, .44, 0));
  const explica = (p, t, k = 1) => { for (const s of [1, -1]) man(p, s > 0 ? 'D' : 'I', sp2(p).addScaledVector(fr(p), .30 + .05 * Math.sin(t * 3.1 + s)).addScaledVector(de(p), s * (.16 + .05 * Math.sin(t * 2.3 + s))).add(V3(0, -.05 + .06 * Math.sin(t * 2.7 + s * 1.3), 0)), k, 'abierta'); };
  const rie = (p, t, f = 0, k = 1) => { p.raiz.position.y += .035 * k * Math.abs(Math.sin(t * 8 + f)); P3D.inclinar(p, k * (-.2 - .09 * Math.sin(t * 8 + f))); P3D.mirarA(p, P3D.huesoEn(p, 'Head').addScaledVector(fr(p), 2).add(V3(0, 1.1, 0)), .55 * k); };
  ESCENA.S = t => { nada(); RELS.hora(lp(712, 728, cl((t - 5) / 120))); palanca(0, U(15.7, 16.4, t) - .12 * pico(t, 15.45, .3)); palanca(1, U(76.9, 77.6, t) - .15 * pico(t, 76.55, .35)); TA.visible = false;
    /* Migdalia: en la consola, de espaldas; o vuelta hacia la sala */
    let mx = -.55, mz = -2.1, mr = PI; if (enE(t, [17.9, tSin], [tPre, tOpc], [tD, tP1], [tEnv, 999])) { mr = .35; mz = -1.8; } if (enE(t, [tS1, tS3])) { mx = -.35; mz = -1.55; mr = .8; } if (enE(t, [tEnv, 999])) { mx = .25; mz = -1.05; mr = .75; } pon(MI, mx, mz, mr); MI.pose(t);
    if (enE(t, [15.3, 17.0])) man(MI, 'D', pomo(0), U(15.3, 15.6, t) * (1 - U(16.6, 17.0, t)), 'agarre'); if (enE(t, [76.3, 78.2])) man(MI, 'D', pomo(1), U(76.3, 76.6, t) * (1 - U(77.8, 78.2, t)), 'agarre');
    if (enE(t, [22.4, tPre], [88.6, 94.9])) { const c = V3(O.S - .55, 1.0, -2.45); man(MI, 'D', c.clone().add(V3(.22, 0, 0)), 1, 'abierta'); man(MI, 'I', c.clone().add(V3(-.22, 0, 0)), 1, 'abierta'); }
    if (enE(t, [tPre, tOpc], [tD, tP1])) { const f = P3D.huesoEn(MI, 'Head'); man(MI, 'D', f.clone().addScaledVector(fr(MI), .12).addScaledVector(de(MI), .03).add(V3(0, -.12, 0)), U(tPre + .2, tPre + .6, t) + U(tD + .2, tD + .6, t), 'relajada'); }
    if (enE(t, [tS1, tS2], [tMir, tS3 - .3])) explica(MI, t); if (enE(t, [tS2, tS3])) P3D.mirarA(MI, P3D.huesoEn(AB, 'Head'), 1);
    /* Abdiel: con la tableta; se adelanta y envía; se encoge */
    let ax = 1.7, az = -.9, ar = -.35; if (enE(t, [tS1, tS3])) { ax = 1.25; az = -.55; ar = -.9; } if (enE(t, [tEnv, 999])) { ax = 1.25; az = -.6; ar = -.75; } pon(AB, ax, az, ar); AB.pose(t);
    const conTab = t < tEnv + .3; if (conTab) { P3D.sostener(AB, 1, TA, { adelante: .30, alto: -.08, ancho: .36 }); TA.visible = true; if (enE(t, [26.8, 35.2], [89.2, 92.4])) { const k = pico(t % 1.3, .1, .5); man(AB, 'D', TA.position.clone().addScaledVector(fr(AB), .02).add(V3(.03, .02 + .03 * (1 - k), 0)), 1, 'senalar'); } }
    if (enE(t, [92.45, 94.45])) { const k = U(92.6, 93.6, t), e = TA.position.clone().addScaledVector(fr(AB), .02); man(AB, 'D', e.add(V3(.06 - .04 * k, .16 - .14 * k, 0)), 1, 'senalar'); }
    if (enE(t, [tS2, tS3 - .2])) { man(AB, 'D', sp2(AB).addScaledVector(fr(AB), .34).addScaledVector(de(AB), .16).add(V3(0, .08 + .02 * Math.sin(t * 4), 0)), U(tS2, tS2 + .4, t), 'pulgar'); P3D.dedos(AB, 'Left', 'relajada'); }
    if (enE(t, [tEnv, tQui])) { const k = U(tEnv, tEnv + .45, t); TA.visible = true; const c = sp2(MI).addScaledVector(fr(MI), .32).add(V3(0, -.06, 0)); TA.position.copy(c); TA.lookAt(P3D.huesoEn(MI, 'Head')); man(MI, 'I', c.clone().addScaledVector(de(MI), -.13), k, 'agarre'); man(MI, 'D', c.clone().addScaledVector(de(MI), .02).addScaledVector(fr(MI), .02).add(V3(0, .05 - .04 * pico(t, 108.0, .3), 0)), k, 'senalar'); }
    if (enE(t, [tResp, 999])) { const k = U(tResp, tResp + .5, t) * (1 - .6 * U(118, 120, t)); rie(MI, t, 0, k); rie(AB, t, 1.3, k); man(MI, 'D', P3D.huesoEn(MI, 'Head').addScaledVector(fr(MI), .1).add(V3(0, -.1, 0)), k * (1 - U(116, 117, t)), 'abierta'); man(AB, 'D', sp2(AB).addScaledVector(fr(AB), .2).add(V3(0, -.28, 0)), k, 'abierta'); man(AB, 'I', sp2(AB).addScaledVector(fr(AB), .2).addScaledVector(de(AB), -.1).add(V3(0, -.26, 0)), k, 'abierta'); if (t > tResp + 2.6) { P3D.mirarA(MI, P3D.huesoEn(AB, 'Head'), .8); P3D.mirarA(AB, P3D.huesoEn(MI, 'Head'), .8); } } };
  /* ---------------------------- planos (coordenadas del set) ---------------------------- */
  const pE = (a, pA, mA, f, pB, mB, f2, o) => [a, 'E', 'dia', pA, mA, f, pB, mB, f2, Object.assign({ m: 22, z: mA[2], cara: .6 }, o)], pS = (a, pA, mA, f, pB, mB, f2, o) => [a, 'S', 'sala', pA, mA, f, pB, mB, f2, Object.assign({ m: 6, z: -1, x: 0, cara: .9 }, o)], pP = (a, pA, mA, f, pB, mB, f2, o) => [a, 'P', 'puente', pA, mA, f, pB, mB, f2, Object.assign({ m: 6, z: .6, x: 0, cara: .95 }, o)];
  PLANOS = [
    pE(4.2, [-20, 27, -44], [0, -6, 0], 44, [-12, 19, -32], [0, -6, 2], 42, { m: 30, z: 0 }),
    pE(tMed, [24, 15, 64], [0, -2, 4], 42, [19, 12, 54], [0, -3, 4], 41, { m: 34, z: 8 }),
    pE(tCar, [0, 6.2, -24], [0, -8.2, 1], 44, [0, 5.2, -21.5], [0, -8.2, 2], 44, { m: 20, z: -4 }),
    pE(tCam, [9.5, 6.0, -27], [0, -5, -17], 42, [8.6, 5.2, -25.5], [0, -5, -17], 41, { m: 14, z: -17 }),
    pS(tMig, [1.55, 1.48, -2.2], [-.5, 1.32, -2.05], 42, [1.4, 1.46, -2.25], [-.5, 1.3, -2.1], 40),
    pS(17.9, [-.25, 1.58, -.55], [-.55, 1.52, -1.8], 34, [-.3, 1.58, -.6], [-.55, 1.53, -1.8], 33),
    pP(tSin, [-.95, 1.42, 2.15], [-.1, 1.5, .55], 38, [-.85, 1.42, 2.0], [-.1, 1.52, .55], 37),
    pS(tReg, [2.75, 1.52, .95], [1.62, 1.34, -.9], 38, [2.6, 1.5, .8], [1.62, 1.35, -.9], 36),
    pS(tAlc, [2.75, 1.78, .55], [.1, 1.45, -3.6], 44, [2.55, 1.74, .35], [-.1, 1.45, -3.6], 43),
    pE(t6m, [9.0, 2.3, 17.5], [6.5, .4, -4], 44, [9.0, 2.3, 16.2], [6.0, .2, -4], 44, { m: 16, z: 4, x: 6 }),
    pS(tPre, [-.2, 1.58, -.5], [-.55, 1.5, -1.8], 34, [-.25, 1.57, -.62], [-.55, 1.52, -1.8], 33),
    pE(tOpc, [-6, 9, -26], [0, -4, 0], 42, [-3, 8, -10], [0, -4, 8], 42, { m: 24, z: 0 }),
    pP(tB, [-1.05, 1.52, 2.2], [-.1, 1.45, .5], 40, [-.95, 1.5, 2.05], [-.1, 1.46, .5], 38),
    pE(tC, [-26, 10, -12], [0, -4, -1], 42, [-24, 9, -8], [0, -4, 0], 42, { m: 26, z: -2 }),
    pS(tD, [.6, 1.55, 2.0], [.5, 1.35, -1.4], 44, [.5, 1.52, 1.75], [.5, 1.36, -1.4], 43),
    pS(tS1, [.4, 1.52, 1.75], [.45, 1.38, -1.1], 40, [.36, 1.5, 1.55], [.45, 1.39, -1.1], 38),
    pE(62.6, [0, 3.0, -16], [0, -1, 10], 44, [0, 5.0, 6], [0, 0, 40], 44, { m: 26, z: 4 }),
    pS(tS2, [2.4, 1.55, 1.3], [1.0, 1.38, -.85], 40, [2.25, 1.53, 1.15], [1.0, 1.38, -.9], 38),
    pS(tS3, [1.15, 1.58, -1.05], [-.15, 1.28, -2.4], 42, [1.05, 1.56, -1.15], [-.15, 1.26, -2.4], 40),
    pE(tFor, [-4.0, 4.0, -7], [-.5, -9, 1], 44, [-3.8, 3.6, -5], [-.5, -9, 2], 43, { m: 16, z: 0 }),
    pE(tEnE, [-3.7, 3.3, 16.8], [3.6, -4.6, 15.4], 46, [-3.3, 4.1, 16.6], [3.6, -2.2, 15.4], 46, { m: 12, z: 14 }),
    pS(tAbd, [2.7, 1.55, 1.15], [1.45, 1.36, -.6], 38, [2.5, 1.52, .95], [1.45, 1.36, -.65], 36),
    pS(tDib, [2.2, 1.5, .28], [1.58, 1.45, -.78], 34, [2.1, 1.49, .2], [1.58, 1.45, -.78], 33),
    pP(tLoq, [1.0, 1.58, 2.25], [-.1, 1.38, .55], 40, [.9, 1.56, 2.1], [-.1, 1.4, .55], 38),
    pP(tSeg, [-.7, 1.56, 1.65], [-.15, 1.58, .55], 34, [-.66, 1.56, 1.55], [-.15, 1.58, .55], 32),
    pP(tBoc, [-1.7, 1.66, 2.5], [.15, 1.6, .75], 42, [-1.6, 1.64, 2.35], [.15, 1.6, .75], 42),
    pP(tCha, [-.35, 1.52, 2.6], [.1, 1.28, .55], 38, [-.3, 1.5, 2.5], [.1, 1.28, .55], 37),
    pE(tAso, [-8.0, 11.0, 9.7], [-10.95, 10.85, 8.0], 40, [-8.1, 10.95, 9.55], [-10.95, 10.9, 8.0], 39, { m: 8, z: 8, x: -11 }),
    pE(tArr, [-11.6, 11.8, 8.4], [0, 1, 0], 44, [-11.2, 11.6, 8.2], [0, 1.5, 0], 43, { m: 26, z: 0 }),
    pS(tEnv, [.6, 1.55, 1.75], [.6, 1.35, -.9], 40, [.55, 1.53, 1.55], [.6, 1.36, -.9], 38),
    pP(tQui, [-.4, 1.55, 2.55], [.1, 1.32, .55], 38, [-.35, 1.53, 2.45], [.1, 1.33, .55], 37),
    pE(tCom, [16, 7, 44], [0, -.5, 17], 42, [13, 6, 40], [0, -.5, 17], 42, { m: 24, z: 16 }),
    pS(tResp, [.72, 1.55, 1.45], [.72, 1.45, -.85], 40, [.66, 1.54, 1.3], [.72, 1.46, -.85], 38),
    pE(tDb2, [-7, 1.4, 74], [0, 3, 20], 40, [-6, 1.6, 70], [0, 3, 26], 40, { m: 30, z: 26 }),
    pE(tDc, [22, 24, 52], [0, 0, 22], 42, [18, 20, 70], [0, 0, 40], 42, { m: 34, z: 40 }) ];
  /* el plano final sigue al barco */
  const fin = [tOut, 'E', 'dia', [0, 0, 0], [0, 0, 0], 38, null, null, null, { m: 10, z: 0, cara: .8 }]; PLANOS.push(fin);
  preCam = t => { if (t >= tOut - .5) { const b = V3(0, yW(t), zsB(t)); fin[3] = [b.x + 6.9, b.y + 7.95, b.z - 6.2]; fin[4] = [b.x + 4.0, b.y + 7.8, b.z - 8.3]; fin[5] = 36; fin[9].x = 4; fin[9].z = b.z - 8; } };
  fotoPortada = P.foto(() => { dibujar(103.7); dibujar(103.7); return 103.7; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

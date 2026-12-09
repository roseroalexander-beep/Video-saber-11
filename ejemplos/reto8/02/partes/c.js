  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    te: { cuerpo: 'm', piel: 'media', pelo: '#aaa59d', peinado: 'mono', gafas: true, aretes: true, semilla: 41, ropa: { sup: { tipo: 'blusa', color: '#f6efe2', manga: 'remangada', cuello: 'redondo', dentro: true }, inf: { tipo: 'pantalon', color: '#4a5a6a' }, pies: { tipo: 'zapato', color: '#6b4a30' }, extra: { delantal: '#3f8fa0' }, cabeza: { tipo: 'panuelo', color: '#e4572e' } } },
    em: { cuerpo: 'h', piel: 'media', pelo: 'castano', peinado: 'corto', escala: .72, semilla: 8, ropa: { sup: { tipo: 'camiseta', color: '#e0383e', manga: 'corta', cuello: 'redondo' }, inf: { tipo: 'jean', color: '#3d5a80', doblez: true }, pies: { tipo: 'tenis', color: '#f4f4f4' } } } }, P), { te: TE, em: EM } = R; ACT.push(TE, EM);
  const vR = P3D.medirVelocidad(EM, 'run') * .72;
  EM.tramos = [['run', -2, 13.6, .1, .85], ['idle', 13.6, tEmm, .2], ['agree', tEmm + .3, tCom + .4, .2], ['idle', tCom + .4, tLe, .2], ['run', tLe, tJun - .1, .08, 1], ['idle', tJun - .1, tResp + .3, .2], ['agree', tResp + .3, tResp + 2.6, .2], ['idle', tResp + 2.6, 999, .2]]; TE.tramos = [['idle', -2, tResp, .1], ['agree', tResp, tResp + 3, .2], ['idle', tResp + 3, 999, .2]];
  TE.gestos = [[-2, tAzu, 'concentracion'], [tFal, tCad, 'preocupacion'], [tCad, tPre, 'alegria'], [tPre, tA, 'concentracion'], [tS1, tCal, 'concentracion'], [tCal, tEmm, 'alegria'], [tCor, tJun, 'sorpresa'], [tJun, tSob, 'concentracion'], [tSob, tSal, 'preocupacion'], [tSal, tResp, 'sorpresa'], [tResp, 999, 'alegria']];
  EM.gestos = [[-2, tCad, 'alegria'], [tCad, tA, 'concentracion'], [tA, tP1, 'concentracion'], [tS1, tEmm, 'concentracion'], [tEmm, tCor, 'alegria'], [tCor, tSob, 'alegria'], [tDes, tAso, 'concentracion'], [tAso, tSal, 'sorpresa'], [tSal, tSi, 'neutro'], [tSi, tResp, 'preocupacion'], [tResp, 999, 'alegria']];
  TE.habla = [[tCad + .4, tEsq + 4.5], [tJun + .4, tFor + .4], [tResp + .2, tResp + 3.4]]; EM.habla = [[tLin + .1, tCom + .9], [tResp + .4, tResp + 3.0]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cabz = p => P3D.huesoEn(p, 'Head');
  /* punto pegado a un hueso: se mide en la pose de base y sigue al hueso */
  const pegado = (p, hueso, off) => { const b = p.huesos[hueso], q = new THREE.Quaternion(); let L = null; return () => { b.getWorldQuaternion(q); if (!L) L = off.clone().applyQuaternion(q.clone().invert()); return P3D.huesoEn(p, hueso).add(L.clone().applyQuaternion(q)); }; };
  const narizEM = () => { const h = cabz(EM), up = h.clone().sub(P3D.huesoEn(EM, 'Neck')).normalize(), m = EM.ojos[0].getWorldPosition(V3(0, 0, 0)).add(EM.ojos[1].getWorldPosition(V3(0, 0, 0))).multiplyScalar(.5), fw = m.clone().sub(h); fw.addScaledVector(up, -fw.dot(up)).normalize(); return m.addScaledVector(up, -.03).addScaledVector(fw, .03); };
  const corre = (p, t, a, x0, z0, x1, z1, v) => { const d = V3(x1 - x0, 0, z1 - z0), L = d.length(); d.normalize(); const s = Math.min(L, v * Math.max(0, t - a)); pon(p, x0 + d.x * s, z0 + d.z * s, Math.atan2(d.x, d.z), 0, p === EM ? .72 : 1); };
  const perro = (t, o) => { PE.raiz.visible = true; PE.pose(t, Object.assign({ v: 0, y: 0, giro: 0, jadea: 1 }, o)); };
  const brocha = (p, l = 'D') => { PIN.visible = true; PIN.position.copy(mh(p, l)).addScaledVector(fr(p), .02); PIN.quaternion.setFromUnitVectors(V3(0, 1, 0), fr(p).multiplyScalar(.6).add(V3(0, .8, 0)).normalize()); };
  const latas = (L) => L.forEach(([x, z, ry = 0, tapa = 1], i) => { const g = TAR[i]; g.visible = true; g.position.set(x, 0, z); g.rotation.set(0, ry, 0); g.ta.position.set(0, .222, 0); g.ta.rotation.set(0, 0, 0); g.ta.visible = tapa > 0; });
  /* ---------------------------- C · la calle ---------------------------- */
  ESCENA.C = t => { [...TAR, TV, PIN, ...MIT, NAR, GOT].forEach(o => { o.visible = false; }); PE.raiz.visible = false; if (NPE) NPE.visible = false; RELT.hora(lp(470, 485, cl((t - 5) / 120)) + (t > tLe ? 200 : 0));
    /* zócalos: amarillos solo en el turno (se pintan uno a uno) y después en el remate */
    PZ.forEach((m, i) => { const a = 85.0 + i * .33; m.material = (t > a && t < 91.24) ? MZa : MZv; });
    /* gente del fondo colgando banderines (paso 3) y paseando */
    for (let i = 0; i < 6; i++) { const z = -18 - i * 5.5, x = (i % 2 ? 1 : -1) * (3.2 + (i % 3) * .6); GEN.pon(x + .25 * Math.sin(t * .4 + i), 0, z + .5 * Math.sin(t * .3 + i), 1, [0, (i % 2 ? -1 : 1) * .6 + .3 * Math.sin(t + i), 0], ['#e4572e', '#29a3a3', '#f2c14e', '#5b7fde', '#ffffff', '#7fb069'][i], ['#f0c8a4', '#c89a78', '#a87a58'][i % 3]); }
    /* Emmanuel y el perro bajan corriendo por la calle */
    if (t < 13.6) { corre(EM, t, 4.2, 1.5, 16, -1.2, -24, vR * .85); EM.pose(t); perro(t, { v: 2.2, x: 2.2 - .07 * (t - 4.2), z: 15 - 2.2 * (t - 4.2), giro: PI + .07 }); }
    /* Teresita pinta, agachada frente a su pared */
    const tePinta = (t, z = -3.0, k = 1) => { pon(TE, -6.35, z, -PI / 2); TE.pose(t); P3D.agachar(TE, k, .42, .3); const s = Math.sin(t * 5.2); man(TE, 'D', V3(-6.93, .55 + .12 * s, z + .1 + .1 * Math.cos(t * 2.6)), k, 'agarre'); brocha(TE); man(TE, 'I', V3(-6.75, .62, z - .45), k, 'abierta'); };
    if (enE(t, [tTer, tAzu])) tePinta(t, -3.0);
    /* el tarro amarillo, vacío: lo voltea y cae una gota */
    if (enE(t, [tAzu, tCad])) { pon(TE, -5.6, -2.6, -.45); TE.pose(t); const k = U(tFal + .1, tFal + .7, t), c = sp2(TE).addScaledVector(fr(TE), .34).add(V3(0, -.2 + .1 * k, 0)); TV.visible = true; TV.position.copy(c); TV.rotation.set(PI * k, TE.raiz.rotation.y, 0); man(TE, 'D', c.clone().addScaledVector(de(TE), .1), 1, 'agarre'); man(TE, 'I', c.clone().addScaledVector(de(TE), -.1), 1, 'agarre'); const g = t - (tFal + 1.4); if (g > 0 && g < 1.2) { GOT.visible = true; GOT.position.copy(c).add(V3(0, -.12 - 4.9 * g * g, 0)); } if (t > 21.9) P3D.mirarA(TE, V3(7.1, 4.3, -11.2), U(21.9, 22.4, t)); }
    /* Teresita le explica a Emmanuel; el perro escucha */
    const pareja = (t, o = {}) => { pon(TE, -5.4, -2.05, -PI / 2 + .3); TE.pose(t); pon(EM, -5.0, -1.2, -PI / 2 - .25, 0, .72); EM.pose(t); if (!o.sinPerro) perro(t, { x: -4.45, z: -.45, giro: -PI / 2 - .2, sentado: 1, mira: .2 * Math.sin(t * .8), ladea: .25 * pico(t, 31.5, 1.2) + .2 * pico(t, 47.5, 1.5), cola: .6 }); };
    if (enE(t, [tCad, tPre])) { pareja(t); for (const s of [1, -1]) man(TE, s > 0 ? 'D' : 'I', sp2(TE).addScaledVector(fr(TE), .3 + .05 * Math.sin(t * 3 + s)).addScaledVector(de(TE), s * .17).add(V3(0, -.04 + .07 * Math.sin(t * 2.4 + s), 0)), 1, 'abierta'); P3D.mirarA(EM, cabz(TE), .9); }
    /* la pregunta: Teresita piensa */
    if (enE(t, [tPre, tA])) { pon(TE, -5.4, -2.05, -PI / 2 + .45); TE.pose(t); man(TE, 'D', cabz(TE).addScaledVector(fr(TE), .1).addScaledVector(de(TE), .03).add(V3(0, -.11, 0)), U(tPre + .2, tPre + .6, t), 'relajada'); }
    /* las opciones y el paso 1: Emmanuel cuenta con los dedos */
    if (enE(t, [tA, tS2])) { pareja(t); const n = Math.floor((t * 1.3) % 5), c = sp2(EM).addScaledVector(fr(EM), .22).add(V3(0, .02, 0)); man(EM, 'I', c.clone().addScaledVector(de(EM), -.08), 1, 'abierta'); man(EM, 'D', c.clone().addScaledVector(de(EM), .05).add(V3(0, .04, 0)), 1, n < 2 ? 'senalar' : 'agarre'); P3D.mirarA(EM, c, .8); if (t > tS1) { const s = Math.sin(t * 2.1); man(TE, 'D', V3(-6.1 + .1 * s, .62, -1.55), 1, 'agarre'); brocha(TE); } }
    /* pasos 2 y 3: limpia el pincel; la calle se llena de banderines */
    if (enE(t, [tS2, tS3])) { pon(TE, -5.25, 1.7, -PI / 2 + .35); TE.pose(t); const c = BAN.localToWorld(V3(.1, .62, -.45)), s = Math.sin(t * 4); man(TE, 'D', c.clone().add(V3(.02 * s, .08 + .05 * Math.cos(t * 4), .02 * Math.cos(t * 4))), 1, 'agarre'); brocha(TE); man(TE, 'I', c.clone().add(V3(-.05, -.05, .14)), 1, 'abierta'); pon(EM, -4.75, 2.55, -PI / 2 - .5, 0, .72); EM.pose(t); P3D.mirarA(EM, c, .7); perro(t, { x: -4.6, z: .95, giro: -PI / 2 + .6, sentado: 1, jadea: 1 }); }
    /* turno 1: dos tarros y los quince zócalos se pintan uno a uno */
    if (enE(t, [tCal, tEmm])) { latas([[-5.9, 3.1], [-5.6, 3.4]]); const i = cl(Math.floor((t - 85.0) / .33), 0, 14), z = 2.5 - i; pon(TE, -6.3, z + .35, -PI / 2); TE.pose(t); P3D.agachar(TE, 1, .42, .3); man(TE, 'D', V3(-6.93, .55 + .15 * Math.sin(t * 19), z + .15 * Math.cos(t * 19)), 1, 'agarre'); brocha(TE); if (t > 85.5) EP(0, '2 tarros', -5.45, 1.15, 3.1, '#c8102e', K1(t, 85.5), .5); if (t > 89.6) EP(6, '15 zócalos · 2,4 m²', -6.2, 1.5, -4.5, '#1f7a4a', K1(t, 89.6), .7); }
    /* Emmanuel cuenta muy seguro; corre a la tienda; vuelve abrazado a tres tarros */
    if (enE(t, [tEmm, tLe])) { pon(EM, -5.0, -1.2, -PI / 2 - .2, 0, .72); EM.pose(t); const n = Math.floor((t - tEmm) * 2.4) % 4; man(EM, 'D', sp2(EM).addScaledVector(fr(EM), .26).addScaledVector(de(EM), .1).add(V3(0, .14 + .03 * n, 0)), 1, n % 2 ? 'senalar' : 'pulgar'); pon(TE, -6.35, -3.0, -PI / 2); TE.pose(t); perro(t, { x: -4.55, z: -2.45, giro: -PI / 2 + .25, sentado: 1, mira: .3, cola: 1 }); }
    if (enE(t, [tLe, tTr])) { corre(EM, t, tLe, -5.0, -1.2, 5.9, -8.4, vR * 1.0); EM.pose(t); perro(t, { v: 2.4, x: -4.55 + 3.4 * (t - tLe), z: -2.45 - 2.2 * (t - tLe), giro: 2.15 }); pon(TE, -6.35, -3.0, -PI / 2); TE.pose(t); }
    if (enE(t, [tTr, tCor])) { const u = t - (tTr + .75); if (u > 0) { corre(EM, t, tTr + .75, 6.6, -8.6, 3.5, -6.3, vR); EM.pose(t); llevaTres(t); } }
    if (enE(t, [tCor, tJun])) { corre(EM, t, tCor, 2.2, -5.2, -3.6, -1.4, vR); EM.pose(t); llevaTres(t); pon(TE, -5.6, -2.2, .5); TE.pose(t); perro(t, { x: -4.6, z: -3.0, giro: .4, sentado: 1, cola: 1.4 }); }
    /* turno 2: dos mitades forman un solo cuadro */
    if (enE(t, [tJun, tSob])) { pon(TE, -6.3, 2.0, PI / 2); TE.pose(t); P3D.agachar(TE, 1, .3, .45); const k = U(105.1, 106.6, t), d = .16 * (1 - k), C0 = BAN.localToWorld(V3(.04, .478, 0)), P1 = C0.clone().add(V3(-.06, 0, .06 + d)), P2 = C0.clone().add(V3(.06, 0, -.06 - d)); MIT.forEach((m, i) => { m.visible = true; m.position.copy(i ? P2 : P1); m.rotation.set(0, 0, 0); }); man(TE, 'D', P1.clone().add(V3(.02, .03, -.02)), 1, 'senalar'); man(TE, 'I', P2.clone().add(V3(-.02, .03, .02)), 1, 'senalar'); P3D.mirarA(TE, C0, 1); if (t > 105.2) { const q = 1 - U(107.1, 107.3, t); EP(7, '½', P1.x + .03, .6, P1.z - .03, '#f0a500', K1(t, 105.3) * q, .08); EP(8, '½', P2.x - .03, .6, P2.z + .03, '#f0a500', K1(t, 105.5) * q, .08); } if (t > 107.3) EP(9, '1 cuadro', C0.x, .63, C0.z, '#1f7a4a', K1(t, 107.3), .12); }
    /* el tarro que sobra: lo destapa, se asoma… y sale con la nariz amarilla */
    const cuatro = () => latas([[-5.95, 2.95], [-5.65, 3.2], [-6.15, 3.3]]);
    if (enE(t, [tSob, 999])) { cuatro(); TV.visible = true; TV.position.set(-4.95, 0, .42); TV.rotation.set(0, 0, 0); TV.children[2].visible = true; const ab = U(tDes + .6, tDes + .95, t); TV.ta.position.set(.06 * ab, .222 + .05 * ab, .14 * ab); TV.ta.rotation.set(1.2 * ab, 0, 0); TV.ta.visible = true; if (t > tDes + .95) { TV.ta.position.set(.12, .01, .3); TV.ta.rotation.set(0, 0, 0); } }
    if (t >= tOut) { pon(EM, -4.55, .3, .2, 0, .72); EM.pose(t); }
    if (enE(t, [tSob, tOut])) { pon(EM, -4.95, .05, t > tResp + .2 ? -.9 : 0, 0, .72); EM.pose(t); const ag = U(tDes + .2, tDes + .6, t) * (1 - U(tDes + 1.0, tDes + 1.3, t)) + U(tAso - .2, tAso + .4, t) * (1 - U(tSal + .1, tSal + .35, t)), mete = U(tSal - 1.1, tSal - .05, t) * (1 - U(tSal + .1, tSal + .3, t)); if (ag > .01) { P3D.agachar(EM, ag, .26, .35 + .55 * mete); man(EM, 'D', V3(-4.88, .26, .42), U(tDes + .2, tDes + .5, t) * (1 - U(tDes + 1.0, tDes + 1.2, t)), 'agarre'); man(EM, 'I', V3(-5.06, .23, .46), ag, 'abierta'); P3D.mirarA(EM, V3(-4.95, .15, .42), ag); } if (t > tSal) { NAR.visible = true; NAR.position.copy(narizEM()); NAR.scale.setScalar(.016); } if (enE(t, [113.9, tResp])) P3D.mirarA(EM, P.cam.position, U(113.9, 114.25, t)); }
    if (enE(t, [tSob, 999])) { if (t >= tOut) pon(TE, -5.5, .55, .3); else pon(TE, -5.9, .95, t > tResp ? -2.0 : .9); TE.pose(t); if (t > tResp) { TE.raiz.position.y += .03 * Math.abs(Math.sin(t * 8)) * (1 - U(122, 124, t)); P3D.inclinar(TE, (-.18 - .08 * Math.sin(t * 8)) * (1 - U(122, 124, t))); man(TE, 'I', sp2(TE).addScaledVector(fr(TE), .16).add(V3(0, -.24, 0)), 1 - U(122, 123, t), 'abierta'); man(TE, 'D', cabz(TE).addScaledVector(fr(TE), .11).add(V3(0, -.1, 0)), pico(t, tResp + .2, 3.2), 'abierta'); } }
    /* el perro: se acerca al tarro, mete el hocico, y queda con la nariz amarilla */
    if (enE(t, [tSob, 999])) { const a = U(tDc, tDc + 1.6, t), hu = pico(t, tDd - .2, 1.2); perro(t, { v: enE(t, [tDc, tDc + 1.6]) ? 1.0 : 0, x: t > tOut + .1 ? -4.9 : lp(-3.3, -4.6, a), z: t > tOut + .1 ? 1.3 : lp(1.6, .95, a), giro: t > tOut + .1 ? .25 : lp(-1.2, -2.4, a), sentado: t > tOut + .3 ? 1 : 0, baja: .9 * hu, mira: .1 * Math.sin(t), cola: 1.2, jadea: t > tOut }); if (NPE) NPE.visible = t > tDd + .4; }
  };
  /* Emmanuel corre abrazado a tres tarros (uno encima de otro) */
  function llevaTres(t) { const c = sp2(EM).addScaledVector(fr(EM), .2).add(V3(0, -.12, 0)); [0, 1, 2].forEach(i => { const g = TAR[i]; g.visible = true; g.position.copy(c).add(V3(0, -.12 + i * .2 + .015 * Math.sin(t * 14 + i), 0)).addScaledVector(de(EM), .02 * Math.sin(t * 7 + i)); g.rotation.set(.05 * Math.sin(t * 9 + i), EM.raiz.rotation.y, 0); }); man(EM, 'D', c.clone().addScaledVector(de(EM), .14).add(V3(0, .02, 0)), 1, 'agarre'); man(EM, 'I', c.clone().addScaledVector(de(EM), -.14).add(V3(0, .02, 0)), 1, 'agarre'); }
  /* ---------------------------- planos ---------------------------- */
  const pC = (a, pA, mA, f, pB, mB, f2, o) => [a, 'C', 'dia', pA, mA, f, pB, mB, f2, Object.assign({ m: 12, z: mA[2], cara: .85 }, o)];
  PLANOS = [
    pC(4.2, [3.2, 5.5, 22], [-2, 2.2, -40], 44, [2.4, 3.6, 16], [-2, 2.6, -40], 44, { m: 22, z: 6 }),
    pC(tHoy, [-3.4, .7, -6], [1, .95, 8], 40, [-2.8, .75, -9], [1, .95, 6], 40, { m: 14, z: 2 }),
    pC(tFie, [4.6, 3.6, 10], [-6, 1.2, -6], 44, [4.0, 3.0, 4], [-6, 1.0, -10], 44, { m: 18, z: -2 }),
    pC(tTer, [-6.75, .9, -1.55], [-6.45, .72, -3.0], 42, [-6.75, .88, -1.65], [-6.45, .72, -3.0], 41, { z: -3, m: 5 }),
    pC(tAzu, [-6.55, 1.32, -1.25], [-5.6, 1.25, -2.6], 40, [-6.5, 1.3, -1.35], [-5.6, 1.25, -2.6], 38, { z: -2.6, m: 6 }),
    pC(22.4, [-1.0, 3.2, -3.6], [7.0, 4.1, -11.2], 30, [-.6, 3.4, -4.4], [7.0, 4.2, -11.2], 26, { z: -9, m: 8 }),
    pC(tCad, [-6.7, 1.25, -.95], [-5.15, 1.05, -1.65], 44, [-6.65, 1.23, -1.05], [-5.15, 1.06, -1.65], 42, { z: -1.6, m: 6 }),
    pC(tEsq, [-6.3, .55, -.2], [-4.45, .42, -.45], 40, [-6.25, .55, -.25], [-4.45, .42, -.45], 38, { z: -.5, m: 5 }),
    pC(tPre, [-6.45, 1.5, -1.55], [-5.4, 1.5, -2.05], 34, [-6.4, 1.5, -1.6], [-5.4, 1.51, -2.05], 33, { z: -2, m: 5 }),
    pC(tA, [-6.1, 1.0, -.55], [-5.0, .95, -1.2], 36, [-6.05, 1.0, -.6], [-5.0, .96, -1.2], 34, { z: -1.2, m: 5 }),
    pC(tC, [-6.3, .55, -.15], [-4.45, .45, -.45], 38, [-6.25, .55, -.2], [-4.45, .45, -.45], 37, { z: -.5, m: 5 }),
    pC(tS1, [-6.7, 1.3, -.8], [-5.15, 1.05, -1.65], 44, [-6.65, 1.28, -.9], [-5.15, 1.06, -1.65], 42, { z: -1.6, m: 6 }),
    pC(tQui, [-6.15, .98, -.6], [-5.0, .95, -1.2], 36, [-6.1, .98, -.65], [-5.0, .96, -1.2], 34, { z: -1.2, m: 5 }),
    pC(tS2, [-6.65, 1.25, 3.4], [-5.3, 1.0, 1.9], 42, [-6.6, 1.23, 3.3], [-5.3, 1.0, 1.9], 40, { z: 1.9, m: 6 }),
    pC(tS3, [2.5, 6.5, 6], [-1, 4.8, -20], 44, [1.5, 5.2, 0], [-1, 4.6, -26], 44, { m: 20, z: -14 }),
    pC(tCal, [-2.6, 1.7, 7.4], [-6.6, .6, -1], 44, [-2.8, 1.55, 1.8], [-6.6, .6, -8], 44, { m: 12, z: -3 }),
    pC(89.4, [-2.3, 2.6, 7.4], [-6.8, .7, -4.5], 44, [-2.2, 2.7, 7.0], [-6.8, .7, -4.5], 44, { m: 12, z: -3 }),
    pC(tEmm, [-6.25, 1.0, -.7], [-5.0, .98, -1.2], 38, [-6.2, 1.0, -.75], [-5.0, .98, -1.2], 36, { z: -1.2, m: 5 }),
    pC(tCom, [-5.85, 1.04, -.95], [-5.0, 1.02, -1.2], 32, [-5.8, 1.04, -.97], [-5.0, 1.02, -1.2], 31, { z: -1.2, m: 5 }),
    pC(tLe, [-5.3, 1.6, 4.2], [1.5, .9, -7], 44, [-5.0, 1.6, 3.6], [3, .9, -8], 44, { m: 14, z: -4 }),
    pC(tTr, [3.2, 1.3, -3.4], [6.7, 1.3, -8.4], 40, [3.0, 1.3, -3.6], [6.0, 1.2, -8.0], 40, { m: 10, z: -7 }),
    pC(tCor, [-4.4, .95, 1.6], [-1, .8, -3.6], 42, [-4.5, .95, 1.4], [-2.6, .8, -2.4], 42, { m: 10, z: -2 }),
    pC(tJun, [-5.2, 1.12, 2.0], [-5.86, .48, 2.0], 40, [-5.25, 1.08, 2.0], [-5.86, .48, 2.0], 39, { z: 2, m: 4, cara: .5 }),
    pC(tSob, [-2.9, .95, .55], [-4.95, .5, .5], 40, [-3.0, .9, .55], [-4.95, .45, .55], 38, { z: .5, m: 5 }),
    pC(tAso, [-3.35, .95, 1.6], [-4.95, .58, .35], 44, [-3.45, .93, 1.5], [-4.95, .56, .35], 42, { z: .5, m: 5 }),
    pC(113.55, [-4.88, 1.1, 1.5], [-4.95, 1.08, .05], 34, [-4.88, 1.1, 1.4], [-4.95, 1.08, .05], 33, { z: .2, m: 4 }),
    pC(tResp, [-6.9, 1.15, .1], [-5.4, .98, .55], 44, [-6.85, 1.13, .15], [-5.4, .98, .55], 42, { z: .6, m: 6 }),
    pC(tDc, [-6.1, .55, -.15], [-4.4, .4, 1.0], 40, [-6.05, .55, -.1], [-4.6, .4, .95], 38, { z: .9, m: 5 }),
    pC(tOut, [-4.85, .55, 3.3], [-4.9, .42, 1.3], 36, [-4.9, 1.3, 4.7], [-5.0, .8, .6], 42, { z: .8, m: 6 }) ];
  fotoPortada = P.foto(() => { dibujar(114.6); dibujar(114.6); return 114.6; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

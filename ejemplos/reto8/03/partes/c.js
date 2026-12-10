  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    iv: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'cola', semilla: 3, aretes: true, ropa: { sup: { tipo: 'camiseta', color: '#d7263d', manga: 'corta', cuello: 'redondo' }, inf: { tipo: 'pantalon', color: '#1f2430' }, pies: { tipo: 'tenis', color: '#f4f4f4' } } },
    sa: { cuerpo: 'm', piel: 'clara', pelo: 'castano', peinado: 'mono', semilla: 17, ropa: { sup: { tipo: 'polo', color: '#1f9a86', manga: 'corta', cuello: 'polo' }, inf: { tipo: 'pantalon', color: '#2f3f5a' }, pies: { tipo: 'tenis', color: '#ffffff' } } },
    fa: { cuerpo: 'm', piel: 'media', pelo: '#9e9890', peinado: 'corto', gafas: true, aretes: true, semilla: 25, ropa: { sup: { tipo: 'camisa', color: '#f8f8f4', cuello: 'camisa', manga: 'larga' }, inf: { tipo: 'pantalon', color: '#2a3140' }, pies: { tipo: 'zapato', color: '#2a1e16' }, extra: { carne: '#c8102e' } } },
    ul: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'rizado', semilla: 22, ropa: { sup: { tipo: 'camisa', color: '#d9a82e', cuello: 'camisa', manga: 'remangada' }, inf: { tipo: 'jean', color: '#2f4a6e' }, pies: { tipo: 'zapato', color: '#5a3a22' }, extra: { delantal: '#6a4a30' } } } }, P), { iv: IV, sa: SA, fa: FA, ul: UL } = R; ACT.push(IV, SA, FA, UL);
  const vW = P3D.medirVelocidad(IV, 'walk'), VC2 = 1.3, UX = -6.2, UZ = 3.3, URY = -2.3;
  IV.tramos = [['idle', -2, tCad, .1], ['walk', tCad, 33.6, .25, VC2 / vW], ['idle', 33.6, 999, .25]]; SA.tramos = [['idle', -2, tCad + .25, .1], ['walk', tCad + .25, 33.85, .25, VC2 / vW], ['idle', 33.85, 999, .25]]; FA.tramos = [['idle', -2, tS3 + .2, .1], ['agree', tS3 + .2, tS3 + 2, .2], ['idle', tS3 + 2, 999, .2]]; UL.tramos = [['idle', -2, 999, .1]];
  IV.gestos = [[-2, tIvo, 'concentracion'], [tIvo, tTro, 'alegria'], [tPre, tA, 'preocupacion'], [tB, tC, 'concentracion'], [tSar, tCan, 'preocupacion'], [tIvn, tTap, 'sorpresa'], [tTap, 126.8, 'alegria'], [126.8, 999, 'sorpresa']]; SA.gestos = [[-2, tIvo, 'concentracion'], [tIvo, tTro, 'alegria'], [tPre, tA, 'preocupacion'], [tA, tB, 'alegria'], [tSar, tCan, 'concentracion'], [tIvn, tGra, 'sorpresa'], [tGra, 999, 'alegria']];
  FA.gestos = [[-2, tS3, 'concentracion'], [tS3, tFab, 'alegria'], [tFab, tTap, 'alegria'], [tTap, tVue, 'sorpresa'], [tVue, tGra, 'concentracion'], [tGra, 999, 'alegria']]; UL.gestos = [[-2, tUli, 'concentracion'], [tUli, tIvn, 'alegria'], [tIvn, tTap, 'sorpresa'], [tTap, tVue, 'alegria'], [tVue, tGra, 'preocupacion'], [tGra, tOut + 3.4, 'alegria'], [tOut + 3.4, 999, 'preocupacion']];
  FA.habla = [[tFab + .2, tFab + 1.6], [tIvn - .1, tIvn + .9], [tVue + .3, tVue + 1.4]]; IV.habla = [[tResp + .4, tResp + 2.4]]; SA.habla = [[tResp + .6, tResp + 2.6]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head');
  /* arco en la mano izquierda (bajo, junto a la cadera) o tensado hacia la diana */
  const CU = [ARI, ARS].map(a => [0, 1].map(() => { const m = en(sc, Cy(.0025, .0025, 1, 4), pieza('#f4f0e2'), 0, 0, 0, { s: false }); return m; }));
  const seg = (m, a, b) => { const d = b.clone().sub(a); m.visible = true; m.scale.y = d.length(); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  const conArco = (p, A, i, tension = 0, t = 0) => { A.visible = true; CU[i].forEach(m => { m.visible = false; }); const f = fr(p), r = de(p); if (tension > 0) { const ho = P3D.huesoEn(p, 'LeftArm'), mi = ho.clone().addScaledVector(f, .64).add(V3(0, .02, 0)), ce = cb(p).addScaledVector(f, .06).addScaledVector(r, .01).add(V3(0, -.09, 0)); man(p, 'I', mi, 1, 'agarre'); man(p, 'D', ce, 1, 'agarre'); A.position.copy(mh(p, 'I')); A.rotation.set(0, p.raiz.rotation.y + PI, 0); A.updateMatrixWorld(true); A.cuerda.visible = false; const s0 = A.localToWorld(V3(0, .62, .1)), s1 = A.localToWorld(V3(0, -.62, .1)), h0 = mh(p, 'D'); seg(CU[i][0], s0, h0); seg(CU[i][1], s1, h0); return { h0, mi }; } const c = P3D.huesoEn(p, 'Hips').addScaledVector(r, -.24).addScaledVector(f, .05).add(V3(0, -.02, 0)); man(p, 'I', c, 1, 'agarre'); A.position.copy(mh(p, 'I')); A.rotation.set(.15, p.raiz.rotation.y + PI / 2, .1); A.cuerda.visible = true; return null; };
  /* flechas clavadas: Ivonne agrupadas, Sara dispersas (8 series cada una) */
  const FI = [[.03, .05], [-.06, .02], [.07, -.03], [-.02, -.07], [.0, .09], [.09, .06], [-.08, -.05], [.04, -.01]], FS = [[.0, .01], [.22, .18], [-.3, .1], [.12, -.33], [-.2, -.25], [.36, -.05], [-.06, .38], [.28, .3]];
  const clava = (x, L, t, ultima) => L.forEach(([a, b], i) => { const w = i === 7 && ultima != null ? ultima : 0; FLE.pon(x + a, 1.3 + b, ZD + .06 + .67, 1, [-PI / 2 + w, 0, w * .7]); });
  /* el trofeo: placa A (SARA) que se graba, B en blanco o con IVONNE */
  const graba = (t) => { const kA = U(92.7, 94.0, t), kB = U(106.5, 108.0, t); PA.dib('A' + Math.round(kA * 20), pinta('SARA', kA)); PBp.dib('B' + Math.round(kB * 20), pinta(kB > 0 ? 'IVONNE' : '', kB)); };
  const SITIOS = []; for (let k = 0; k < 4; k++) for (let i = 0; i < 13; i++) SITIOS.push([12.1 + k * 1.0, .45 * (k + 1), -8.4 + i * 1.4 + (k % 2) * .5, i + k * 13]);
  const publico = (t, fe) => SITIOS.forEach(([x, y, z, i]) => { const f = fe > 0 && hash(i * 7) < .85 ? 'festeja' : (hash(i * 3) < .3 ? 'mano' : 'quieto'); PUB.pon(x, y, z, -PI / 2 + (hash(i) - .5) * .5, .95 + .1 * hash(i * 5), { m: f, f: hash(i * 11) * 6 + t * (f === 'festeja' ? 1 : .2) }, ['#c8443c', '#2f5f9a', '#e8b04a', '#f0ece2', '#3a3f4c', '#5a8a5a', '#b06a9a', '#d8622f', '#2a8f86'][i % 9], ['#f0c8a4', '#c89a78', '#a87a58', '#7a5238'][i % 4]); });
  /* ---------------------------- C · la cancha ---------------------------- */
  ESCENA.C = t => { VTB.value = t; [ARI, ARS, BUR, MIC].forEach(o => { o.visible = false; }); CU.flat().forEach(m => { m.visible = false; }); graba(t); TRO.position.set(-6.85, .775, 2.75); TRO.rotation.set(0, 0, 0);
    const fe = enE(t, [tIvn, tTap + .8], [tResp, 122.5]) ? 1 : 0; publico(t, fe); if (enE(t, [tResp, tOut])) confeti(t, tResp, 200, [-6, 6], [0, 7], [-6, 6]);
    /* dianas: la última flecha de Sara llega a las 7,95 y tiembla */
    const vu = t > 7.95 ? .06 * Math.exp(-(t - 7.95) * .9) * Math.sin((t - 7.95) * 38) : null; clava(-1.5, FI, t, null); if (t > 7.95) clava(1.5, FS, t, vu); else clava(1.5, FS.slice(0, 7), t, null); if (t > 7.6 && t < 7.95) { const u = (t - 7.6) / .35; FLE.pon(1.5 + .0, 1.42 - .1 * u, lp(-.2, ZD + .73, u), 1, [-PI / 2, 0, 0]); }
    /* las arqueras */
    const zI = t < tCad ? .45 : t < 33.6 ? .45 - VC2 * (t - tCad) : -16.9, zS = t < tCad + .25 ? .45 : t < 33.85 ? .45 - VC2 * (t - tCad - .25) : -16.9, vuelta = t > tPre;
    if (t < tPre) { pon(IV, -1.5, zI, PI); IV.pose(t); pon(SA, 1.5, zS, PI); SA.pose(t); } else if (t < tOut) { pon(IV, -1.5, .45, PI); IV.pose(t); pon(SA, 1.5, .45, PI); SA.pose(t); }
    if (t < tCad) { conArco(IV, ARI, 0); const k = t < 7.6 ? 1 : 0; if (k) { const r = conArco(SA, ARS, 1, 1, t); FLE.pon(r.h0.x, r.h0.y, r.h0.z, 1, [-PI / 2, 0, 0]); } else conArco(SA, ARS, 1); }
    else if (t < tPre) { [IV, SA].forEach((p, i) => { const tl = i ? 33.85 : 33.6; if (t > tl) { man(p, 'D', V3(i ? 1.55 : -1.45, 1.32 + .05 * Math.sin(t * 3 + i), ZD + .55), U(tl, tl + .4, t), 'agarre'); P3D.mirarA(p, V3(i ? 1.5 : -1.5, 1.3, ZD), 1); } }); }
    else if (t < tResp) { conArco(IV, ARI, 0); conArco(SA, ARS, 1); if (enE(t, [tSar, tS2])) SA.raiz.position.y = .03 * Math.abs(Math.sin(t * 6)); if (enE(t, [tIvn, tTap + .8])) { P3D.mirarA(IV, cb(SA), .8); P3D.mirarA(SA, cb(IV), .8); } }
    /* el abrazo: Sara llega primero */
    if (enE(t, [107.9, tResp])) { const k = U(107.9, 108.6, t); pon(SA, lp(1.5, -.95, k), lp(.45, .7, k), lp(PI, -PI / 2 - .25, k)); SA.pose(t); const b = sp2(IV).addScaledVector(fr(IV), -.08); if (k > .8) { man(SA, 'D', b.clone().addScaledVector(de(IV), -.16).add(V3(0, .02, 0)), U(108.5, 108.9, t), 'abierta'); man(SA, 'I', b.clone().addScaledVector(de(IV), .14).add(V3(0, .1, 0)), U(108.5, 108.9, t), 'abierta'); man(IV, 'D', sp2(SA).addScaledVector(de(SA), .14).addScaledVector(fr(SA), -.1), U(108.7, 109.1, t), 'abierta'); } }
    /* Ivonne levanta el trofeo */
    if (enE(t, [tResp, tOut])) { pon(SA, -.3, .9, -PI / 2 - .55); SA.pose(t); pon(IV, -1.3, .55, PI - .5); IV.pose(t); const k = U(tResp + .2, tResp + .9, t), c = cb(IV).addScaledVector(fr(IV), .12).add(V3(0, lp(-.2, .42, k), 0)); man(IV, 'D', c.clone().addScaledVector(de(IV), .1), 1, 'agarre'); man(IV, 'I', c.clone().addScaledVector(de(IV), -.1), 1, 'agarre'); TRO.position.copy(c).add(V3(0, -.23, 0)); TRO.rotation.set(0, IV.raiz.rotation.y - PI / 2, 0); for (const s of [1, -1]) man(SA, s > 0 ? 'D' : 'I', sp2(SA).addScaledVector(fr(SA), .3).addScaledVector(de(SA), s * (.05 + .07 * Math.abs(Math.sin(t * 9)))), 1, 'abierta'); }
    /* la jueza y el grabador */
    if (t < tOut) { const fx = enE(t, [tVue, tGra + .2]) ? -7.35 : -7.75, fz = enE(t, [tVue, tGra + .2]) ? 2.45 : 2.15; if (enE(t, [92.49, 95.73], [106.32, 107.9])) pon(FA, -7.85, 3.95, PI / 2); else pon(FA, fx, fz, PI / 2); FA.pose(t); const kp = U(99.0 - .35, 99.0, t) * (1 - U(103.3, 103.65, t)), eg = enE(t, [92.49, 95.73], [106.32, 107.9]); if (eg) pon(UL, -6.45, 2.42, -.686); else pon(UL, lp(UX, -6.42, kp), lp(UZ, 3.06, kp), lp(1.9, 3.98, kp)); UL.pose(t); }
    if (enE(t, [tReg, tPre], [tD, tS2], [tS3, tS3 + 2])) { const c = V3(-7.15, .83, 1.75); man(FA, 'D', c.clone().add(V3(.05, .02, .14 + .04 * Math.sin(t * 2.1))), 1, 'senalar'); man(FA, 'I', c.clone().add(V3(.02, .02, -.15)), 1, 'abierta'); P3D.mirarA(FA, c, .9); }
    if (enE(t, [tTro, tReg], [tC, tD])) { const w = sp2(FA).addScaledVector(fr(FA), .3).addScaledVector(de(FA), .1).add(V3(0, .05, 0)); man(FA, 'I', w, pico(t, tTro + .3, 2.6), 'relajada'); }
    /* Ulises: buril en la mano; graba SARA (92,7–94) e IVONNE (106,5–108); se agacha para grabar y para tapar la placa */
    TRO.updateMatrixWorld(true); const plA = TRO.localToWorld(V3(.13, .07, 0)), gr = enE(t, [92.6, 94.1], [106.4, 108.1]), ag = Math.max(enE(t, [92.49, 95.73], [106.32, 107.9]) ? 1 : 0, U(tTap - .05, tTap + .3, t) * (1 - U(tVue, tVue + .4, t)) * .6);
    if (t < tOut && ag > 0) P3D.agachar(UL, ag, .2, .5);
    if (t < tOut && enE(t, [tUli, tTap], [tGra, 108.5], [tTro, tReg], [tC, tD], [tDeI, tS3])) { BUR.visible = true; const kg = t < 100 ? U(92.7, 94.0, t) : U(106.5, 108.0, t), q = gr ? plA.clone().add(V3(.035, -.062 + .006 * Math.sin(t * 31), lp(.085, -.085, kg) + .01 * Math.sin(t * 9))) : sp2(UL).addScaledVector(fr(UL), .32).addScaledVector(de(UL), .12).add(V3(0, -.02 + .04 * Math.sin(t * 5), 0)); man(UL, 'D', q, 1, 'agarre'); BUR.position.copy(mh(UL, 'D')); BUR.rotation.set(0, 0, gr ? 1.0 : .4); if (gr) { P3D.mirarA(UL, plA, 1); for (let i = 0; i < 10; i++) { const u = (t * 7 + i * .37) % 1; CHI.pon(q.x + .02 + u * .08 * hash(i), q.y + .04 + .05 * u - .2 * u * u, q.z + u * .1 * (hash(i * 3) - .5), 1); } } }
    if (enE(t, [118.9, 121.2])) man(UL, 'D', cb(UL).addScaledVector(fr(UL), .1).add(V3(0, .07, 0)).addScaledVector(de(UL), -.04 + .08 * Math.sin((t - 118.9) * 4)), pico(t, 118.9, 2.3), 'abierta');
    /* Ulises tapa la placa, sonrisa congelada, mira a la cámara */
    if (enE(t, [tTap, tVue + .4])) { man(UL, 'D', plA.clone().add(V3(.04, 0, .01)), U(tTap, tTap + .3, t) * (1 - U(tVue, tVue + .35, t)), 'abierta'); if (enE(t, [tSon, tVue])) P3D.mirarA(UL, P.cam.position, U(tSon, tSon + .3, t)); }
    /* Fabiola: micrófono y vuelta a la placa */
    if (enE(t, [tFab, tTap])) { MIC.visible = true; const bo = cb(FA).addScaledVector(fr(FA), .1).add(V3(0, -.07, 0)), m = bo.clone().addScaledVector(fr(FA), .07).add(V3(0, -.17, 0)); man(FA, 'D', m, U(tFab, tFab + .5, t), 'agarre'); const h = mh(FA, 'D'), d = bo.clone().sub(h).normalize(); MIC.position.copy(h).addScaledVector(d, .03); MIC.quaternion.setFromUnitVectors(V3(0, 1, 0), d); }
    const gi = U(103.6, 104.4, t); PLA.rotation.y = gi * PI; if (enE(t, [tVue, tGra + .2])) { man(FA, 'D', plA.clone().add(V3(.02, .0, .07)), pico(t, tVue + .1, 1.5), 'agarre'); P3D.mirarA(FA, plA, 1); if (t > tBla - .2) EP(6, 'en blanco', -6.85, 1.47, 2.85, '#1f5a8a', K1(t, tBla - .2) * (1 - U(tGra - .1, tGra, t)), .11); }
    /* turno 1: las dos dianas, una al lado de la otra */
    if (enE(t, [tCan, tUli])) { EP(0, 'Ivonne · rango 8', -1.5, 2.3, ZD + .3, '#c8102e', K1(t, tCan + .5), .45); EP(1, 'Sara · rango 12', 1.5, 2.3, ZD + .3, '#1f7a6a', K1(t, tCan + 1.4), .45); }
    /* la foto final: la placa gira sola y vuelve a decir SARA */
    if (t >= tOut) { [[UL, -1.55, -.15], [IV, -.6, 0], [SA, .55, 0], [FA, 1.7, .15]].forEach(([p, x, r]) => { pon(p, x, 1.5, r); p.pose(t); }); const c = cb(IV).add(V3(0, .43, .05)); man(IV, 'D', c.clone().add(V3(-.1, 0, 0)), 1, 'agarre'); man(IV, 'I', c.clone().add(V3(.1, 0, 0)), 1, 'agarre'); TRO.position.copy(c).add(V3(0, -.23, 0)); TRO.rotation.set(0, -PI / 2, 0); if (t > 126.6) P3D.mirarA(IV, c.clone().add(V3(0, .1, 0)), U(126.6, 127, t)); PLA.rotation.y = PI + PI * U(126.0, 126.7, t) + .25 * Math.sin(PI * cl((t - 126.7) / .5)); man(SA, 'D', sp2(SA).addScaledVector(fr(SA), .2).addScaledVector(de(SA), .15).add(V3(0, .3, 0)), 1, 'pulgar'); const fp = U(127.0, 127.4, t); if (fp > 0) { man(UL, 'D', cb(UL).addScaledVector(fr(UL), .1).add(V3(0, .03, 0)), fp, 'abierta'); P3D.inclinar(UL, .12 * fp); } }
  };
  /* ---------------------------- planos ---------------------------- */
  const pC = (a, pA, mA, f, pB, mB, f2, o) => [a, 'C', 'tarde', pA, mA, f, pB, mB, f2, Object.assign({ m: 10, z: mA[2], cara: .8 }, o)];
  PLANOS = [
    pC(4.2, [3.4, 1.7, 2.6], [1.0, 1.45, -2.0], 42, [3.0, 1.65, 2.2], [1.0, 1.45, -2.4], 41, { m: 14, z: -4 }),
    pC(tCae, [2.4, 1.1, 7], [-30, 9, -80], 44, [2.0, 1.2, 6.2], [-30, 10, -80], 44, { m: 20, z: -8 }),
    pC(tFle, [2.3, 1.48, -16.15], [1.55, 1.33, -18], 34, [2.25, 1.47, -16.3], [1.55, 1.33, -18], 33, { m: 4, z: ZD }),
    pC(11.5, [8.8, 1.7, -4], [13.5, 2.1, 1.5], 40, [9.0, 1.7, -3.2], [13.5, 2.1, 2], 40, { m: 12, z: 0, x: 12 }),
    pC(tIvo, [0, 1.52, -4.3], [0, 1.35, .45], 42, [0, 1.5, -4.0], [0, 1.36, .45], 41, { m: 6, z: .4 }),
    pC(tTro, [-4.0, 1.5, 2.75], [-6.9, 1.15, 2.75], 42, [-4.2, 1.48, 2.78], [-6.9, 1.15, 2.75], 41, { m: 6, z: 2.8, x: -7 }),
    pC(tCad, [3.4, 1.7, -14.5], [0, 1.1, -6], 42, [3.2, 1.65, -14.6], [0, 1.1, -8], 42, { m: 14, z: -8 }),
    pC(tTab, [0, 1.7, -1.6], [0, 1.25, -14], 44, [0, 1.7, -4.2], [0, 1.25, -14], 44, { m: 10, z: -6 }),
    pC(tReg, [-5.6, 1.55, 3.1], [-7.6, 1.32, 2.0], 40, [-5.7, 1.53, 3.0], [-7.6, 1.32, 2.0], 38, { m: 6, z: 2.2, x: -7 }),
    pC(tEmp, [4.4, 1.6, -12.8], [-.7, 1.2, -17.3], 44, [4.2, 1.55, -13.2], [-.7, 1.2, -17.3], 44, { m: 10, z: -16 }),
    pC(tPre, [8.4, 1.9, -6.5], [13.5, 2.1, 0], 42, [8.6, 1.9, -5.5], [13.5, 2.1, .5], 42, { m: 12, z: 0, x: 12 }),
    pC(tA, [1.3, 1.6, -.95], [1.5, 1.55, .45], 34, [1.32, 1.6, -.85], [1.5, 1.56, .45], 33, { m: 4, z: .4 }),
    pC(tB, [-1.3, 1.55, -.95], [-1.5, 1.52, .45], 34, [-1.32, 1.55, -.85], [-1.5, 1.53, .45], 33, { m: 4, z: .4 }),
    pC(tC, [-4.5, 1.55, 4.2], [-6.9, 1.2, 2.9], 40, [-4.6, 1.54, 4.1], [-6.9, 1.2, 2.9], 39, { m: 6, z: 3, x: -7 }),
    pC(tD, [-5.7, 1.45, 1.4], [-7.7, 1.25, 2.15], 40, [-5.8, 1.44, 1.45], [-7.7, 1.26, 2.15], 38, { m: 5, z: 2, x: -7 }),
    pC(tS1, [-2.2, 2.7, 8.5], [0, 1, -10], 44, [-1.8, 2.5, 7.5], [0, 1, -10], 44, { m: 16, z: -4 }),
    pC(tSar, [0, 1.52, -4.2], [0, 1.35, .45], 42, [0, 1.5, -3.9], [0, 1.36, .45], 41, { m: 6, z: .4 }),
    pC(tS2, [4.6, 3.6, -12], [12, 2, 3], 42, [5.2, 3.4, -11], [12, 2, 4], 42, { m: 16, z: -2, x: 8 }),
    pC(tDeI, [-4.4, 1.3, 1.6], [-6.85, 1.1, 2.8], 40, [-4.5, 1.29, 1.65], [-6.85, 1.1, 2.8], 39, { m: 6, z: 2.8, x: -7 }),
    pC(tS3, [-5.8, 1.5, 1.5], [-7.7, 1.4, 2.15], 40, [-5.9, 1.49, 1.55], [-7.7, 1.4, 2.15], 38, { m: 5, z: 2, x: -7 }),
    pC(tOch, [0, 1.52, -4.0], [0, 1.36, .45], 40, [0, 1.5, -3.7], [0, 1.37, .45], 39, { m: 6, z: .4 }),
    pC(tCan, [-2.2, 2.15, -12.6], [-.35, 1.4, -18], 40, [-2.05, 2.1, -12.8], [-.35, 1.4, -18], 40, { m: 6, z: ZD }),
    pC(tUli, [-4.7, 1.5, 4.3], [-6.4, 1.25, 3.1], 38, [-4.8, 1.48, 4.2], [-6.4, 1.25, 3.1], 37, { m: 5, z: 3, x: -6.5 }),
    pC(tVio, [-6.42, 1.02, 3.62], [-6.62, 1.18, 2.6], 40, [-6.43, 1.02, 3.6], [-6.62, 1.18, 2.6], 39, { m: 3, z: 2.75, x: -6.8, cara: .4 }),
    pC(93.35, [-6.12, .97, 3.15], [-6.72, .86, 2.76], 32, [-6.13, .97, 3.14], [-6.72, .86, 2.76], 31, { m: 3, z: 2.75, x: -6.8, cara: .4 }),
    pC(tFab, [-5.8, 1.6, 1.1], [-7.75, 1.45, 2.05], 38, [-5.88, 1.59, 1.15], [-7.75, 1.45, 2.05], 37, { m: 6, z: 2.2, x: -7 }),
    pC(tIvn, [4.6, 2.0, -5], [11, 2.1, 1], 44, [4.9, 2.0, -4.5], [11, 2.1, 1.5], 44, { m: 14, z: 0, x: 9 }),
    pC(tTap, [-4.7, 1.4, 2.0], [-6.5, 1.1, 3.0], 40, [-4.75, 1.39, 2.03], [-6.5, 1.1, 3.0], 39, { m: 5, z: 3, x: -6.5 }),
    pC(tSon, [-6.15, 1.5, 1.55], [-6.6, 1.15, 2.9], 42, [-6.14, 1.5, 1.6], [-6.6, 1.16, 2.9], 41, { m: 4, z: 3, x: -6.5 }),
    pC(tVue, [-5.3, 1.35, 2.2], [-7.2, 1.2, 2.6], 40, [-5.33, 1.35, 2.22], [-7.2, 1.2, 2.6], 39, { m: 3, z: 2.75, x: -6.8, cara: .4 }),
    pC(tGra, [-6.42, 1.02, 3.62], [-6.62, 1.18, 2.6], 40, [-6.43, 1.02, 3.6], [-6.62, 1.18, 2.6], 39, { m: 3, z: 2.75, x: -6.8, cara: .4 }),
    pC(106.9, [-6.12, .97, 3.15], [-6.72, .86, 2.76], 32, [-6.13, .97, 3.14], [-6.72, .86, 2.76], 31, { m: 3, z: 2.75, x: -6.8, cara: .4 }),
    pC(107.9, [.3, 1.5, -3.0], [-.5, 1.3, .55], 42, [.2, 1.48, -2.8], [-.5, 1.3, .55], 41, { m: 6, z: .5 }),
    pC(tResp, [1.4, 1.45, -3.2], [-.8, 1.6, .65], 42, [1.2, 1.4, -3.0], [-.8, 1.65, .65], 42, { m: 6, z: .6 }),
    pC(tDb, [6.0, 2.6, -6.5], [2, 1.5, 1], 44, [5.0, 2.4, -6.0], [1, 1.5, 1], 44, { m: 14, z: 0 }),
    pC(tDc, [-4.6, 1.45, 4.0], [-6.6, 1.2, 3.0], 40, [-4.7, 1.44, 3.95], [-6.6, 1.2, 3.0], 39, { m: 5, z: 3, x: -7 }),
    pC(tOut, [0, 1.55, 6.4], [0, 1.45, 1.5], 42, [0, 1.52, 6.0], [0, 1.46, 1.5], 41, { m: 8, z: 1.5 }),
    pC(125.7, [-1.12, 1.85, 3.7], [-1.15, 1.75, 1.5], 36, [-1.1, 1.86, 3.5], [-1.15, 1.77, 1.5], 35, { m: 5, z: 1.5 }) ];
  fotoPortada = P.foto(() => { dibujar(101.5); dibujar(101.5); return 101.5; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

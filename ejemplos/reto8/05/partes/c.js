  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ig: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', semilla: 5, aretes: true, ropa: { sup: { tipo: 'polo', color: '#2f6a4a', manga: 'corta', cuello: 'polo' }, inf: { tipo: 'pantalon', color: '#2a3140' }, pies: { tipo: 'botas', color: '#1f1f1f' }, extra: { chaleco: '#3f7a5a' } } },
    ni: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', semilla: 13, ropa: { sup: { tipo: 'camisa', color: '#f4f7fa', cuello: 'camisa', manga: 'corta', dentro: true }, inf: { tipo: 'pantalon', color: '#1f2a44' }, pies: { tipo: 'zapato', color: '#1a1a1a' }, extra: { carne: '#1f5a8a' } } },
    he: { cuerpo: 'h', piel: 'media', pelo: '#cfcac2', peinado: 'corto', barba: 'pelo', gafas: true, semilla: 52, ropa: { sup: { tipo: 'camisa', color: '#efe6cf', cuello: 'camisa', manga: 'corta' }, inf: { tipo: 'pantalon', color: '#8a7a5a' }, pies: { tipo: 'zapato', color: '#5a3a22' } } } }, P), { ig: IG, ni: NI, he: HE } = R; ACT.push(IG, NI, HE);
  const CA = P3D.ani.perro({ color: '#c8843a', claro: '#f6f0e4', oscuro: '#2a2420', silla: .95, orejas: 'caidas' }); sc.add(CA.raiz); CA.raiz.scale.setScalar(.85);
  const vW = P3D.medirVelocidad(IG, 'walk');
  IG.tramos = [['idle', -2, 4.2, .1], ['walk', 4.2, 14.0, .3, .48 / vW], ['idle', 14.0, 106.0, .3], ['agree', 106.0, 107.6, .25], ['idle', 107.6, 999, .25]];
  HE.tramos = [['idle', -2, tHer + .2, .1], ['headShake', tHer + .2, tHer + 1.7, .25], ['idle', tHer + 1.7, tHeV + .1, .25], ['walk', tHeV + .1, 105.8, .25, 2.0 / vW], ['idle', 105.8, 999, .2]];
  NI.tramos = [['idle', -2, 999, .1]];
  IG.gestos = [[-2, tSen, 'concentracion'], [tSen, tIng, 'alegria'], [tIng, tJor, 'concentracion'], [tMar, tSin, 'alegria'], [tDet, tAbre, 'concentracion'], [tAbre, tFA, 'concentracion'], [tFA, tCru, 'alegria'], [tCru, tAde, 'sorpresa'], [tAde, 999, 'alegria']];
  NI.gestos = [[-2, tS2, 'concentracion'], [tS2, tS3, 'alegria'], [tPero, t90, 'concentracion'], [t90, tDet, 'alegria'], [tDet, tAbre, 'preocupacion'], [tAbre, tFA, 'concentracion'], [tFA, 100.0, 'neutro'], [100.0, tAde, 'sorpresa'], [tAde, tResp, 'preocupacion'], [tResp, 999, 'alegria']];
  HE.gestos = [[-2, tHer, 'preocupacion'], [tHer, tIng, 'enojo'], [tPreg, tS3, 'preocupacion'], [tAbre, tCam, 'concentracion'], [tCam, 999, 'alegria']];
  IG.habla = [[tEse, tEse + 3.8]]; HE.habla = [[tHer + .1, tHer + 1.5], [tHeV, tHeV + 2.6]]; NI.habla = [[t90, t90 + .9]];
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), pico = (t, a, d) => Math.max(0, Math.sin(PI * cl((t - a) / d))), fr = p => P3D.frenteDe(p), de = p => P3D.derechaDe(p), sp2 = p => P3D.huesoEn(p, 'Spine2'), cb = p => P3D.huesoEn(p, 'Head');
  const seg = (m, a, b) => { const d = b.clone().sub(a); m.visible = true; m.scale.y = d.length(); m.position.copy(a).addScaledVector(d, .5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); };
  const qUp = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0))), qFlat = new THREE.Quaternion();
  const hw = (o, i) => { const v = V3(); o.huesos[i].getWorldPosition(v); return v; };
  /* ---------------------------- A · la sala ---------------------------- */
  ESCENA.A = t => { [MAZ, SOM, BNM, GAL, CORR, PAD, LAPI].forEach(o => { o.visible = true; }); CORR.visible = false; GAL.visible = false; LAPI.visible = false;
    if (VIDRIO) VIDRIO.material.map.offset.y = -t * .12;
    /* lluvia afuera y hélices */
    for (let i = 0; i < 420; i++) { const x = -14 + 28 * hash(i), z = -6.2 - 26 * hash(i * 3), y = 9 - ((t * 8.5 + hash(i * 7) * 9) % 9); LLU.pon(x, y, z, 1, [0, 0, .06]); }
    const vh = U(40, 56, t) * 38; HEL.forEach(h => { h.rotation.x = t * vh + (t > 56 ? 0 : 0); });
    const ta = U(117.6, 128.6, t), ax = 4 + 130 * ta * ta; AV.position.set(ax, Math.max(0, (ax - 45) * .14), -21); AV.rotation.set(0, 0, ax > 45 ? .12 : 0);
    /* la perra Canela */
    let dx = .5, dz = -2.7, dg = PI, dv = 0, sen = 1, baja = 0, mira = 0;
    if (t < 14.4) { const u = cl((t - 4.2) / 10.2) * 5, k = Math.floor(Math.min(4.999, u)), fq = u - k, mv = fq < .6; dx = -4.6 + 1.02 * (k + sm(0, .6, fq)); dg = PI / 2; dv = mv && t > 4.2 ? .83 : 0; sen = U(14.15, 14.55, t); baja = sen > .5 ? 0 : 1; mira = mv ? 0 : -.6 * pico(t, 4.2 + 2.04 * k + 1.23, .8); }
    else if (t < 97.07) { dg = lp(PI, 2 * PI - .23, U(25.4, 26.2, t)); sen = 1 - pico(t, 25.3, 1.1) * .9; mira = enE(t, [29.3, 30.5]) ? .2 : enE(t, [15.6, 18.4]) ? -.95 * U(15.6, 15.9, t) * (1 - U(18.1, 18.4, t)) : .25 * Math.sin(t * .6); baja = enE(t, [29.3, 30.4]) ? -.4 : 0; if (t > 70 && t < 76.6) mira = .3 * Math.sin(t); }
    else if (t < 99.7) { const u = sm(97.1, 99.6, t); dx = lp(.5, 3.25, u); dz = lp(-2.7, 2.45, u); dg = lp(2 * PI - .23, 2 * PI + .49, U(97.07, 97.5, t)); dv = 2.4 * pico(t, 97.07, 2.6) + .3; sen = 0; }
    else if (t < tResp) { dx = 3.25; dz = 2.45; dg = lp(2 * PI + .49, 2 * PI + PI / 2, U(99.6, 100.0, t)); sen = 1 - (enE(t, [101.3, 102.25]) ? 1 : 0) * U(101.3, 101.45, t) * (1 - U(102.0, 102.25, t)); mira = enE(t, [99.95, 101.3]) ? -1.0 * U(99.95, 100.25, t) : 0; baja = enE(t, [101.4, 102.1]) ? .7 : 0; }
    else if (t < tOut) { dx = 3.35; dz = 2.15; dg = 2 * PI - 2.35; sen = 1; mira = .2 * Math.sin(t * 2); baja = enE(t, [112.5, 113.4]) ? .5 : -.25; }
    else { dx = .35; dz = -4.75; dg = PI; sen = 1; baja = enE(t, [124.4, 126.2]) ? -.9 * pico(t, 124.4, 1.8) : 0; }
    CA.raiz.visible = true; CA.pose(t, { v: dv, x: dx, z: dz, giro: dg, sentado: sen, jadea: 1, mira, baja, cola: 1 });
    /* Ingrid */
    let ix = -.6, iz = -1.95, ir = 1.3; if (t < 14.4) { ix = lp(-5.1, -.4, cl((t - 4.2) / 9.8)); iz = -2.25; ir = lp(PI / 2, 2.08, U(14.0, 14.6, t)); } else if (t < tJor) { ix = -.4; iz = -2.25; ir = 2.08; } else if (t < tMar) { ix = -.25; iz = -1.45; ir = .15; } else if (t < tSin) { ix = .0; iz = -2.05; ir = 2.49; } else if (t >= tDet && t < tAbre) { ir = lp(1.3, -1.107, U(tDet - .1, tDet + .3, t)); } else if (t >= tAbre && t < tResp) { ix = -.3; iz = -1.25; ir = .3; } else if (t >= tResp && t < tOut) { ix = 3.9; iz = 1.3; ir = -1.36; } else if (t >= tOut) { ix = -.25; iz = -4.6; ir = PI; }
    pon(IG, ix, iz, ir); IG.pose(t); if (enE(t, [tMar, tSin])) P3D.agachar(IG, pico(t, tMar, 2.4), .45, .5);
    /* Heriberto */
    let hx = 1.45, hz = -2.0, hr = -1.71; if (t >= tAbre && t < tHeV) { hx = .85; hz = -1.2; hr = -.96; } else if (t >= tHeV) { const u = cl((t - tHeV - .1) / 2.8); hx = lp(.85, 6.4, u); hz = -1.2; hr = PI / 2; }
    if (t < tResp) { pon(HE, hx, hz, hr); HE.pose(t); }
    /* Nilson */
    let nx = -1.3, nz = -1.6, nr = .91; if (t >= tDet && t < tAbre) nr = lp(.91, 2.03, U(tDet, tDet + .4, t)); if (t >= tResp && t < tOut) { nx = 2.75; nz = 1.55; nr = .785; } else if (t >= tOut) { nx = .95; nz = -4.6; nr = PI; }
    pon(NI, nx, nz, nr); NI.pose(t); if (enE(t, [112.3, 113.6])) P3D.agachar(NI, pico(t, 112.3, 1.3), .35, .45);
    const fI = fr(IG), rI = de(IG), fN = fr(NI), rN = de(NI), fH = fr(HE), rH = de(HE), cN = cb(NI), cH = cb(HE), cI = cb(IG), cu = hw(CA, 2), cbz = hw(CA, 3);
    /* correa de Ingrid a la perra (hasta que la suelta) */
    if (t < 97.0 && !enE(t, [tJor, tMar])) { const m = sp2(IG).addScaledVector(fI, .25).addScaledVector(rI, -.22).add(V3(0, -.32, 0)); man(IG, 'I', m, 1, 'agarre'); seg(CORR, mh(IG, 'I'), cu); }
    /* la maleta azul: de pie frente a la perra, la suben a la mesa, se abre */
    if (t < tJor) { MAZ.position.set(.5, .33, -3.08); MAZ.quaternion.copy(qUp); } else if (t < 26.6) { const u = sm(25.4, 26.6, t); MAZ.quaternion.copy(qUp).slerp(qFlat, u); MAZ.position.set(lp(-.2, 0, u), lp(.45, 1.05, u) + .1 * Math.sin(PI * u), lp(-1.05, -.6, u)); MAZ.updateMatrixWorld(true); for (const s of [1, -1]) man(IG, s > 0 ? 'D' : 'I', MAZ.localToWorld(V3(s * .12, -.02, .24)), 1, 'agarre'); } else { MAZ.position.set(0, 1.05, -.6); MAZ.quaternion.copy(qFlat); }
    TAPA.rotation.x = -1.95 * U(89.45, 90.2, t); if (enE(t, [89.3, 90.3])) { MAZ.updateMatrixWorld(true); const q = V3(0, .12, .23); TAPA.localToWorld(q.set(0, .12, .45)); man(IG, 'D', q, pico(t, 89.3, 1.0), 'agarre'); }
    /* el sombrero: en la maleta, Ingrid lo saca, Heriberto se lo pone */
    if (t < 91.5) { SOM.position.set(.05, 1.075, -.62); SOM.rotation.set(0, 0, 0); SOM.visible = t > 89.6; } else if (t < 92.9) { const u = sm(91.5, 92.3, t), v = sm(92.3, 92.9, t), a = V3(.05, 1.075, -.62), b = V3(.25, 1.35, -.85), c = cH.clone().addScaledVector(fH, .35).add(V3(0, -.15, 0)); SOM.position.copy(a.lerp(b, u).lerp(c, v)); man(IG, 'D', SOM.position.clone().add(V3(.1, .02, 0)), 1 - v, 'agarre'); man(HE, 'D', SOM.position.clone().addScaledVector(rH, .12), v, 'agarre'); man(HE, 'I', SOM.position.clone().addScaledVector(rH, -.12), v, 'agarre'); }
    else { const k = sm(92.9, 93.5, t), c = cH.clone().addScaledVector(fH, .35).add(V3(0, -.15, 0)), h = cH.clone().add(V3(0, .19, 0)).addScaledVector(fH, .01); SOM.position.copy(c.lerp(h, k)); SOM.rotation.set(0, hr, -.08 * k); if (k < 1) { man(HE, 'D', SOM.position.clone().addScaledVector(rH, .13), 1 - k * .7, 'agarre'); man(HE, 'I', SOM.position.clone().addScaledVector(rH, -.13), 1 - k * .7, 'agarre'); } if (t >= tResp) SOM.visible = false; }
    /* el talonario de multas de Nilson; el lápiz; romper la multa */
    const pd = sp2(NI).addScaledVector(fN, .3).addScaledVector(rN, -.05).add(V3(0, -.12, 0)), alza = enE(t, [tS2, tS3]) ? pico(t, tS2, 5.9) : enE(t, [tRom - .3, 96.7]) ? U(tRom - .3, tRom, t) : 0, pd2 = pd.clone().lerp(cN.clone().addScaledVector(fN, .38).add(V3(0, -.3, 0)), alza);
    PAD.visible = t < 96.6; if (PAD.visible) { PAD.position.copy(pd2); PAD.lookAt(alza > .3 ? P.cam.position : cN.clone().add(V3(0, .1, 0))); const rk = U(94.4, 95.4, t); PADH[0].position.x = -.04 - .07 * rk; PADH[1].position.x = .04 + .07 * rk; PADH[0].rotation.z = .5 * rk; PADH[1].rotation.z = -.5 * rk; PAD.children[0].visible = rk < .1; PAD.updateMatrixWorld(true); if (t > tResp) PAD.visible = false;
      if (rk > 0) { man(NI, 'I', PADH[0].getWorldPosition(V3()), 1, 'agarre'); man(NI, 'D', PADH[1].getWorldPosition(V3()), 1, 'agarre'); } else man(NI, 'I', PAD.localToWorld(V3(-.07, -.06, 0)), 1, 'agarre'); }
    const esc = enE(t, [tSin, tPreg - .3], [tMul, tDet + 1.2]); if (esc) { LAPI.visible = true; const fz = t > tDet && t < tDet + 1.2, p0 = PAD.localToWorld(V3(.02 + (fz ? 0 : .03 * Math.sin(t * 9)), .02 + (fz ? 0 : .02 * Math.sin(t * 3.7)), .02)); LAPI.position.copy(p0); LAPI.quaternion.copy(PAD.quaternion); LAPI.rotateX(.7); LAPI.updateMatrixWorld(true); man(NI, 'D', LAPI.localToWorld(V3(0, .06, 0)), 1, 'agarre'); }
    if (enE(t, [t90 - .1, t90 + 1.0])) man(NI, 'D', cN.clone().addScaledVector(fN, .25).addScaledVector(rN, .25).add(V3(0, .05, 0)), pico(t, t90 - .1, 1.1), 'puno');
    if (enE(t, [tDet - .1, tDet + 1.3])) man(IG, 'D', mh(NI, 'D').addScaledVector(rN, .02), pico(t, tDet - .1, 1.4) > .2 ? 1 : pico(t, tDet - .1, 1.4) * 5, 'agarre');
    /* el premio de la perra (29,3–30,4) */
    if (enE(t, [tMar + .1, 30.6])) { GAL.visible = t < 30.3; const c = cbz.clone().add(V3(0, .02, 0)), k = U(tMar + .1, tMar + .7, t); man(IG, 'D', c.clone().add(V3(0, .05, 0)), k, 'abierta'); GAL.position.copy(mh(IG, 'D')).add(V3(0, .02, 0)); }
    /* Heriberto: la mano al pecho, el reloj, el sudor */
    if (enE(t, [tHer, tIng])) man(HE, 'D', sp2(HE).addScaledVector(fH, .14).addScaledVector(rH, -.08), pico(t, tHer, 2.3), 'abierta');
    if (enE(t, [tPreg + .2, tOpc + 1.2])) { const w = sp2(HE).addScaledVector(fH, .32).add(V3(0, .1, 0)); man(HE, 'I', w, pico(t, tPreg + .2, 7.1) > .3 ? 1 : pico(t, tPreg + .2, 7.1) * 3, 'relajada'); }
    if (enE(t, [tS1, tS2])) man(HE, 'D', cH.clone().addScaledVector(fH, .1).add(V3(0, .19, 0)).addScaledVector(rH, .1 + .05 * Math.sin(t * 5)), pico(t, tS1, 5.9) > .3 ? 1 : pico(t, tS1, 5.9) * 3, 'abierta');
    if (t >= tHeV && t < tResp) man(HE, 'D', cH.clone().addScaledVector(rH, .3).add(V3(0, .35, 0)).addScaledVector(fH, .05 * Math.sin(t * 9)), U(tHeV, tHeV + .4, t), 'abierta');
    /* la lonchera: la perra la abre con el hocico */
    LTA.rotation.x = 1.9 * U(101.55, 101.85, t); BN1.visible = BN2.visible = t < tResp;
    /* el banano de Nilson */
    BNM.visible = t >= tResp; if (BNM.visible) { const lev = enE(t, [107.9, 108.8]) ? pico(t, 107.9, .9) : 0, dar = enE(t, [112.3, 113.6]) ? pico(t, 112.3, 1.3) : 0, ola = t > tOut ? 1 : 0; let p = sp2(NI).addScaledVector(fN, .3).addScaledVector(rN, .15).add(V3(0, -.05, 0)); p.lerp(cN.clone().addScaledVector(fN, .12).add(V3(0, -.04, 0)), lev).lerp(cbz.clone().add(V3(0, .06, 0)), dar); if (ola) p = cN.clone().addScaledVector(rN, .3).add(V3(0, .3 + .05 * Math.sin(t * 8), 0)).addScaledVector(fN, .1 * Math.sin(t * 6)); man(NI, 'D', p, ola ? U(tOut, 118.0, t) : 1, 'agarre'); BNM.position.copy(mh(NI, 'D')).add(V3(0, .03, 0)); BNM.rotation.set(0, nr, 1.2); }
    /* miradas: una sola llamada por persona */
    let mI = enE(t, [tDet, tAbre]) ? cN : (t >= tAbre && t < 92.5) ? V3(0, 1.1, -.6) : (t >= tResp && t < tOut) ? cN : t >= tOut ? V3(4, 4, -20) : cbz; P3D.mirarA(IG, mI, .7);
    let mN = cbz, kN = .6; if (enE(t, [tSin, tPreg - .3], [tMul, tDet])) { mN = PAD.position; kN = .9; } if (enE(t, [tDet, tAbre])) { mN = cI; kN = .7; } if (enE(t, [tAbre, tRom])) mN = MAZ.position; if (enE(t, [tRom, 96.5])) { mN = PAD.position; kN = .8; } if (enE(t, [100.0, 101.35])) { mN = P.cam.position; kN = U(100.0, 100.3, t); } if (t >= tOut) mN = AV.position.clone().add(V3(0, 3, 0)); P3D.mirarA(NI, mN, kN);
    if (t < tResp) { let mH = cbz, kH = .6; if (enE(t, [tPreg + .4, tOpc + 1.1])) { mH = mh(HE, 'I'); kH = 1; } if (enE(t, [tAbre, tCam])) mH = MAZ.position; if (enE(t, [tCam, 93.6])) mH = SOM.position; if (t >= tHeV) { mH = V3(8, 1.6, -1.2); kH = .4; } P3D.mirarA(HE, mH, kH); }
    /* turno: de cada 4 marcadas, 3 llevan fruta */
    MP.forEach((g, i) => { g.ta.rotation.x = -1.9 * U(71.3 + i * .6, 71.65 + i * .6, t); });
    if (enE(t, [tAer, tPero])) { EP(0, '4 marcadas', -4.0, 1.62, .85, '#c8102e', K1(t, 70.9), .3); EP(1, '3 con fruta', -4.0, 1.34, .85, '#1f7a4a', K1(t, 73.4), .3); }
  };
  /* ---------------------------- planos ---------------------------- */
  const pA = (a, pA_, mA, f, pB_, mB, f2, o, luz = 'sala') => [a, 'A', luz, pA_, mA, f, pB_, mB, f2, Object.assign({ m: 6, z: mA[2], cara: .8 }, o)];
  PLANOS = [
    pA(4.2, [3.8, 1.7, 1.8], [-1.5, .6, -2.8], 44, [3.4, 1.65, 1.5], [-.8, .6, -2.8], 43, { m: 10, z: -2 }),
    pA(tLlu, [30, 4, -40], [0, 3, -12], 40, [28, 3.8, -38], [0, 3, -12], 40, { m: 24, z: -16 }, 'fuera'),
    pA(tAvi, [1.3, .7, -2.55], [-2.0, .35, -2.85], 44, [1.28, .7, -2.55], [-1.2, .35, -2.85], 42, { m: 6, z: -2.8 }),
    pA(tSen, [1.4, .52, -2.45], [.5, .45, -2.85], 34, [1.38, .52, -2.46], [.5, .45, -2.85], 33, { m: 3, z: -2.7, x: .5 }),
    pA(tHer, [.26, 1.6, -2.17], [1.45, 1.55, -2.0], 32, [.3, 1.6, -2.15], [1.45, 1.55, -2.0], 31, { m: 4, z: -2, x: 1.4 }),
    pA(tIng, [.64, 1.6, -2.84], [-.4, 1.55, -2.25], 32, [.6, 1.6, -2.8], [-.4, 1.55, -2.25], 31, { m: 4, z: -2.2, x: -.4 }),
    pA(tJor, [2.2, 1.5, .6], [0, 1.0, -.9], 40, [2.1, 1.48, .5], [0, 1.0, -.9], 39, { m: 6, z: -1 }),
    pA(tMar, [1.7, 1.15, -1.0], [.25, .8, -2.4], 44, [1.66, 1.15, -1.03], [.25, .8, -2.4], 43, { m: 4, z: -2.4 }),
    pA(tSin, [-.4, 1.55, -.75], [-1.3, 1.35, -1.6], 38, [-.42, 1.55, -.78], [-1.3, 1.35, -1.6], 37, { m: 4, z: -1.6, x: -1.3 }),
    pA(tPreg, [1.8, 1.8, -5.2], [-.3, 1.0, -1.6], 44, [1.6, 1.75, -5.15], [-.3, 1.0, -1.6], 44, { m: 8, z: -2.5 }),
    pA(tOpc, [.26, 1.55, -2.17], [1.45, 1.45, -2.0], 34, [.28, 1.55, -2.16], [1.45, 1.45, -2.0], 33, { m: 4, z: -2, x: 1.4 }),
    pA(tA, [.4, 1.6, -2.15], [1.45, 1.6, -2.0], 28, [.42, 1.6, -2.14], [1.45, 1.6, -2.0], 27, { m: 3, z: -2, x: 1.4 }),
    pA(tB, [-.4, 1.62, -.85], [-1.3, 1.62, -1.6], 28, [-.42, 1.62, -.86], [-1.3, 1.62, -1.6], 27, { m: 3, z: -1.6, x: -1.3 }),
    pA(tC, [.45, .55, -1.75], [.5, .4, -2.7], 32, [.45, .55, -1.78], [.5, .4, -2.7], 31, { m: 3, z: -2.7, x: .5 }),
    pA(tD, [.46, 1.6, -1.65], [-.6, 1.6, -1.95], 28, [.44, 1.6, -1.66], [-.6, 1.6, -1.95], 27, { m: 3, z: -1.95, x: -.6 }),
    pA(tS1, [.2, 1.6, -2.5], [1.45, 1.55, -2.0], 32, [.22, 1.6, -2.49], [1.45, 1.55, -2.0], 31, { m: 5, z: -2.5 }),
    pA(tS2, [-.4, 1.55, -.8], [-1.3, 1.4, -1.6], 36, [-.42, 1.55, -.82], [-1.3, 1.4, -1.6], 35, { m: 4, z: -1.6, x: -1.3 }),
    pA(tS3, [3.0, 2.6, 1.6], [0, .8, -1.2], 44, [2.9, 2.55, 1.5], [0, .8, -1.2], 44, { m: 8, z: -1.5 }),
    pA(tAer, [-2.2, 1.75, 2.7], [-4.0, 1.05, 1.0], 40, [-2.25, 1.74, 2.65], [-4.0, 1.05, 1.0], 39, { m: 4, z: 1, x: -4 }),
    pA(tPero, [-.4, 1.6, -.85], [-1.3, 1.55, -1.6], 34, [-.42, 1.6, -.86], [-1.3, 1.55, -1.6], 33, { m: 4, z: -1.6, x: -1.3 }),
    pA(tMul, [-.55, 1.5, -.95], [-1.15, 1.3, -1.45], 40, [-.57, 1.5, -.96], [-1.15, 1.3, -1.45], 39, { m: 3, z: -1.4, x: -1.1 }),
    pA(tDet, [-.3, 1.55, -.3], [-.95, 1.25, -1.75], 40, [-.32, 1.55, -.32], [-.95, 1.25, -1.75], 39, { m: 5, z: -1.7 }),
    pA(tEse, [-1.85, 1.6, -3.6], [-.95, 1.35, -1.78], 40, [-1.83, 1.6, -3.55], [-.95, 1.35, -1.78], 39, { m: 5, z: -1.8 }),
    pA(tAbre, [1.3, 1.6, .25], [0, 1.0, -.6], 38, [1.28, 1.59, .22], [0, 1.0, -.6], 37, { m: 4, z: -.6 }),
    pA(tCam, [1.9, 1.55, -.15], [.5, 1.3, -1.1], 40, [1.88, 1.55, -.17], [.5, 1.3, -1.1], 39, { m: 5, z: -1.1 }),
    pA(tRom, [-.4, 1.6, -.85], [-1.3, 1.45, -1.6], 34, [-.42, 1.6, -.86], [-1.3, 1.45, -1.6], 33, { m: 4, z: -1.6, x: -1.3 }),
    pA(tCru, [.4, 1.7, -3.5], [2.6, .7, 1.4], 46, [.45, 1.68, -3.4], [2.6, .7, 1.4], 45, { m: 8, z: 0 }),
    pA(100.0, [-.4, 1.62, -.85], [-1.3, 1.6, -1.6], 30, [-.41, 1.62, -.86], [-1.3, 1.6, -1.6], 29, { m: 3, z: -1.6, x: -1.3 }),
    pA(tAde, [4.4, 1.0, 1.85], [3.7, .55, 2.5], 36, [4.38, 1.0, 1.86], [3.7, .55, 2.5], 35, { m: 3, z: 2.5, x: 3.6 }),
    pA(tHeV, [1.2, 1.6, 1.6], [1.5, 1.3, -1.2], 42, [3.6, 1.6, 1.2], [5.6, 1.3, -1.2], 42, { m: 6, z: -.5, x: 4 }),
    pA(tResp, [3.88, 1.45, 2.68], [3.0, 1.3, 1.85], 42, [3.86, 1.45, 2.66], [3.0, 1.3, 1.85], 41, { m: 4, z: 2, x: 3.2 }),
    pA(112.0, [2.0, 1.1, 2.9], [3.1, .75, 2.0], 40, [2.02, 1.1, 2.88], [3.1, .75, 2.0], 39, { m: 4, z: 2, x: 3.1 }),
    pA(tOut, [.45, 2.0, -1.2], [1.0, 1.2, -10], 46, [.5, 1.95, -1.5], [1.0, 1.2, -10], 46, { m: 10, z: -6 }),
    pA(123.0, [.35, 1.5, -2.6], [2.0, 2.6, -20], 46, [.4, 1.5, -2.65], [3.0, 3.2, -20], 46, { m: 12, z: -8 }) ];
  fotoPortada = P.foto(() => { dibujar(17.0); dibujar(17.0); return 17.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli && t > 4.2) peli(t); });

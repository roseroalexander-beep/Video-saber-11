  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    ba: { cuerpo: 'h', piel: 'triguena', pelo: '#bcb8b0', peinado: 'corto', barba: 'pelo', arrugas: .85, semilla: 21, ropa: { sup: { tipo: 'chaqueta', color: '#1f2d52', interior: { color: '#9cc4e8' } }, inf: { tipo: 'pantalon', color: '#4a4e58' }, pies: { tipo: 'botas', color: '#2a2420', alto: 1.5 }, extra: { carne: '#0E7C86' } } },
    ai: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'cola', semilla: 24, ropa: { sup: { tipo: 'camisa', color: '#8ab8e0', manga: 'larga', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#2c3e64' }, pies: { tipo: 'botas', color: '#3a2c24' }, extra: { chaleco: '#f28a1c' } } } }, P), { ba: BA, ai: AI } = R; ACT.push(BA, AI);
  BA.gestos = [[-2, 2.6, 'sorpresa'], [2.6, tLug, 'preocupacion'], [tBal, tArr, 'concentracion'], [tArr, tIng, 'preocupacion'], [tIng, tPre, 'neutro'], [tPre, tP0, 'alegria'], [tS1, tTur, 'concentracion'], [tAit, tSal, 'alegria'], [tSal, tSen, 'concentracion'], [tSen, tDet, 'sorpresa'], [tDet, tRec, 'preocupacion'], [tRec, 999, 'alegria']];
  AI.gestos = [[-2, 2.6, 'sorpresa'], [2.6, tLug, 'preocupacion'], [tIng, tPre, 'alegria'], [tPre, tP0, 'concentracion'], [tS1, tTur, 'concentracion'], [tAit, tSal, 'alegria'], [tSen, tTer, 'preocupacion'], [tTer, tDet, 'sorpresa'], [tDet, tDsp, 'preocupacion'], [tDsp, tRec, 'concentracion'], [tRec, 999, 'alegria']];
  AI.habla = [[26.0, 27.6]]; BA.habla = [[22.0, 23.4], [101.2, 102.4]];
  /* ---------- atajos ---------- */
  const yS = (x) => 2.17 + (x - CX) * .288, xB = -2.85, zB = -.55, xA = -2.75, zA = .62;   // superficie de la consola; asiento de Baldomero; lugar de Aitana
  const conduce = (t, o = {}) => { sentado(BA, t, xB, zB, PI / 2, yP + .52, 'sentado', t * .5); man(BA, 'D', o.d || W(CX - .32, CY + .3, -.12), 1, o.dp || 'agarre'); man(BA, 'I', o.i || W(CX - .45, yS(CX - .45) + .06, -.85), 1, o.ip || 'relajada'); P3D.mirarA(BA, o.m || W(30, 2.0, -.5), o.k ?? .7); };
  const parada = (t, o = {}) => { pon(AI, o.x ?? xA, o.z ?? zA, o.ry ?? PI / 2 + .35, yP); act(AI, t, [o.clip || 'quieto_mujer', o.tc ?? t]); if (o.m) P3D.mirarA(AI, o.m, o.k ?? .8); };
  const sobreC = (o, x, z, ry = 0) => { o.visible = true; o.position.copy(W(x, yS(x) + .005, z)); o.rotation.set(0, ry, -.28, 'YXZ'); o.rotation.z = .28; };
  const PAPO = (i, k) => { const g = PAP[i]; g.visible = k > .01; g.position.copy(W(-1.995, 2.575, -1.07)); g.rotation.set(0, -PI / 2 + .55, 0); g.m.scale.setScalar(Math.max(.01, k)); };
  /* termo: u ∈ [0, 1] se desliza de Baldomero hacia Aitana y vuela a sus manos */
  const termoU = (u, t) => { TER.visible = true; const a = cl(u / .78), x = lp(CX + .18, CX + .24, a), z = lp(-.95, .8, a * a * (3 - 2 * a)); if (u < .78) { TER.position.copy(W(x, yS(x) + .01, z)); TER.rotation.set(.12 * Math.sin(t * 22) * (u > 0 ? 1 : 0), u * 9, -.28 + .1 * Math.sin(t * 17) * (u > 0 ? 1 : 0)); } else { const b = cl((u - .78) / .22), p0 = W(CX + .24, yS(CX + .24) + .01, .8), p1 = W(xA + .38, 2.25, zA - .05); TER.position.copy(p0.lerp(p1, b)).add(V3(0, .25 * Math.sin(PI * b), 0)); TER.rotation.set(b * 1.6, u * 9, b * .9); } };
  const toma = (p, l, o) => { o.visible = true; o.position.copy(mh(p, l)).addScaledVector(fre(p), .05).add(V3(0, .05, 0)); o.rotation.set(0, p.raiz.rotation.y, 0); };
  const xTurInv = x => { let a = tTur - .3, b = tTur1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (xTur(m) < x) a = m; else b = m; } return a; };
  const xT = t => (t >= tTur - .3 && t < tTur1) ? xTur(t) : xN(t);
  /* el mundo de afuera (en E y visto desde la cabina) */
  const mundo = (t, ox) => { SENAL.color(t > 112.6 || (t > 21 && t < 47) ? 'verde' : 'roja'); const xn = xT(t), tur = t >= tTur - .3 && t < tTur1; BAL.forEach((b, k) => { const on = tur && xn >= XT + 100 * k - 1 ? 1 : 0; b.m.emissiveIntensity = .05 + 3.2 * on; b.l.intensity = 26 * on; b.visible = tur || t > 66; const e = ETQ[k]; if (tur && xn >= XT + 100 * k - 1) { const tp = xTurInv(XT + 100 * k); const pz = V3(ox + XT + 100 * k, 5.2, -2.5); e.pon(k ? `${100 * k} m` : '0 m', pz.x, pz.y, pz.z, k === 5 ? '#178a4e' : '#c8102e', U(tp, tp + .35, t), Math.max(.45, P.cam.position.distanceTo(pz) / 115)); } else e.m.visible = false; });
    const fr = (t < 5.4) || (t >= 83.7 && t < 93.4) || (tur && t > 67.6 && xn < XT + 498); lChi.intensity = fr ? 5 + 3 * Math.sin(t * 40) : 0; if (fr) { lChi.position.set(xn - 3.0, .4, -.8); for (let i = 0; i < 70; i++) { const w = [-2.15, -3.85, -11.55, -13.25][i % 4], s = i % 2 ? .74 : -.74, u = (hash(i * 3) + t * (2.5 + hash(i))) % 1; CHI.pon(ox + xn + w - u * 1.6, .03 + .5 * u * (1 - u) * (1 + hash(i * 7)), s * (1 + .5 * u * hash(i * 5)), 1, [0, -s * .5 * hash(i), .3 + hash(i * 11)], '#ffffff'); } }
    VAC[0].pon(-16, 6.8, -PI / 2 - .4, t, { gira: t > 36 && t < 41 ? -.6 * U(36.6, 37.4, t) : .2 * Math.sin(t * .3), pit: t > 36 && t < 41 ? -.1 : .3, come: 1 }); VAC[1].pon(-34, 11, .8, t + 2, { pit: .9, come: 1 }); VAC[2].pon(748, 6.9, PI + .55, t + 4, { gira: t > 92.6 && t < 113 ? -.8 * U(93, 94, t) : .1, pit: t > 92.6 && t < 113 ? -.15 : .7, come: t > 94.5 ? 1 : .3, ladea: t > 95.5 && t < 112 ? .18 * Math.sin(t * .8) : 0 }); VAC.forEach(v => v.position.x += ox - SE.position.x);
    const nb = t < 66 ? 44 : 22, cx = (FO.x - ox); for (let i = 0; i < nb; i++) { const x = cx - 70 + 140 * hash(i * 5) + 6 * Math.sin(t * .1 + i), z = -30 + 70 * hash(i * 9); if (Math.abs(z) < 2.2) continue; NIE.pon(ox + x, .7 + 1.8 * hash(i * 13), z, 7 + 6 * hash(i * 17), 0, '#fff6f0'); } };
  /* ---------------------------- E · afuera ---------------------------- */
  ESCENA.E = t => { SE.position.x = 0; TREN.visible = true; const xn = xT(t); TREN.pon(xn); TREN.luces(t < tEnc ? (t < 5.4 ? 1 : 0) : U(tEnc + .3, tEnc + 1.1, t)); TREN.panto(t < 5.4 ? 1 : t < tEnc ? 0 : U(tEnc, tEnc + 1.0, t));
    const pl = PLANOS[FO.i], q = pl[9]; if (q.sig) { const dx = (xT(t) - xT(pl[0])) * q.sig; P.cam.position.x += dx; FO.x += dx; } mundo(t, 0);
    if (enE(t, [tIng - .1, tPre])) { const u = camina(AI, t, tIng - .1, [-25, 3.0], [-12.1, 2.55], 'correr', 1.0); AI.raiz.position.y = .95; if (u >= 1) { pon(AI, -12.1, 2.55, PI / 2 + .15, .95); act(AI, t, ['de_pie', t]); const r = U(26.2, 26.9, t); man(AI, 'D', junto(AI, .3, .14, -.5 + .08 * r), 1, 'agarre'); man(AI, 'I', junto(AI, .3, -.14, -.5 + .08 * r), r, 'agarre'); P3D.mirarA(AI, t < 26.4 ? cab(BA) : junto(AI, .32, 0, -.55), .8); if (t > 26.0) enM(SOB, AI, 'D', { f: .05, d: .02, y: .0, rx: -1.1 }); } else if (t > 21.0) P3D.mirarA(AI, cab(BA), .5);
      pon(BA, -10.75, 2.35, -PI / 2 - .1, .95); act(BA, t, ['de_pie', t]); const k = U(24.8, 25.6, t) * (1 - U(26.1, 26.6, t)); man(BA, 'D', junto(BA, .25, .16, -.3).lerp(W(-11.45, 2.0, 2.45), k), 1, 'agarre'); if (t < 26.3) enM(SOB, BA, 'D', { f: .05, d: .02, y: .0, rx: -1.1 }); P3D.mirarA(BA, t < 21 ? W(-20, 2, 3) : cab(AI), .8); } };
  /* ---------------------------- C · la cabina ---------------------------- */
  ESCENA.C = t => { const xn = xT(t); SE.visible = true; SE.position.x = O.C - xn; TREN.visible = false; mundo(t, O.C - xn);
    const enc = t < tEnc && t > 5.4 ? 0 : U(tEnc - .1, tEnc + .6, t); PAL.updateMatrixWorld(true); mP1.emissiveIntensity = mP2.emissiveIntensity = .1 + .8 * enc; lPan.intensity = .15 * enc; VELO.v(vN(t)); REL.hora(t < 5.4 ? 361 : t < tSal ? lp(330, 340, cl((t - 5.4) / 74.5)) : 341 + (t - tSal) / 30);
    const frn = (t < 5.4) || (t >= 83.7 && t < 93.4); PAL.k(frn ? 1 : enE(t, [tS1 + 1, tS2]) ? .5 + .5 * Math.sin(t * 2.2) : 0); MAN.p(frn ? .3 + .1 * Math.sin(t * 9) : enE(t, [tS1, tS3 + 2]) ? .6 + .3 * Math.sin(t * 1.6) : .85);
    PAPO(0, t > tPeg - .3 && t < 98.6 ? U(tPeg - .3, tPeg + .1, t) : t >= 98.6 && t < 99.1 ? 1 - U(98.6, 99.0, t) : 0); PAPO(1, t > 99.1 ? U(99.1, 99.6, t) : 0);
    /* gancho: el termo vuela al frenar */
    if (t < 5.4) { conduce(t, { d: W(CX - .32, CY + .3, -.12).add(V3(0, 0, .02 * Math.sin(t * 30))), m: W(20, 2, -1), k: .5 }); P3D.inclinar(BA, -.1); parada(t, { clip: 'de_pie', m: TER.position, k: .9 }); P3D.inclinar(AI, .15); termoU(cl((t - 2.7) / 2.2), t); if (t > 4.6) { man(AI, 'D', TER.position.clone().add(V3(-.03, -.02, .06)), 1, 'agarre'); man(AI, 'I', TER.position.clone().add(V3(-.03, -.02, -.06)), 1, 'agarre'); } else { man(AI, 'D', junto(AI, .35, .18, -.25), 1, 'abierta'); man(AI, 'I', junto(AI, .35, -.18, -.25), 1, 'abierta'); } }
    /* Baldomero enciende y espera */
    if (enE(t, [tBal - .2, tIng])) { conduce(t, { d: t > 10.9 && t < 11.8 ? W(CX - .3, CY + .14, .22) : W(CX - .32, CY + .3, -.12), dp: t > 10.9 && t < 11.8 ? 'senalar' : 'agarre', m: t < 14.8 ? W(CX - .3, CY + .2, .1) : t < 16.3 ? REL.g.position : W(-1.98, 2.58, -1.06), k: .75 }); if (t > 16.3) { P3D.inclinar(BA, .12); man(BA, 'I', W(-2.03, 2.6 + .04 * Math.sin(t * 3), -1.0), 1, 'abierta'); } termoU(0, t); sobreC(TAZ, CX - .45, -1.05); }
    /* Aitana escribe; Baldomero sirve café (y se congela en la pausa) */
    if (enE(t, [tPre - .1, tP1])) { parada(t, { x: xA, z: zA + .05, ry: PI / 2 + .45, m: W(CX - .45, yS(CX - .45), .45), k: .85 }); P3D.inclinar(AI, .25); sobreC(LIB, CX - .42, .5, .2); man(AI, 'I', W(CX - .48, yS(CX - .48) + .03, .38), 1, 'abierta'); man(AI, 'D', W(CX - .4 + .02 * Math.sin(t * 9), yS(CX - .4) + .04, .56 + .03 * Math.sin(t * 7)), 1, 'agarre'); enM(LAP, AI, 'D', { f: .02, d: .0, y: .02, rx: .6 });
      const po = enE(t, [40.4, 47.9]), q = U(40.5, 41.3, t), sb = .5 - .5 * Math.cos(cl((t - 41.3) / 3.2) * PI * 2); conduce(t, po ? { m: q > .5 ? W(-1.0, 2.6, -.4) : W(CX - .5, 2.1, -.3), k: .6 } : { m: cab(AI), k: .6 }); termoU(0, t); if (po) { const hp = cab(BA).addScaledVector(fre(BA), .17).add(V3(0, -.12 + .03 * sb, 0)); man(BA, 'D', W(CX - .5, 2.1, -.3).lerp(hp, q), 1, 'agarre'); toma(BA, 'D', TAZ); TAZ.rotation.z = -.5 * sb; P3D.girarW(BA, 'Head', der(BA), -.12 * sb); VAP.pon(TAZ.position.x, TAZ.position.y + .1 + .05 * Math.sin(t * 2), TAZ.position.z, .05, 0, '#ffffff'); } else sobreC(TAZ, CX - .5, -.3); }
    /* prueba de frenos y la tabla de Aitana */
    if (enE(t, [tS1, tTur])) { conduce(t, { d: PAL.b.localToWorld(V3(0, .23, 0)), m: W(CX - .3, CY + .2, -.95), k: .8 }); parada(t, { x: xA - .1, z: zA, ry: PI / 2 + .45, m: W(CX - .42, yS(CX - .42), .45), k: .85 }); P3D.inclinar(AI, .25); sobreC(LIB, CX - .42, .45, .2); man(AI, 'D', W(CX - .4 + .02 * Math.sin(t * 9), yS(CX - .4) + .04, .5), 1, 'agarre'); enM(LAP, AI, 'D', { f: .02, d: .0, y: .02, rx: .6 }); man(AI, 'I', W(CX - .48, yS(CX - .48) + .03, .35), 1, 'abierta'); termoU(0, t); sobreC(TAZ, CX - .5, -1.05); }
    if (enE(t, [tAit - .1, tSal])) { const k = U(tAit + .1, tPeg + .1, t); parada(t, { x: lp(xA, -2.45, k), z: lp(zA, -.32, k), ry: lp(PI / 2 + .9, PI / 2 - .55, k), m: W(-1.98, 2.58, -1.06), k: .9 }); man(AI, 'D', t < tPeg + .4 ? junto(AI, .3, .12, -.2).lerp(W(-2.0, 2.6, -1.0), k) : W(-2.0, 2.66, -1.02), 1, t < tPeg + .4 ? 'agarre' : 'abierta'); man(AI, 'I', t > tCop ? junto(AI, .25, -.2, -.38) : W(-2.01, 2.5, -1.12), 1, 'relajada'); if (t > tCop + .5) { pon(AI, -2.55, .15, PI / 2 + .75, yP); act(AI, t, ['hablar_gestos', t]); P3D.mirarA(AI, cab(BA), .8); } conduce(t, { m: t > t60y ? cab(AI) : W(-1.98, 2.58, -1.06), k: .8 }); if (t > 78.0 && t < 79.6) P3D.girarW(BA, 'Head', der(BA), .22 * Math.sin((t - 78) * 7) * (1 - U(79.2, 79.6, t))); termoU(0, t); sobreC(TAZ, CX - .5, -1.05); }
    /* a 60 por hora: confía en el papel, frena, la señal pasa, el termo vuela */
    if (enE(t, [tA60 - .1, tDet + 1])) { sobreC(TAZ, CX - .55, -.25); const fr0 = U(83.55, 83.95, t); conduce(t, { d: W(CX - .32, CY + .3, -.12).lerp(W(CX - .52, CY + .3, -.12), fr0), m: t < 83.4 ? W(-1.98, 2.58, -1.06).lerp(W(60, 2.5, -2.4), U(81.4, 82.6, t)) : t < 87.6 ? W(-3.0, 2.7, -3.5) : W(CX - .2, 2.25, .2), k: .8 }); P3D.inclinar(BA, -.12 * fr0); parada(t, { x: xA, z: zA, ry: PI / 2 + .35, m: t < 88.3 ? W(30, 2.5, -2) : TER.position, k: .8, clip: 'de_pie' }); P3D.inclinar(AI, .1 + .12 * fr0); termoU(cl((t - 88.35) / 1.55), t); const ag = t > 89.6; man(AI, 'D', ag ? TER.position.clone().add(V3(-.03, -.03, .06)) : junto(AI, .33, .2, -.25), 1, ag ? 'agarre' : 'abierta'); man(AI, 'I', ag ? TER.position.clone().add(V3(-.03, -.03, -.06)) : junto(AI, .33, -.2, -.25), 1, ag ? 'agarre' : 'abierta'); }
    /* cambia la tabla; recupera el termo */
    if (enE(t, [tDsp - .1, tResp])) { const k = U(97.9, 98.5, t); parada(t, { x: -2.45, z: -.32, ry: PI / 2 - .55, m: W(-1.98, 2.58, -1.06), k: .9, clip: 'de_pie' }); man(AI, 'D', W(-2.0, 2.62 - .1 * U(98.5, 99.0, t), -1.02), 1, 'agarre'); if (t < 99.2) { man(AI, 'I', junto(AI, .28, -.2, -.3), 1, 'agarre'); TER.visible = true; enM(TER, AI, 'I', { f: .04, d: -.02, y: -.04 }); } else { const r = U(99.6, 100.8, t); man(AI, 'I', junto(AI, .28, -.2, -.3).lerp(W(-2.6, 2.4, -.4), r), 1, 'agarre'); TER.visible = true; enM(TER, AI, 'I', { f: .04, d: -.02, y: -.04 }); }
      conduce(t, t > 100.6 ? { d: TER.position.clone().add(V3(-.03, 0, -.05)), i: W(CX - .45, yS(CX - .45) + .06, -.85), m: cab(AI), k: .7 } : { m: W(-1.98, 2.58, -1.06), k: .7 }); if (t > 101.0) { TER.visible = true; enM(TER, BA, 'D', { f: .03, d: .0, y: .02, rx: -.8 * U(101.4, 102.0, t) }); man(BA, 'D', cab(BA, .0, -.05, .0).addScaledVector(fre(BA), .16), U(101.3, 101.9, t), 'agarre'); } sobreC(TAZ, CX - .5, -1.05); }
    /* brindis y final */
    if (t >= tResp) { const xa = t > 106 && t < 109.6 ? -2.95 : -2.5; conduce(t, { d: cab(BA, 0, -.12, 0).addScaledVector(fre(BA), .22).addScaledVector(der(BA), .06), dp: 'agarre', m: t < 110 ? cab(AI) : W(40, 2.6, -1.5), k: .7 }); toma(BA, 'D', TER); parada(t, { x: xa, z: .4, ry: PI / 2 + .3, m: t < 110 ? cab(BA) : W(40, 2.6, 1.5), k: .7, clip: t > 106.3 && t < 109.4 ? 'reirse' : 'quieto_mujer', tc: t - 106.3 }); man(AI, 'D', junto(AI, .3, .12, -.2), 1, 'agarre'); toma(AI, 'D', TAZ); const br = U(106.6, 107.2, t) * (1 - U(108.2, 108.8, t)); if (br > 0) { man(BA, 'D', W(-2.62, 2.42 + .05 * br, -.1), br, 'agarre'); man(AI, 'D', W(-2.68, 2.42 + .05 * br, .05), br, 'agarre'); toma(BA, 'D', TER); toma(AI, 'D', TAZ); } PAPO(1, 1); } };
  const CHO = sue(g => { const c = en(g, Cy(.006, .009, .13, 8), STD('#5a3010', { roughness: .2 }), 0, 0, 0, { s: false }); c.rotation.z = .2; });
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'ext', { m: 30, z: 0 }), pB = planoDe('E', 'bru', { m: 40, z: 0 }), pC = planoDe('C', 'cab', { m: 5, z: 0 }), pT = planoDe('E', 'tur', { m: 260, z: 0 });
  PLANOS = [
    pE(0, [XS + 7, .9, -5.2], [XS - 40, 1.6, .5], 38, [XS + 7, .95, -5.0], [XS - 40, 1.7, .5], 37, { x: XS - 6 }),
    pC(2.55, [-4.5, 3.05, 1.0], [-2.3, 2.35, -.2], 46, [-4.4, 3.0, .95], [-2.3, 2.35, -.1], 45, { cara: 1 }),
    pB(5.38, [-70, 4, 32], [10, 1.8, 0], 42, [-48, 15, 38], [30, 2, -4], 43, { x: -20 }),
    pB(tNie - .05, [34, .55, -1.15], [-12, .5, .3], 36, [28, .6, -1.05], [-12, .55, .3], 36, { x: 20 }),
    pC(tBal - .05, [-2.15, 2.8, -1.15], [-2.95, 2.5, -.45], 44, [-2.18, 2.78, -1.12], [-2.95, 2.5, -.45], 42, { cara: 1 }),
    pE(tEnc - .1, [-14.0, 5.6, 8.0], [-19.7, 4.6, 0], 36, [-14.6, 5.5, 7.6], [-19.7, 4.9, 0], 35, { x: -18 }),
    pE(12.45, [15, 2.0, 6.2], [-6, 2.1, 0], 40, [12.5, 2.2, 5.2], [-6, 2.1, 0], 40),
    pC(tArr - .06, [-3.0, 2.85, .35], [-1.95, 3.1, .95], 40, [-3.1, 2.85, .3], [-1.95, 3.05, .95], 42, { cara: 1 }),
    pC(tFal, [-2.15, 3.0, .95], [-2.7, 2.62, -.8], 50, [-2.2, 3.0, .9], [-2.7, 2.62, -.8], 48, { cara: 1 }),
    pE(tIng - .08, [-6.5, 2.0, 4.4], [-28, 1.8, 3.0], 40, [-7.5, 2.0, 4.4], [-18, 1.8, 2.8], 40, { x: -16 }),
    pE(25.3, [-9.4, 2.25, 4.9], [-11.5, 1.8, 2.45], 42, [-9.6, 2.25, 4.8], [-11.5, 1.8, 2.45], 41, { cara: 1, x: -11 }),
    pE(tDis - .1, [-10.6, 2.6, 4.1], [-12.1, 2.35, 2.55], 40, [-10.7, 2.58, 4.0], [-12.1, 2.35, 2.55], 38, { cara: 1, x: -11 }),
    pC(tPre - .06, [-1.95, 3.15, 1.2], [-2.85, 2.55, .45], 50, [-1.97, 3.15, 1.15], [-2.85, 2.55, .45], 48, { cara: 1 }),
    pC(33.0, [-3.2, 3.05, 1.0], [-2.45, 2.2, .45], 38, [-3.15, 3.05, .95], [-2.45, 2.2, .45], 36),
    pE(tOpc - .06, [-8.5, 1.3, 9.8], [-16, 1.25, 6.4], 38, [-9.0, 1.3, 9.6], [-16, 1.25, 6.6], 37, { cara: 1, x: -14 }),
    pC(40.3, [-2.15, 2.8, -1.15], [-2.95, 2.55, -.45], 44, [-2.18, 2.78, -1.12], [-2.95, 2.55, -.45], 42, { cara: 1 }),
    pC(44.1, [-4.6, 3.1, 1.0], [-2.4, 2.4, -.1], 46, [-4.5, 3.1, .9], [-2.4, 2.4, -.1], 45),
    pC(tP0 - .02, [-2.3, 2.75, -1.0], [-2.95, 2.6, -.5], 36, [-2.32, 2.75, -.98], [-2.95, 2.6, -.5], 35, { cara: 1 }),
    pC(tS1, [-3.3, 2.95, -.95], [-2.37, 2.3, -.15], 40, [-3.28, 2.95, -.92], [-2.37, 2.3, -.15], 38),
    pE(52.6, [-16.8, 5.4, 4.2], [-19.6, 5.9, 0], 34, [-17.2, 5.5, 4.0], [-19.6, 5.9, 0], 33, { x: -18 }),
    pE(tS2 - .04, [-4.6, .62, -2.9], [-3.0, .5, -.7], 40, [-4.0, .62, -2.9], [-3.0, .5, -.7], 39, { x: -4 }),
    pC(59.6, [-1.95, 3.15, 1.2], [-2.9, 2.55, .4], 50, [-1.97, 3.15, 1.15], [-2.9, 2.55, .4], 48, { cara: 1 }),
    pE(63.5, [70, 1.5, -6.5], [0, 2.2, 0], 30, [64, 2.4, -7.2], [0, 2.2, 0], 30, { x: 30 }),
    pT(tTur - .04, [XT - 101.7 - 8, 7, 30], [XT - 101.7 - 10, 2.2, 0], 40, [XT - 101.7 - 6, 6.5, 28], [XT - 101.7 - 10, 2.2, 0], 40, { x: XT - 101.7, sig: 1 }),
    pC(tTur1, [-3.4, 2.9, .5], [-2.05, 2.55, -1.0], 42, [-3.45, 2.9, .45], [-2.05, 2.55, -1.0], 40, { cara: 1 }),
    pC(tCal - .05, [-2.0, 2.85, 1.2], [-2.9, 2.5, -.15], 50, [-2.03, 2.85, 1.15], [-2.9, 2.5, -.15], 48, { cara: 1 }),
    pC(77.8, [-2.15, 2.8, -1.15], [-2.95, 2.55, -.45], 42, [-2.18, 2.8, -1.12], [-2.95, 2.55, -.45], 40, { cara: 1 }),
    pE(tSal - .08, [11, 1.8, 7.2], [-12, 2.2, 0], 40, [10, 1.9, 7.0], [-12, 2.2, 0], 40, { x: -6 }),
    pC(80.85, [-2.6, 2.62, -.8], [CX - .3, CY + .22, -.5], 30, [-2.62, 2.62, -.78], [CX - .3, CY + .22, -.5], 29),
    pC(82.0, [-3.3, 3.05, -.1], [72, 3.0, -2.4], 30, [-3.3, 3.05, -.1], [72, 3.0, -2.4], 28),
    pC(83.55, [-2.62, 2.48, .15], [CX - .36, CY + .16, -.14], 34, [-2.62, 2.48, .12], [CX - .36, CY + .16, -.14], 33),
    pE(84.9, [XS + 14, 1.4, -7.5], [XS - 15, 2.6, -1], 44, [XS + 14.5, 1.45, -7.3], [XS - 15, 2.6, -1], 43, { x: XS }),
    pC(87.9, [-2.9, 3.35, -.05], [-1.98, 2.15, -.05], 58, [-2.9, 3.35, .05], [-1.98, 2.15, .1], 58, { cara: 1 }),
    pE(91.0, [XS - 8, 1.25, -5.4], [XS + 70, 1.9, 0], 36, [XS - 8, 1.3, -5.2], [XS + 70, 1.9, 0], 36, { x: XS + 40 }),
    pE(t120 - .1, [753, 1.35, 12.5], [742, 1.8, 2], 40, [752, 1.4, 12.0], [742, 1.8, 2], 39, { x: 745, cara: 1 }),
    pE(tVac - .06, [744.5, 3.05, .0], [900, 1.2, 0], 40, [746, 3.05, 0], [900, 1.2, 0], 40, { x: 760 }),
    pC(tDsp - .08, [-3.4, 2.9, .5], [-2.05, 2.55, -1.0], 42, [-3.45, 2.9, .45], [-2.05, 2.55, -1.0], 40, { cara: 1 }),
    pC(99.6, [-2.3, 2.95, 1.15], [-2.7, 2.45, -.45], 52, [-2.33, 2.95, 1.12], [-2.7, 2.45, -.45], 50, { cara: 1 }),
    pE(tResp - .06, [722, 8, 42], [705, 2, 0], 40, [726, 9, 44], [705, 2, 0], 40, { x: 715 }),
    pC(106.4, [-1.95, 3.0, .12], [-2.9, 2.5, -.08], 54, [-1.97, 3.0, .08], [-2.9, 2.5, -.08], 52, { cara: 1 }),
    pE(tDb - .06, [749, 1.3, 10.5], [745, 1.5, 4.0], 34, [749.5, 1.32, 10.2], [745, 1.5, 4.0], 33, { x: 746, cara: 1 }),
    pE(112.4, [XS - 16, 2.0, -6.2], [XS + 35, 3.0, -2], 40, [XS - 17, 2.1, -6.4], [XS + 35, 3.0, -2], 40, { x: XS }),
    pE(tDc - .06, [738, 3.0, 19], [736, 2.0, 0], 42, [738, 3.0, 19], [736, 2.0, 0], 42, { x: 740, sig: 1 }),
    pE(tOut - .06, [835, 9, 32], [860, 1.5, 0], 46, [845, 24, 48], [880, 1.5, 0], 46, { x: 860 }),
    pC(124.0, [-4.6, 3.1, 1.0], [-2.4, 2.4, -.1], 46, [-4.5, 3.1, .9], [-2.4, 2.4, -.1], 44),
    pE(128.3, [XS + 20, 4, 25], [XS, 3, -5], 44, [XS + 24, 5, 28], [XS, 3, -5], 44, { x: XS })];
  fotoPortada = P.foto(() => { dibujar(1.5); dibujar(1.5); P.cam.position.set(XS + 9, 1.7, -9.5); P.cam.lookAt(XS - 12, 2.3, .4); P.cam.fov = P.fovAncho(44); P.cam.updateProjectionMatrix(); return 1.5; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

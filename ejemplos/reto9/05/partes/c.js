  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    re: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'largo', semilla: 51, ropa: { sup: { tipo: 'blusa', color: '#e8c040' }, inf: { tipo: 'pantalon', color: '#3a5a8a' }, pies: { tipo: 'tenis', color: '#f4f4f0' } } },
    fa: { cuerpo: 'h', piel: 'triguena', pelo: '#4a3020', peinado: 'rizado', semilla: 54, ropa: { sup: { tipo: 'camiseta', color: '#1f8a7a' }, inf: { tipo: 'pantalon', color: '#2a2a32' }, pies: { tipo: 'tenis', color: '#e8e8e8' } } },
    pe: { cuerpo: 'm', piel: 'media', pelo: '#d4d0ca', peinado: 'mono', gafas: '#2a2a3a', arrugas: .8, semilla: 57, ropa: { sup: { tipo: 'chaqueta', color: '#7a1a2a', interior: { color: '#f4f1ea' } }, inf: { tipo: 'falda', color: '#1a1a24' }, pies: { color: '#1a1a1a' }, extra: { carne: '#d4a640' } } },
    d1: { cuerpo: 'h', piel: 'clara', pelo: '#3a2a20', peinado: 'corto', barba: 'pelo', arrugas: .4, semilla: 61, ropa: { sup: { tipo: 'camisa', color: '#5a6a8a', manga: 'corta', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#3a3a3a' } } },
    d2: { cuerpo: 'm', piel: 'oscura', pelo: 'negro', peinado: 'trenza', semilla: 64, ropa: { sup: { tipo: 'blusa', color: '#c84a6a' }, inf: { tipo: 'pantalon', color: '#2a2a3a' } } },
    d3: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', semilla: 67, ropa: { sup: { tipo: 'camiseta', color: '#f08020' }, inf: { tipo: 'pantalon', color: '#3a4a6a' }, pies: { tipo: 'tenis', color: '#ffffff' } } } }, P), { re: RE, fa: FA, pe: PE, d1: D1, d2: D2, d3: D3 } = R; ACT.push(RE, FA, PE, D1, D2, D3);
  RE.gestos = [[-2, 9, 'sorpresa'], [9, tRen, 'neutro'], [tRen, tPre, 'concentracion'], [tPre, tLuc, 'alegria'], [tLuc, tLle, 'neutro'], [tLle, tPar, 'sorpresa'], [tPar, 999, 'alegria']];
  FA.gestos = [[-2, 9, 'alegria'], [tSep, tSil, 'preocupacion'], [tFab, tPer, 'alegria'], [tPer, 107, 'alegria'], [107, 999, 'sorpresa']];
  PE.gestos = [[-2, 999, 'neutro']]; [D1, D2, D3].forEach(d => d.gestos = [[-2, 999, 'alegria']]);
  RE.habla = [[30.9, 34.0]];
  /* ---------- atajos ---------- */
  const YA = z => YR(cl(Math.round((z + 5) / 1.15), 0, NR - 1)), ZF = ZR(RF), YF = YR(RF), en3 = (o, x, y, z, ry = 0) => { o.visible = true; o.position.set(x, y, z); o.rotation.set(0, ry, 0); };
  const sienta = (p, t, k, clip = 'sentado') => sentado(p, t, XS(k), ZF - .02, PI, YF + .48, clip, t * .5), SEAT = [null, RE, D1, D2, D3, FA];
  const mano = (p, k, q) => man(p, 'D', q, k, 'agarre');
  /* el balde viaja de la silla 5 a la 1: posición en x y quién lo tiene */
  const XB = t => t < tMan ? XS(5) : t < tPri - .3 ? lp(XS(5), XS(4), U(tMan, tPri - .3, t)) : t < tSeg - .3 ? lp(XS(4), XS(3), U(102.6, tSeg - .3, t)) : t < tTer - .3 ? lp(XS(3), XS(2), U(103.7, tTer - .3, t)) : t < tLle ? lp(XS(2), XS(1), U(105.0, tLle, t)) : XS(1);
  const NIV = t => t < tPri + .3 ? 1 : t < tSeg + .3 ? .62 : t < tTer + .3 ? .32 : t < tLle ? .02 : 0;
  /* ---------------------------- la sala ---------------------------- */
  ESCENA.S = t0 => { const g = t0 < 9.1, t = g ? 100.9 + t0 * .82 : t0; pinta(t); const osc = (t > tLuc + .3 && t < tOut + 1.5) || g; APL.forEach(l => l.intensity = osc ? 0 : 1.2); lPan.intensity = (osc ? 22 : 10) * (.85 + .15 * Math.sin(t * 3.1)); for (let i = 0; i < 40; i++) { const u = (hT(i) + t * .02) % 1; POL.pon(lp(0, (hT(i * 3) - .5) * 7, u), lp(5.6, 3.6, u) + (hT(i * 7) - .5) * 2.5 * u, lp(5.0, -12, u), .03, 0, '#ffffff'); }
    /* turno: las cuatro parejas vecinas y los números de las sillas */
    const tur = t >= tV[0] - .3 && t < tS3 && !g; PAR3.forEach((p, i) => { p.visible = tur && t > tV[i] - .05; p.material.opacity = p.visible ? (.55 + .25 * Math.sin(t * 7 + i)) * (t < tV[i] + .9 || t > tSon ? 1 : .55) : 0; });
    ETQ.forEach((e, i) => { if (!tur) { e.m.visible = false; return; } if (i < 5) e.pon(`${i + 1}`, XS(i + 1), YF + 1.25, ZF + .1, '#2a1624', U(tV[0] - .3, tV[0], t), 1); else if (i < 9) { const k = i - 4; e.pon(`${k}·${k + 1}`, (XS(k) + XS(k + 1)) / 2, YF + 1.0, ZF - .1, '#c8102e', U(tV[k - 1], tV[k - 1] + .3, t), 1); } else e.pon('4 vecinas', 0, YF + 1.6, ZF, '#178a4e', U(tSon, tSon + .3, t), 1.6); });
    /* Perla con la linterna */
    LIN.visible = true; if (t < tPer - .2 || g) { if (t > 23.8 && t < 29.8) { const u = camina(PE, t, 23.8, [7.0, 3.6], [7.8, ZF - .2], 'andar_lento', .8); PE.raiz.position.y = YA(PE.raiz.position.z); void u; } else { pon(PE, 7.8, ZF - .2, -PI / 2 - .3, YA(ZF - .2)); act(PE, t, ['esperar_mayor', t]); } } else { pon(PE, 7.3, ZF - .95, -PI / 2 + .35, YA(ZF - .95)); act(PE, t, ['de_pie', t]); }
    man(PE, 'D', junto(PE, .4, .15, -.45), 1, 'agarre'); LIN.position.copy(mh(PE, 'D')); LIN.lookAt(t > tPer - .2 && t < tLuc && !g ? W(t < tS5 ? XS(1) : XS(5), YF + .6, ZF) : W(PE.raiz.position.x - 1.5 * Math.sin(PE.raiz.rotation.y + PI), YA(PE.raiz.position.z) + .2, PE.raiz.position.z - 2)); LIN.sp.intensity = 6; P3D.mirarA(PE, LIN.position.clone().add(V3(0, -.3, 0)).addScaledVector(V3().subVectors(LIN.position, cab(PE)), 2), .4);
    /* los desconocidos llegan en el paso 3 y se sientan en 2, 3 y 4 */
    [D1, D2, D3].forEach((d, i) => { const k = i + 2, ta = tS3 + .2 + i * .6; if (t < ta && !g) { d.raiz.position.y = -60; return; } if (!g) { const u = camina(d, t, ta, [4.6, ZF - .5], [XS(k), ZF - .5], 'caminar', 1.05); d.raiz.position.y = YF; if (u < 1) return; } sienta(d, t, k); });
    /* Renata y Fabricio: entran, suben y se sientan en 1 y 5 */
    const PR = [7.0, ZF + 1.2], PF = [7.05, ZF + 1.9], RA = [6.55, ZF - .5], FB = [6.95, ZF - .5];   // dónde esperan y dónde entran a la fila
    if (g || t > 96.25) sienta(RE, t, 1);
    else if (t > 90.8) { const u = U(90.8, 96.2, t); pon(RE, lp(RA[0], XS(1), u), RA[1], -PI / 2, YF); act(RE, t, ['andar_mujer', t * 1.1]); P3D.mirarA(RE, W(XS(1), YF + .9, ZF), .5); }
    else if (t > 53.7) { camina(RE, t, 53.7, [7.0, 4.2], PR, 'andar_mujer', .9); RE.raiz.position.y = YA(RE.raiz.position.z); if (t > tFab - .1) { pon(RE, PR[0], PR[1], 0, YA(PR[1])); act(RE, t, ['quieto_mujer', t]); P3D.mirarA(RE, MON.visible ? MON.position : cab(FA), .9); } }
    else RE.raiz.position.y = -60;
    if (g || t > 95.5) sienta(FA, t, 5);
    else if (t > 91.6) { const u = U(91.6, 95.45, t); pon(FA, lp(FB[0], XS(5), u), FB[1], -PI / 2, YF); act(FA, t, ['caminar', t * 1.2]); BAL.visible = true; man(FA, 'D', junto(FA, .35, .18, -.5), 1, 'agarre'); enM(BAL, FA, 'D', { f: .12, d: .05, y: -.25 }); }
    else if (t > 53.9 && t < tFab - .1) { camina(FA, t, 53.9, [7.0, 4.9], PF, 'caminar', .9); FA.raiz.position.y = YA(FA.raiz.position.z); BAL.visible = true; man(FA, 'D', junto(FA, .35, .18, -.5), 1, 'agarre'); enM(BAL, FA, 'D', { f: .12, d: .05, y: -.25 }); }
    else if (t >= tFab - .1 && t <= 91.6) { pon(FA, PF[0], PF[1], PI, YA(PF[1])); act(FA, t, [t < tGig ? 'de_pie' : 'celebrar', t - tGig]); BAL.visible = true; if (t < tGig) { const sl = t > SLO[0], u = cl((t - 86.4) / 1.6); MON.visible = sl; MON.position.copy(cab(FA)).add(V3(0, .12 + .36 * Math.sin(PI * u), -.32)); MON.rotation.set(t * 18, 0, 0); MON.scale.setScalar(2.2); man(FA, 'D', cab(FA).add(V3(.1, -.25, -.3)), 1, 'abierta'); P3D.mirarA(FA, MON.position, .9); man(RE, 'D', junto(RE, .35, .18, -.5), 1, 'agarre'); enM(BAL, RE, 'D', { f: .12, d: .05, y: -.25 }); } else { man(FA, 'D', junto(FA, .35, .18, -.5), 1, 'agarre'); enM(BAL, FA, 'D', { f: .12, d: .05, y: -.25 }); } }
    else FA.raiz.position.y = -60;
    /* el balde que pasa de mano en mano */
    if (g || t >= 95.5) { BAL.visible = true; const x = XB(t), y = YF + 1.05 + .25 * Math.abs(Math.sin(PI * ((x - XS(5)) / (XS(1) - XS(5))) * 4)); BAL.position.copy(W(x, y, ZF - .18)); BAL.rotation.set(0, t * .3, 0); BAL.nivel(NIV(t)); const quien = SEAT[cl(Math.round(3 - x / .6), 1, 5)]; mano(quien, 1, BAL.position.clone().add(V3(.12, .15, 0)));
      [[D3, tPri], [D2, tSeg], [D1, tTer]].forEach(([d, ta], i) => { const k = U(ta + .2, ta + .6, t) * (1 - U(ta + 1.0, ta + 1.4, t)), b = BAL.position.clone().add(V3(0, .4, 0)), m = cab(d).addScaledVector(fre(d), .08).add(V3(0, -.08, 0)); if (k > 0) man(d, 'I', t < ta + .8 ? b : m, k, 'agarre'); });
      if (t > tLle) { mano(RE, 1, BAL.position.clone().add(V3(.15, .2, 0))); P3D.mirarA(RE, BAL.position.clone().add(V3(0, .1, 0)), .9); if (t > 106.3 && t < tPar) { UNA.visible = true; UNA.position.copy(BAL.position).add(V3(0, .05, 0)); } if (t > tPar) { const k = U(tPar, tPar + .6, t); MED.forEach((m, i) => { m.visible = true; m.position.copy(cab(RE).addScaledVector(fre(RE), .28).add(V3((i ? .05 : -.05) * k, -.2, 0))); m.rotation.set(0, i * PI, 0); }); if (t > 110.1) { const u = U(110.1, 112.0, t); MED[1].position.copy(W(lp(XS(1), XS(5), u), YF + 1.2 + .15 * Math.sin(PI * u * 4), ZF - .2)); } } } }
    else BAL.visible = BAL.visible && true;
    if (t > tLuc + .3 && !g) { CEL.forEach(c => c.visible = false); }
  };
  /* ---------------------------- el vestíbulo ---------------------------- */
  ESCENA.L = t => { for (let i = 0; i < 30; i++) { const u = (t * 1.3 + hT(i)) % 1; SAL.pon(O.L + 3.5 + (hT(i * 3) - .5) * .4, 1.2 + .5 * u - .5 * u * u, -2.7 + (hT(i * 7) - .5) * .3, .02, 0, '#fff2c8'); }
    if (t < tBal - .1) { pon(RE, -.6, -.4, PI * .1, 0); act(RE, t, ['chatear', t]); pon(FA, .4, -.3, -PI * .1, 0); act(FA, t, ['telefono', t]); CEL.forEach((c, i) => { c.visible = true; const p = i ? FA : RE; c.position.copy(mh(p, 'D')).add(V3(0, .08, 0)); c.lookAt(cab(p)); }); P3D.mirarA(RE, CEL[0].position, .9); P3D.mirarA(FA, CEL[1].position, .9); }
    else if (t < tSil) { pon(RE, 1.3, -1.6, PI * .9, 0); act(RE, t, ['quieto_mujer', t]); pon(FA, 2.3, -1.55, PI * 1.05, 0); act(FA, t, [t < tSep ? 'de_pie' : 'cargar_quieto', t]); BAL.visible = true; BAL.nivel(1); if (t < 19.8) BAL.position.copy(W(2.6, 1.07, -2.4)); else { man(FA, 'D', junto(FA, .32, .12, -.55), 1, 'agarre'); man(FA, 'I', junto(FA, .32, -.12, -.55), 1, 'agarre'); BAL.position.copy(junto(FA, .34, 0, -.78)); } P3D.mirarA(RE, t < tSep ? W(2.6, 1.3, -2.4) : cab(FA), .8); P3D.mirarA(FA, t < tSep ? W(2.6, 1.3, -2.4) : BAL.position, .8); }
    else { pon(RE, -.2, .8, PI * .8, 0); act(RE, t, ['hablar_gestos', t]); pon(FA, .6, .3, -PI * .2, 0); act(FA, t, ['cargar_quieto', t]); BAL.visible = true; BAL.nivel(1); BAL.position.copy(junto(FA, .34, 0, -.78)); man(FA, 'D', junto(FA, .32, .12, -.55), 1, 'agarre'); man(FA, 'I', junto(FA, .32, -.12, -.55), 1, 'agarre'); P3D.mirarA(RE, cab(FA), .8); P3D.mirarA(FA, cab(RE), .8); }
    pon(PE, -40, 0, 0, -60); [D1, D2, D3].forEach(d => d.raiz.position.y = -60); };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pS = planoDe('S', 'sala', { m: 6, z: 0 }), pO = planoDe('S', 'oscura', { m: 6, z: 0 }), pL = planoDe('L', 'hall', { m: 6, z: 0 }), pU = planoDe('S', 'tur', { m: 6, z: 0 });
  PLANOS = [
    pO(0, [-.6, 2.15, ZF - 1.75], [.0, YF + 1.12, ZF], 46, [.6, 2.15, ZF - 1.75], [.0, YF + 1.12, ZF], 46, { x: 0, cara: 1 }),
    pL(tLug - .06, [0, 1.9, 4.8], [0, 2.4, -4.3], 50, [0, 1.7, 3.6], [0, 2.4, -4.3], 48, { x: 0 }),
    pS(tPel - .06, [0, 4.6, 4.6], [0, 2.8, -12], 56, [.5, 4.4, 4.2], [0, 2.8, -12], 55, { x: 0 }),
    pL(tAmi - .06, [.0, 1.55, 1.3], [-.1, 1.45, -.4], 44, [-.1, 1.55, 1.2], [-.1, 1.45, -.4], 43, { x: 0, cara: 1 }),
    pL(tBal - .06, [1.6, 1.7, .4], [2.2, 1.2, -2.2], 46, [1.5, 1.7, .3], [2.2, 1.2, -2.2], 45, { x: 2, cara: 1 }),
    pL(tSep - .06, [1.75, 1.6, -.1], [1.8, 1.35, -1.6], 40, [1.75, 1.6, -.2], [1.8, 1.35, -1.6], 39, { x: 1.8, cara: 1 }),
    pS(tSil - .06, [6.2, YR(7) + 1.8, 4.6], [2.6, 1.5, -2.2], 52, [6.0, YR(7) + 1.7, 4.4], [1.6, 1.5, -2.4], 52, { x: 4 }),
    pL(tRen - .06, [.9, 1.6, 2.2], [.1, 1.45, .6], 42, [.85, 1.6, 2.15], [.1, 1.45, .6], 41, { x: 0, cara: 1 }),
    pS(tPre - .06, [6.0, YR(7) + 2.0, 4.6], [1.0, 1.8, -5.0], 54, [5.4, YR(7) + 1.9, 4.5], [.4, 1.8, -5.0], 54, { x: 3 }),
    pS(tO[0] - .06, [6.4, YA(ZF - .95) + 1.65, ZF - .95], [7.8, YA(ZF - .2) + 1.35, ZF - .2], 42, [6.42, YA(ZF - .95) + 1.6, ZF - .9], [7.8, YA(ZF - .2) + 1.38, ZF - .2], 40, { x: 7, cara: 1 }),
    pS(tO[1] - .06, [0, YR(7) + 1.75, 4.6], [0, 2.8, -12], 54, [-.6, YR(7) + 1.7, 4.4], [0, 2.8, -12], 53, { x: 0 }),
    pS(tO[2] - .06, [.0, YF + 2.6, ZF - 2.6], [.0, YF + .5, ZF + .1], 48, [.3, YF + 2.5, ZF - 2.5], [.0, YF + .5, ZF + .1], 48, { x: 0 }),
    pS(tO[3] - .06, [6.6, YA(-2.4) + 1.6, -2.4], [7.0, 2.9, 2.6], 46, [6.62, YA(-2.4) + 1.6, -2.4], [7.0, 2.85, 1.2], 44, { x: 7, cara: 1 }),
    pS(tP0 - .02, [6.62, YA(-2.4) + 1.6, -2.4], [7.0, 2.85, 1.0], 44, [6.62, YA(-2.4) + 1.6, -2.4], [7.0, 2.85, 1.0], 44, { x: 7, cara: 1 }),
    pS(tP1, [6.3, YA(ZF - 1.2) + 1.9, ZF - 1.2], [7.02, YA(ZF + 1.5) + 1.3, ZF + 1.5], 48, [6.35, YA(ZF - 1.0) + 1.85, ZF - 1.0], [7.02, YA(ZF + 1.5) + 1.3, ZF + 1.5], 46, { x: 7, cara: 1 }),
    pS(tEnt - .06, [.0, YF + 3.9, ZF + .7], [.0, YF + .4, ZF - .5], 54, [.0, YF + 3.7, ZF + .65], [.0, YF + .4, ZF - .5], 52, { x: 0 }),
    pU(tV[0] - .3, [.0, YF + 4.0, ZF + .7], [.0, YF + .4, ZF - .6], 50, [.0, YF + 3.95, ZF + .7], [.0, YF + .4, ZF - .6], 50, { x: 0 }),
    pS(tS3 - .06, [1.6, YF + 2.4, ZF - 2.6], [.9, YF + .6, ZF], 54, [1.0, YF + 2.35, ZF - 2.55], [.3, YF + .6, ZF], 54, { x: 1 }),
    pS(tSala - .06, [2.5, YF + 2.2, ZF + .8], [-.3, YF + .7, ZF - .8], 54, [2.3, YF + 2.15, ZF + .8], [-.5, YF + .7, ZF - .8], 52, { x: 0 }),
    pS(tFab - .06, [8.42, YA(ZF + 1.55) + 2.0, ZF + 1.5], [7.0, YA(ZF + 1.55) + 2.0, ZF + 1.65], 56, [8.42, YA(ZF + 1.55) + 2.0, ZF + 1.45], [7.0, YA(ZF + 1.55) + 2.0, ZF + 1.65], 56, { x: 7, cara: 1 }),
    pS(tPer - .06, [1.2, YF + 2.4, ZF - 2.6], [.5, YF + .6, ZF], 54, [.8, YF + 2.35, ZF - 2.55], [.2, YF + .6, ZF], 54, { x: 1 }),
    pS(tMedio - .06, [.9, 2.25, ZF - 1.3], [-.6, YF + 1.25, ZF], 44, [-.9, 2.25, ZF - 1.3], [.6, YF + 1.25, ZF], 44, { x: 0, cara: 1 }),
    pO(tLuc - .06, [.0, YF + 1.9, ZF - 2.1], [.0, YF + 1.0, ZF], 52, [.0, YF + 1.9, ZF - 2.0], [.0, YF + 1.0, ZF], 52, { x: 0 }),
    pO(tPri - .06, [.5, YF + 1.5, ZF - 1.75], [.35, YF + 1.15, ZF], 50, [.4, YF + 1.5, ZF - 1.75], [.25, YF + 1.15, ZF], 50, { x: .3, cara: 1 }),
    pO(tSeg - .06, [-.2, YF + 1.5, ZF - 1.75], [-.3, YF + 1.15, ZF], 50, [-.3, YF + 1.5, ZF - 1.75], [-.4, YF + 1.15, ZF], 50, { x: -.3, cara: 1 }),
    pO(tTer - .06, [-.3, YF + 1.5, ZF - 1.75], [-.6, YF + 1.12, ZF], 50, [-.6, YF + 1.5, ZF - 1.75], [-1.0, YF + 1.12, ZF], 50, { x: -.8, cara: 1 }),
    pO(tLle + .7, [XS(1) + .05, YF + 1.75, ZF - .3], [XS(1), YF + 1.0, ZF - .18], 40, [XS(1) + .05, YF + 1.7, ZF - .3], [XS(1), YF + 1.0, ZF - .18], 38, { x: XS(1) }),
    pO(tPar - .06, [-.85, YF + 1.5, ZF - 1.6], [XS(1), YF + 1.2, ZF], 48, [-.95, YF + 1.5, ZF - 1.6], [XS(1) + .2, YF + 1.2, ZF], 48, { x: XS(1), cara: 1 }),
    pO(110.9, [.0, 2.3, ZF - 2.0], [.0, YF + 1.0, ZF], 50, [.0, 2.3, ZF - 2.0], [.0, YF + 1.0, ZF], 50, { x: 0 }),
    pO(tRv - .3, [XS(5) - .35, YF + 1.5, ZF - 1.6], [XS(5), YF + 1.2, ZF], 46, [XS(5) - .3, YF + 1.5, ZF - 1.6], [XS(5), YF + 1.2, ZF], 46, { x: XS(5), cara: 1 }),
    pO(tDb - .06, [.0, YF + 2.9, ZF + .75], [.0, YF + 1.1, ZF - 6], 54, [.3, YF + 2.8, ZF + .72], [.0, YF + 1.2, ZF - 6], 52, { x: 0 }),
    pO(tDb2 - .06, [.8, YF + 1.5, ZF - 1.75], [.0, YF + 1.2, ZF], 46, [-.8, YF + 1.5, ZF - 1.75], [.0, YF + 1.2, ZF], 46, { x: 0, cara: 1 }),
    pO(tDc - .06, [XS(1) + .35, YF + 1.5, ZF - 1.6], [XS(1), YF + 1.2, ZF], 46, [XS(1) + .3, YF + 1.5, ZF - 1.6], [XS(1), YF + 1.2, ZF], 46, { x: XS(1), cara: 1 }),
    pS(tOut - .06, [.0, 4.2, 4.6], [.0, 2.2, -8], 56, [.0, 5.0, 4.8], [.0, 2.2, -8], 56, { x: 0 }),
    pS(133.4, [.0, 2.35, ZF - 2.1], [.0, YF + 1.0, ZF], 54, [.0, 2.6, ZF - 2.4], [.0, YF + 1.0, ZF], 56, { x: 0 }),
    pS(137.4, [5.8, 4.0, 4.8], [.0, 1.8, -4], 56, [5.0, 5.5, 5.2], [.0, 1.8, -4], 58, { x: 0 })];
  fotoPortada = P.foto(() => { dibujar(107.0); dibujar(107.0); P.cam.position.copy(W(XS(1) + .55, YF + 1.6, ZF - .9)); P.cam.lookAt(W(XS(1), YF + 1.2, ZF - .1)); P.cam.fov = P.fovAncho(46); P.cam.updateProjectionMatrix(); return 107.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

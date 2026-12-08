  const ESL = pool(uneC([bx(.07, 4.4, .05, -.24, 2.2, 0, [.72, .5, .3]), bx(.07, 4.4, .05, .24, 2.2, 0, [.72, .5, .3]), ...[...Array(11)].map((_, i) => bx(.46, .05, .06, 0, .35 + i * .39, 0, [.82, .6, .38]))]), VC({ roughness: .8 }), 2); POOLS.push(ESL);
  /* ---------------------------- reparto ---------------------------- */
  const R = await P3D.reparto({
    seg: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', barba: 'sombra', semilla: 9, ropa: { sup: { tipo: 'camisa', color: '#fbf1dc', manga: 'larga', cuello: 'camisa' }, inf: { tipo: 'pantalon', color: '#3a2c4a' }, pies: { tipo: 'zapato', color: '#5a3418' }, extra: { ruana: '#b8452a' }, cabeza: { tipo: 'paja', color: '#f4e2b4', color2: '#2a1746' } } },
    yam: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'cola', semilla: 5, aretes: true, ropa: { sup: { tipo: 'chaqueta', color: '#12a8ac', cuello: 'alto', manga: 'larga', interior: '#ffd23a' }, inf: { tipo: 'jean', color: '#2c4a86' }, pies: { tipo: 'tenis', color: '#ffffff' }, cabeza: { tipo: 'gorra', color: '#e0208a' } } } }, P), { seg: SE, yam: YA } = R; ACT.push(SE, YA);
  const vR = P3D.medirVelocidad(SE, 'run'); SE.tramos = [['idle', -2, tSeg, .1], ['run', tSeg, 108.5, .08, 1], ['idle', 108.5, 999, .14]]; YA.tramos = [['idle', -2, tB + .4, .1], ['agree', tB + .4, tB + 2.6, .2], ['idle', tB + 2.6, 999, .2]];
  SE.gestos = [[tArc, tAno, 'preocupacion'], [tAno, tDel, 'concentracion'], [tAlt, tFor, 'concentracion'], [tPre, tA, 'preocupacion'], [tC, tD, 'sorpresa'], [tS1, tS3, 'concentracion'], [tS3, tTur, 'concentracion'], [tBor, tSeg, 'sorpresa'], [tSeg, tQui, 'enojo'], [tQui, 999, 'alegria']]; YA.gestos = [[-2, tPre, 'alegria'], [tPre, tA, 'neutro'], [tB, tS2, 'alegria'], [tS2, tS3, 'concentracion'], [tYam, tAhi, 'alegria'], [tSeg, tCru, 'sorpresa'], [tDb, tDb2, 'preocupacion'], [tDb2, 999, 'alegria']]; SE.habla = [[tPre + .1, tPre + 1.2], [tFre, tFre + .45], [tDb + .5, tDb + 2.6]]; YA.habla = [[tYam + .6, tYam + 1.8]];
  /* dónde va la trompa de la carroza (z) */
  const zc = t => t < tYam ? tramosV([[0, -22], [27.4, -22], [tVis, -20], [tPre, -14.8], [tA, -14.8], [tB, -12.4], [tC, -10.4], [tD, -8], [tP0, -2], [tS1 + .5, -1.4], [tS3, -1.4], [tCab, .2], [999, .2]], t) : t < tSeg ? tramosV([[tYam, -10.5], [tAho, -10.5], [tAho + 1, -9.6], [tBor, -7.2], [tAhi, -2.7], [tAhi + 1.65, -.05]], t) : t < tCru ? lp(-.35, -.05, U(tSeg, tFre + .35, t)) : t < tResp ? lp(-.05, 9, cl((t - tCru) / 3.4) ** 1.35) : t < tDb ? 9 + (t - tResp) * .9 : t < tOut ? -1.6 : 2;
  const cabina = (t, r = 0) => { pon(YA, 0, zc(t) - 1.1, 0, .68); YA.pose(t); VOLg.rotation.z = r; const z = zc(t) - .62, w = s => V3(s * .19 * Math.cos(r), 1.87 + s * .19 * Math.sin(r) * .85, z - .0 + .02); man(YA, 'D', w(-1), 1, 'agarre'); man(YA, 'I', w(1), 1, 'agarre'); };
  const brazos = (p, a = .68, y = -.2) => { man(p, 'D', junto(p, .16, a, y), 1, 'abierta'); man(p, 'I', junto(p, .16, -a, y), 1, 'abierta'); };
  const venga = (p, t) => { for (const s of [1, -1]) { const u = .5 + .5 * Math.sin(t * 5.2); man(p, s > 0 ? 'D' : 'I', junto(p, lp(.46, .2, u), s * .24, lp(-.3, -.06, u)), 1, 'abierta'); } };
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b);

  /* ---------------------------- C · la calle ---------------------------- */
  ESCENA.C = t => { const no = FO.l === 'noche', z = zc(t); CAR.position.set(0, .012 * Math.sin(t * 31) * (t > 26.6 ? 1 : 0), z); RUE.forEach(g => g.rotation.x = z / .5); RELO.hora(lp(330, 335, cl((t - 8) / 104))); FAR.emissiveIntensity = no ? 2.4 : .45; LF[0].intensity = LF[1].intensity = no ? 34 : 0; CHI.m.visible = no; FON.visible = enE(t, [tS1, tS2], [tBor, tAhi], [108.95, tFre]); if (no) CHI.upd(t - tOut);
    ALC.forEach((g, i) => g.rotation.z = (i ? -1 : 1) * (.1 + .13 * Math.sin(t * 8))); SOL.R1.rotation.z = t * .12; const mie = enE(t, [tAhi, tQui]); SOL.boca(mie ? 1 : 0); SOL.mira(enE(t, [78.4, tS3]) ? Math.sign(Math.sin(t * 3.4)) : enE(t, [tS1, 78.4], [tTur, tYam]) ? Math.sin(t * 1.5) : mie ? .9 : .6 * Math.sin(t * .9), enE(t, [tS1, tYam]) ? .75 : .2); const bl = Math.max(0, 1 - Math.abs((t % 2.7) - .12) / .12); SOL.ojo(0, enE(t, [tDc + .7, tDc + 1.7]) ? 1 : bl); SOL.ojo(1, bl);
    /* público y fiesta */
    const q = enE(t, [76.4, 78.45], [tAhi, tQui]) ? 0 : enE(t, [tS1, tS3]) ? .12 : t >= tCru ? 1.35 : .6; if (!enE(t, [tCin, tArc], [tAlt, 25.7], [tB + 2.6, tC])) publico(t, q); if (enE(t, [tPas, tCin], [tDel, tAlt], [tVis, tPre], [tA, tB], [tAho, tBor])) confeti(t, 130, [-5.6, 5.6], [0, 8.5], [z - 4, z + 15]); if (enE(t, [tCru, tOut])) confeti(t, 260, [-5.4, 5.4], [0, 9.5], [-4, 13], 1.5); if (no) confeti(t, 120, [-5, 5], [0, 7], [-8, 12]);
    if (enE(t, [tPas, tCin])) for (let i = 0; i < 6; i++) tambor(-1.5 + (i % 3) * 1.5, -12.6 - Math.floor(i / 3) * 1.7, 0, t, i * .5, i); if (enE(t, [tA, 44.4])) for (let i = 0; i < 4; i++) tambor(3.9, -8.2 + i * 1.5, -PI / 2 + .5, t, i * .6, i, 11); if (enE(t, [tDb2, tDc], [tDd, 134.9]) || t > 138.9) for (let i = 0; i < 4; i++) tambor((i < 2 ? -1 : 1) * (2.6 + (i % 2) * .95), 3.4 - (i % 2) * .9, (i < 2 ? .3 : -.3), t, i * .6, i, 11);
    /* alas colgadas */
    if (t >= tAla && t < tQui + 1.2) [1, -1].forEach((s, i) => { const k = U(tAla + .5 + i * .45, tAla + 1.5 + i * .45, t), o = U(tQui + .05 + i * .1, tQui + 1.05 + i * .1, t), v = enE(t, [tAho, tSeg]) ? .1 : .03; ala(s * (2.0 + .5 * (1 - k) + .5 * o), 5.35 + .9 * (1 - k) - 3.0 * o * o, z - .3 + 2.3 * o, s, s * v * Math.sin(t * 15 + i) - s * o * 1.2); }); if (enE(t, [tAla, tAho])) [1, -1].forEach((s, i) => { const x = s * 2.95; ESL.pon(x, 0, z + .0, 1, [0, 0, s * .07]); GEN.pon(x - s * .22, 3.55, z + .16, 1, [0, -s * PI / 2, 0], i ? '#ffd23a' : '#ff7a1a', '#d8b08c'); });
    /* cabina casi siempre ocupada */
    if (t < tDb && !enE(t, [tCin, tArc])) cabina(t, .12 * Math.sin(t * 1.3));
    if (t < tPas || enE(t, [tYam, tAla])) { P3D.mirarA(YA, V3(0, 9, z + 5), .8); man(YA, 'D', junto(YA, .3, .3, .02 + .03 * Math.sin(t * 6)), 1, t < tPas ? 'senalar' : 'pulgar'); }
    if (enE(t, [tB, tC])) P3D.mirarA(YA, V3(0, 8, 0), .8); if (enE(t, [tPre, tA])) P3D.mirarA(YA, V3(1.5, 1.7, z + 1), .9); if (enE(t, [tS2, t42])) { cabina(t, .5 * Math.sin((t - tS2) * 1.7)); P3D.mirarA(YA, V3(.6, 2.2, z + 4), .6); } if (enE(t, [tSeg, tCru])) { man(YA, 'D', V3(-.2, 1.9, z - .62), 1, 'agarre'); P3D.mirarA(YA, V3(0, 1.5, 2.2), .8); }
    /* don Segundo */
    const S1 = (x, zz, ry) => { pon(SE, x, zz, ry); SE.pose(t); };
    if (enE(t, [tArc, tAno])) { S1(1.2, -14.4, -.1); man(SE, 'D', cab(SE, .14, .14, .04), 1, 'abierta'); man(SE, 'I', junto(SE, .1, -.3, -.62), 1, 'puno'); P3D.mirarA(SE, V3(0, 7, 0), .7); }
    if (enE(t, [tAlt, tFor])) { S1(-2.98, .7, -1.72); const f = V3(-3.74, 1.6, .46), k = U(tAlt + .35, tAlt + 1.15, t), h1 = junto(SE, .3, .14, -.36).lerp(f, k); man(SE, 'D', h1, 1, 'agarre'); man(SE, 'I', junto(SE, .26, -.2, -.5), 1, 'relajada'); FLO.visible = true; FLO.position.copy(h1).add(V3(0, .05, .1)); FLO.rotation.set(0, .2, t * .4); P3D.mirarA(SE, f, .9); }
    if (enE(t, [tX, tVis])) { S1(1.75, z + 3.6, PI + .5); venga(SE, t); P3D.mirarA(SE, V3(0, 2.2, z), .7); }
    if (enE(t, [tPre, tA])) { S1(1.5, z + .95, -2.45); man(SE, 'I', junto(SE, -.1, -.6, -.05 + .03 * Math.sin(t * 6)), 1, 'senalar'); man(SE, 'D', V3(1.06, 1.75, z + .05), 1, 'abierta'); P3D.mirarA(SE, cab(YA), .9); }
    if (enE(t, [tC, tD])) { const x = -1.5, zz = 2.4, u = cl((t - tC - .1) / 1.35), ag = U(53.4, 54.2, t) * (1 - U(54.5, 55.2, t)), fl = V3(-1.28, .1, 2.98); S1(x, zz, .35); if (u < 1) P3D.mirarA(SE, V3(-1.28 + .2 * Math.sin(u * 8), 7 * (1 - u * u), 2.98), .9); P3D.agachar(SE, ag, .5, .55); FLO.visible = true; if (t < 54.2) { FLO.position.set(-1.28 + .22 * Math.sin(u * 8) * (1 - u), lp(7, .09, u * u), 2.98); FLO.rotation.set(lp(0, -PI / 2, u), 0, u * 7); if (ag > 0) man(SE, 'D', fl, U(53.6, 54.15, t), 'agarre'); } else { const h1 = fl.clone().lerp(junto(SE, .3, .1, -.3), U(54.3, 55.2, t)); man(SE, 'D', h1, 1, 'agarre'); FLO.position.copy(h1).add(V3(0, .07, .04)); FLO.rotation.set(-.4, 0, 0); } }
    if (enE(t, [tS1, tCen])) { S1(0, 2.1, PI); man(SE, 'D', junto(SE, .5, .2, -.3), U(tS1, tS1 + .25, t), 'abierta'); man(SE, 'I', junto(SE, .46, -.2, -.36), 1, 'abierta'); P3D.mirarA(SE, V3(Math.sin(t * 1.6) * 2, 5.8, 0), .8); }
    if (enE(t, [tCen, tS2])) { S1(1.55, 1.75, PI - .25); const c0 = V3(2, 5.8, 0), h1 = junto(SE, .52, .16, -.2); man(SE, 'D', h1, U(tCen + .3, tCen + .9, t), 'pulgar'); man(SE, 'I', junto(SE, .42, -.14, -.42), 1, 'relajada'); P3D.mirarA(SE, c0, .95); }
    if (enE(t, [tS3, tAr6])) { S1(.2, 3.0, PI); venga(SE, t * .8); P3D.mirarA(SE, V3(.9 * Math.sin(t * 2), 5, 0), .7); }
    if (enE(t, [tAr6, tTur])) { S1(-.4, 3.2, PI - .1); venga(SE, t * .8); P3D.mirarA(SE, V3(1, 5.8, 0), .9); petalos(t, tAr6 + .7, 1.95, 5.95, .25, 22, .5); petalos(t, tAr6 + 1.9, -1.95, 5.95, .25, 22, .5, 70); petalos(t, tAr6 + 2.9, 1.9, 5.98, .25, 20, .4, 130); }
    if (enE(t, [tTur, tYam])) for (let i = 0; i < 26; i++) { const u = ((t - tTur) * .42 + hash(i)) % 1; PET.pon((i % 2 ? 1 : -1) * (2.0 + .55 * hash(i * 3)) + .25 * Math.sin(t * 2 + i), 5.9 - 5.8 * u * u - .1 * u, .42 + .2 * hash(i * 7), 1.1, [t * 4 + i, i, 0], COL6[i % 6]); }
    if (enE(t, [tBor, tAhi])) { const g = U(tBor + .5, tBor + 1.0, t); S1(-2.5, 1.5, lp(-2.4 + 2 * PI, PI, g)); man(SE, 'D', junto(SE, .3, .16, -.3), 1, 'agarre'); FLO.visible = true; FLO.position.copy(mh(SE, 'D')).add(V3(0, .1, -.04)); if (g > .5) man(SE, 'I', junto(SE, .2, -.24, .12), U(tBor + .9, tBor + 1.2, t), 'abierta'); P3D.mirarA(SE, g > .3 ? V3(2, 5.8, z) : V3(-3.7, 1.7, .4), .8); }
    if (enE(t, [tAhi, tSeg])) { petalos(t, tAhi + 1.0, 2.35, 5.45, -.2, 46, .9); petalos(t, tAhi + 1.25, 2.2, 5.75, -.1, 40, 1.1, 60); }
    if (enE(t, [tSeg, tQui])) { const x = Math.min(0, -vR * Math.max(0, 108.35 - t)), g = U(108.2, 108.5, t); S1(x, 2.25, lp(PI / 2, PI, g)); if (g > 0) { man(SE, 'D', junto(SE, .16, .68, -.16), g, 'abierta'); man(SE, 'I', junto(SE, .16, -.68, -.16), g, 'abierta'); } P3D.mirarA(SE, V3(0, 2.2, z - 1), .7); petalos(t, tSeg - .6, 2.3, 5.5, .1, 60, .8); }
    if (enE(t, [tQui, tCru])) { S1(1.3, 3.2, PI - .5); const p0 = junto(SE, .38, .12, .14); man(SE, 'D', p0, 1, 'abierta'); man(SE, 'I', junto(SE, .38, -.16, .1), 1, 'abierta'); P3D.mirarA(SE, V3(2.2, 4.4, 1), .8); }
    if (enE(t, [tCru, tResp])) { S1(-3.1, 6.2, -2.6); man(SE, 'D', junto(SE, .05, .26, .42 + .06 * Math.sin(t * 9)), 1, 'puno'); man(SE, 'I', junto(SE, .05, -.26, .42 + .06 * Math.sin(t * 9 + 1)), 1, 'puno'); P3D.mirarA(SE, V3(0, 4, z), .7); }
    if (enE(t, [tResp, tDb])) { S1(-3.1, 8.2, .5); brazos(SE, .5, .25 + .05 * Math.sin(t * 8)); }
    if (enE(t, [tDb, tDb2])) { pon(YA, -.5, 4.7, PI / 2 - .5); YA.pose(t); P3D.inclinar(YA, .1); const h1 = junto(YA, .3, 0, -.52); man(YA, 'D', h1.clone().addScaledVector(der(YA), .08), 1, 'agarre'); man(YA, 'I', h1.clone().addScaledVector(der(YA), -.08), 1, 'agarre'); ala(h1.x - .14, h1.y + .14, h1.z + .1, 1, .1 + .05 * Math.sin(t * 3), .9); S1(.5, 4.65, -PI / 2 + .45); man(SE, 'D', P3D.huesoEn(YA, 'LeftArm').add(V3(.02, .08, .04)), U(tDb + .4, tDb + .9, t), 'abierta'); man(SE, 'I', junto(SE, .26, -.2, -.32 + .05 * Math.sin(t * 5)), 1, 'abierta'); P3D.mirarA(SE, cab(YA), .8); P3D.mirarA(YA, t < tDb + 1.7 ? h1 : cab(SE), .8); }
    if (enE(t, [tDb2, tDc])) for (let i = 0; i < 2; i++) { const w = t * 2.3 + i * PI, x = .95 * Math.cos(w), zz = 4.6 + .75 * Math.sin(w), ry = Math.atan2(-Math.sin(w) * .95, Math.cos(w) * .75), b = .1 * Math.abs(Math.sin(t * 8 + i)), s = .68; GEN.pon(x, b, zz, s, [.1, ry, .12 * Math.sin(t * 8)], i ? '#ffd23a' : '#ff7a1a', '#d8b08c'); for (const l of [-1, 1]) { const f = .5 * Math.sin(t * 10 + i); ala(x + l * .15 * Math.cos(ry), b + .95, zz - l * .15 * Math.sin(ry), l, l * f, 1.15, ry); } }
    if (enE(t, [tDd, tOut])) { pon(YA, .55, 5.2, -.2); YA.pose(t); S1(-.55, 5.2, .2); const y = .34 + .07 * Math.sin(t * 8.5); man(YA, 'I', junto(YA, .05, -.3, y), 1, 'abierta'); man(SE, 'D', junto(SE, .05, .3, y), 1, 'puno'); const m = cab(SE).add(cab(YA)).multiplyScalar(.5).add(V3(0, .28 + .05 * Math.sin(t * 8.5), .08)); man(YA, 'D', m, 1, 'agarre'); man(SE, 'I', m, 1, 'agarre'); }
    if (no) { pon(YA, .42, 6.2, PI - .06); YA.pose(t); S1(-.42, 6.2, PI + .06); const c0 = V3(8 * Math.sin(t * .7), 40, -90); P3D.mirarA(YA, c0, .8); P3D.mirarA(SE, c0, .8); man(SE, 'D', junto(SE, .26, .22, .1), U(tOut + 5, tOut + 5.5, t), 'senalar'); } };

  /* ---------------------------- T · el taller ---------------------------- */
  ESCENA.T = t => { const k = (t - tAno) / (tDel - tAno), a = lp(-.75, .75, cl(k)), bx1 = O.T + 1.28 * Math.cos(a), by = 1.95 + 1.28 * Math.sin(a); SOT.RY.forEach((m, i) => { let q = i / 16 * 2 * PI; if (q > PI) q -= 2 * PI; m.material.color.set(q < a + .05 || q > 1.0 ? ['#ff7418', '#e0208a', '#12b0b4', '#7a3fc0'][i % 4] : '#f1e6d2'); }); SOT.mira(.8, .0); const bl = Math.max(0, 1 - Math.abs((t % 1.6) - .5) / .12); SOT.ojo(0, bl); SOT.ojo(1, bl); pon(SE, 1.72, .18, -2.05); SE.pose(t); const p = V3(bx1 + .12, by + .02 * Math.sin(t * 16), -.18); man(SE, 'D', p, 1, 'agarre'); PIN.visible = true; PIN.position.copy(p).add(V3(-.03, .0, -.02)); PIN.rotation.set(-.5, 0, 1.2); PINc.material.color.set(['#ff7418', '#e0208a', '#12b0b4', '#7a3fc0'][Math.floor(((a + 2 * PI) / (2 * PI) * 16)) % 4]); man(SE, 'I', junto(SE, .22, -.26, -.5), 1, 'relajada'); P3D.mirarA(SE, p, .9); };
  const esB = Object.assign({}, ESCENA); for (const k in esB) ESCENA[k] = t => { PIN.visible = FLO.visible = false; esB[k](t); };

  /* ---------------------------- planos ---------------------------- */
  const pC = (a, pA, mA, f, pB, mB, f2, o) => [a, 'C', 'tarde', pA, mA, f, pB, mB, f2, Object.assign({ m: 10, z: mA[2], cara: .75 }, o)], pZ = (a, b, pA, mA, f, pB, mB, f2, o) => { const z0 = zc(a), z1 = zc(b - .02), s = (p, q) => [p[0], p[1], p[2] + q]; return pC(a, s(pA, z0), s(mA, z0), f, s(pB, z1), s(mB, z1), f2, o); };
  PLANOS = [
    pZ(4.6, tPas, [.75, 2.4, 1.35], [0, 2.27, -1], 42, [.45, 2.4, 1.1], [0, 2.28, -1], 41, { cara: 1 }),
    pC(tPas, [8, 17, 27], [0, 4, -16], 43, [5, 13, 22], [0, 4.4, -18], 43, { m: 30, z: -8, cara: .3 }),
    pC(tTam, [-1.6, 1.5, -8.2], [0, 1.5, -13], 42, [.9, 1.35, -8.6], [0, 1.6, -13], 42, { m: 9 }),
    pC(tCin, [2.4, 8.2, -31], [0, 11.0, -45.4], 40, [1.2, 9.4, -34], [0, 11.5, -45.4], 38, { m: 18, cara: .3 }),
    pC(tArc, [3.0, 1.9, -18.6], [.2, 2.9, 0], 43, [2.4, 1.85, -17.9], [.2, 3.1, 0], 42, { m: 20, z: -8 }),
    [tAno, 'T', 'taller', [-1.7, 1.9, 3.1], [.55, 1.75, -.5], 43, [-.9, 1.85, 2.8], [.6, 1.8, -.5], 42, { m: 6, cara: .7 }],
    pC(tDel, [-2.2, 1.75, -1.6], [-6, 1.3, -5.4], 42, [-2.3, 1.7, -4.2], [-6, 1.3, -7.6], 42, { m: 9 }),
    pC(tAlt, [-1.5, 1.75, 3.9], [-3.15, 1.55, .5], 42, [-2.0, 1.72, 3.5], [-3.2, 1.55, .5], 41, { m: 7, cara: .9 }),
    pZ(tFor, tX, [-4.3, 1.1, 2.2], [-1.4, 1.35, -1.9], 42, [-4.5, 1.0, 1.4], [-1.4, 1.2, -2.4], 42),
    pZ(tX, tVis, [4.4, 2.0, 7.6], [.4, 2.5, 1.2], 43, [4.1, 1.9, 7.2], [.4, 2.6, 1.2], 42),
    pZ(tVis, 35.6, [4.8, 3.2, 11.4], [0, 3.1, -.8], 43, [4.5, 2.8, 10.2], [0, 3.2, -.8], 43, { m: 13 }),
    pZ(35.6, tPre, [1.5, 4.0, 4.5], [0, 4.1, -.9], 42, [-.9, 4.2, 4.2], [0, 4.12, -.9], 41, { cara: .4 }),
    pZ(tPre, tA, [-.9, 2.1, 3.3], [.72, 1.85, -.2], 42, [-.5, 2.05, 3.0], [.72, 1.88, -.2], 41, { cara: .95 }),
    pC(tA, [.4, 1.6, -8.4], [4.8, 1.25, -5.4], 43, [.7, 1.55, -5.8], [4.8, 1.25, -5.2], 42),
    pZ(44.4, tB, [-4.4, 1.0, 7.2], [.2, 3.2, -1], 43, [-4.2, 1.0, 6.2], [.2, 3.3, -1], 43, { m: 12 }),
    pZ(tB, 49.6, [-.95, 2.42, 1.15], [0, 2.26, -1.0], 42, [-.7, 2.42, 1.0], [0, 2.28, -1.0], 41, { cara: 1 }),
    pC(49.6, [0, 2.4, -10.2], [0, 5.6, 0], 43, [0, 2.4, -9.2], [0, 6.0, 0], 42, { m: 14, z: -3 }),
    pC(tC, [-3.4, 1.25, 6.2], [-1.0, 1.2, 2.2], 43, [-3.0, 1.1, 5.7], [-1.1, 1.0, 2.4], 42, { cara: .9 }),
    pC(tD, [3.0, 1.6, 11.5], [0, 4.0, -2], 43, [2.2, 1.5, 10.2], [0, 4.0, -1], 43, { m: 14 }),
    pC(58.3, [-2.6, 1.5, 6.4], [.5, 3.9, -2], 43, [-2.0, 1.4, 5.8], [.5, 3.9, -1.4], 43, { m: 12, t1: tP0 + .1 }),
    pC(tS1, [1.0, 1.95, -.95], [0, 1.6, 2.1], 43, [.6, 1.9, -.75], [0, 1.62, 2.1], 41, { cara: 1 }),
    pC(tCen, [2.3, 2.7, -.6], [1.5, 1.62, 1.9], 43, [1.9, 2.5, -.2], [1.5, 1.66, 1.85], 41, { cara: 1 }),
    pZ(tS2, t42, [.8, 2.42, 1.2], [0, 2.22, -.9], 41, [.5, 2.4, 1.0], [0, 2.24, -.9], 40, { cara: 1 }),
    pC(t42, [2.0, 1.7, 5.2], [6, 1.3, 8.6], 42, [2.1, 1.7, 4.4], [6, 1.3, 7.6], 42, { m: 9 }),
    pZ(t82, tS3, [-1.0, 4.3, 5.2], [0, 4.15, -.9], 41, [-.4, 4.3, 4.6], [0, 4.15, -.9], 40, { cara: .4 }),
    pC(tS3, [-3.0, 2.0, 7.0], [.1, 2.6, 0], 43, [-2.6, 1.9, 6.6], [.1, 2.7, 0], 42, { m: 11 }),
    pC(tAr6, [-3.4, 4.6, 8.6], [.3, 4.9, 0], 43, [-2.6, 5.0, 7.2], [.5, 5.1, 0], 42, { m: 12, cara: .4 }),
    pC(tTur, [0, 4.3, 15.6], [0, 4.25, 0], 41, [0, 4.4, 13.6], [0, 4.3, 0], 41, { m: 13, cara: .3 }),
    pC(tVei, [1.5, 5.88, 5.4], [1.6, 5.86, 0], 32, [1.72, 5.9, 4.3], [1.72, 5.89, 0], 27, { m: 8, cara: .2 }),
    pZ(tYam, tAla, [-.6, 2.42, 1.3], [0, 2.28, -1], 41, [-.35, 2.42, 1.1], [0, 2.29, -1], 40, { cara: 1 }),
    pZ(tAla, tAho, [-2.4, 3.9, 8.4], [0, 4.1, -.4], 43, [-1.6, 4.1, 7.4], [0, 4.2, -.4], 43, { m: 12 }),
    pZ(tAho, tBor, [3.8, 2.2, 7.4], [.2, 3.8, -.6], 43, [3.5, 2.1, 6.4], [.3, 4.0, -.6], 43, { m: 12 }),
    pC(tBor, [-1.0, 1.85, -1.1], [-2.35, 1.6, 1.6], 43, [-1.4, 1.8, -.7], [-2.42, 1.64, 1.6], 41, { cara: 1 }),
    pC(tAhi, [.5, 4.5, 4.6], [1.9, 5.3, -.4], 41, [.9, 4.7, 3.7], [2.1, 5.4, -.2], 39, { m: 9, cara: .3, t1: SLO[0] + (SLO[1] - SLO[0]) * .5 }),
    pC(tSeg, [3.3, 1.95, 7.2], [-.2, 1.9, 1], 43, [2.7, 1.9, 6.4], [0, 1.95, 1], 42),
    pC(108.95, [.25, 2.35, -1.3], [0, 1.45, 2.3], 46, [.1, 2.25, -.75], [0, 1.5, 2.3], 44, { cara: 1, near: .04 }),
    pC(tFre, [-3.35, .85, 1.5], [-1.9, .7, -1.7], 43, [-3.3, .8, 1.1], [-1.9, .65, -1.6], 42),
    pC(110.5, [.7, 4.0, 4.2], [0, 4.15, -1], 41, [.5, 4.1, 3.7], [0, 4.15, -1], 40, { cara: .4 }),
    pC(tQui, [-2.6, 3.0, 9.4], [.5, 3.6, .6], 43, [-2.2, 2.8, 8.8], [.5, 3.3, .6], 42, { m: 11 }),
    pC(tCru, [2.2, 2.6, 13], [0, 3.8, 0], 43, [2.6, 2.8, 20.5], [0, 3.6, 7], 43, { m: 15, z: 5 }),
    pC(tResp, [-4.6, 9.5, 24], [0, 3.2, 5], 43, [-3.4, 8.2, 24], [0, 3.2, 6], 43, { m: 17, z: 5, cara: .4 }),
    pC(tDb, [.5, 1.75, 8.1], [0, 1.45, 4.7], 41, [.1, 1.72, 7.7], [0, 1.48, 4.7], 40, { cara: .95 }),
    pC(tDb2, [2.0, 1.2, 8.6], [0, 1.1, 4], 43, [1.0, 1.15, 8.2], [0, 1.1, 4], 42),
    pC(tDc, [1.2, 4.2, 3.0], [0, 4.14, -2.55], 41, [.6, 4.2, 2.3], [0, 4.14, -2.55], 40, { cara: .4 }),
    pC(tDd, [1.1, 1.9, 10.2], [0, 2.1, 4.4], 43, [-.5, 1.9, 9.6], [0, 2.2, 4.4], 42),
    [tOut, 'C', 'noche', [5, 12, 29], [0, 15, -30], 43, [3, 9, 24], [0, 16, -34], 43, { m: 24, z: 0, cara: .4 }],
    [134.9, 'C', 'noche', [.5, 2.0, 10.2], [0, 5.0, -8], 43, [-.4, 1.95, 9.8], [0, 5.4, -8], 43, { m: 13, z: 2, cara: .5 }],
    [138.9, 'C', 'noche', [0, 10, 25], [0, 15.5, -34], 43, [0, 14, 30], [0, 15.5, -34], 43, { m: 24, z: 0, cara: .4 }]];
  const EP2 = t => { if (t > tVei + .25 && t < tYam) { const k = K1(t, tVei + .25); CO2.visible = true; EP(2, '20 cm', 1.42, 5.9, .66, ROJ, k, .25); } else CO2.visible = false; };
  const CO2 = new THREE.Group(); SC.add(CO2); { const m = new THREE.MeshBasicMaterial({ color: '#c8102e' }); const w = new THREE.MeshBasicMaterial({ color: '#f4efe6' }); for (const [q, g, z] of [[w, .022, .6], [m, 0, .62]]) { for (const y of [5.81, 5.99]) en(CO2, B(.26 + g, .018 + g, .01), q, 1.98, y, z, { s: false }); en(CO2, B(.02 + g, .19 + g, .01), q, 1.98, 5.9, z, { s: false }); } } const eC = ESCENA.C; ESCENA.C = t => { eC(t); EP2(t); };
  fotoPortada = P.foto(() => { dibujar(88.9); dibujar(88.9); P.cam.position.set(-4.6, 2.6, 14.6); P.cam.lookAt(0, 4.35, 0); P.cam.fov = P.fovAncho(43); P.cam.updateProjectionMatrix(); return 88.9; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

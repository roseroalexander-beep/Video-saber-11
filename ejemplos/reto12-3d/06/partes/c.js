  /* ---------------------------- reparto (semillero de Cartagena, uniforme de colegio, siglo XXI) ---------------------------- */
  const UNI = (falda, c2) => ({ sup: { tipo: 'camisa', color: '#fbfaf6', manga: 'corta' }, inf: falda ? { tipo: 'falda', color: '#2f4a8a', estampa: 'cuadros', color2: c2 || '#c8102e', largo: .55, vuelo: .08 } : { tipo: 'pantalon', color: '#4a5462' }, pies: { tipo: 'zapato', color: '#1a1a1a' } });
  const R = await P3D.reparto({
    di: { cuerpo: 'm', piel: 'triguena', pelo: 'negro', peinado: 'mono', gafas: '#2a2a2a', aretes: true, arrugas: .35, semilla: 601, ropa: { sup: { tipo: 'blusa', color: '#2f6fb0', manga: 'corta', cuello: 'redondo', estampa: 'flores', color2: '#f6e2a0', esc: .13 }, inf: { tipo: 'falda', color: '#f2c230', largo: .82, vuelo: .1 }, pies: { tipo: 'sandalia', color: '#5a3a24' } } },
    ca: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'rizado', semilla: 604, ropa: UNI(false) },
    va: { cuerpo: 'm', piel: 'clara', pelo: 'negro', peinado: 'trenza', aretes: true, semilla: 607, ropa: UNI(true) },
    jp: { cuerpo: 'h', piel: 'oscura', pelo: 'negro', peinado: 'corto', semilla: 610, ropa: UNI(false) },
    so: { cuerpo: 'm', piel: 'media', pelo: '#4a2a18', peinado: 'cola', semilla: 613, ropa: UNI(true, '#2f8a4a') },
    mt: { cuerpo: 'h', piel: 'triguena', pelo: '#5a3a20', peinado: 'corto', semilla: 616, ropa: UNI(false) } }, P), { di: DI, ca: CA, va: VA, jp: JP, so: SO, mt: MT } = R; ACT.push(DI, CA, VA, JP, SO, MT); [CA, VA, JP, SO, MT].forEach((p, i) => p._e0 = [.97, .94, .99, .92, .96][i]);
  CA.gestos = [[-2, tCam, 'neutro'], [tCam, tS1, 'enojo'], [tS1, tPer, 'preocupacion'], [tPer, tNo, 'orgullo'], [tNo, tViaja, 'tristeza'], [tViaja, tVal, 'alegria'], [tVal, tResp, 'sorpresa'], [tResp, 999, 'alegria']];
  VA.gestos = [[-2, tEmp, 'alegria'], [tEmp, tNo, 'duda'], [tNo, tVal, 'neutro'], [tVal, tResp, 'orgullo'], [tResp, 999, 'alegria']]; DI.gestos = [[-2, tNo, 'alegria'], [tNo, tAbr, 'neutro'], [tAbr, 999, 'alegria']];
  JP.gestos = SO.gestos = MT.gestos = [[-2, tAbr, 'concentracion'], [tAbr, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1, y = 0) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), y); act(p, t, ['de_pie', t]); return 0; } const u = camina(p, t, t0, a, b, clip, rit); p.raiz.position.y += y; return u; };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar', y = 0) => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)), y);
  const ruta = (p, t, L, clip = 'caminar', y = 0, ryF) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [t0, x0, z0] = L[i], [t1, x1, z1] = L[i + 1]; if (t >= L[L.length - 1][0]) { const [, xa, za] = L[L.length - 2], [, xb, zb] = L[L.length - 1]; pon(p, xb, zb, ryF ?? Math.atan2(xb - xa, zb - za), y); act(p, t, ['de_pie', t]); return 1; } return andaHasta(p, t, t0, t1, [x0, z0], [x1, z1], clip, y); };
  /* el semicírculo del sorteo: la profe frente al mar; los cinco en arco frente a ella (Valery primera, Camilo último) */
  const EST = [VA, JP, SO, MT, CA], ARC = [[-2.4, -2.7], [-1.2, -3.1], [0, -3.25], [1.2, -3.1], [2.4, -2.7]], PD = [0, -.9];
  const enArco = (t, quien = EST) => quien.forEach(p => { const i = EST.indexOf(p), [x, z] = ARC[i]; pon(p, x, z, Math.atan2(PD[0] - x, PD[1] - z), 0); act(p, t, [i % 2 ? 'esperar_joven' : 'esperar', t + i * 1.7]); });
  const papelEn = (p, i, k = 0, viaja = false) => { const g = PAP[i]; man(p, 'D', junto(p, .3, .05, -.5), 1, 'agarre'); g.visible = true; g.position.copy(mh(p, 'D')).addScaledVector(fre(p), .04).add(V3(0, .03, 0)); g.rotation.set(-.6, p.raiz.rotation.y, 0, 'YXZ'); abre(g, k, viaja); };
  const bolsaEn = (p) => { const c = junto(p, .32, 0, -.6); BOLSA.visible = true; BOLSA.position.copy(c); man(p, 'I', c.clone().addScaledVector(der(p), -.16).add(V3(0, .05, 0)), 1, 'agarre'); man(p, 'D', c.clone().addScaledVector(der(p), .16).add(V3(0, .05, 0)), 1, 'agarre'); };
  /* ---------- la vida del muelle ---------- */
  const vida = t => { AG.VT.value = t; AGU.u.t.value = t; ondea(BQF, t, .8);
    for (let i = 0; i < 16; i++) { const a = t * (.12 + .04 * hash(i)) + i * 1.7, r = 14 + 10 * hash(i * 3), w = Math.sin(t * (8 + 3 * hash(i)) + i); AVE.pon(r * Math.cos(a) + 4, 7 + 5 * hash(i * 7) + .5 * Math.sin(t + i), 14 + r * Math.sin(a) * .6, 1.1, [0, -a, w * .4], '#5a5a5a'); }
    /* el pelícano: vuela junto al buque y se posa en un bolardo */
    const u = cl((t - 37.2) / 5.5); if (t > 37.2 && t < 60) { const x = lp(-14, 5, u), y = lp(6, .62, ease(u)), z = lp(9, 1.4, u); PEL.visible = true; PEL.position.set(x, y + (u < 1 ? .3 * Math.sin(t * 9) * (1 - u) : 0), z); PEL.rotation.set(0, Math.atan2(5 + 14, 1.4 - 9) * (u < 1 ? 1 : 0) + (u >= 1 ? -1.2 + .2 * Math.sin(t) : 0), 0); } else PEL.visible = false;
  };
  /* el zarpe: el buque se aparta del muelle y sale a mar abierto */
  const zarpe = t => { const k = U(tResp + .5, VIDEO.dur, t); BQ.position.set(lp(0, 60, k * k), 0, lp(6.4, 40, k)); BQ.rotation.y = -.55 * U(tResp + 2, tResp + 14, t); };
  /* ---------------------------- el muelle de Cartagena (S) ---------------------------- */
  ESCENA.S = t => { [DI, CA, VA, JP, SO, MT].forEach(p => p.raiz.position.y = -60); vida(t); BQ.position.set(0, 0, 6.4); BQ.rotation.y = 0;
    /* P1–P2 · Cartagena y el buque; el semillero llega al muelle */
    if (t < tDil - .05) { ruta(DI, t, [[tMue, -3, -6], [tMue + 5.5, PD[0], PD[1]]], 'andar_mujer', 0, PI); EST.forEach((p, i) => ruta(p, t, [[tMue + .3 + i * .25, ARC[i][0] - 1.5, ARC[i][1] - 4.5], [tMue + 5.6 + i * .2, ARC[i][0], ARC[i][1]]], i % 2 ? 'andar_alegre' : 'caminar', 0, Math.atan2(PD[0] - ARC[i][0], PD[1] - ARC[i][1]))); return; }
    /* P3 · la profe mete los cinco papeles en la mochila; uno dice «viaja» */
    if (t < tTur - .05) { pon(DI, PD[0], PD[1], PI, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); enArco(t);
      const k = U(tVia - .2, tVia + .3, t) * (1 - U(tVia + 1.6, tVia + 2.0, t)); if (k > .02) { man(DI, 'D', junto(DI, .36, .12, -.28), k, 'agarre'); const g = PAP[0]; g.visible = true; g.position.copy(mh(DI, 'D')).addScaledVector(fre(DI), .05); g.rotation.set(0, DI.raiz.rotation.y, 0); abre(g, 1, true); P3D.mirarA(DI, camPos(), .6); }
      else for (let i = 0; i < 5; i++) { const s = t - tDil - i * .55; if (s > 0 && s < .6) { const g = PAP[i]; g.visible = true; g.position.copy(BOLSA.position).add(V3(.05 * i - .1, .35 - .3 * s / .6, 0)); g.rotation.set(-1.2, i, 0); abre(g, 0); } } return; }
    /* P4 · por turnos, cada uno saca su papel y no lo abre */
    if (t < tCam - .05) { const L = [[tTur - .2, ARC[0][0] + .55, ARC[0][1] + .75]]; [1, 2, 3].forEach(i => L.push([tTk[i] - .55, ARC[i][0] + .55, ARC[i][1] + .75])); const u = ruta(DI, t, L, 'andar_mujer'); let qi = 0; tTk.slice(0, 4).forEach((a, i) => { if (t > a - .5) qi = i; }); const p = EST[qi]; P3D.mirarA(DI, cab(p), .7); if (u < 1) act(DI, t, ['andar_mujer', t]); DI.raiz.rotation.y = Math.atan2(ARC[qi][0] - DI.raiz.position.x, ARC[qi][1] - DI.raiz.position.z); bolsaEn(DI);
      enArco(t); EST.forEach((p2, i) => { const a = tTk[i]; if (t > a + .35) papelEn(p2, i); else if (i === qi && t > a - .35) { const k = U(a - .35, a, t); man(p2, 'D', BOLSA.position.clone().add(V3(0, .1 - .12 * k, 0)), 1, 'agarre'); P3D.mirarA(p2, BOLSA.position, .8); } }); return; }
    /* P5 · Camilo saca de último y protesta */
    if (t < tO[0] - .05) { pon(DI, ARC[4][0] - .9, ARC[4][1] + .4, Math.atan2(.9, -.4), 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); enArco(t, [VA, JP, SO, MT]); [VA, JP, SO, MT].forEach((p, i) => papelEn(p, i));
      pon(CA, ARC[4][0], ARC[4][1], Math.atan2(-2.4, 1.8), 0); if (t < tTk[4]) { act(CA, t, ['de_pie', t]); const k = U(tTk[4] - .5, tTk[4] - .1, t); man(CA, 'D', BOLSA.position.clone().add(V3(0, .1 - .12 * k, 0)), 1, 'agarre'); } else { act(CA, t, [t > tDes - .3 ? 'hablar_gestos' : 'de_pie', t - tDes]); papelEn(CA, 4); } P3D.mirarA(CA, t > tDes - .3 ? camPos() : BOLSA.position, .7); P3D.mirarA(DI, cab(CA), .7); return; }
    /* P8 · el pelícano cruza frente al buque y se posa en un bolardo */
    if (t < 43.3) { enArco(t); EST.forEach((p, i) => papelEn(p, i)); pon(DI, PD[0], PD[1], PI, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P9 · las manos esperan con los papeles cerrados */
    if (t < tO[2] - .05) { enArco(t); EST.forEach((p, i) => papelEn(p, i)); pon(DI, PD[0], PD[1], PI, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P10 · la grúa del buque sube una caja de equipos */
    if (t < tO[3] - .05) { enArco(t); EST.forEach((p, i) => papelEn(p, i)); return; }
    /* P11 · Camilo, ansioso */
    if (t < tS1 - .05) { enArco(t); EST.forEach((p, i) => papelEn(p, i)); P3D.mirarA(CA, PAP[4].position, .8); pon(DI, PD[0], PD[1], PI, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P12 · PASO 1: cinco papeles cerrados en cinco manos */
    if (t < tS2 - .05) { enArco(t); EST.forEach((p, i) => { papelEn(p, i); P3D.mirarA(p, PAP[i].position, .6); }); pon(DI, PD[0], PD[1], PI, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P13 · PASO 2: el turno de Camilo; los cuatro anteriores con papel en blanco */
    if (t < tS3 - .05) { enArco(t); EST.forEach((p, i) => { papelEn(p, i); P3D.mirarA(p, i < 4 && t > tFr[i] - .2 && t < tFr[i] + 1.2 ? camPos() : PAP[i].position, .6); }); pon(DI, PD[0], PD[1], PI, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P14 · PASO 3: la primera y el último, lado a lado */
    if (t < tMu2 - .05) { enArco(t); EST.forEach((p, i) => papelEn(p, i)); pon(DI, 3.6, -.4, PI + .9, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P15 · TURNO: cada uno con su papel: 20 % */
    if (t < tPer - .05) { enArco(t); EST.forEach((p, i) => { papelEn(p, i); P3D.mirarA(p, camPos(), .4); if (i < 4) EP(7 + i, '20 %', ARC[i][0], 2.2, ARC[i][1], ['#c8102e', '#e8a818', '#2f8a4a', '#2f6fb0', '#7a3ab0'][i], U(t20 - .2 + i * .12, t20 + .2 + i * .12, t), .32); }); EP(2, '20 %', ARC[4][0], 2.2, ARC[4][1], '#7a3ab0', U(t20 + .28, t20 + .68, t), .32); pon(DI, 3.6, -.4, PI + .9, 0); act(DI, t, ['de_pie', t]); bolsaEn(DI); return; }
    /* P16–P17 · HUMOR: Camilo ofrece su empanada a Valery para cambiar de turno; la profe dice que no */
    if (t < tAbr - .05) { enArco(t, [JP, SO, MT]); [JP, SO, MT].forEach(p => papelEn(p, EST.indexOf(p))); pon(VA, ARC[0][0], ARC[0][1], Math.atan2(1, .2), 0); act(VA, t, ['de_pie', t]); papelEn(VA, 0);
      const u = ruta(CA, t, [[tPer - .1, ARC[4][0], ARC[4][1]], [tEmp + .2, ARC[0][0] + .85, ARC[0][1] + .2]], 'caminar', 0, -PI / 2 - .2); papelEn(CA, 4); P3D.mirarA(CA, cab(VA), .8);
      if (t > tEmpW - .6) { const k = U(tEmpW - .6, tEmpW, t) * (1 - U(tNo + .4, tNo + 1.0, t)); man(CA, 'I', junto(CA, .42, -.15, -.32), k, 'agarre'); EMP.visible = true; EMP.position.copy(mh(CA, 'I')).add(V3(0, .02, 0)); EMP.rotation.set(-PI / 2, CA.raiz.rotation.y, 0, 'YXZ'); }
      P3D.mirarA(VA, t > tEmpW ? EMP.position : cab(CA), .8);
      pon(DI, .9, -1.6, PI + 1.2, 0); act(DI, t, ['de_pie', t]); BOLSA.visible = false; if (t > tNo - .2) { const k = U(tNo - .2, tNo + .1, t); man(DI, 'D', cab(DI).addScaledVector(fre(DI), .28).addScaledVector(der(DI), .12 + .06 * Math.sin(t * 16)).add(V3(0, .05, 0)), k, 'senalar'); P3D.mirarA(DI, cab(CA), .8); } else P3D.mirarA(DI, cab(VA), .6); return; }
    /* P18–P19 · se abren los papeles: el de Camilo dice «viaja»; pura suerte; ahora Valery quiere la empanada */
    if (t < tResp - .05) { enArco(t, [JP, SO, MT]); [JP, SO, MT].forEach(p => { const i = EST.indexOf(p); papelEn(p, i, U(tAbr + .4 + i * .2, tAbr + .9 + i * .2, t)); P3D.mirarA(p, PAP[i].position, .7); if (t > tViaja + .4) P3D.mirarA(p, cab(CA), .6); }); pon(VA, ARC[0][0], ARC[0][1], Math.atan2(1, .2), 0); act(VA, t, ['de_pie', t]); papelEn(VA, 0, U(tAbr + .4, tAbr + .9, t));
      pon(CA, ARC[0][0] + .85, ARC[0][1] + .2, -PI / 2 - .2, 0); const ab = U(tViaja - .6, tViaja - .1, t); if (t < tViaja + .2) { act(CA, t, ['de_pie', t]); papelEn(CA, 4, ab, true); P3D.mirarA(CA, PAP[4].position, .8); } else { act(CA, t, [t < tVal ? 'celebrar' : 'de_pie', t - tViaja]); papelEn(CA, 4, 1, true); PAP[4].position.copy(mh(CA, 'D')).add(V3(0, .08, 0)); P3D.mirarA(CA, t < tVal ? camPos() : cab(VA), .6); }
      if (t > tVal - .2) { EMP.visible = true; const esc2 = U(tVal + .6, tVal + 1.3, t); man(CA, 'I', junto(CA, -.08 * esc2 + .38 * (1 - esc2), -.28, -.42), 1, 'agarre'); EMP.position.copy(mh(CA, 'I')); EMP.rotation.set(-PI / 2, CA.raiz.rotation.y, 0, 'YXZ'); const k = U(tVal, tVal + .6, t); man(VA, 'I', EMP.position.clone().lerp(junto(VA, .4, 0, -.4), 1 - k * .8), k, 'abierta'); P3D.mirarA(VA, EMP.position, .9); } else P3D.mirarA(VA, cab(CA), .7);
      pon(DI, .9, -1.6, PI + 1.2, 0); act(DI, t, [t > tViaja ? 'aplaudir' : 'de_pie', t - tViaja]); P3D.mirarA(DI, cab(CA), .7); return; }
    /* P20–P22 · dos semanas después: el buque zarpa con Camilo en cubierta; el muelle despide */
    zarpe(t); BQ.updateMatrixWorld(true); const cu = V3(4, 2.58, -3.1).applyMatrix4(BQ.matrixWorld); pon(CA, cu.x, cu.z, BQ.rotation.y + PI, cu.y); act(CA, t, ['saludar', t - tResp]); P3D.mirarA(CA, W(0, 1.6, -3), .6);
    [VA, JP, SO, MT].forEach((p, i) => { const x = -3 + i * 1.3, z = 0.6; pon(p, x, z, .25 - i * .1, 0); act(p, t, [i % 2 ? 'aplaudir' : 'saludar', t - tResp + i * .4]); P3D.mirarA(p, cu, .5); }); pon(DI, 2.4, .7, .3, 0); act(DI, t, ['saludar', t - tResp + .7]); P3D.mirarA(DI, cu, .5);
    for (let i = 0; i < 160; i++) { const u2 = ((t - tResp) * (.16 + .08 * hash(i)) + hash(i * 3)) % 1, x = -5 + 10 * hash(i * 5) + .4 * Math.sin(t * 2 + i), z = -1 + 3 * hash(i * 7); CONF.pon(x, 5 - 5 * u2, z, 1, [t * 3 + i, t * 2 + i * 2, 0], ['#fcd116', '#003893', '#ce1126', '#ffffff', '#2fa8c8', '#e05a8a'][i % 6]); }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pM = planoDe('S', 'man', { m: 10, z: -2 }), pZ = planoDe('S', 'zar', { m: 14, z: 2 });
  PLANOS = [
    pM(0, [-30, 14, 34], [0, 2, 0], 44, [-16, 7, 22], [0, 2, -2], 44, { x: 0, z: 0, m: 24 }),
    pM(tCar - .05, [-30, 14, 34], [0, 2, 0], 44, [-16, 7, 22], [0, 2, -2], 44, { x: 0, z: 0, m: 24 }),
    pM(tMue - .05, [-9, 2.2, -11], [0, 3.5, 6], 42, [-6, 2.0, -9.5], [1, 3.5, 6], 42, { x: -1, z: -3, m: 10 }),
    pM(tDil - .05, [.9, 1.6, -3.3], [0, 1.15, -.6], 36, [.7, 1.6, -3.1], [0, 1.15, -.6], 34, { x: 0, z: -1, m: 3 }),
    pM(tTur - .05, [0, 2.4, -6.8], [0, 1.0, -2.0], 44, [1.2, 2.3, -6.4], [.4, 1.0, -2.0], 44, { x: 0, z: -2, m: 5 }),
    pM(tCam - .05, [2.15, 1.62, -1.25], [2.4, 1.45, -2.7], 38, [2.2, 1.6, -1.4], [2.4, 1.45, -2.7], 36, { x: 2, z: -2, m: 3 }),
    pM(tO[0] - .05, [-6, 1.6, -2.5], [-4, 2.6, 6], 44, [-1, 1.8, -2.8], [3, 1.2, 4], 44, { x: 0, z: 2, m: 12 }),
    pM(43.3, [-1.2, 1.35, -1.5], [-1.3, 1.05, -3.0], 40, [1.2, 1.35, -1.5], [1.3, 1.05, -3.0], 40, { x: 0, z: -3, m: 4 }),
    pM(tO[2] - .05, [3.0, 1.2, -1.6], [5, .9, 1.4], 36, [3.3, 1.15, -1.4], [5, .9, 1.4], 34, { x: 5, z: 1, m: 4 }),
    pM(tO[3] - .05, [1.6, 1.62, -1.3], [2.4, 1.48, -2.7], 30, [1.7, 1.6, -1.45], [2.4, 1.48, -2.7], 28, { x: 2.4, z: -2.7, m: 2 }),
    pM(tS1 - .05, [-2.0, 1.45, -1.0], [-2.2, 1.05, -2.9], 40, [2.0, 1.45, -1.0], [2.2, 1.05, -2.9], 40, { x: 0, z: -3, m: 5 }),
    pM(tS2 - .05, [1.6, 1.62, -1.2], [2.4, 1.48, -2.7], 32, [1.55, 1.6, -1.35], [2.4, 1.48, -2.7], 30, { x: 2.4, z: -2.7, m: 2 }),
    pM(tPar - .05, [-1.4, 1.4, -1.35], [-1.6, 1.15, -3.0], 42, [1.0, 1.4, -1.35], [1.2, 1.15, -3.0], 42, { x: 0, z: -3, m: 5 }),
    pM(tDa5 - .05, [1.6, 1.62, -1.2], [2.4, 1.48, -2.7], 32, [1.55, 1.6, -1.35], [2.4, 1.48, -2.7], 30, { x: 2.4, z: -2.7, m: 2 }),
    pM(tS3 - .05, [0, 2.0, .2], [0, 1.2, -2.8], 48, [0, 1.95, 0], [0, 1.2, -2.8], 48, { x: 0, z: -2.8, m: 5 }),
    pM(tMu2 - .05, [0, 2.4, 1.5], [0, 1.3, -2.8], 50, [0, 2.3, 1.3], [0, 1.3, -2.8], 50, { x: 0, z: -2.5, m: 6 }),
    pM(tPer - .05, [-.4, 1.6, -.6], [-1.6, 1.4, -2.6], 40, [-.6, 1.6, -.7], [-1.6, 1.4, -2.6], 38, { x: -1.6, z: -2.4, m: 3 }),
    pM(tNo - .05, [-2.2, 1.65, -.3], [-1.3, 1.45, -1.8], 38, [-2.1, 1.62, -.45], [-1.4, 1.45, -1.9], 36, { x: -1.4, z: -2, m: 3 }),
    pM(tAbr - .05, [-1.0, 1.6, -.9], [-1.55, 1.4, -2.55], 36, [-1.05, 1.58, -1.0], [-1.55, 1.4, -2.55], 32, { x: -1.6, z: -2.5, m: 3 }),
    pM(tPura - .05, [.6, 1.9, -.2], [-.8, 1.2, -2.6], 44, [.4, 1.9, -.4], [-.8, 1.2, -2.6], 44, { x: -.8, z: -2.4, m: 5 }),
    pM(tVal - .05, [-1.0, 1.55, -.95], [-1.95, 1.3, -2.55], 34, [-1.05, 1.55, -1.05], [-1.95, 1.3, -2.55], 32, { x: -1.9, z: -2.5, m: 3 }),
    pZ(tResp - .05, [-2, 1.7, -6.5], [1, 2.6, 6], 44, [-1, 1.8, -6], [4, 2.8, 8], 44, { x: 0, z: 2, m: 14 }),
    pZ(tDb - .05, [9, 4.6, -1.5], [6, 4.2, 4], 40, [11, 4.8, 0], [9, 4.2, 6], 40, { x: 8, z: 6, m: 8 }),
    pZ(tDd - .05, [-6, 2.2, -4], [14, 3, 20], 44, [-8, 3.2, -6], [24, 3, 28], 44, { x: 10, z: 16, m: 20 }),
    pZ(tOut - .05, [-10, 6, 14], [20, 2, 30], 46, [-6, 16, 4], [30, 0, 44], 50, { x: 10, z: 20, m: 30 })];
  /* portada: Camilo abre su papel: «viaja» */
  fotoPortada = P.foto(() => { const tt = tViaja + .5; dibujar(tt); dibujar(tt); P.cam.position.set(-1.0, 1.6, -.9); P.cam.lookAt(-1.55, 1.4, -2.55); P.cam.fov = P.fovAncho(40); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

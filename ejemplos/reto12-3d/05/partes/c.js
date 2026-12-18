  /* ---------------------------- reparto (final de clavados, siglo XXI) ---------------------------- */
  const ISA = { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', semilla: 501 };
  const R = await P3D.reparto({
    is: Object.assign({}, ISA, { ropa: { sup: { tipo: 'chaqueta', color: '#f6c21e', interior: { color: '#1f3f9a' } }, inf: { tipo: 'corto', color: '#1f3f9a' }, pies: { tipo: 'sandalia', color: '#1f3f9a' } } }),
    i2: Object.assign({}, ISA, { ropa: { sup: { tipo: 'neopreno', color: '#a26c4a', manga: 'corta' }, inf: { tipo: 'corto', color: '#f2c230' }, pies: { tipo: 'sandalia', color: '#a26c4a' } } }),
    ma: { cuerpo: 'h', piel: 'media', pelo: '#d8d4cc', peinado: 'corto', barba: 'pelo', arrugas: .6, semilla: 504, ropa: { sup: { tipo: 'polo', color: '#2f6fb0' }, inf: { tipo: 'pantalon', color: '#e8e0d0' }, pies: { tipo: 'tenis', color: '#ffffff' }, cabeza: { tipo: 'gorra', color: '#ffffff' } } },
    it: { cuerpo: 'h', piel: 'clara', pelo: '#5a3a20', peinado: 'rizado', semilla: 507, ropa: { sup: { tipo: 'chaqueta', color: '#2f8ae0', interior: { color: '#ffffff' } }, inf: { tipo: 'corto', color: '#2f8a4a' }, pies: { tipo: 'sandalia', color: '#ffffff' } } },
    j7: { cuerpo: 'm', piel: 'clara', pelo: '#8a6a4a', peinado: 'cola', arrugas: .4, semilla: 510, ropa: { sup: { tipo: 'saco', color: '#1f3f8a', interior: { color: '#ffffff' } }, inf: { tipo: 'pantalon', color: '#1f2a44' }, pies: { tipo: 'zapato', color: '#1a1a1a' } } } }, P), { is: IS, i2: I2, ma: MA, it: IT, j7: J7 } = R; ACT.push(IS, I2, MA, IT, J7);
  IS.gestos = [[-2, tMej, 'preocupacion'], [tMej, tMas + 1.2, 'alegria'], [tMas + 1.2, tGan, 'sorpresa'], [tGan, 999, 'alegria']]; I2.gestos = [[-2, 999, 'alegria']];
  MA.gestos = [[-2, tCan2 + .5, 'concentracion'], [tCan2 + .5, 999, 'alegria']]; IT.gestos = [[-2, tS2, 'orgullo'], [tS2, tMej, 'preocupacion'], [tMej, 999, 'neutro']]; J7.gestos = [[-2, 999, 'concentracion']];
  /* ---------- atajos ---------- */
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1, y = 0) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), y); act(p, t, ['de_pie', t]); return 0; } const u = camina(p, t, t0, a, b, clip, rit); p.raiz.position.y += y; return u; };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar', y = 0) => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)), y);
  const ruta = (p, t, L, clip = 'caminar', y = 0, ryF) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [t0, x0, z0] = L[i], [t1, x1, z1] = L[i + 1]; if (t >= L[L.length - 1][0]) { const [, xa, za] = L[L.length - 2], [, xb, zb] = L[L.length - 1]; pon(p, xb, zb, ryF ?? Math.atan2(xb - xa, zb - za), y); act(p, t, ['de_pie', t]); return 1; } return andaHasta(p, t, t0, t1, [x0, z0], [x1, z1], clip, y); };
  const sienta = (p, t, x, z, ry, alto = .46, y = 0) => { pon(p, x + .57 * Math.sin(ry), z + .57 * Math.cos(ry), ry, y + alto - .52); act(p, t, ['sentado', 1.2]); };
  const toalla = p => { const c = junto(p, -.02, 0, -.22); TOAL.visible = true; TOAL.position.copy(c); TOAL.rotation.set(0, p.raiz.rotation.y, 0); };
  /* ---------- jueces: seis figuras de mesa y la jueza 7 ---------- */
  const CJ0 = [8, 9, 10, 11, 12, 13].map(() => 0);
  const jueces = (t, alza) => { JZ.slice(0, 6).forEach((z, i) => { JUE.pon(JX + .05, -.44, z, 1, [0, -PI / 2, 0], '#1f3f8a', ['#d8a878', '#8a5a3a', '#f0c8a0', '#b8865a', '#c99870', '#6a4430'][i]); const k = alza ? U(alza[i] - .25, alza[i] + .1, t) : 0; const c = CJ[i]; c.visible = k > .01; c.position.set(JX - .15, lp(.95, 1.62, k), z); c.rotation.set(0, -PI / 2, 0); }); };
  const jueza = (t, modo) => { sienta(J7, t, JX + .1, JZ[6], -PI / 2); P3D.mirarA(J7, W(9, 1, 0), .4); if (modo === 'duda') { man(J7, 'D', cab(J7).addScaledVector(fre(J7), .12).add(V3(0, -.12, 0)), 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(J7, 'D')); LAP.rotation.set(.3, 0, 1.0 + .15 * Math.sin(t * 3)); P3D.mirarA(J7, W(8, 2.5, 2), .6); } else if (modo === 'escribe') { man(J7, 'D', W(JX - .45 + .02 * Math.sin(t * 9), .84, JZ[6] + .02 * Math.cos(t * 7)), 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(J7, 'D')); LAP.rotation.set(.5, 0, .4); P3D.mirarA(J7, W(JX - .45, .84, JZ[6]), .9); } else if (modo > 0) { man(J7, 'D', W(JX - .2, lp(1.0, 1.58, modo), JZ[6]), 1, 'agarre'); const c = CJ[6]; c.visible = true; c.position.set(JX - .2, lp(1.0, 1.58, modo) + .26, JZ[6]); c.rotation.set(0, -PI / 2, 0); } };
  /* ---------- la vida de la piscina ---------- */
  let modoP = '', kP = 0; const pantalla = (m, k = 0) => { if (m !== modoP || Math.abs(k - kP) > .04) { pinta(m, k); modoP = m; kP = k; } };
  const vida = t => { AG.VT.value = t; AGU.u.t.value = t; CJ.forEach(c => c.visible = false); CJ.forEach((c, i) => c.pon(i < 6 ? NOT[i] : 7)); BAND.visible = false;
    pantalla(t < tTab ? 'isa' : t < tO[3] - .05 ? 'roma' : t < tP1 ? 'carga' : t < tVe ? 'isa' : t < tMas ? 'diez' : t < tResp ? 'isa' : 'gana', t >= tO[3] - .05 && t < tP1 ? (t * .8) % 1 : t >= tVe && t < tMas ? (t * .5) % 1 : 0);
    MAST.forEach((m, i) => { const sube = i === 1 ? U(tDc - .3, tDd, t) : U(tDc - .3, tDd - .5, t) * .82, x = POD[0] + (i - 1) * 1.6; m.position.set(x, t < tResp ? 1.2 : lp(1.2, 6.2, sube), POD[1] + 2.42); m.rotation.y = 0; ondea(m, t + i, .8); });
    SPUB.forEach(([x, y, z, c, k, ph], i) => { const brin = (t > tS3 && t < tTab2) || t > tResp ? Math.max(0, Math.sin(t * 7 + ph)) * .12 : .02 * Math.sin(t * 2 + ph); PUB.pon(x, y + brin, z, 1, [0, PI / 2, 0], c, k); });
    BTR.forEach((m, i) => { const [x, y, z] = SPUB[i * 31 + 12]; m.position.set(x + .3, y + 1.9 + .1 * Math.sin(t * 3 + i), z); m.rotation.y = PI / 2 + .3 * Math.sin(t * 1.5 + i); ondea(m, t * 1.3 + i, 1); });
  };
  /* salto: posición del centro del cuerpo y giro mientras cae */
  const salta = (t) => { const s = t - tJ, u = cl(s / (tE - tJ)), cy = TOP + .95 + V0 * s - 4.9 * s * s, cz = lp(-8.0, -6.3, u), th = 5 * PI * ease(u); pon(I2, 0, cz, 0, cy - .95); act(I2, t, ['de_pie', 1]); I2.raiz.rotation.x = th; I2.raiz.position.set(0, cy - .95 * Math.cos(th), cz - .95 * Math.sin(th)); const arr = cab(I2).add(V3(0, .5, 0)); man(I2, 'D', arr, 1, 'abierta'); man(I2, 'I', arr, 1, 'abierta'); };
  const salpica = (t, x, z, t0) => { const s = t - t0; if (s < 0 || s > 3) return; for (let i = 0; i < 70; i++) { const a = hash(i) * 6.28, v = .6 + 2.2 * hash(i * 3), up = 2.5 + 3.5 * hash(i * 7), q = s * (.8 + .4 * hash(i * 11)); const y = WY + up * q - 4.9 * q * q; if (y > WY) GOTA.pon(x + Math.cos(a) * v * q * .5, y, z + Math.sin(a) * v * q * .5, .6 + .8 * hash(i)); }
    for (let i = 0; i < 4; i++) { const q = s - i * .35; if (q > 0) ARO.pon(x, WY + .02, z, .3 + 1.6 * q); } for (let i = 0; i < 10; i++) { const q = s * .8 + hash(i) * .2; ESP.pon(x + .5 * Math.sin(i * 2.3), WY + .2 + .8 * q * (1 - s / 3), z + .5 * Math.cos(i * 1.7), (.6 + 1.2 * q) * (1 - s / 3)); } };
  /* ---------------------------- la piscina de Roma (S) ---------------------------- */
  ESCENA.S = t => { [IS, I2, MA, IT, J7].forEach(p => p.raiz.position.y = -60); vida(t);
    /* P1–P2 · la torre con Isaac arriba; las tribunas y Roma */
    if (t < tIsa - .05) { pon(I2, 0, -8.0, 0, TOP + .03); act(I2, t, ['de_pie', t * .5]); P3D.mirarA(I2, W(0, 0, 0), .5); jueces(t); jueza(t, 'escribe'); return; }
    /* P3 · el salto: vuela 10 m girando y entra al agua; sale feliz */
    if (t < tIta - .05) { if (t < tJ) { pon(I2, 0, -8.0, 0, TOP + .03); act(I2, t, ['de_pie', 1]); const k = U(tIsa, tJ - .1, t), arr = cab(I2).add(V3(0, .5, 0)); man(I2, 'D', arr, k, 'abierta'); man(I2, 'I', arr, k, 'abierta'); }
      else if (t < tE + .05) salta(t);
      salpica(t, 0, -6.3, tE); if (t > tE + 1.6) { const b = .05 * Math.sin(t * 3); pon(I2, .4, -6.0, PI * .85, WY - 1.38 + b); act(I2, t, ['de_pie', t]); const k = U(tE + 2.2, tE + 2.8, t); man(I2, 'D', cab(I2).addScaledVector(der(I2), .2).add(V3(0, .35, 0)), k, 'agarre'); P3D.mirarA(I2, W(-15, 4, 0), .6); for (let i = 0; i < 2; i++) ARO.pon(.4, WY + .02, -6.0, .35 + .25 * ((t * .8 + i * .5) % 1)); }
      return; }
    /* P4 · el italiano saluda a la tribuna */
    if (t < tJue - .05) { pon(IT, -3.0, 9.6, -PI / 2, 0); act(IT, t, ['saludar', t - tIta]); P3D.mirarA(IT, W(-16, 4, 6), .6); return; }
    /* P5 · los siete jueces en su mesa */
    if (t < tReg - .05) { jueces(t); jueza(t, 'escribe'); return; }
    /* P6 · Isaac sale del agua; Massimo le pone la toalla */
    if (t < tTab - .05) { const s = t - tReg; if (s < 1.6) { pon(I2, 4, lp(7.3, 7.75, U(0, 1.6, s)), 0, lp(WY - 1.1, 0, U(0, 1.6, s))); act(I2, t, ['escalera_subir', s]); } else { pon(I2, 4, lp(7.75, 8.55, U(1.6, 2.4, s)), 0, 0); act(I2, t, ['de_pie', t]); }
      ruta(MA, t, [[tReg + .5, 6.0, 10.4], [tReg + 2.6, 4.25, 9.25]], 'caminar', 0, PI + .2); if (s > 3.0) { toalla(I2); man(MA, 'D', junto(I2, .1, .25, -.25), 1 - U(4.0, 4.6, s), 'agarre'); } else { man(MA, 'D', junto(MA, .12, .3, -.75), 1, 'agarre'); TOAL.visible = true; TOAL.position.copy(mh(MA, 'D')).add(V3(0, -.28, 0)); TOAL.rotation.set(0, MA.raiz.rotation.y + PI / 2, 0); }
      P3D.mirarA(MA, cab(I2), .7); P3D.mirarA(I2, cab(MA), .5); return; }
    /* P7 · los jueces levantan sus cartas (de espaldas); la jueza 7 duda */
    if (t < tPre - .05) { jueces(t, tNot); jueza(t, t > tFal - .3 ? 'duda' : 'escribe'); pon(IS, 6.0, 10.2, 0, 0); act(IS, t, ['esperar_joven', t]); toalla(IS); return; }
    /* P8 · Isaac, nervioso con la toalla; Massimo mira el reloj */
    if (t < 48.41) { pon(IS, 5.7, 10.0, 0, 0); act(IS, t, ['de_pie', t]); toalla(IS); const bo = cab(IS).addScaledVector(fre(IS), .14).add(V3(0, -.1, 0)); man(IS, 'D', bo.clone().add(V3(.04, 0, 0)), 1, 'agarre'); man(IS, 'I', bo.clone().add(V3(-.04, -.03, 0)), 1, 'agarre'); P3D.mirarA(IS, W(2, 6.6, 15), .8);
      pon(MA, 6.55, 10.15, -.2, 0); act(MA, t, ['de_pie', t]); const mu = junto(MA, .28, -.12, -.45); man(MA, 'I', mu, 1, 'relajada'); P3D.mirarA(MA, mu, .9); return; }
    /* P9 · la jueza 7 piensa con el lápiz */
    if (t < tO[3] - .05) { jueces(t, tNot); jueza(t, 'duda'); return; }
    /* P10 · la pantalla «cargando» */
    if (t < tS1 - .05) { jueces(t, tNot); return; }
    /* P11 · PASO 1: el agua se calma; reflejo de la torre */
    if (t < tS2 - .05) { pon(IT, -1.2, 10.4, 0, 0); act(IT, t, ['esperar', t]); pon(IS, .2, 10.4, 0, 0); act(IS, t, ['esperar_joven', t]); toalla(IS); return; }
    /* P12 · PASO 2: la jueza 7 levanta su carta; el italiano se agarra la cabeza; Isaac reza */
    if (t < tS3 - .05) { jueces(t, tNot); jueza(t, U(tS2 + .6, 69.6, t) || .001);
      pon(IT, -1.2, 10.4, 0, 0); act(IT, t, ['de_pie', t]); const k = U(72.4, 73.2, t); man(IT, 'D', cab(IT).addScaledVector(der(IT), .12).add(V3(0, .1, 0)), k, 'abierta'); man(IT, 'I', cab(IT).addScaledVector(der(IT), -.12).add(V3(0, .1, 0)), k, 'abierta'); P3D.mirarA(IT, W(2, 6.6, 15), .8);
      pon(IS, .2, 10.4, 0, 0); act(IS, t, ['de_pie', t]); toalla(IS); const r2 = junto(IS, .24, 0, -.42); man(IS, 'D', r2.clone().add(V3(.03, 0, 0)), U(77.6, 78.2, t), 'abierta'); man(IS, 'I', r2.clone().add(V3(-.03, 0, 0)), U(77.6, 78.2, t), 'abierta'); P3D.mirarA(IS, W(2, 8, 15), .6); return; }
    /* P13 · PASO 3: la tribuna ondea banderas */
    if (t < tTab2 - .05) return;
    /* P14 · TURNO: las siete cartas ordenadas sobre la mesa; la séptima pasa de 7 a 10, cae arriba y se tachan dos de cada lado */
    if (t < tMej - .05) { jueces(t); CJ.forEach(c => c.visible = false); const orden = [2, 0, 4, 1, 5, 3];
      orden.forEach((j, k) => { const c = CJ[j]; c.visible = true; c.position.set(JX - .8, 1.05, -1.14 + k * .38); c.rotation.set(-.12, -PI / 2, 0, 'YXZ'); });
      const c7 = CJ[6], e = U(t7o10 - .3, t7o10 + .1, t); c7.visible = e > .01; c7.pon(t < tD10 ? 7 : 10); c7.position.set(JX - .8, 1.05 + .5 * (1 - e) + .12 * Math.max(0, Math.sin((t - tCae) * 9)) * (t > tCae && t < tCae + .7 ? 1 : 0), 1.14); c7.rotation.set(-.12, -PI / 2, 0, 'YXZ');
      const k = U(tTch - .1, tTch + .3, t); [0, 1, 5, 6].forEach((s, i) => { const x = XCR[i]; x.visible = k > .01; x.position.set(JX - .86, 1.05, -1.14 + s * .38); x.scale.setScalar(Math.max(.01, k)); }); return; }
    /* P15 · Isaac en puntas de pie junto al italiano: medio punto */
    if (t < tVe - .05) { pon(IT, -1.0, 10.5, 0, 0); act(IT, t, ['esperar', t]); pon(IS, .05, 10.5, 0, .07 * U(tMed, tMed + .4, t)); act(IS, t, ['de_pie', t]); toalla(IS); P3D.mirarA(IS, cab(IT), .5 * U(tMed, tMed + .5, t)); P3D.mirarA(IT, W(2, 6.6, 15), .7); return; }
    /* P16 · HUMOR: ve un 10 en la pantalla, se pone la bandera y baila */
    if (t < tMas - .05) { if (t < 104.0) return; pon(IS, 5.0, 9.6, 0, 0); const k = U(104.2, 104.9, t); act(IS, t, [t < 105.0 ? 'de_pie' : 'bailar', t < 105.0 ? t : t - 105.0]); const c = cab(IS).addScaledVector(fre(IS), -.12).add(V3(0, -.12, 0)); man(IS, 'D', c.clone().addScaledVector(der(IS), .35).add(V3(0, .25 * k, 0)), 1, 'agarre'); man(IS, 'I', c.clone().addScaledVector(der(IS), -.35).add(V3(0, .25 * k, 0)), 1, 'agarre');
      BAND.visible = true; BAND.position.copy(mh(IS, 'I')); BAND.rotation.set(0, IS.raiz.rotation.y + PI, -.2); const L = mh(IS, 'D').distanceTo(mh(IS, 'I')); BAND.scale.set(L / 1.5, 1, 1); ondea(BAND, t * 1.6, .6); P3D.mirarA(IS, camPos(), .5); return; }
    /* P17 · Massimo le baja la bandera y tira el papel a la caneca */
    if (t < tGan - .05) { pon(IS, 7.25, 9.8, .4, 0); act(IS, t, ['de_pie', t]); const u = ruta(MA, t, [[tMas - .2, 5.6, 10.9], [tMas + 1.8, 7.85, 10.25]], 'caminar_seguro', 0, -2.4); const baja = U(tMas + 2.0, tMas + 2.8, t);
      if (baja < 1) { const c = cab(IS).addScaledVector(fre(IS), -.12).add(V3(0, -.12 - .5 * baja, 0)); man(IS, 'D', c.clone().addScaledVector(der(IS), .35 - .2 * baja), 1, 'agarre'); man(IS, 'I', c.clone().addScaledVector(der(IS), -.35 + .2 * baja), 1, 'agarre'); BAND.visible = true; BAND.position.copy(mh(IS, 'I')); BAND.rotation.set(0, IS.raiz.rotation.y + PI, -.2 - 1.2 * baja); ondea(BAND, t, .3); if (u >= 1) man(MA, 'I', mh(IS, 'D').clone().add(V3(0, .05, 0)), 1, 'agarre'); }
      else { BAND.visible = true; BAND.position.copy(mh(MA, 'I')); BAND.rotation.set(0, MA.raiz.rotation.y, -1.5); man(MA, 'I', junto(MA, .2, -.25, -.75), 1, 'agarre'); }
      const tir = tCan2 - .5, q = U(tir, tCan2 + .3, t); if (t > tir - 1.2) { const m0 = junto(MA, .35, .2, -.2); if (q <= 0) { man(MA, 'D', m0, 1, 'agarre'); PAPEL.visible = true; PAPEL.position.copy(mh(MA, 'D')); } else if (q < 1) { const a = m0, b = W(8.6, .75, 10.6); PAPEL.visible = true; PAPEL.position.lerpVectors(a, b, q); PAPEL.position.y += .6 * 4 * q * (1 - q); PAPEL.rotation.set(q * 9, q * 5, 0); man(MA, 'D', m0.clone().add(V3(0, .15, 0)), 1 - q, 'abierta'); } }
      P3D.mirarA(MA, t > tir - .4 ? W(8.6, .8, 10.6) : cab(IS), .8); P3D.mirarA(IS, cab(MA), .7); return; }
    /* P18 · abrazo: igual gana por medio punto */
    if (t < tResp - .05) { pon(IS, 7.3, 9.95, .9, 0); act(IS, t, ['celebrar', t - tGan]); pon(MA, 7.95, 10.3, -2.2, 0); act(MA, t, ['aplaudir', t - tGan]); P3D.mirarA(IS, cab(MA), .6); P3D.mirarA(MA, cab(IS), .6); return; }
    /* P19–P20 · el podio, la bandera que sube y el confeti */
    pon(IS, POD[0], POD[1], PI, .75); act(IS, t, [t > tDd ? 'saludar' : 'de_pie', t > tDd ? t - tDd : t]); pon(IT, POD[0] - 1.3, POD[1], PI, .5); act(IT, t, ['aplaudir', t - tResp]); MED.visible = true; MED.position.copy(junto(IS, .14, 0, -.42)); MED.rotation.set(0, IS.raiz.rotation.y, 0);
    pon(MA, POD[0] + 2.6, POD[1] - .6, PI + .4, 0); act(MA, t, ['aplaudir', t - tResp + .3]); P3D.mirarA(IS, t > tDc - .3 && t < tDd ? W(POD[0], 6, POD[1] + 2.4) : camPos(), .6); P3D.mirarA(IT, cab(IS), .4);
    for (let i = 0; i < 220; i++) { const u = ((t - tResp) * (.18 + .08 * hash(i)) + hash(i * 3)) % 1, x = POD[0] - 4 + 8 * hash(i * 5) + .4 * Math.sin(t * 2 + i), z = POD[1] - 3 + 6 * hash(i * 7); CONF.pon(x, 7 - 7 * u, z, 1, [t * 3 + i, t * 2 + i * 2, 0], ['#fcd116', '#003893', '#ce1126', '#ffffff', '#2f8a4a', '#e05a8a'][i % 6]); }
  };
  /* cruces rojas del turno */
  var XCR = [0, 1, 2, 3].map(() => { const g = new THREE.Group(); ST1.add(g); for (const s of [-1, 1]) { const m = en(g, B(.02, .52, .05), mt('#d8102e', { roughness: .4 }), 0, 0, 0); m.rotation.x = s * .62; } g.visible = false; return g; });
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pS = planoDe('S', 'med', { m: 14, z: 0 });
  PLANOS = [
    pS(0, [3, 1.6, -2], [0, 9, -10], 44, [2.5, 1.7, -3.0], [0, 9.5, -10], 44, { x: 0, z: -6, m: 12 }),
    pS(tRom - .05, [8, 3, 6], [-16, 4, 0], 46, [8, 3.2, -2], [-16, 4, -6], 46, { x: -12, z: 0, m: 16 }),
    pS(tIsa - .05, [4.6, 10.9, -4.6], [0, 10.9, -8.0], 38, [4.3, 10.9, -4.9], [0, 10.9, -8.0], 36, { x: 0, z: -8, m: 5 }),
    pS(tJ + .2, [10, 7, -5.5], [0, 8.5, -7.5], 42, [10, 2.5, -5], [0, .5, -6.5], 44, { x: 0, z: -7, m: 8 }),
    pS(tE + .2, [5.5, 1.3, -2.2], [0, -.1, -6.2], 40, [4.8, 1.0, -2.8], [.3, -.2, -6.1], 38, { x: 0, z: -6, m: 6 }),
    pS(tIta - .05, [1, 1.6, 12.8], [-3, 1.5, 9.6], 40, [.2, 1.6, 12.6], [-3, 1.5, 9.6], 38, { x: -3, z: 10, m: 5 }),
    pS(tJue - .05, [7.2, 2.3, -4.0], [12.4, 1.1, -1.0], 38, [7.2, 2.3, 3.0], [12.4, 1.1, 1.0], 38, { x: 12, z: 0, m: 6 }),
    pS(tReg - .05, [2.4, 1.6, 6.4], [4.4, 1.0, 9.0], 40, [2.7, 1.6, 6.7], [4.4, 1.1, 9.0], 40, { x: 4.5, z: 9, m: 5 }),
    pS(tTab - .05, [14.8, 1.9, -4.2], [11.6, 1.45, .5], 40, [14.8, 1.9, 2.2], [11.6, 1.45, 1.5], 40, { x: 12, z: 0, m: 6 }),
    pS(tPre - .05, [5.95, 1.55, 12.5], [6.05, 1.45, 10.0], 36, [6.0, 1.55, 12.25], [6.05, 1.45, 10.0], 34, { x: 6, z: 10, m: 4 }),
    pS(48.41, [10.9, 1.35, 2.25], [11.95, 1.15, 3.0], 30, [10.95, 1.33, 2.4], [11.95, 1.15, 3.0], 28, { x: 12, z: 3, m: 3 }),
    pS(tO[3] - .05, [2, 4.0, 6], [2, 6.6, 15], 40, [2, 4.2, 7], [2, 6.6, 15], 38, { x: 2, z: 12, m: 8 }),
    pS(tS1 - .05, [3, .3, 4], [0, 3, -10], 44, [2, .35, 2], [0, 3.2, -10], 44, { x: 0, z: -4, m: 12 }),
    pS(tS2 - .05, [13.4, 1.6, 4.4], [11.9, 1.45, 3.0], 36, [13.3, 1.6, 4.2], [11.9, 1.45, 3.0], 34, { x: 12, z: 3, m: 3 }),
    pS(72.04, [-1.2, 1.6, 12.0], [-1.2, 1.55, 10.4], 32, [-1.2, 1.6, 11.85], [-1.2, 1.55, 10.4], 30, { x: -1.2, z: 10.4, m: 3 }),
    pS(77.5, [.2, 1.6, 12.0], [.2, 1.55, 10.4], 32, [.2, 1.6, 11.85], [.2, 1.55, 10.4], 30, { x: .2, z: 10.4, m: 3 }),
    pS(tS3 - .05, [-6, 2.5, 4], [-17, 4.5, -2], 42, [-6, 2.6, -1], [-17, 4.5, -6], 42, { x: -14, z: 0, m: 14 }),
    pS(tTab2 - .05, [8.85, 1.4, 0], [11.75, 1.05, 0], 40, [9.05, 1.38, 0], [11.75, 1.05, 0], 40, { x: 11.5, z: 0, m: 4 }),
    pS(tMej - .05, [-.5, 1.6, 12.6], [-.5, 1.5, 10.5], 38, [-.5, 1.6, 12.3], [-.5, 1.5, 10.5], 36, { x: -.5, z: 10.5, m: 4 }),
    pS(tVe - .05, [3, 3.5, 8], [2, 6.6, 15], 36, [2.8, 3.6, 8.6], [2, 6.6, 15], 34, { x: 2, z: 12, m: 8 }),
    pS(104.0, [5.0, 1.6, 12.4], [5.0, 1.4, 9.6], 40, [4.6, 1.55, 12.1], [5.0, 1.4, 9.6], 40, { x: 5, z: 9.6, m: 4 }),
    pS(tMas - .05, [6.3, 1.65, 13.0], [7.7, 1.2, 10.2], 40, [6.5, 1.65, 12.8], [7.8, 1.2, 10.2], 40, { x: 7.5, z: 10, m: 4 }),
    pS(tGan - .05, [7.0, 1.6, 8.0], [7.6, 1.45, 10.15], 34, [7.1, 1.6, 8.2], [7.6, 1.45, 10.15], 32, { x: 7.6, z: 10, m: 3 }),
    pS(tResp - .05, [-6.5, 2.0, 7.9], [-6.5, 1.9, 11.8], 42, [-6.5, 2.1, 8.4], [-6.5, 2.0, 11.8], 42, { x: -6.5, z: 11.5, m: 6 }),
    pS(tDc - .05, [-6.0, 2.0, 7.2], [-6.5, 5.0, 13.9], 42, [-6.1, 2.1, 7.5], [-6.5, 6.0, 13.9], 42, { x: -6.5, z: 12.5, m: 6 }),
    pS(tDd - .05, [-6.3, 2.45, 9.4], [-6.5, 2.3, 11.5], 32, [-6.35, 2.45, 9.6], [-6.5, 2.3, 11.5], 30, { x: -6.5, z: 11.5, m: 3 }),
    pS(tOut - .05, [0, 3, 4], [-6.5, 2.5, 11.5], 44, [4, 9, -2], [-4, 2, 12], 50, { x: -3, z: 6, m: 16 })];
  /* portada: Isaac baila con la bandera mientras la pantalla brilla con el 10 */
  fotoPortada = P.foto(() => { const tt = 106.2; dibujar(tt); dibujar(tt); P.cam.position.set(4.6, 1.6, 12.2); P.cam.lookAt(5.0, 1.55, 9.6); P.cam.fov = P.fovAncho(42); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

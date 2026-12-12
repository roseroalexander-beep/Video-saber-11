  /* ---------------------------- reparto (Amaury viste como el biólogo de la ilustración del Reto 10) ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    am: { cuerpo: 'h', piel: 'oscura', pelo: 'negro', peinado: 'rizado', barba: 'sombra', semilla: 11, ropa: VS.biologaSelva },
    da: { cuerpo: 'm', piel: 'morena', pelo: 'negro', peinado: 'trenza', semilla: 6, ropa: { sup: { tipo: 'chaqueta', color: '#e8741a', interior: { color: '#f4efe4' } }, inf: { tipo: 'pantalon', color: '#33404a' }, pies: { tipo: 'botas', color: '#20402e', caucho: true } } } }, P), { am: AM, da: DA } = R; ACT.push(AM, DA);
  AM.gestos = [[-2, 33.4, 'concentracion'], [33.4, 39.8, 'preocupacion'], [39.8, 75.7, 'concentracion'], [75.7, 79.6, 'alegria'], [79.6, 97.2, 'concentracion'], [97.2, 99.6, 'concentracion'], [99.6, 102.6, 'sorpresa'], [102.6, 103.9, 'neutro'], [103.9, 999, 'alegria']];
  DA.gestos = [[-2, 39.8, 'concentracion'], [39.8, 47.2, 'sorpresa'], [47.2, 86.5, 'alegria'], [86.5, 89.5, 'concentracion'], [89.5, 97.2, 'alegria'], [97.2, 99.6, 'concentracion'], [99.6, 103.9, 'sorpresa'], [103.9, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; };
  const MA = [-.42, .64], MD = [.5, .64], BXE = [1.12, 1.62];
  const camPos = () => P.cam.position.clone();
  const tw = (r, x, y, z, ry = 0) => { r.position.set(x, y, z); r.rotation.set(0, ry, 0, 'YXZ'); r.salto(0); r.vota(0); };
  const escondeR = r => { r.position.y = -60; };
  /* andar sin pasos negativos antes de arrancar; andaHasta llega exactamente a t1 */
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), 0); act(p, t, ['de_pie', t]); return 0; } return camina(p, t, t0, a, b, clip, rit); };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar') => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)));
  /* brinco de rana de a a b (V3), u de 0 a 1, altura hh: nariz arriba al despegar y abajo al caer */
  const brinco = (r, a, b, u, hh = .2) => { u = cl(u); r.position.lerpVectors(a, b, u); r.position.y += hh * 4 * u * (1 - u); const vuela = u > 0 && u < 1; r.rotation.set(vuela ? -.45 * Math.cos(PI * u) : 0, Math.atan2(b.x - a.x, b.z - a.z), 0, 'YXZ'); r.salto(!vuela ? 0 : u < .15 ? u / .15 : u < .7 ? 1 : (1 - u) / .3); r.vota(0); };
  /* rana sentada en la gorra de Amaury */
  const enGorra = (r, p, k = 0) => { r.position.copy(cab(p, 0, .235, 0)).addScaledVector(fre(p), .03); r.rotation.set(0, p.raiz.rotation.y + .25, 0, 'YXZ'); r.salto(0); r.vota(k); };
  const llevaCaja = (p, f = .36, y = -.66) => { const q = junto(p, f, 0, y); caja(q.x, q.y - .06, q.z, p.raiz.rotation.y); man(p, 'D', junto(p, f - .02, .13, y + .02), 1, 'agarre'); man(p, 'I', junto(p, f - .02, -.13, y + .02), 1, 'agarre'); return q; };
  const planilla = (p, o, k = 1) => { const q = junto(p, .32, -.04, -.42); man(p, 'I', q, k, 'agarre'); man(p, 'D', junto(p, .3, .12, -.48), k * .8, 'relajada'); o.visible = true; o.position.copy(mh(p, 'I')).addScaledVector(fre(p), .05).add(V3(0, .04, 0)); o.rotation.set(-1.0, p.raiz.rotation.y, 0, 'YXZ'); };
  const radioOido = p => { const a = mh(p, 'D'), b = mh(p, 'I'), l = a.y >= b.y ? 'D' : 'I'; enM(RAD, p, l, { f: .0, y: -.06 }); RAD.rotation.set(0, p.raiz.rotation.y + PI, 0); };
  const radioMano = (p, l = 'D') => { enM(RAD, p, l, { f: .02, y: -.05 }); RAD.rotation.set(0, p.raiz.rotation.y + PI, 0); };
  /* salto de la rana que se escapa: 8 brincos de la caja hacia el charco */
  const HE0 = V3(BXE[0], .006, BXE[1]), HE1 = V3(-1.55, .006, 3.0), HT = [...Array(8)].map((_, k) => 41.2 + k * .82), hPt = k => HE0.clone().lerp(HE1, k / 8);
  const RCHs = [.35, .7, 1.05, 1.4, 1.75, 2.1, 2.45, 2.8, 3.7, 5.3].map((a, i) => { const x = CHX + CRX * 1.06 * Math.cos(a), z = CHZ + CRZ * 1.06 * Math.sin(a); return [x, .014, z, Math.atan2(CHX - x, CHZ - z) + .3 * Math.sin(i * 5)]; });
  const TB = [[.62, -.05], [.84, -.25], [.4, -.25]];
  /* ---------- la vida de la selva en cada cuadro: lluvia, goteras, ondas, niebla, ranas y cajas ---------- */
  const wrap = (v, c, L) => c - L / 2 + ((((v - (c - L / 2)) % L) + L) % L);
  const vida = t => {
    AG.VT.value = t; AGU.u.t.value = t; CIN.rotation.set(.25 * Math.sin(t * 2.3), 0, .35 * Math.sin(t * 1.7) + .1 * Math.sin(t * 5.1));
    const c = P.cam.position, fuerte = t > 67.5 && t < 79.6 ? 1 : 0, n = 300 + 160 * fuerte;
    for (let i = 0; i < n; i++) { const x = wrap(hash(i) * 97, c.x, 20), z = wrap(hash(i * 3 + 1) * 89, c.z, 20), y = 11.7 - ((t * 9 + hash(i * 5 + 2) * 12) % 12); if (y < 0 || (Math.abs(x) < 2.3 && z > -1.95 && z < 2.05 && y < 2.65)) continue; if (Math.hypot(x - c.x, y - c.y, z - c.z) < .8) continue; LLU.pon(x, y, z, 1, [.06, 0, .03]); }
    for (let i = 0; i < 18; i++) { const u = (t * (1.5 + .4 * hash(i * 13)) + hash(i * 7)) % 1; LLU.pon(-2.15 + i * .253 + .04 * Math.sin(i * 3), 2.2 - 2.2 * u * u, 1.98, [1, .3, 1]); }
    for (let i = 0; i < 40; i++) { const p = .8 + .5 * hash(i * 3), w = t + hash(i * 7) * p, k = Math.floor(w / p), u = (w % p) / p, a = hash(i * 31 + k * 7) * 2 * PI, r = Math.sqrt(hash(i * 17 + k * 3)) * .92; ONDA.pon(CHX + CRX * r * Math.cos(a), -.032, CHZ + CRZ * r * Math.sin(a), .015 + .2 * u); }
    for (let i = 0; i < 16; i++) { const a = i * .39 + t * .008, r = 9 + 6 * hash(i), y = 1.0 + 3 * hash(i * 3); NIE.pon(r * Math.cos(a), y, r * Math.sin(a) - 1, 2.4 + 1.6 * hash(i * 5)); }
    SIT.forEach(([x, y, z, s, ry], i) => { const ph = (t * .2 + hash(i * 19)) % 1, hp = ph < .07 ? Math.sin(ph / .07 * PI) * .05 : 0; RAN.pon(x, y + hp, z, s, [0, ry, 0]); });
    RCH.forEach((r, i) => { const [x, y, z, ry] = RCHs[i]; tw(r, x, y, z, ry); r.respira(t * (1 + .1 * i) + i, 6); });
    TB.forEach(([x, z], i) => { caja(x, .81, z, .1 * i, !(i === 0 && t > 61.82 && t < 67.48)); tw(RBX[i], x, .816, z, 1.2 * i); RBX[i].respira(t + i * 1.3); });
    PILA.forEach(([x, y, z], i) => caja(x, y, z, 0, i % 3 !== 1));
    if (t > tPid) torre(PAL1[0], PAL1[1], 20, U(tPid, tPid + 1.75, t));
    if (t > 7.0) caja(BXE[0], 0, BXE[1], -.5, false);
    RAD.visible = true; RAD.position.set(t < 79.6 ? -.86 : .05, .81, t < 79.6 ? -.05 : .1); RAD.rotation.set(0, .3, 0);
    CAL.visible = true; CAL.position.set(.3, .815, .2); CAL.rotation.set(0, .4, 0);
    escondeR(RGR); escondeR(RPE);
    if (t < 99.6) { tw(R238, -.52, .837, .18, PI / 2); R238.respira(t, 7); }
    /* la rana que se escapa */
    if (t < 7.0) escondeR(RES); else if (t < HT[0]) { tw(RES, BXE[0], .007, BXE[1], -.9); RES.respira(t + 2); } else if (t < HT[7] + .5) { const k = Math.min(7, Math.floor((t - HT[0]) / .82)), u = (t - HT[k]) / .44; brinco(RES, hPt(k), hPt(k + 1), u, k === 0 ? .26 : .17); if (u >= 1) RES.respira(t); } else escondeR(RES);
  };
  /* ---------------------------- el campamento (S) ---------------------------- */
  ESCENA.S = t => { [AM, DA].forEach(fuera); vida(t);
    /* P1 · Daira llega bajo la lluvia con la caja de la rana */
    if (t < 7.72) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); man(AM, 'D', W(-.36, .85, .2), 1, 'agarre'); man(AM, 'I', W(-.66, .86, .22), .7, 'relajada'); P3D.mirarA(AM, R238.position, .8);
      const u = andaHasta(DA, t, 2.5, 7.0, [-.9, 6.6], [.95, 2.08], 'cargar_caminar'); if (u < 1) { const q = llevaCaja(DA); tw(RES, q.x, q.y - .055, q.z, DA.raiz.rotation.y); RES.respira(t); } else { act(DA, t, ['dejar', .3 + Math.min(.9, t - 7.0)]); man(DA, 'D', W(BXE[0] + .1, .14, BXE[1]), U(7.0, 7.4, t) * .8, 'agarre'); man(DA, 'I', W(BXE[0] - .1, .14, BXE[1]), U(7.0, 7.4, t) * .8, 'agarre'); } return; }
    /* P2 · la selva bajo la lluvia; Daira entra al toldo */
    if (t < 10.99) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); man(AM, 'D', W(-.36, .85, .2), 1, 'agarre'); P3D.mirarA(AM, R238.position, .8); const u = andaHasta(DA, t, 8.0, 9.4, [.95, 2.08], MD, 'caminar'); if (u >= 1) { pon(DA, MD[0], MD[1], lp(Math.atan2(MD[0] - .95, MD[1] - 2.08), PI, U(9.4, 10.0, t)), 0); act(DA, t, ['de_pie', t]); } return; }
    /* P3–P4 · Amaury y la rana 238 sobre la regla */
    if (t < 15.55) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t * .7]); man(AM, 'D', W(-.37, .846, .19), 1, 'agarre'); P3D.mirarA(AM, R238.position, .9);
      pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); planilla(DA, NOT); LAP.visible = true; LAP.position.copy(mh(DA, 'D')); LAP.rotation.set(.4, 0, .5); P3D.mirarA(DA, NOT.position, .7); return; }
    /* P5 · la mesa: Amaury anota, Daira ordena las cajas */
    if (t < 18.62) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); const e = W(-.2 + .03 * Math.sin(t * 9), .83, .2 + .02 * Math.cos(t * 7)); man(AM, 'D', e, 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(AM, 'D')); LAP.rotation.set(.5, 0, .4); P3D.mirarA(AM, W(-.18, .82, .2), .9);
      pon(DA, .62, .66, PI, 0); act(DA, t, [t % 2.4 < 1.2 ? 'recoger' : 'dejar', (t % 1.2) + .2]); P3D.mirarA(DA, W(.62, .85, -.05), .8); return; }
    /* P6 · Amaury prueba la radio */
    if (t < 21.83) { pon(AM, MA[0], MA[1], PI - .15, 0); act(AM, t, ['telefono', t - 18.62]); radioOido(AM); pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); planilla(DA, NOT); P3D.mirarA(DA, cab(AM), .5); return; }
    /* P7 · macro: la rana gigante y la pequeña sobre la hoja */
    if (t < 24.43) { tw(RGR, -1.035, .02, 1.625, -2.0); RGR.respira(t, 6); tw(RPE, -.93, .022, 1.51, -2.6 + .2 * U(22.6, 23.2, t)); RPE.respira(t * 1.3, 9); return; }
    /* P8 · Daira mide una rana grande con el calibrador */
    if (t < 28.74) { tw(RGR, .26, .837, .2, -PI / 2); RGR.respira(t, 6); pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t * .5]); const q = W(.2 + .05 * U(25.2, 26.6, t), .845, .19); man(DA, 'D', q, 1, 'agarre'); man(DA, 'I', W(.33, .85, .26), .8, 'relajada'); CAL.position.copy(mh(DA, 'D')).add(V3(-.07, -.02, -.02)); CAL.rotation.set(0, 0, 0); P3D.mirarA(DA, RGR.position, .95);
      pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); man(AM, 'D', W(-.2 + .03 * Math.sin(t * 9), .83, .2), 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(AM, 'D')); LAP.rotation.set(.5, 0, .4); P3D.mirarA(AM, W(-.18, .82, .2), .9); return; }
    /* P9 · el charco lleno de ranas */
    if (t < 33.42) return;
    /* P10 · Amaury mira la lluvia con la radio en la mano */
    if (t < 39.84) { pon(AM, MA[0], MA[1], PI - .2, 0); act(AM, t, ['de_pie', t - 33.4]); radioMano(AM, 'D'); P3D.mirarA(AM, W(1.4 + .3 * Math.sin(t * .4), 1.72, -.6), .85); pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); planilla(DA, NOT); return; }
    /* P11 · la rana se escapa y Daira la persigue (congelada en la pausa) */
    if (t < 49.28) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); P3D.mirarA(AM, RES.position, .6);
      if (t < 41.6) { pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); planilla(DA, NOT); P3D.mirarA(DA, RES.position, U(40.6, 41.3, t)); }
      else if (t < 44.6) { pon(DA, MD[0], MD[1], lp(PI, 2 * PI - .57, U(41.6, 42.4, t)), 0); act(DA, t, [t < 43 ? 'de_pie' : 'mirar_alrededor', t - 41.6]); P3D.mirarA(DA, RES.position, .9); }
      else { const u = andaHasta(DA, t, 44.6, 46.3, MD, [-.73, 2.56], 'caminar'); if (u >= 1) { pon(DA, -.73, 2.56, lp(-.57, -1.07, U(46.3, 46.7, t)), 0); act(DA, t, ['agachado', 1.1 * U(46.3, 47.1, t)]); man(DA, 'D', RES.position.clone().add(V3(.06, .05, -.02)), U(46.5, 47.1, t) * .9, 'abierta'); man(DA, 'I', RES.position.clone().add(V3(-.06, .06, .04)), U(46.6, 47.1, t) * .8, 'abierta'); } P3D.mirarA(DA, RES.position, .9); }
      return; }
    /* P13 · Daira vuelve con la rana en las manos; Amaury anota */
    if (t < 55.98) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); man(AM, 'D', W(-.2 + .03 * Math.sin(t * 9), .83, .2 + .02 * Math.cos(t * 7)), 1, 'agarre'); LAP.visible = true; LAP.position.copy(mh(AM, 'D')); LAP.rotation.set(.5, 0, .4); P3D.mirarA(AM, t > 52 ? cab(DA) : W(-.18, .82, .2), .8);
      const u = andaHasta(DA, t, 49.6, 51.6, [-.73, 2.56], [.55, .74], 'caminar'); if (u < 1) { const q = junto(DA, .3, 0, -.6); man(DA, 'D', q.clone().addScaledVector(der(DA), .05), 1, 'agarre'); man(DA, 'I', q.clone().addScaledVector(der(DA), -.05), 1, 'agarre'); tw(RES, q.x, q.y + .01, q.z, DA.raiz.rotation.y); RES.respira(t); }
      else { pon(DA, .55, .74, PI + .1, 0); const tc = t - 51.6; act(DA, t, [tc < 1.6 ? 'dejar' : 'reir', Math.max(0, tc < 1.6 ? tc : tc - 1.6)]); if (tc < 1.0) { tw(RES, ...(() => { const q = mh(DA, 'D'); return [q.x, q.y - .02, q.z]; })(), PI); } else tw(RES, .64, .817, -.02, 2.5); RES.respira(t); P3D.mirarA(DA, t > 53.5 ? cab(AM) : W(.62, .85, -.05), .8); }
      return; }
    /* P14 · Daira devuelve una rana pequeña al charco */
    if (t < 61.82) { pon(DA, -1.05, 2.15, -1.45, 0); act(DA, t, ['agachado', 1.1]); const sale = 58.6; if (t < sale) { man(DA, 'D', W(-1.5, .28, 2.18), .85, 'abierta'); const q = mh(DA, 'D'); tw(RPE, q.x, q.y + .015, q.z, -1.45); RPE.respira(t * 1.2, 9); } else { const a = W(-1.5, .28, 2.18), b = W(-1.86, -.03, 2.24); brinco(RPE, a, b, (t - sale) / .5, .12); if (t > sale + .5) { RPE.position.x -= .05 * (t - sale - .5); RPE.position.y = -.045; } man(DA, 'D', W(-1.48, .3, 2.18), .6, 'abierta'); }
      P3D.mirarA(DA, RPE.position, .9); pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); return; }
    /* P15 · Amaury revisa las ranas dentro de las cajas */
    if (t < 67.48) { pon(AM, .6, .68, PI, 0); act(AM, t, ['de_pie', t * .6]); const k = U(62.4, 63.2, t) * (1 - U(66.4, 67.2, t)), lid = W(.62 + .08 * k, .81 + .128 + .18 * k, -.05); man(AM, 'D', lid.clone().add(V3(.04, .02, .05)), 1, 'agarre'); man(AM, 'I', W(.52, .87, .06), .8, 'relajada'); CT.pon(lid.x, lid.y, lid.z, 1, [-.6 * k, .1, 0]); P3D.mirarA(AM, W(.62, .84, -.05), .95);
      andaHasta(DA, t, 62.2, 64.4, [-1.0, 2.2], [-.05, 1.25], 'caminar'); return; }
    /* P16 · Amaury lee la libreta; arrecia la lluvia; toma la radio */
    if (t < 75.68) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); if (t < 73.6) { planilla(AM, NOT); P3D.mirarA(AM, NOT.position, .9); } else { man(AM, 'D', junto(AM, .3, .14, -.35), U(73.6, 74.3, t), 'agarre'); radioMano(AM, 'D'); P3D.mirarA(AM, W(-1.4, 1.62, -1.6), .7); }
      pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['esperar_joven', t]); return; }
    /* P17 · TURNO: Amaury pide por radio y aparecen las cajas en la estiba */
    if (t < 79.6) { pon(AM, .72, 1.45, 1.3, 0); act(AM, t, ['telefono', t - 75.7]); radioOido(AM); P3D.mirarA(AM, W(PAL1[0], .5, PAL1[1]), .75);
      pon(DA, 2.6, .2, -1.02, 0); act(DA, t, [t < 78.8 ? 'de_pie' : 'aplaudir', t < 78.8 ? t : t - 78.8]); P3D.mirarA(DA, W(PAL1[0], .45, PAL1[1]), .8);
      EP(2, '20 cajas', PAL1[0], .82, PAL1[1] + .1, ROJ, U(77.4, 77.8, t), .3); return; }
    /* P18 · el charco: las pequeñas y las del centro se quedan */
    if (t < 86.45) return;
    /* P19 · la cuenta de Daira en su libreta */
    if (t < SLO[0]) { pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); planilla(DA, NOT); LAP.visible = true; LAP.position.copy(mh(DA, 'D')); LAP.rotation.set(.4, 0, .5); P3D.mirarA(DA, t < 88.7 ? NOT.position : W(.05, .9, .1), .9);
      pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); P3D.mirarA(AM, W(-.2, .82, .2), .8); return; }
    /* P20 · cámara lenta: Daira agarra la radio para pedir de más */
    if (t < 91.49) { const k = U(89.55, 90.15, t); pon(DA, MD[0] - .05, MD[1], PI - .25, 0); act(DA, t, ['recoger', .6 + 1.1 * k]); const a = W(.05, .86, .1), b = junto(DA, .3, .1, -.3); man(DA, 'D', a.clone().lerp(b, U(89.75, 90.2, t)), 1, 'agarre'); RAD.position.copy(mh(DA, 'D')).add(V3(0, -.06, 0)); RAD.rotation.set(0, PI - .25, 0); P3D.mirarA(DA, RAD.position, .8);
      pon(AM, MA[0], MA[1], PI + .3 * U(89.7, 90.2, t), 0); act(AM, t, ['de_pie', t]); man(AM, 'I', junto(AM, .45, .2, -.2), U(89.8, 90.2, t) * .9, 'abierta'); P3D.mirarA(AM, cab(DA), .9); return; }
    /* P21 · la rana pequeña dentro de la caja mira su charco */
    if (t < 97.13) { const bx = [-1.0, 1.85]; caja(bx[0], 0, bx[1], -1.26, false); const bu = t > 94.8 && t < 95.4 ? Math.sin((t - 94.8) / .6 * PI) : 0; tw(RPE, bx[0] - .03 * bu * 1.0, .006 + .03 * bu, bx[1] + .012 * bu, -1.26); RPE.salto(bu * .6); RPE.respira(t * 1.4, 9);
      pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); return; }
    /* P22 · discuten; la rana 238 salta a la gorra de Amaury y vota */
    if (t < 102.6) { pon(AM, MA[0], MA[1], PI - .5, 0); act(AM, t, [t < tSal ? 'explicar_manos' : 'de_pie', t < tSal ? t - 97.1 : 1.0]); pon(DA, MD[0], MD[1], PI + .5, 0); act(DA, t, [t < tSal + .3 ? 'hablar_gestos' : 'de_pie', t < tSal + .3 ? t - 97.1 : 1.2]); P3D.mirarA(DA, t < tSal + .2 ? cab(AM) : R238.position, .8); P3D.mirarA(AM, t < tSal ? cab(DA) : cab(DA).add(V3(0, .3, 0)), .7);
      const a = V3(-.52, .837, .18), b = cab(AM, 0, .235, 0).addScaledVector(fre(AM), .03); if (t < tSal) { tw(R238, a.x, a.y, a.z, PI / 2 + .4 * U(98.2, 99.2, t)); R238.respira(t); } else if (t < tSal + .95) brinco(R238, a, b, (t - tSal) / .95, .38); else enGorra(R238, AM, U(101.8, 102.3, t)); return; }
    /* P23 · silencio: Amaury, quieto, mira hacia arriba y luego a la cámara */
    if (t < tResp - .06) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', 1.0]); P3D.mirarA(AM, t < 103.15 ? cab(AM).add(V3(0, .8, -.25)) : camPos(), .95); enGorra(R238, AM, 1); pon(DA, MD[0], MD[1], PI + .5, 0); act(DA, t, ['de_pie', 1.2]); return; }
    /* P24 · Daira se ríe con todo el cuerpo */
    if (t < tDb - .06) { pon(DA, MD[0], MD[1], PI + .3, 0); act(DA, t, ['reir_fuerte', t - 103.8]); pon(AM, MA[0], MA[1], PI - .2, 0); act(AM, t, ['de_pie', t]); enGorra(R238, AM, 1 - U(104.6, 105.2, t)); P3D.mirarA(AM, cab(DA), .6); return; }
    /* P25 · Daira devuelve otra rana pequeña al charco */
    if (t < tDc - .06) { pon(DA, -.98, 2.0, -1.5, 0); act(DA, t, ['agachado', 1.1]); const bx = [-1.4, 2.0]; caja(bx[0], 0, bx[1], -1.5, false); const s0 = 107.9; if (t < s0) { tw(RPE, bx[0], .006, bx[1], -1.5); RPE.respira(t, 9); } else { const a = V3(bx[0], .006, bx[1]), b = V3(-1.78, -.045, 2.06); brinco(RPE, a, b, (t - s0) / .55, .2); if (t > s0 + .55) { RPE.position.x -= .06 * (t - s0 - .55); RPE.position.y = -.048; } }
      man(DA, 'D', W(-1.36, .2, 2.06), .7, 'abierta'); P3D.mirarA(DA, RPE.position, .9); pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['de_pie', t]); enGorra(R238, AM); return; }
    /* P26 · Amaury confirma por radio, con la rana en la gorra */
    if (t < tDd - .06) { pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['telefono', t - 110.9]); radioOido(AM); enGorra(R238, AM); pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['de_pie', t]); P3D.mirarA(DA, cab(AM), .6); return; }
    /* P27 · el charco */
    if (t < tOut - .06) { escondeR(R238); return; }
    /* P28–P29 · se despiden; la grúa sube entre la lluvia */
    pon(AM, MA[0], MA[1], PI, 0); act(AM, t, ['saludar', t - tOut + .4]); enGorra(R238, AM, .6 + .4 * Math.sin(t * 3)); pon(DA, MD[0], MD[1], PI, 0); act(DA, t, ['saludar', t - tOut]);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pS = planoDe('S', 'sel', { m: 10, z: 1 }), pL = planoDe('S', 'lon', { m: 5, z: .4 }), pM = planoDe('S', 'mac', { m: 1.6, near: .02 }), pT = planoDe('S', 'tur', { m: 6, z: 1 });
  PLANOS = [
    pS(0, [1.9, 1.3, 7.0], [-.4, 1.2, 5.0], 42, [2.1, 1.35, 3.9], [.6, 1.15, 2.3], 42, { x: .2, z: 3.5, m: 7 }),
    pS(7.72, [-5.0, 13, 15], [-.5, 2.0, 0], 50, [-3.2, 3.4, 8.2], [-.4, 1.2, .2], 46, { x: -1, z: 1.5, m: 16 }),
    pL(10.99, [-.2, 1.42, -1.3], [-.45, 1.3, .55], 40, [-.26, 1.42, -1.1], [-.45, 1.3, .55], 38, { x: -.42, z: .4 }),
    pM(13.0, [-.64, .9, -.02], [-.56, .855, .18], 30, [-.65, .89, .01], [-.56, .855, .18], 27, { x: -.52, z: .18 }),
    pL(15.55, [1.6, 2.5, -1.6], [0, .85, .25], 46, [1.1, 2.4, -1.8], [0, .85, .25], 46, { x: 0, z: .3 }),
    pL(18.62, [-.15, 1.58, -.6], [-.42, 1.45, .64], 34, [-.2, 1.56, -.45], [-.42, 1.45, .64], 32, { x: -.42, z: .6 }),
    pM(21.83, [-.72, .14, 1.88], [-.99, .035, 1.58], 32, [-.76, .13, 1.84], [-.99, .035, 1.58], 28, { x: -1, z: 1.6 }),
    pL(24.43, [1.2, 1.5, -.72], [.7, 1.15, .55], 40, [1.14, 1.48, -.62], [.68, 1.15, .55], 38, { x: .4, z: .4 }),
    pS(28.74, [-1.1, .55, 4.95], [-3.0, .03, 2.3], 46, [-1.6, .5, 5.05], [-3.0, .03, 2.3], 46, { x: -3, z: 2.6, m: 6 }),
    pL(33.42, [-.05, 1.55, -.55], [-.42, 1.55, .64], 32, [-.1, 1.55, -.42], [-.42, 1.55, .64], 30, { x: -.42, z: .6 }),
    pM(39.84, [1.95, .36, 1.15], [1.12, .1, 1.62], 40, [1.85, .4, 1.3], [.5, .12, 2.05], 42, { x: 1, z: 1.7, m: 3, near: .05 }),
    pS(43.4, [.7, 1.05, 4.2], [-.3, .78, 2.3], 48, [.3, 1.05, 4.3], [-.6, .78, 2.5], 48, { x: -.3, z: 2.4, m: 5 }),
    pM(45.8, [-.35, .32, 3.55], [-1.0, .1, 2.75], 42, [-.75, .3, 3.65], [-1.35, .1, 2.9], 40, { x: -1, z: 2.8, m: 2.5, near: .05 }),
    pL(49.28, [.1, 1.55, -1.5], [0, 1.05, .9], 46, [-.1, 1.5, -1.3], [0, 1.05, .9], 44, { x: 0, z: 1 }),
    pS(55.98, [.05, 1.25, 3.9], [-1.35, .75, 2.15], 44, [-.08, 1.22, 3.8], [-1.38, .75, 2.15], 42, { x: -1.4, z: 2.2, m: 4 }),
    pL(61.82, [1.2, 1.15, -.75], [.62, 1.25, .3], 42, [1.1, 1.15, -.82], [.62, 1.25, .3], 40, { x: .62, z: .2 }),
    pL(67.48, [-.22, 1.3, -.4], [-.42, 1.45, .64], 34, [-.26, 1.3, -.28], [-.42, 1.45, .64], 32, { x: -.42, z: .6 }),
    pL(73.6, [-.1, 1.6, -.5], [-.42, 1.56, .64], 34, [-.14, 1.6, -.4], [-.42, 1.56, .64], 32, { x: -.42, z: .6 }),
    pT(75.68, [3.0, 1.55, 3.4], [1.3, .85, .9], 44, [3.3, 1.6, 3.2], [1.4, .85, .9], 44, { x: 1.4, z: 1.1 }),
    pS(79.6, [-4.9, .95, 4.7], [-3.0, .03, 2.4], 44, [-1.4, .95, 4.9], [-3.0, .03, 2.4], 44, { x: -3, z: 2.6, m: 6 }),
    pL(86.45, [.75, 1.55, -.4], [.5, 1.42, .64], 32, [.72, 1.55, -.3], [.5, 1.42, .64], 30, { x: .5, z: .6 }),
    pL(SLO[0], [.2, 1.45, -.95], [.15, 1.2, .65], 40, [.16, 1.45, -.85], [.15, 1.2, .65], 38, { x: 0, z: .6 }),
    pM(91.49, [-.55, .38, 1.55], [-1.1, .05, 1.92], 40, [-.6, .36, 1.6], [-1.12, .05, 1.92], 38, { x: -1.2, z: 1.9, m: 3, near: .03 }),
    pL(97.13, [-.1, 1.62, -1.25], [-.05, 1.45, .64], 40, [-.12, 1.62, -1.12], [-.08, 1.47, .64], 40, { x: 0, z: .6 }),
    pL(102.6, [-.33, 1.6, -.42], [-.42, 1.64, .64], 40, [-.34, 1.6, -.34], [-.42, 1.64, .64], 38, { x: -.42, z: .6 }),
    pL(tResp - .06, [.95, 1.45, -1.15], [.25, 1.25, .64], 42, [.9, 1.45, -1.05], [.25, 1.25, .64], 40, { x: .2, z: .6 }),
    pS(tDb - .06, [-3.4, .75, 3.7], [-1.45, .3, 2.05], 40, [-3.2, .72, 3.6], [-1.45, .3, 2.05], 38, { x: -1.6, z: 2.3, m: 4 }),
    pL(tDc - .06, [-.15, 1.5, -.38], [-.42, 1.56, .64], 38, [-.2, 1.5, -.26], [-.42, 1.56, .64], 36, { x: -.42, z: .6 }),
    pS(tDd - .06, [-1.3, 1.5, 5.4], [-3.0, .1, 2.4], 42, [-2.3, 1.2, 5.1], [-3.0, .1, 2.4], 42, { x: -3, z: 2.6, m: 6 }),
    pL(tOut - .06, [.04, 1.5, -1.9], [.04, 1.3, .64], 44, [.04, 1.55, -1.6], [.04, 1.3, .64], 44, { x: 0, z: .6 }),
    pS(127.4, [.04, 1.6, -2.2], [0, 1.3, .8], 46, [1.5, 15, -12], [-1, 1, 6], 54, { x: 0, z: 0, m: 20 })];
  /* portada: la rana 238 sentada en la gorra de Amaury */
  fotoPortada = P.foto(() => { dibujar(101.4); dibujar(101.4); P.cam.position.set(-.27, 1.66, -.62); P.cam.lookAt(-.42, 1.7, .64); P.cam.fov = P.fovAncho(36); P.cam.updateProjectionMatrix(); return 101.4; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

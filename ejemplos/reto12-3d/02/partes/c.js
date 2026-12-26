  /* ---------------------------- reparto (Nobsa, oficio de fundición, siglo XXI) ---------------------------- */
  const R = await P3D.reparto({
    te: { cuerpo: 'h', piel: 'triguena', pelo: '#cfcac2', peinado: 'corto', barba: 'pelo', arrugas: .78, semilla: 221, ropa: { sup: { tipo: 'camisa', color: '#1aa5a0', cuello: 'camisa', manga: 'remangada' }, inf: { tipo: 'pantalon', color: '#4a4e58' }, pies: { tipo: 'botas', color: '#3a2a1a' }, extra: { delantal: '#7a4a28' }, cabeza: { tipo: 'gorra', color: '#c8102e' } } },
    ys: { cuerpo: 'h', piel: 'morena', pelo: 'negro', peinado: 'corto', semilla: 224, ropa: { sup: { tipo: 'camiseta', color: '#f2b233', manga: 'corta' }, inf: { tipo: 'jean', color: '#3f6391' }, pies: { tipo: 'botas', color: '#4a3020' }, extra: { delantal: '#8a5a32' } } },
    ni: { cuerpo: 'm', piel: 'media', pelo: 'castano', peinado: 'trenza', semilla: 227, ropa: { sup: { tipo: 'blusa', color: '#f6f6f2', manga: 'corta', cuello: 'redondo', ribete: '#2f6fb0' }, inf: { tipo: 'falda', color: '#2f4a8a', largo: .5, vuelo: .1 }, pies: { tipo: 'zapato', color: '#1e1e24' } } },
    no: { cuerpo: 'h', piel: 'triguena', pelo: 'negro', peinado: 'corto', semilla: 230, ropa: { sup: { tipo: 'camisa', color: '#f6f6f2', cuello: 'camisa', manga: 'corta', dentro: true }, inf: { tipo: 'pantalon', color: '#2f4a8a' }, pies: { tipo: 'zapato', color: '#1e1e24' } } } }, P), { te: TE, ys: YS, ni: NI, no: NO } = R; ACT.push(TE, YS, NI, NO); NI._e0 = .7; NO._e0 = .74;
  TE.gestos = [[-2, tPre, 'concentracion'], [tPre, tS1, 'preocupacion'], [tS1, tSol - .2, 'concentracion'], [tSol - .2, tS2, 'preocupacion'], [tS2, tYa, 'concentracion'], [tYa, tCam, 'preocupacion'], [tCam, tGol + .1, 'alegria'], [tGol + .1, tToc, 'sorpresa'], [tToc, tResp, 'preocupacion'], [tResp, 999, 'alegria']];
  YS.gestos = [[-2, tYes, 'alegria'], [tYes, t78, 'concentracion'], [t78, tYa, 'alegria'], [tYa, tOll, 'preocupacion'], [tOll, tToc, 'alegria'], [tToc, tResp, 'preocupacion'], [tResp, 999, 'alegria']];
  NI.gestos = [[-2, 999, 'alegria']]; NO.gestos = [[-2, 999, 'alegria']];
  const fuera = p => { p.raiz.position.y = -60; };
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), 0); act(p, t, ['de_pie', t]); return 0; } return camina(p, t, t0, a, b, clip, rit); };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar') => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)));
  const ruta = (p, t, L, clip = 'caminar') => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [t0, x0, z0] = L[i], [t1, x1, z1] = L[i + 1]; if (t >= L[L.length - 1][0]) { const [, xa, za] = L[L.length - 2], [, xb, zb] = L[L.length - 1]; pon(p, xb, zb, Math.atan2(xb - xa, zb - za), 0); act(p, t, ['de_pie', t]); return 1; } return andaHasta(p, t, t0, t1, [x0, z0], [x1, z1], clip); };
  /* lo que hay en la mesa según el momento: lingotes que llegan en la carretilla y los grupos del turno */
  const LLEG = [tMes - .2, tMes + 3.2];
  const mesa = t => { const k = t < LLEG[0] ? 0 : t < LLEG[1] ? (t - LLEG[0]) / (LLEG[1] - LLEG[0]) : 1, nc = Math.round(60 * k), ns = Math.round(18 * k);
    if (t >= tTal - .05 && t < tYes) { /* turno: 15 grupos de 4 + 1 sobre la mesa y 3 de estaño aparte */ const g = Math.min(15, Math.floor(1 + 14.999 * U(tGru, tGru + 3.0, t)));
      for (let i = 0; i < g; i++) { const c = i % 5, f = Math.floor(i / 5), x = MX - .96 + c * .48, z = MZ - .35 + f * .28; for (let j = 0; j < 4; j++) LCU.pon(x + (j - 2) * .085, MY + .03, z, 1, [0, PI / 2, 0]); LSN.pon(x + .17, MY + .03, z, 1, [0, PI / 2, 0]); }
      for (let j = 0; j < 3; j++) LSN.pon(MX + .6, MY + .03 + j * .058, MZ + .45, 1, [0, .2 * j, 0]); return; }
    const sobra = t >= tAvi && t < tEch + .4 ? 3 : t >= tEch + .4 ? 0 : -1;
    if (t >= tYes) { for (let j = 0; j < (sobra < 0 ? 3 : sobra); j++) LSN.pon(MX + .6, MY + .03 + j * .058, MZ + .45, 1, [0, .2 * j, 0]); return; }
    if (t >= tS2) { pila(LCU, t < tS3 ? 60 : 0, MX - .5, MZ, 0); pila(LSN, t < tS2 + .5 ? 18 : Math.max(3, 18 - Math.floor((t - tS2 - .5) / .35)), MX + .75, MZ - .05, 0); return; }
    pila(LCU, nc, MX - .5, MZ, 0); pila(LSN, ns, MX + .75, MZ - .05, 0); };
  /* ---------- la vida del taller: fuego, chispas, humo, crisol ---------- */
  const vidaT = t => { fuego(t); const avi = (t > tO[0] && t < tP0) || (t > tAvi && t < tYa) ? 1 : 0; LHOR.intensity = 5 + 2 * Math.sin(t * 13) + 1.5 * Math.sin(t * 7.3) + 5 * avi; BOCA.material.emissiveIntensity = 1.4 + .3 * Math.sin(t * 11) + .8 * avi;
    const ch = 30 + 70 * avi; for (let i = 0; i < ch; i++) { const u = (t * (.5 + .4 * hash(i)) + hash(i * 3)) % 1, x = HX + (hash(i * 7) - .5) * .7 + .25 * Math.sin(t * 2 + i), y = .6 + u * 2.6, z = HZ + .95 + .3 * u + (hash(i * 11) - .5) * .3; CHI.pon(x, y, z, 1 - u * .7, [0, 0, 0], u < .5 ? '#ffe070' : '#ff8030'); }
    for (let i = 0; i < 8; i++) { const u = (t * .12 + hash(i * 5)) % 1; HUM.pon(HX - .4 + .3 * Math.sin(t * .4 + i), 5.8 + u * 4, HZ - .3, .6 + u * 2.2); }
    /* crisol: en su soporte; las tenazas lo meten al horno en el paso 3; el metal se opaca con los 3 lingotes de más */
    const opaco = U(tYa - .2, tYa + 1.6, t) * (t < tResp ? 1 : 0); CRI.metal.material.color.set('#ffb040').lerp(new THREE.Color('#8a7a68'), opaco); CRI.metal.material.emissiveIntensity = lp(2.2, .25, opaco);
    const k = U(tSum - .2, tSum + 1.4, t) * (t < tTal ? 1 : 0), a = V3(-1.6, .5, -4.4), b = V3(HX + .1, .62, HZ + .55); CRI.position.lerpVectors(a, b, k); CRI.position.y += .5 * 4 * k * (1 - k);
    bombea(t > tO[0] && t < tP0 ? .5 + .5 * Math.sin((t - tO[0]) * 5) : 0);
    mesa(t);
    CAMP.visible = t >= tResp - .1 && t < tDb + 1; if (CAMP.visible) { const s = U(tResp + .3, tRc + 1.4, t); CAMP.position.set(FX, lp(.3, 2.1, s), FZ); CAMP.rotation.y = .3 * s + .05 * Math.sin(t * 2); CADE.scale.y = 3.4 - CAMP.position.y - .02; CADE.visible = true; } else { CADE.scale.y = 1.0; }
    MOLD.visible = !(t >= tResp + .2 && t < tDb + 1);
    OLLA.visible = t >= tTru - .1 && t < tOut; if (OLLA.visible) { OLLA.position.set(HX + 1.45, .93, HZ + .95); for (let i = 0; i < 5; i++) { const u = (t * .5 + i * .2) % 1; HUM.pon(HX + 1.45 + .05 * Math.sin(t + i), 1.15 + u * .8, HZ + .95, .12 + .3 * u); } }
  };
  /* ---------- la vida de la escuela: bandera, campana que suena ---------- */
  const vidaE = t => { ondea(BAND, t); const toca = t > tDd + 3.2 && t < tTru + 1 ? (t - tDd - 3.2) : (t > tOut + 4 ? t - tOut - 4 : -1); CES.visible = t > tDb - .1; CUER.visible = CES.visible; CUER.scale.y = 4.42; if (toca >= 0) { const sw = .45 * Math.sin(toca * 4.2) * Math.min(1, toca * 2); CES.rotation.z = sw; CES.badajo.position.x = -sw * .2; for (let i = 0; i < 4; i++) { const u = ((toca * .9) + i * .25) % 1; ONDA.pon(0, 4.65, -.18, .4 + 2.4 * u, [PI / 2, 0, 0], '#f2c230'); } } else CES.rotation.z = 0; };
  ESCENA.T = t => { [TE, YS, NI, NO].forEach(fuera); vidaT(t); CAMPI.visible = false; SOPC.visible = false;
    /* P2–P4 · la calle, el horno; don Teodoro alisa el molde de la campana */
    if (t < tLun) { pon(TE, FX - .1, FZ - 1.05, .2, 0); act(TE, t, ['agachado', 1.1]); const k = .5 + .5 * Math.sin(t * 2.4); man(TE, 'D', W(FX + .1 + .3 * k, .34, FZ + .25), 1, 'abierta'); man(TE, 'I', W(FX - .1 - .2 * k, .34, FZ + .35), .8, 'abierta'); P3D.mirarA(TE, W(FX, .35, FZ), .9);
      pon(YS, -4.3, -3.55, PI, 0); act(YS, t, ['de_pie', t]); P3D.mirarA(YS, W(HX, .7, HZ + .9), .7); return; }
    /* P5–P6 · el calendario; el cuaderno de la receta */
    if (t < tMes - .3) { pon(TE, MX + .8, MZ - .75, .1, 0); act(TE, t, ['de_pie', t * .5]); const k = U(tRec + .2, tRec + 1.0, t); man(TE, 'D', W(MX + .9, MY + .05, MZ + .22), k, 'abierta'); man(TE, 'I', W(MX + .65, MY + .04, MZ + .28), k * .8, 'relajada'); P3D.mirarA(TE, t < tRec ? W(1.8, 2.3, WZ0) : W(MX + .8, MY, MZ + .25), .9); return; }
    /* P7 · Yesid llega con la carretilla y descarga los lingotes; el crisol al rojo */
    if (t < tPre - .05) { const u = U(tMes - .3, tMes + 1.6, t), cx = lp(3.8, MX + 1.6, u), cz = lp(4.5, MZ + .5, u); CARR.position.set(cx, 0, cz); CARR.rotation.set(-.12 * (1 - U(tMes + 1.4, tMes + 1.8, t)), Math.atan2(MX + 1.6 - 3.8, MZ + .5 - 4.5) + PI, 0); CARR.rueda.rotation.x = t * 6 * (u < 1 ? 1 : 0);
      if (u < 1) { const q = andaHasta(YS, t, tMes - .3, tMes + 1.6, [3.95, 5.2], [MX + 1.75, MZ + 1.2], 'cargar_caminar'); } else { pon(YS, MX + 1.6, MZ + 1.2, PI - .5, 0); act(YS, t, ['recoger', 1 + ((t - tMes - 1.6) % 1.7)]); P3D.mirarA(YS, W(MX + .5, MY, MZ), .8); }
      pon(TE, MX - .2, MZ - .75, .15, 0); act(TE, t, ['de_pie', t * .5]); P3D.mirarA(TE, cab(YS), .6); return; }
    /* P8 · el molde vacío: los dos dudan */
    if (t < tO[0] - .05) { pon(TE, FX + .9, FZ + 1.1, PI + .5, 0); act(TE, t, ['de_pie', t * .5]); P3D.mirarA(TE, W(FX, .3, FZ), .9); pon(YS, FX - .7, FZ + 1.25, PI - .4, 0); act(YS, t, ['esperar_joven', t]); P3D.mirarA(YS, t > 33 ? cab(TE) : W(FX, .3, FZ), .8); return; }
    /* P9 · Yesid sopla el fuelle */
    if (t < tS1 - .1) { pon(YS, HX - .9, HZ + 1.25, -PI / 2 + .1, 0); act(YS, t, ['de_pie', 1.2]); const q = FUE.pal.getWorldPosition(V3(0, 0, 0)).add(V3(.35, .02, 0)); man(YS, 'D', q, 1, 'agarre'); man(YS, 'I', q.clone().add(V3(-.08, .0, .1)), .8, 'agarre'); P3D.inclinar(YS, .25 + .15 * Math.sin((t - tO[0]) * 5)); P3D.mirarA(YS, W(HX, .7, HZ + .9), .8);
      pon(TE, -1.2, -3.2, -PI / 2 - .6, 0); act(TE, t, ['de_pie', t]); P3D.mirarA(TE, W(HX, .8, HZ + .9), .8); return; }
    /* P10 · paso 1: don Teodoro pesa el cobre y frunce el ceño */
    if (t < tS2 - .05) { pon(TE, 2.8, -3.35, 1.0, 0); act(TE, t, ['de_pie', t * .5]); const pone = U(tS1 + .2, tS1 + 1.3, t), q = W(3.45, .2 + .05 * (1 - pone), -3.35); man(TE, 'D', q.clone().add(V3(.08, .25 * (1 - pone), 0)), 1 - .6 * pone, 'agarre'); man(TE, 'I', q.clone().add(V3(-.08, .25 * (1 - pone), 0)), 1 - .6 * pone, 'agarre');
      for (let j = 0; j < 8; j++) LCU.pon(3.45 + ((j % 4) - 1.5) * .09, .17 + Math.floor(j / 4) * .058 + .2 * (1 - pone), -3.5, 1, [0, PI / 2, 0]); AGU_B.rotation.z = -lp(-1.2, .6, U(tS1 + 1.0, tS1 + 2.0, t)); P3D.mirarA(TE, W(3.5, 1.28, -3.8), t > tSol - .3 ? .95 : .7); return; }
    /* P11 · paso 2: echa el estaño al crisol, lingote por lingote */
    if (t < tS3 - .05) { pon(TE, -1.55, -3.75, PI, 0); act(TE, t, ['de_pie', t * .6]); const ph = ((t - tS2 - .5) / .35) % 1, k = t > tS2 + .5 ? ph : 0; const hq = W(-1.6 + .02, .85 + .1 * Math.sin(ph * PI), -4.25); man(TE, 'D', hq, 1, 'agarre'); if (t > tS2 + .5 && ph < .55) LSN.pon(hq.x, hq.y - .05 - .3 * ph * ph * 4, hq.z - .05, 1, [ph * 4, 0, 0]); P3D.mirarA(TE, W(-1.6, .7, -4.4), .9);
      pon(YS, .1, -3.3, -PI / 2 - .4, 0); act(YS, t, ['esperar_joven', t]); P3D.mirarA(YS, W(-1.6, .7, -4.4), .7); return; }
    /* P12 · paso 3: las tenazas meten el crisol al horno */
    if (t < tTal - .05) { const k = U(tSum - .2, tSum + 1.4, t); pon(TE, lp(-1.55, HX + 1.25, k), lp(-3.65, HZ + 1.55, k), lp(PI, PI + .45, k), 0); act(TE, t, ['de_pie', t * .6]); TEN.visible = true; TEN.position.copy(CRI.position).add(V3(0, 1.0, 0)); TEN.rotation.set(0, TE.raiz.rotation.y, 0); const hq = CRI.position.clone().add(V3(0, 1.55, .1)); man(TE, 'D', hq.clone().add(V3(.04, 0, 0)), 1, 'agarre'); man(TE, 'I', hq.clone().add(V3(-.04, -.15, 0)), 1, 'agarre'); P3D.mirarA(TE, CRI.position, .9);
      pon(YS, HX - .9, HZ + 1.25, -PI / 2 + .3, 0); act(YS, t, ['de_pie', 1.2]); P3D.mirarA(YS, CRI.position, .8); return; }
    /* P13 · TURNO: 15 grupos de 4 + 1 sobre la mesa; sobran 3 de estaño */
    if (t < tYes - .05) { if (t > tQue - .2) EP(2, 'sobran 3', MX + .6, MY + .4, MZ + .45, '#c8102e', U(tQue - .2, tQue + .3, t), .16); if (t > tGru + 3.0) EP(3, '15 grupos', MX - .12, MY + .55, MZ - .4, '#0b7c86', U(tGru + 3.1, tGru + 3.5, t), .2); return; }
    /* P14 · Yesid mira los 3 lingotes que sobran; los dedos inquietos */
    if (t < tAvi - .05) { pon(YS, MX + 1.0, MZ - .75, .05, 0); act(YS, t, ['de_pie', t * .5]); const q = W(MX + .6, MY + .1, MZ + .45); man(YS, 'D', q.clone().add(V3(.06 + .03 * Math.sin(t * 9), .05 + .03 * Math.abs(Math.sin(t * 7)), -.05)), .85, 'relajada'); P3D.dedos(YS, 'Right', Math.sin(t * 8) > 0 ? 'abierta' : 'relajada'); P3D.mirarA(YS, q, .95); return; }
    /* P15 · don Teodoro aviva el fuego de espaldas; Yesid echa los 3 lingotes (cámara lenta) */
    if (t < tYa - .05) { pon(TE, HX - .9, HZ + 1.25, -PI / 2 + .1, 0); act(TE, t, ['de_pie', 1.2]); const q = FUE.pal.getWorldPosition(V3(0, 0, 0)).add(V3(.35, .02, 0)); man(TE, 'D', q, 1, 'agarre'); P3D.inclinar(TE, .2 + .12 * Math.sin(t * 5)); bombea(.5 + .5 * Math.sin(t * 5)); P3D.mirarA(TE, W(HX, .7, HZ + .9), .9);
      const u = U(tEch, tEch + 1.2, t); pon(YS, -1.0, -3.75, PI + .3, 0); act(YS, t, ['de_pie', 1]); const hq = W(-1.45, .95 + .25 * Math.sin(u * PI), -4.15); man(YS, 'D', hq, 1, 'agarre'); P3D.mirarA(YS, t < tEch ? W(HX - .9, 1.5, HZ + 1.25) : CRI.position, .9);
      if (t < tEch + .5) for (let j = 0; j < 3; j++) LSN.pon(hq.x + (j - 1) * .04, hq.y - .02, hq.z, 1, [0, PI / 2, 0]); else if (t < tEch + 1.1) { const v = (t - tEch - .5) / .6; for (let j = 0; j < 3; j++) LSN.pon(lp(hq.x, CRI.position.x, v) + (j - 1) * .04, lp(hq.y, CRI.position.y + .38, v) + .15 * Math.sin(v * PI), lp(hq.z, CRI.position.z, v), 1, [v * 3 + j, 0, 0]); } return; }
    /* P16 · el metal se pone opaco */
    if (t < tCam - .05) { pon(TE, -1.1, -3.75, PI - .3, 0); act(TE, t, ['de_pie', t * .5]); P3D.mirarA(TE, CRI.position, .95); pon(YS, -2.1, -3.6, PI + .35, 0); act(YS, t, ['esperar_joven', t]); P3D.mirarA(YS, t > 94 ? cab(TE) : CRI.position, .8); return; }
    /* P17 · HUMOR: la campanita de prueba suena como olla (clonc), cae boca arriba; silencio y mirada a cámara; Yesid se ríe */
    if (t < tToc - .05) { CAMPI.visible = true; SOPC.visible = true; const cae = U(tGol + .05, tGol + .5, t); if (cae <= 0) { CAMPI.position.set(MX, MY + .6, MZ); CAMPI.rotation.set(0, 0, .25 * Math.sin((t - tGol) * 14) * U(tGol, tGol + .1, t) * Math.exp(-Math.max(0, t - tGol) * 2)); } else { CAMPI.position.set(MX + .02, lp(MY + .6, MY + .03, cae) + .12 * Math.sin(cae * PI), MZ); CAMPI.rotation.set(0, 0, lp(0, PI, cae)); }
      pon(TE, MX + .05, MZ - .75, .05, 0); const sube = U(tCam + .3, tCam + 1.4, t), gol = U(tGol - .2, tGol, t); act(TE, t, ['de_pie', 1.0]); const mq = W(MX + .3, MY + .85 + .45 * sube - .3 * gol, MZ - .25); man(TE, 'D', mq, 1, 'agarre'); MART.visible = true; MART.position.copy(mh(TE, 'D')); MART.rotation.set(-.4 - 1.0 * gol, 0, -.5);
      if (t > tGol + .7) P3D.mirarA(TE, camPos(), U(tGol + .9, tGol + 1.4, t)); else P3D.mirarA(TE, CAMPI.position, .9);
      pon(YS, MX + 1.05, MZ - .65, -.35, 0); const ri = t > tOll + .2; act(YS, t, [ri ? 'reir' : 'esperar_joven', ri ? t - tOll - .2 : t]); if (ri) man(YS, 'D', cab(YS).addScaledVector(fre(YS), .1).add(V3(0, -.08, 0)), U(tOll + .2, tOll + .6, t) * (1 - U(tOll + 2.4, tOll + 3.0, t)), 'abierta'); P3D.mirarA(YS, t > tGol ? CAMPI.position : cab(TE), .7); return; }
    /* P18 · Yesid sale con el costal a buscar más cobre */
    if (t < tResp - .05) { ruta(YS, t, [[tToc - .1, MX + 1.2, MZ - .4], [tToc + 1.2, 2.6, .6], [tResp + .2, 3.4, 4.0]], 'caminar_seguro'); pon(TE, MX - .2, MZ - .75, .35, 0); act(TE, t, ['senalar', Math.min(1.3, t - tToc)]); P3D.mirarA(TE, cab(YS), .7); return; }
    /* P19 · la campana buena sube del molde, dorada */
    if (t < tDb - .05) { pon(TE, FX + 1.2, FZ + .9, -PI / 2 - .6, 0); act(TE, t, ['de_pie', t * .5]); const c = W(FX + 1.0, 1.4 + .15 * Math.sin(t * 3), FZ); man(TE, 'D', c, 1, 'agarre'); man(TE, 'I', c.clone().add(V3(0, -.25, 0)), 1, 'agarre'); P3D.mirarA(TE, CAMP.position, .9);
      pon(YS, FX - 1.25, FZ + 1.0, PI / 2 + .6, 0); act(YS, t, [t > tRc + 1.2 ? 'aplaudir' : 'de_pie', t > tRc + 1.2 ? t - tRc : t]); P3D.mirarA(YS, CAMP.position, .9);
      for (let i = 0; i < 8; i++) SOLR.pon(W(FX, 0, FZ).x + Math.cos(i * .8 + t * .3) * .6, 2.0, FZ + Math.sin(i * .8 + t * .3) * .6, 1, [0, i * .8, .2 * Math.sin(i)], '#fff0b0'); return; }
    /* P22 · el remate: la campanita sirve de olla de sancocho en el horno */
    pon(YS, -1.35, -4.0, -2.21, 0); act(YS, t, ['de_pie', t * .6]); man(YS, 'D', W(HX + 1.5, 1.2, HZ + 1.0), U(tTru + .3, tTru + 1, t), 'agarre'); P3D.mirarA(YS, OLLA.position, .8);
    pon(TE, -2.45, -3.5, 2.68, 0); act(TE, t, ['reir', t - tTru]); P3D.mirarA(TE, OLLA.position, .7);
  };
  ESCENA.E = t => { [TE, YS, NI, NO].forEach(fuera); vidaE(t);
    /* P1 · la escuela sin campana: dos niños miran el arco vacío */
    if (t < tNob) { pon(NI, -.6, 2.6, PI - .15, 0); act(NI, t, ['esperar_joven', t]); P3D.mirarA(NI, W(0, 4.9, -.2), .9); pon(NO, .7, 2.8, PI + .2, 0); act(NO, t, ['esperar_joven', t + 3]); P3D.mirarA(NO, W(0, 4.9, -.2), .9); return; }
    /* P20–P21 · el lunes: la campana en la espadaña; llegan los niños y la niña toca */
    if (t < tOut - .05) { const u1 = ruta(NI, t, [[tDb - .2, -6.5, 9.5], [tDd + 2.4, .05, .55]], 'correr'), u2 = ruta(NO, t, [[tDb + .2, -5.5, 10.5], [tDd + 2.9, 1.3, 1.6]], 'correr');
      if (u1 >= 1) { pon(NI, .05, .55, .45, 0); act(NI, t, ['de_pie', 1.0]); const k = U(tDd + 2.6, tDd + 3.2, t); man(NI, 'D', W(.3, lp(1.0, 1.25, k) + .12 * Math.sin((t - tDd) * 4.2) * k, .12), k, 'agarre'); man(NI, 'I', W(.3, lp(.9, 1.05, k) + .1 * Math.sin((t - tDd) * 4.2) * k, .12), k, 'agarre'); P3D.mirarA(NI, W(0, 4.6, -.2), .8); }
      if (u2 >= 1) { pon(NO, 1.3, 1.6, -.6, 0); act(NO, t, [t > tDd + 3.4 ? 'aplaudir' : 'de_pie', t]); P3D.mirarA(NO, W(0, 4.6, -.2), .8); }
      pon(TE, 3.4, 3.8, -.9, 0); act(TE, t, ['de_pie', t * .5]); P3D.mirarA(TE, W(0, 4.6, -.2), .7); pon(YS, 4.4, 3.2, -1.1, 0); act(YS, t, ['esperar_joven', t]); P3D.mirarA(YS, W(0, 4.6, -.2), .7); return; }
    /* P23 · cierre: todos frente a la escuela; la campana suena; la cámara sube */
    pon(NI, .05, .55, .45, 0); act(NI, t, ['de_pie', 1.0]); const k = 1; man(NI, 'D', W(.3, 1.25 + .12 * Math.sin((t - tOut) * 4.2), .12), k, 'agarre'); P3D.mirarA(NI, camPos(), .5);
    pon(NO, 1.3, 1.6, -.4, 0); act(NO, t, ['saludar', t - tOut]); pon(TE, 2.4, 2.2, -.5, 0); act(TE, t, ['saludar', t - tOut + .5]); pon(YS, 3.2, 1.8, -.6, 0); act(YS, t, ['aplaudir', t - tOut]); [NO, TE, YS].forEach(p => P3D.mirarA(p, camPos(), .6));
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pT = planoDe('T', 'int', { m: 6, z: -3 }), pC = planoDe('T', 'int', { m: 3, near: .03 }), pX = planoDe('T', 'tar', { m: 12, z: 4 }), pE = planoDe('E', 'tar', { m: 12, z: 1 }), pL = planoDe('E', 'lun', { m: 12, z: 1 });
  PLANOS = [
    pE(0, [-1.4, 1.0, 8.6], [0, 3.8, 0], 44, [-.6, 1.1, 7.4], [0, 4.3, 0], 40, { x: 0, z: 1, m: 14 }),
    pX(tNob - .05, [-6.2, 1.7, 7.4], [0, 2.4, 1.6], 44, [-4.4, 1.7, 7.0], [0, 2.3, 1.6], 42, { x: 0, z: 3, m: 14 }),
    pC(tHor - .05, [-2.2, 1.1, -2.6], [HX, .7, HZ + .9], 38, [-2.5, 1.0, -2.95], [HX, .7, HZ + .9], 34, { x: HX, z: HZ + 1, m: 4 }),
    pT(tTeo - .05, [-.3, 1.5, -1.3], [FX, .6, FZ - .4], 40, [-.7, 1.4, -1.6], [FX, .6, FZ - .4], 38, { x: FX, z: FZ, m: 6 }),
    pC(tLun - .05, [1.8, 2.3, -4.6], [1.8, 2.3, WZ0], 34, [1.8, 2.3, -4.9], [1.8, 2.3, WZ0], 31, { x: 1.8, z: -6, m: 4 }),
    pC(tRec - .05, [MX + 1.7, 1.8, MZ + 1.35], [MX + .8, 1.35, MZ - .35], 40, [MX + 1.55, 1.78, MZ + 1.2], [MX + .8, 1.38, MZ - .4], 37, { x: MX, z: MZ, m: 4 }),
    pT(tMes - .3, [4.6, 1.6, 2.6], [MX + .8, .9, MZ + .4], 42, [4.2, 1.5, 1.6], [MX + .6, .9, MZ], 40, { x: MX, z: MZ, m: 7 }),
    pC(tFun - .05, [-.8, 1.25, -3.4], [-1.6, .82, -4.4], 30, [-.9, 1.2, -3.55], [-1.6, .82, -4.4], 27, { x: -1.6, z: -4.4, m: 3 }),
    pT(tPre - .05, [-.2, 1.75, -.2], [FX, .7, FZ], 44, [.1, 1.7, -.5], [FX, .75, FZ], 42, { x: FX, z: FZ, m: 6 }),
    pT(tO[0] - .05, [-2.4, 1.45, -1.8], [HX - .6, .9, HZ + 1.0], 42, [-2.7, 1.4, -2.1], [HX - .6, .9, HZ + 1.0], 40, { x: HX, z: HZ + 1, m: 5 }),
    pT(tS1 - .1, [4.4, 1.55, -1.4], [3.15, 1.1, -3.4], 40, [4.2, 1.5, -1.65], [3.15, 1.12, -3.4], 37, { x: 3.4, z: -3.2, m: 4 }),
    pT(tS2 - .05, [-.8, 1.65, -5.75], [-1.5, 1.3, -3.85], 44, [-.9, 1.62, -5.6], [-1.5, 1.32, -3.85], 42, { x: -1.6, z: -4, m: 4 }),
    pT(tS3 - .05, [-4.6, 1.55, -2.5], [-2.2, 1.0, -4.3], 44, [-4.4, 1.5, -2.7], [-2.6, .95, -4.4], 42, { x: -2.5, z: -4.2, m: 5 }),
    pC(tTal - .05, [MX + .2, 2.6, MZ + 1.4], [MX + .1, MY, MZ - .05], 40, [MX + .1, 2.4, MZ + 1.2], [MX + .1, MY, MZ - .05], 38, { x: MX, z: MZ, m: 3 }),
    pC(tYes - .05, [MX + 1.3, 1.45, MZ + 1.25], [MX + 1.0, 1.2, MZ - .4], 34, [MX + 1.25, 1.4, MZ + 1.1], [MX + 1.0, 1.15, MZ - .3], 31, { x: MX + 1, z: MZ, m: 3 }),
    pT(tAvi - .05, [-.1, 1.5, -1.9], [-2.6, .9, -4.3], 44, [-.3, 1.5, -2.1], [-2.4, .9, -4.3], 42, { x: -2.4, z: -4, m: 5 }),
    pC(tYa - .05, [-1.3, 1.62, -5.5], [-1.6, 1.12, -4.0], 40, [-1.35, 1.58, -5.4], [-1.6, 1.12, -4.0], 37, { x: -1.6, z: -4.4, m: 3 }),
    pT(tCam - .05, [MX + .35, 1.55, MZ + 1.6], [MX + .45, 1.25, MZ - .5], 42, [MX + .35, 1.52, MZ + 1.45], [MX + .45, 1.25, MZ - .5], 40, { x: MX, z: MZ, m: 4 }),
    pX(tToc - .05, [5.2, 1.5, 3.4], [2.0, 1.0, -.6], 44, [5.0, 1.5, 3.8], [2.8, 1.0, 2.6], 44, { x: 2, z: 1, m: 9 }),
    pT(tResp - .05, [1.6, 1.4, -1.4], [FX, 1.3, FZ], 44, [1.4, 1.2, -1.2], [FX, 1.8, FZ], 42, { x: FX, z: FZ, m: 6 }),
    pL(tDb - .05, [-2.2, 1.2, 8.0], [0, 3.8, 0], 46, [-1.0, 1.3, 7.0], [0, 4.4, 0], 42, { x: 0, z: 1, m: 14 }),
    pL(tDd - .05, [-1.8, 1.25, 5.6], [.2, 1.6, .8], 44, [-1.4, 1.35, 5.0], [.2, 2.2, .6], 42, { x: 0, z: 1, m: 9 }),
    pL(tDd + 3.1, [3.6, 1.3, 6.6], [.2, 3.0, 0], 44, [3.2, 1.3, 6.2], [.2, 3.2, 0], 42, { x: 0, z: 1, m: 9 }),
    pC(tTru - .05, [-.55, 1.5, -5.75], [-1.95, 1.25, -3.85], 44, [-.65, 1.48, -5.65], [-1.95, 1.25, -3.85], 41, { x: -2, z: -4.2, m: 4 }),
    pL(tOut - .05, [0, 1.6, 7.6], [1.4, 1.6, 1.0], 44, [-2, 12, 24], [0, 2.5, 0], 52, { x: 1, z: 2, m: 18 })];
  /* portada: la campanita que suena a olla, don Teodoro con el martillo */
  fotoPortada = P.foto(() => { const tt = tGol + .3; dibujar(tt); dibujar(tt); P.cam.position.set(MX + .3, 1.45, MZ + 1.9); P.cam.lookAt(MX + .35, 1.2, MZ - .4); P.cam.fov = P.fovAncho(40); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

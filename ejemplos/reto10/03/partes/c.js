  /* ---------------------------- reparto (como en la ilustración del Reto 10) ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    ma: { cuerpo: 'm', piel: 'oscura', pelo: 'negro', peinado: 'mono', semilla: 14, ropa: VS.veterinaria },
    ju: { cuerpo: 'h', piel: 'clara', pelo: 'negro', peinado: 'corto', semilla: 21, ropa: { sup: { tipo: 'camisa', color: '#3f7fc8', manga: 'corta', cuello: 'camisa' }, inf: { tipo: 'jean', color: '#2b3a55' }, pies: { tipo: 'tenis', color: '#f2f2f2', color2: '#3f7fc8' }, extra: { carne: '#E0A526' } } } }, P), { ma: MA, ju: JU } = R; ACT.push(MA, JU);
  MA.gestos = [[-2, 34.3, 'concentracion'], [34.3, 53.6, 'preocupacion'], [53.6, 60.7, 'concentracion'], [60.7, 83.9, 'alegria'], [83.9, 95.3, 'preocupacion'], [95.3, 97.7, 'sorpresa'], [97.7, 999, 'alegria']];
  JU.gestos = [[-2, 34.3, 'alegria'], [34.3, 53.6, 'alegria'], [53.6, 63.6, 'concentracion'], [63.6, 83.9, 'sorpresa'], [83.9, 88.4, 'alegria'], [88.4, 97.7, 'preocupacion'], [97.7, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; };
  const MM = [-1.45, -.4], JM = [1.75, -1.5], RX = [-.5, -.4];
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), 0); act(p, t, ['de_pie', t]); return 0; } return camina(p, t, t0, a, b, clip, rit); };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar') => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)));
  const planilla = (p, o, k = 1) => { const q = junto(p, .32, -.04, -.42); man(p, 'I', q, k, 'agarre'); man(p, 'D', junto(p, .3, .12, -.48), k * .8, 'relajada'); o.visible = true; o.position.copy(mh(p, 'I')).addScaledVector(fre(p), .06).add(V3(0, .03, 0)); o.rotation.set(1.0, p.raiz.rotation.y, 0, 'YXZ'); };
  const escribe = (p, x, y, z, t) => { man(p, 'D', W(x + .025 * Math.sin(t * 9), y + .02, z + .015 * Math.cos(t * 7)), 1, 'agarre'); BOL.visible = true; BOL.position.copy(mh(p, 'D')).add(V3(0, -.02, 0)); BOL.rotation.set(.5, 0, .3); };
  /* Rocco: sentado en la mesa (o donde se diga); sus gestos */
  const rocco = (t, o = {}) => RO.pose(t, Object.assign({ x: OC + RX[0], y: .858, z: RX[1], giro: 0, sentado: 1, jadea: .35, mira: 0, baja: 0, ladea: 0, cola: .8 }, o));
  const reloj = t => REL.hora(17 * 60 + 38 + t * .12);
  /* ---------------------------- E · afuera ---------------------------- */
  ESCENA.E = t => { [MA, JU].forEach(fuera); RO.raiz.visible = false; };
  /* ---------------------------- C · la clínica ---------------------------- */
  ESCENA.C = t => { [MA, JU].forEach(fuera); RO.raiz.visible = true; reloj(t); PUE.rotation.y = 0; nevera(t > 88.41 && t < 93.65 ? 'manana' : 'hoy');
    /* P1 · Julián en el mostrador: calculadora y pedido */
    if (t < 6.68) { pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); PEDJ.visible = true; PEDJ.position.copy(W(1.55, 1.012, -.82)); PEDJ.rotation.set(0, -.15, 0); escribe(JU, 1.55, 1.012, -.82, t); man(JU, 'I', W(1.38, 1.03 + .015 * Math.max(0, Math.sin(t * 11)), -.8), .85, 'senalar'); P3D.mirarA(JU, W(1.5, 1.0, -.82), .9);
      pon(MA, MM[0], MM[1], PI / 2, 0); act(MA, t, ['de_pie', t]); man(MA, 'D', W(RX[0] - .05, 1.25, RX[1] - .08), .8, 'abierta'); rocco(t, { mira: -.4 }); return; }
    /* P3 · Marelvis con Rocco mira el reloj */
    if (t < 14.36) { pon(MA, MM[0], MM[1], PI / 2, 0); act(MA, t, ['de_pie', t * .7]); man(MA, 'D', W(RX[0] - .06 + .03 * Math.sin(t * 3), 1.24, RX[1] - .1), U(10, 10.4, t) * (1 - U(11.6, 12.0, t)) * .9, 'abierta'); P3D.mirarA(MA, t < 11.8 ? W(RX[0], 1.4, RX[1]) : W(-.95, 2.15, -2.47), .9); rocco(t, { mira: -.55, cola: 1.2, jadea: .6 }); pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); return; }
    /* P4 · la nevera: una fila por vacuna */
    if (t < 19.89) { const k = U(14.6, 15.4, t); PUE.rotation.y = -1.45 * k; pon(MA, -.32, -1.42, 2.23, 0); act(MA, t, ['de_pie', t]); const fila = t < tDos ? 1.27 : t < tTres ? .97 : .67, kk = U(15.3, 15.8, t); man(MA, 'D', W(.05 + .1 * Math.sin(t * .8), fila, -1.98), kk * .85, 'senalar'); P3D.mirarA(MA, W(.15, fila, -2.15), .9); man(MA, 'I', W(.55, 1.0, -1.65), k * .7, 'agarre'); rocco(t); pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); return; }
    /* P5 · Rocco de cerca; Marelvis lo acaricia */
    if (t < 25.54) { pon(MA, MM[0], MM[1], PI / 2, 0); act(MA, t, ['de_pie', t]); man(MA, 'D', W(RX[0] - .04 + .05 * Math.sin(t * 2.2), 1.38, RX[1] - .02), .9, 'abierta'); rocco(t, { jadea: 1, cola: 1.6, mira: .25 * Math.sin(t * .9), ladea: .2 * Math.sin(t * .7) }); return; }
    /* P6–P7 · la cuenta de Julián y lo que escribe */
    if (t < 34.39) { pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t * .6]); PEDJ.visible = true; PEDJ.position.copy(W(1.55, 1.012, -.82)); PEDJ.rotation.set(0, -.15, 0); const cuenta = t < 29.9; if (cuenta) { man(JU, 'I', W(1.38 + .012 * Math.sin(t * 5), 1.03 + .018 * Math.max(0, Math.sin(t * 12)), -.8), .9, 'senalar'); P3D.mirarA(JU, W(1.38, 1.0, -.8), .9); } else { escribe(JU, 1.55, 1.012, -.82, t); P3D.mirarA(JU, t < 32.8 ? W(1.55, 1.0, -.82) : camPos(), .9); }
      pon(MA, MM[0], MM[1], PI / 2, 0); act(MA, t, ['de_pie', t]); rocco(t); return; }
    /* P8 · Marelvis levanta la ceja */
    if (t < 36.34) { pon(MA, MM[0], MM[1], PI / 2 + .25 * U(34.5, 35.2, t), 0); act(MA, t, ['de_pie', 1.0]); P3D.mirarA(MA, W(JM[0], 1.6, JM[1]), U(34.4, 35.0, t) * .9); rocco(t, { mira: .3 }); pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); return; }
    /* P9 · Marelvis cruza la sala hasta el mostrador; Rocco la sigue con la mirada */
    if (t < 44.7) { const u1 = andaHasta(MA, t, 36.8, 37.8, MM, [-1.25, .32]); if (u1 >= 1) { const u2 = andaHasta(MA, t, 37.8, 41.0, [-1.25, .32], [1.6, -.18]); if (u2 >= 1) { pon(MA, 1.6, -.18, lp(Math.atan2(2.85, -.5), PI, U(41.0, 41.6, t)), 0); act(MA, t, ['de_pie', t]); P3D.mirarA(MA, cab(JU), .8); } }
      pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); planilla(JU, PEDJ); P3D.mirarA(JU, t < 40 ? PEDJ.position : cab(MA), .8); const mx = MA.raiz.position.x - OC; rocco(t, { mira: cl((mx - RX[0]) * .35, -.8, .8), cola: 1.0 }); return; }
    /* P10 · Julián le muestra el pedido (congelado en la pausa) */
    if (t < 53.62) { pon(MA, 1.6, -.33, PI, 0); act(MA, t, ['de_pie', t]); pon(JU, JM[0], -1.4, 0, 0); act(JU, t, [t < 47.5 ? 'explicar_manos' : 'de_pie', t - 44.7]); if (t < 47.5) { PEDJ.visible = true; PEDJ.position.copy(W(1.6, 1.012, -.72)); PEDJ.rotation.set(0, PI, 0); P3D.mirarA(MA, W(1.6, 1.0, -.72), .85); } else { planilla(MA, PEDJ); P3D.mirarA(MA, PEDJ.position, .9); } P3D.mirarA(JU, cab(MA), .8); rocco(t); return; }
    /* P11 · paso 1: Marelvis rehace la cuenta en la calculadora y asiente */
    if (t < 60.66) { pon(MA, 1.6, -.18, PI - .15, 0); if (t < tBien - .1) { act(MA, t, ['de_pie', t]); man(MA, 'D', W(1.38, 1.03 + .018 * Math.max(0, Math.sin(t * 11)), -.8), .9, 'senalar'); P3D.mirarA(MA, W(1.38, 1.0, -.8), .9); } else { act(MA, t, ['agree', t - tBien + .1]); P3D.mirarA(MA, cab(JU), .8); }
      pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); P3D.mirarA(JU, t < tBien ? W(1.38, 1.0, -.8) : cab(MA), .8); rocco(t); return; }
    /* P12 · paso 2: Marelvis muestra los frascos: el tres no es el triple de rabia */
    if (t < 68.4) { PUE.rotation.y = -1.45; pon(MA, -.25, -1.35, .35, 0); act(MA, t, ['de_pie', t]); const qD = junto(MA, .4, .18, -.28), qI = junto(MA, .4, -.18, -.28), alza = U(tTr - .3, tTr + .2, t); man(MA, 'D', qD.clone().add(V3(0, .12 * alza, 0)), .95, 'agarre'); man(MA, 'I', qI.clone().add(V3(0, .12 * U(tTriple - .2, tTriple + .2, t), 0)), U(61.0, 61.5, t) * .95, 'agarre');
      const hD = mh(MA, 'D'), hI = mh(MA, 'I'); frasco(hD.x, hD.y - .01, hD.z, CP); if (t > 61.0) frasco(hI.x, hI.y - .01, hI.z, CR); P3D.mirarA(MA, t < tEti ? hD : camPos(), .8); pon(JU, JM[0], JM[1], -.5, 0); act(JU, t, ['de_pie', t]); P3D.mirarA(JU, hD, .8); rocco(t, { mira: -.3 }); return; }
    /* P13 · paso 3: Marelvis lleva la bandeja de frascos usados a la mesa */
    if (t < 73.3) { const u = andaHasta(MA, t, 68.9, 71.6, [-.1, -1.3], [-.85, .32], 'cargar_caminar'); const q = u < 1 ? junto(MA, .36, 0, -.6) : W(-.85, .87, -.18); BAN.visible = true; BAN.position.copy(q); BAN.rotation.set(0, u < 1 ? MA.raiz.rotation.y : 0, 0); if (u < 1) { man(MA, 'D', junto(MA, .34, .16, -.56), 1, 'agarre'); man(MA, 'I', junto(MA, .34, -.16, -.56), 1, 'agarre'); } else { pon(MA, -.85, .32, PI, 0); act(MA, t, ['dejar', Math.min(1.4, t - 71.6)]); }
      usados(q, u < 1 ? MA.raiz.rotation.y : 0); rocco(t, { mira: -.5 * U(69, 71, t) }); pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); return; }
    /* P14 · TURNO: la bandeja cuenta las vacunas de hoy */
    if (t < 78.01) { const q = W(-.85, .87, -.18); BAN.visible = true; BAN.position.copy(q); BAN.rotation.set(0, 0, 0); usados(q, 0); pon(MA, MM[0], MM[1] + .1, PI / 2, 0); act(MA, t, ['de_pie', t]); const k = t < tPar ? 0 : t < tMoq2 ? 1 : 2; man(MA, 'D', q.clone().add(V3([-.08, .08, 0][k], .07, .0)), .8, 'senalar'); P3D.mirarA(MA, q, .9); rocco(t, { mira: -.6, baja: .3 });
      EP(2, 'rabia: 3 perros', -1.0, 1.0, -.18, CR, U(tRab - .1, tRab + .3, t), .12); EP(3, 'parvovirus: 3 perros', -.62, 1.0, -.18, CP, U(tPar - .1, tPar + .3, t), .12); EP(4, 'moquillo: ninguno', -.81, 1.13, -.18, '#b07a08', U(tMoq2 - .1, tMoq2 + .3, t), .12); return; }
    /* P15 · Marelvis llena el pedido correcto; Rocco mueve la cola */
    if (t < 83.89) { pon(MA, MM[0], MM[1], PI / 2, 0); act(MA, t, ['de_pie', t * .5]); PEDM.visible = true; PEDM.position.copy(W(-1.12, .862, -.42)); PEDM.rotation.set(0, PI / 2, 0); escribe(MA, -1.12, .862, -.42, t); P3D.mirarA(MA, W(-1.12, .86, -.42), .9); rocco(t, { cola: 1.8, jadea: .8, mira: -.4 }); return; }
    /* P16 · Julián, orgulloso, levanta su pedido (cámara lenta con viñeta roja) */
    if (t < 86.55) { pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); const k = U(84.6, 85.2, t); planilla(JU, PEDJ); man(JU, 'I', junto(JU, .42 + .1 * k, -.04, -.35 + .25 * k), 1, 'agarre'); PEDJ.position.copy(mh(JU, 'I')).addScaledVector(fre(JU), .06); PEDJ.rotation.set(1.3 - .6 * k, 0, 0, 'YXZ'); P3D.mirarA(JU, camPos(), .7); rocco(t); return; }
    /* P16b · Marelvis recibe el pedido */
    if (t < 88.41) { pon(MA, 1.6, -.33, PI, 0); act(MA, t, ['de_pie', t]); planilla(MA, PEDJ); P3D.mirarA(MA, PEDJ.position, .9); pon(JU, JM[0], -1.4, 0, 0); act(JU, t, ['de_pie', t]); P3D.mirarA(JU, cab(MA), .8); rocco(t); return; }
    /* P17 · mañana: la nevera llena de moquillo y el primer perro de la fila */
    if (t < 93.65) { PUE.rotation.y = -1.45 * U(88.6, 89.4, t); rocco(t, { x: OC + .05, y: 0, z: -1.25, giro: PI, mira: .25 * Math.sin(t * 1.3), ladea: .25 * U(91.4, 92.2, t), cola: .3, jadea: .4 }); return; }
    /* P18 · Marelvis lee el pedido; Rocco estornuda y el papel sale volando */
    if (t < 97.74) { pon(MA, MM[0] + .12, MM[1], PI / 2, 0); act(MA, t, t < tEst ? ['de_pie', t] : ['de_pie', 1.0]); const s0 = tEst + .05, bump = t > s0 && t < s0 + .5 ? Math.sin((t - s0) / .5 * PI) : 0, pre = t > tEst - .7 && t < s0 ? U(tEst - .7, s0, t) : 0;
      rocco(t, { baja: .55 * bump - .25 * pre, jadea: t > s0 - .1 && t < s0 + .3 ? 1 : .3, mira: -.5, cola: .6 }); if (t < s0) { planilla(MA, PEDJ); man(MA, 'I', W(-.78, 1.15, -.36), U(93.8, 94.4, t), 'agarre'); PEDJ.position.copy(mh(MA, 'I')).add(V3(.07, .02, 0)); PEDJ.rotation.set(1.1, PI / 2, 0, 'YXZ'); P3D.mirarA(MA, PEDJ.position, .9); }
      else { const u = cl((t - s0) / 2.2), a = W(-.7, 1.17, -.36), b = W(RX[0], 1.62, RX[1] + .02); PEDJ.visible = true; PEDJ.position.lerpVectors(a, b, ease(u)); PEDJ.position.y += .32 * Math.sin(PI * Math.min(1, u * 1.15)); PEDJ.position.x += .18 * Math.sin(u * 9) * (1 - u); PEDJ.rotation.set(u * 7 * (1 - u * .9), u * 4, Math.sin(u * 11) * (1 - u)); MA.raiz.position.x -= .12 * U(s0, s0 + .3, t); P3D.mirarA(MA, PEDJ.position, .9); }
      return; }
    /* P19 · silencio con el papel en la cabeza de Rocco; Marelvis se ríe; Julián lo recoge */
    if (t < 101.87) { rocco(t, { mira: t < 99.6 ? 0 : .4, cola: t < 98.4 ? 0 : 1.6, jadea: t < 98.4 ? 0 : 1 }); const cb = V3(OC + RX[0], 1.6, RX[1] + .04); pon(MA, MM[0] + .05, MM[1] + .1, PI / 2 + .2, 0); act(MA, t, t < tResp ? ['de_pie', 1.0] : ['reir_fuerte', t - tResp]); P3D.mirarA(MA, cb, .7);
      const u = andaHasta(JU, t, 98.0, 99.9, [1.15, -.3], [-.12, -.05]); if (u >= 1) { pon(JU, -.12, -.05, -1.75, 0); act(JU, t, ['recoger', Math.min(1.3, t - 99.9)]); } P3D.mirarA(JU, cb, .8);
      PEDJ.visible = true; if (t < 100.6) { PEDJ.position.copy(cb); PEDJ.rotation.set(.15, .4, .1); } else { PEDJ.position.copy(mh(JU, 'D')).add(V3(0, .03, 0)); PEDJ.rotation.set(1.2, -1.75, 0, 'YXZ'); } return; }
    /* P20 · Julián corrige el pedido en el computador */
    if (t < 106.87) { pon(JU, JM[0], JM[1], 0, 0); act(JU, t, ['de_pie', t]); for (const [l, dx] of [['D', .12], ['I', -.12]]) man(JU, l, W(MO[0] + .25 + dx + .02 * Math.sin(t * 13 + dx * 30), 1.05 + .012 * Math.max(0, Math.sin(t * 15 + dx * 40)), MO[1] + .12), .9, 'relajada'); P3D.mirarA(JU, W(MO[0] + .25, 1.3, MO[1] - .1), .9);
      pon(MA, 1.05, -1.45, .6, 0); act(MA, t, [t < 105.3 ? 'de_pie' : 'agree', t < 105.3 ? t : t - 105.3]); P3D.mirarA(MA, W(MO[0] + .25, 1.3, MO[1] - .1), .8); rocco(t); return; }
    /* P21 · Julián le da un premio a Rocco */
    if (t < 112.6) { pon(JU, .2, .05, -2.14, 0); act(JU, t, ['de_pie', t]); const k = U(107.4, 108.4, t) * (1 - U(110.2, 110.8, t)), p0 = W(RX[0] + .2, 1.45, RX[1] + .2); man(JU, 'D', p0, k * .95, 'agarre'); if (t < 110.1) { PRE.visible = true; PRE.position.copy(mh(JU, 'D')); } P3D.mirarA(JU, W(RX[0], 1.4, RX[1]), .85);
      const come = t > 109.6 && t < 111.2; rocco(t, { mira: .5 * U(107.6, 108.6, t), baja: come ? .35 : 0, jadea: come ? .9 * Math.abs(Math.sin(t * 9)) : .6, cola: 1.8 }); pon(MA, MM[0], MM[1], PI / 2 + .2, 0); act(MA, t, ['de_pie', t]); P3D.mirarA(MA, W(RX[0], 1.4, RX[1]), .7); return; }
    /* P22 · Rocco ladea la cabeza: moquillo otra vez */
    if (t < 116.58) { rocco(t, { ladea: .45 * U(tMoq3 - .2, tMoq3 + .3, t) - .2 * U(112.8, 113.4, t) * (1 - U(113.8, 114.3, t)), mira: .15, jadea: .3, cola: .6 }); pon(MA, MM[0], MM[1], PI / 2, 0); act(MA, t, ['de_pie', t]); return; }
    /* P23 · se despiden con Rocco en el piso */
    pon(MA, -.55, .65, 0, 0); act(MA, t, ['saludar', Math.max(0, t - tOut)]); pon(JU, .55, .65, 0, 0); act(JU, t, ['saludar', t - tOut + .5]); rocco(t, { x: OC + .0, y: 0, z: .85, giro: 0, jadea: 1, cola: 2, mira: .3 * Math.sin(t * 1.5) });
  };
  /* frascos usados acostados en la bandeja: tres de rabia y tres de parvovirus */
  const usados = (q, ry) => { const c = Math.cos(ry), s = Math.sin(ry); [[-.11, CR], [-.11, CR], [-.11, CR], [.07, CP], [.07, CP], [.07, CP]].forEach(([dx, col], i) => { const lx = dx + (i % 3) * .045 - .045, lz = .02 * ((i % 3) - 1); frasco(q.x + lx * c + lz * s, q.y + .028, q.z - lx * s + lz * c, col, ry + PI / 2 + .2 * (i % 2), PI / 2); }); };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pE = planoDe('E', 'ext', { m: 16, z: -3 }), pC = planoDe('C', 'int', { m: 4.5, z: -.6 }), pU = planoDe('C', 'cu', { m: 2.5, z: -.6 }), pT = planoDe('C', 'tur', { m: 2.5, z: -.3 });
  PLANOS = [
    pC(0, [1.75, 1.5, .55], [1.7, 1.25, -1.45], 40, [1.6, 1.48, .45], [1.7, 1.25, -1.45], 38, { x: 1.7, z: -1 }),
    pE(6.68, [5.0, 1.6, 7.0], [0, 2.2, -4], 50, [2.5, 2.4, 6.0], [0, 2.4, -4], 46, { x: 0, z: -2 }),
    pC(10.0, [.2, 1.5, 1.5], [-1.0, 1.35, -.6], 42, [.05, 1.5, 1.35], [-1.0, 1.35, -.6], 40, { x: -.9, z: -.6 }),
    pC(14.36, [1.0, 1.25, -.55], [.2, 1.0, -2.15], 38, [.9, 1.25, -.62], [.2, 1.0, -2.15], 36, { x: .1, z: -1.7 }),
    pU(19.89, [-.3, 1.42, .75], [-.55, 1.25, -.3], 36, [-.36, 1.4, .68], [-.55, 1.25, -.3], 34, { x: -.6, z: -.4 }),
    pC(25.54, [1.3, 1.5, .15], [1.65, 1.22, -1.0], 40, [1.4, 1.5, .05], [1.65, 1.22, -1.0], 38, { x: 1.6, z: -1 }),
    pU(30.89, [1.7, 1.5, -.3], [1.75, 1.42, -1.5], 36, [1.71, 1.5, -.4], [1.75, 1.42, -1.5], 34, { x: 1.7, z: -1.3 }),
    pU(34.39, [-.8, 1.55, -.95], [-1.45, 1.5, -.4], 36, [-.84, 1.55, -.9], [-1.45, 1.5, -.4], 34, { x: -1.3, z: -.4 }),
    pC(36.34, [-.3, 1.75, 2.2], [.5, 1.0, -.8], 50, [.0, 1.75, 2.1], [.7, 1.0, -.8], 50, { x: .2, z: -.4, m: 5 }),
    pC(44.7, [2.85, 1.5, -.82], [1.65, 1.3, -.88], 54, [2.8, 1.5, -.92], [1.65, 1.3, -.88], 52, { x: 1.7, z: -.9 }),
    pC(53.62, [1.1, 1.5, .4], [1.6, 1.22, -1.0], 42, [1.05, 1.5, .33], [1.6, 1.22, -1.0], 40, { x: 1.5, z: -.8 }),
    pC(60.66, [.35, 1.5, -.35], [-.2, 1.4, -1.5], 38, [.3, 1.5, -.42], [-.2, 1.4, -1.5], 36, { x: -.1, z: -1.4 }),
    pC(68.4, [1.0, 1.6, 1.9], [-.4, .95, -.4], 48, [.8, 1.6, 1.8], [-.4, .95, -.4], 48, { x: -.4, z: -.3 }),
    pT(73.3, [-.55, 1.55, .72], [-.8, .95, -.2], 44, [-.57, 1.53, .66], [-.8, .95, -.2], 42, { x: -.8, z: -.2 }),
    pC(78.01, [-.4, 1.5, .9], [-1.2, 1.1, -.4], 42, [-.45, 1.5, .8], [-1.2, 1.1, -.4], 40, { x: -1, z: -.4 }),
    pU(83.89, [1.6, 1.55, .2], [1.75, 1.45, -1.5], 36, [1.62, 1.55, .1], [1.75, 1.45, -1.5], 34, { x: 1.7, z: -1.2 }),
    pC(86.55, [2.85, 1.5, -.82], [1.65, 1.3, -.88], 54, [2.8, 1.5, -.9], [1.65, 1.3, -.88], 52, { x: 1.7, z: -.9 }),
    pC(88.41, [.85, 1.2, -.75], [.15, .95, -2.1], 42, [.7, 1.2, -.85], [.15, .95, -2.1], 40, { x: .1, z: -1.6 }),
    pC(93.65, [-.2, 1.45, 1.15], [-.9, 1.25, -.4], 44, [-.25, 1.45, 1.05], [-.9, 1.25, -.4], 42, { x: -.9, z: -.4 }),
    pC(97.74, [.3, 1.55, 1.75], [-.5, 1.15, -.4], 48, [.2, 1.55, 1.65], [-.5, 1.15, -.4], 48, { x: -.5, z: -.3 }),
    pC(101.87, [1.55, 1.45, -.05], [1.65, 1.2, -1.3], 40, [1.5, 1.45, -.12], [1.65, 1.2, -1.3], 38, { x: 1.5, z: -1.2 }),
    pC(106.87, [-.78, 1.42, .6], [.05, 1.3, -.1], 44, [-.74, 1.42, .55], [.05, 1.3, -.1], 42, { x: -.3, z: -.3 }),
    pU(112.6, [-.3, 1.42, .55], [-.5, 1.42, -.3], 34, [-.34, 1.42, .5], [-.5, 1.42, -.3], 32, { x: -.5, z: -.3 }),
    pC(116.58, [0, 1.45, 2.3], [0, 1.1, .4], 46, [0, 1.45, 2.1], [0, 1.1, .4], 46, { x: 0, z: .6 }),
    pE(121.5, [2.5, 1.8, 5.5], [0, 2.4, -4], 48, [6, 9, 14], [0, 2, -8], 54, { x: 0, z: -2, m: 24 })];
  /* portada: Rocco estornuda y el papel vuela */
  fotoPortada = P.foto(() => { dibujar(96.1); dibujar(96.1); P.cam.position.set(OC - .2, 1.42, .95); P.cam.lookAt(OC - .75, 1.35, -.4); P.cam.fov = P.fovAncho(42); P.cam.updateProjectionMatrix(); return 96.1; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

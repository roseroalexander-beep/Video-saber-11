  /* ---------------------------- reparto (Rosario, siglo XXI) ---------------------------- */
  const R = await P3D.reparto({
    ne: { cuerpo: 'h', piel: 'media', pelo: '#b8b4ac', peinado: 'corto', barba: 'pelo', arrugas: .5, semilla: 701, ropa: { sup: { tipo: 'camisa', color: '#2f6fb0', manga: 'remangada' }, inf: { tipo: 'pantalon', color: '#3a4250' }, pies: { tipo: 'botas', color: '#4a3020' }, cabeza: { tipo: 'gorra', color: '#3a4a6a' } } },
    ro: { cuerpo: 'm', piel: 'morena', pelo: '#3a2618', peinado: 'cola', semilla: 704, ropa: { sup: { tipo: 'chaqueta', color: '#2f8a4a', interior: { color: '#f4efe4' } }, inf: { tipo: 'jean', color: '#3f6391' }, pies: { tipo: 'tenis', color: '#c8102e' } } },
    d1: { cuerpo: 'h', piel: 'clara', pelo: 'negro', peinado: 'corto', semilla: 707, ropa: { sup: { tipo: 'traje', color: '#4a3a6a', interior: { color: '#ffffff' } }, inf: { tipo: 'pantalon', color: '#2a2a3a' }, pies: { tipo: 'zapato', color: '#1a1a1a' } } },
    d2: { cuerpo: 'm', piel: 'triguena', pelo: '#4a2a18', peinado: 'mono', aretes: true, semilla: 710, ropa: { sup: { tipo: 'blusa', color: '#c8102e', manga: 'corta', cuello: 'redondo' }, inf: { tipo: 'falda', color: '#c8102e', largo: .75, vuelo: .25 }, pies: { tipo: 'zapato', color: '#1a1a1a' } } } }, P), { ne: NE, ro: RO, d1: D1, d2: D2 } = R; ACT.push(NE, RO, D1, D2);
  NE.gestos = [[-2, tAnt, 'concentracion'], [tAnt, tFal + 1.5, 'orgullo'], [tFal + 1.5, tQui, 'enojo'], [tQui, tSal2, 'sorpresa'], [tSal2, 999, 'alegria']];
  RO.gestos = [[-2, tS1, 'concentracion'], [tS1, tAnt, 'alegria'], [tAnt, tQui, 'preocupacion'], [tQui, tSal2, 'orgullo'], [tSal2, 999, 'risa']]; D1.gestos = D2.gestos = [[-2, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const camPos = () => P.cam.position.clone();
  const anda = (p, t, t0, a, b, clip = 'caminar', rit = 1, y = 0) => { if (t < t0) { pon(p, a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1]), y); act(p, t, ['de_pie', t]); return 0; } const u = camina(p, t, t0, a, b, clip, rit); p.raiz.position.y += y; return u; };
  const andaHasta = (p, t, t0, t1, a, b, clip = 'caminar', y = 0) => anda(p, t, t0, a, b, clip, Math.hypot(b[0] - a[0], b[1] - a[1]) / ((t1 - t0) * vel(p, clip)), y);
  const ruta = (p, t, L, clip = 'caminar', y = 0, ryF) => { let i = 0; while (i < L.length - 2 && t >= L[i + 1][0]) i++; const [t0, x0, z0] = L[i], [t1, x1, z1] = L[i + 1]; if (t >= L[L.length - 1][0]) { const [, xa, za] = L[L.length - 2], [, xb, zb] = L[L.length - 1]; pon(p, xb, zb, ryF ?? Math.atan2(xb - xa, zb - za), y); act(p, t, ['de_pie', t]); return 1; } return andaHasta(p, t, t0, t1, [x0, z0], [x1, z1], clip, y); };
  /* cargar el espejo de canto: el borde va adelante (dirección T), Romina adelante y Néstor atrás */
  const carga = (t, C, T, anda2) => { const Tn = T.clone().setY(0).normalize(), N = V3(-Tn.z, 0, Tn.x); espejo(C, N); const ry = Math.atan2(Tn.x, Tn.z);
    const pf = C.clone().addScaledVector(Tn, 1.55), pb = C.clone().addScaledVector(Tn, -1.55); pon(RO, pf.x, pf.z, ry + PI, 0); pon(NE, pb.x, pb.z, ry, 0); [RO, NE].forEach(p => act(p, t, anda2 ? [p === RO ? 'caminar_atras' : 'caminar', t] : ['de_pie', t]));
    const rf = C.clone().addScaledVector(Tn, 1.2), rb = C.clone().addScaledVector(Tn, -1.2); man(RO, 'D', rf.clone().add(V3(0, .25, 0)).addScaledVector(N, .04), 1, 'agarre'); man(RO, 'I', rf.clone().add(V3(0, -.2, 0)).addScaledVector(N, -.04), 1, 'agarre'); man(NE, 'D', rb.clone().add(V3(0, .25, 0)).addScaledVector(N, -.04), 1, 'agarre'); man(NE, 'I', rb.clone().add(V3(0, -.2, 0)).addScaledVector(N, .04), 1, 'agarre'); P3D.mirarA(RO, cab(NE), .4); P3D.mirarA(NE, rb, .5); };
  /* el espejo pasa en diagonal: su plano contiene la diagonal de la puerta (1, 2,4) y la dirección de paso */
  const DGN = V3(PA, PH, 0).normalize(), NDG = V3(PH, -PA, 0).normalize();
  const bailan = (t, x, z, ph = 0) => { const a = t * .5 + ph, c = V3(x + .25 * Math.cos(a * 2), 0, z + .25 * Math.sin(a * 2)); pon(D1, c.x + .2 * Math.cos(a), c.z + .2 * Math.sin(a), Math.atan2(-Math.cos(a), -Math.sin(a)), 0); pon(D2, c.x - .2 * Math.cos(a), c.z - .2 * Math.sin(a), Math.atan2(Math.cos(a), Math.sin(a)), 0); act(D1, t, ['bailar', t * .6]); act(D2, t, ['bailar', t * .6 + .3]); man(D1, 'I', cab(D2).add(V3(0, -.05, 0)).addScaledVector(der(D1), -.3), 1, 'agarre'); man(D2, 'D', mh(D1, 'I'), 1, 'agarre'); man(D1, 'D', junto(D2, -.1, -.1, -.45), 1, 'abierta'); P3D.mirarA(D1, cab(D2), .6); P3D.mirarA(D2, cab(D1), .6); };
  const milonga = t => { for (let i = 0; i < 10; i++) { const a = t * .3 + i * .63, r = 2.4 + .6 * (i % 2), x = r * Math.cos(a), z = -7.5 + r * .6 * Math.sin(a); BAI.pon(x, 0, z, 1, [0, -a + .3 * Math.sin(t * 3 + i), .04 * Math.sin(t * 4 + i)], ['#c8102e', '#2a2a3a', '#7a3ab0', '#1a1a1a', '#e8a818'][i % 5], ['#f0c8a0', '#c99870', '#8a5a3a', '#d8a878'][i % 4]); } };
  /* ---------- la vida de Rosario ---------- */
  const noche = t => t >= tResp - .05;
  const vida = t => { ESP.visible = false; CINTA.visible = false; const adentro = P.cam.position.z < -.2; LUZI.forEach(l => l.intensity = adentro ? (noche(t) ? 3.2 : 2.4) : .25); FAROL.forEach(m => m.material.emissiveIntensity = noche(t) ? 2.5 : 0); ARA.forEach((g, i) => g.rotation.y = .1 * Math.sin(t * .5 + i)); };
  /* ---------------------------- Rosario (S) ---------------------------- */
  ESCENA.S = t => { [NE, RO, D1, D2].forEach(p => p.raiz.position.y = -60); vida(t);
    /* P1–P2 · la calle, el salón El Bandoneón y el camión */
    if (t < tMil - .05) { pon(NE, 5.6, 3.6, -.6, 0); act(NE, t, ['de_pie', t]); P3D.mirarA(NE, W(0, 3, 0), .6); pon(RO, 3.8, 4.4, .4, 0); act(RO, t, ['esperar_joven', t]); return; }
    /* P3 · adentro: la pareja ensaya; la pared vacía espera el espejo */
    if (t < tDia - .05) { bailan(t, -1.5, -6.5); return; }
    /* P4 · el espejo brilla dentro del camión; Romina abre las puertas */
    if (t < tNes - .05) { espejo(V3(4.9, 1.95, 6.0), V3(1, 0, 0)); pon(RO, 3.9, 4.9, .8, 0); act(RO, t, ['de_pie', t]); P3D.mirarA(RO, ESP.position, .8); pon(NE, 3.6, 7.0, 2.3, 0); act(NE, t, ['de_pie', t]); P3D.mirarA(NE, ESP.position, .6); return; }
    /* P5 · lo bajan del camión */
    if (t < tPue - .05) { const k = U(tNes + .3, tNes + 2.5, t), C = V3(lp(4.9, 3.5, k), lp(1.95, 1.4, k), lp(6.0, 5.2, k)); carga(t, C, V3(-.7, 0, -.7), false); return; }
    /* P6 · la puerta: Romina mide el ancho y el alto */
    if (t < tRig - .05) { espejo(V3(3.4, 1.3, 5.3), V3(.7, 0, .7)); pon(NE, 4.5, 4.4, -.8, 0); act(NE, t, ['de_pie', t]); man(NE, 'I', V3(3.4, 1.3, 5.3).add(V3(.62, .55, -.62)), 1, 'agarre'); P3D.mirarA(NE, W(0, 1.5, 0), .5); pon(RO, -.2, .75, PI, 0); act(RO, t, ['de_pie', t]); const a = W(-PW, .05, .03); if (t < tAlt - .3) { const k = U(tAnc - .4, tAnc + .2, t); cinta(a.clone().add(V3(0, .9, 0)), a.clone().add(V3(2 * PW * k + .001, .9, 0))); man(RO, 'D', CINTA.position.clone().addScaledVector(V3(1, 0, 0), PW * k), 1, 'agarre'); } else { const k = U(tAlt - .3, tAlt + .4, t); cinta(a, a.clone().add(V3(0, PHh * k + .001, 0))); man(RO, 'D', W(-PW, Math.max(.9, PHh * k), .06), 1, 'agarre'); } P3D.mirarA(RO, CINTA.position, .8); return; }
    /* P7 · rígido: se puede inclinar, pero no doblar */
    if (t < tPro - .05) { const inc = .25 * U(tInc, tInc + .6, t) * (1 - U(tInc + 1.4, tInc + 1.9, t)), C = V3(2.2, 1.4, 3.4), Tn = V3(-.7, 0, -.7).normalize(); carga(t, C, Tn, false); ESP.rotateY(0); ESP.rotateX(inc); if (t > palabra('doblar', tInc) - .3) { const k = Math.sin((t - tInc) * 30) * .02 * (1 - U(palabra('doblar', tInc), palabra('doblar', tInc) + 1, t)); ESP.position.x += k; } return; }
    /* P8 · ¿pasa? el espejo de frente a la puerta: más alto que ella */
    if (t < tO[0] - .05) { const C = V3(0, 1.4, 1.6); espejo(C, V3(0, 0, 1)); pon(RO, -1.55, 1.6, PI / 2, 0); pon(NE, 1.55, 1.6, -PI / 2, 0); act(RO, t, ['de_pie', t]); act(NE, t, ['de_pie', t]); man(RO, 'D', V3(-1.2, 1.55, 1.62), 1, 'agarre'); man(NE, 'I', V3(1.2, 1.55, 1.62), 1, 'agarre'); P3D.mirarA(NE, W(0, 2.4, 0), .7); P3D.mirarA(RO, W(0, 2.4, 0), .7); return; }
    /* P9–P10 · adentro: la pareja baila; el bandoneón y las arañas */
    if (t < tO[3] - .05) { bailan(t, 0, -6.5); return; }
    /* P11 · Néstor se rasca la cabeza frente a la puerta */
    if (t < tS1 - .05) { espejo(V3(0, 1.4, 1.6), V3(0, 0, 1)); pon(NE, 1.55, 1.9, -PI / 2 - .4, 0); act(NE, t, ['de_pie', t]); man(NE, 'D', cab(NE).add(V3(0, .1, 0)).addScaledVector(der(NE), .06 * Math.sin(t * 12)), 1, 'abierta'); P3D.mirarA(NE, W(0, 2.4, 0), .8); pon(RO, -1.55, 1.6, PI / 2, 0); act(RO, t, ['de_pie', t]); return; }
    /* P12 · PASO 1: Romina lo pone de canto */
    if (t < tS2 - .05) { const k = U(tCan - .4, tCan + .6, t), C = V3(0, 1.4, 1.7), N = V3(Math.sin(k * PI / 2), 0, Math.cos(k * PI / 2)); espejo(C, N); const T = V3(N.z, 0, -N.x); pon(RO, C.x - T.x * 1.55, C.z - T.z * 1.55 + .3 * (1 - k), Math.atan2(T.x, T.z), 0); act(RO, t, ['de_pie', t]); man(RO, 'D', C.clone().addScaledVector(T, -1.22).add(V3(0, .2, 0)), 1, 'agarre'); man(RO, 'I', C.clone().addScaledVector(T, -1.22).add(V3(0, -.25, 0)), 1, 'agarre');
      pon(NE, 1.9, 3.4, -2.6, 0); act(NE, t, ['de_pie', t]); P3D.mirarA(NE, C, .6); P3D.mirarA(RO, C, .6); return; }
    /* P13 · PASO 2: Romina mide la diagonal de la puerta, de esquina a esquina */
    if (t < tS3 - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); pon(NE, 2.4, 3.6, -2.4, 0); act(NE, t, ['de_pie', t]); P3D.mirarA(NE, W(0, 1.2, 0), .6); const k = U(tDgn - .3, tDgn + 1.6, t), a = W(-PW, .02, .04), b = W(PW, PHh, .04); cinta(a, a.clone().lerp(b, Math.max(.001, k))); pon(RO, .1, .62, PI + .2, 0); act(RO, t, ['de_pie', t]); man(RO, 'D', a.clone().lerp(b, Math.max(.35, k)), 1, 'agarre'); P3D.mirarA(RO, a.clone().lerp(b, k), .8); if (t > tRai) { CAJ.visible = true; CAJ.position.copy(b).add(V3(0, -.04, .04)); } return; }
    /* P14 · PASO 3: se miran; Romina asiente */
    if (t < tSal - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); pon(NE, 1.3, 3.8, -2.8, 0); act(NE, t, ['de_pie', t]); pon(RO, .2, 2.6, 2.4, 0); act(RO, t, ['explicar_calma', t - tS3]); P3D.mirarA(NE, cab(RO), .8); P3D.mirarA(RO, cab(NE), .8); return; }
    /* P15 · TURNO: de canto e inclinado de la esquina de abajo a la de arriba: entra con 10 cm de sobra */
    if (t < tAnt - .05) { const ki = U(tPone + .3, tAba + 1.2, t), kp = U(tArr - .2, tSob + 1.2, t), C = V3(0, 1.2, lp(1.6, -1.4, kp)), N = V3(1, 0, 0).lerp(NDG, ki).normalize(); espejo(C, N);
      pon(RO, -.2 + .1 * kp, lp(2.9, 1.2, kp), PI, 0); act(RO, t, [kp > 0 && kp < 1 ? 'empujar' : 'de_pie', t]); man(RO, 'D', C.clone().add(V3(.25, .1, 1.24 * (1 - .3 * kp))), 1, 'agarre'); man(RO, 'I', C.clone().add(V3(-.25, -.1, 1.24 * (1 - .3 * kp))), 1, 'agarre'); pon(NE, 1.6, 3.4, -2.6, 0); act(NE, t, ['de_pie', t]); P3D.mirarA(NE, C, .7);
      EP(7, '2,5 m', .85, 2.3, .4, '#c8102e', U(tPone + .5, tPone + .9, t) * (1 - U(tSob + 1.5, tSob + 1.8, t)), .26); EP(8, '2,6 m', -1.05, 1.5, .3, '#2f6fb0', U(tAba, tAba + .4, t) * (1 - U(tSob + 1.5, tSob + 1.8, t)), .26); EP(9, '10 cm de sobra', 0, 3.0, .5, '#2f8a4a', U(tSob, tSob + .4, t), .3); cinta(W(-PW, .02, .06), W(PW, PHh, .06)); return; }
    /* P16 · HUMOR (antes): Néstor mide la altura: 2,40 */
    if (t < tNo - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); pon(NE, -.85, .7, PI - .5, 0); act(NE, t, ['de_pie', t]); const k = U(tMide - .2, tMide + .8, t), a = W(-PW, .02, .06); cinta(a, a.clone().add(V3(0, Math.max(.001, PHh * k), 0))); man(NE, 'D', a.clone().add(V3(0, Math.max(1.0, PHh * k), 0)), 1, 'agarre'); P3D.mirarA(NE, CINTA.position.clone().add(V3(0, .5, 0)), .8); pon(RO, 2.6, 4.2, -2.2, 0); act(RO, t, ['esperar_joven', t]); return; }
    /* P17 · «No pasa: le faltan 10 centímetros» */
    if (t < tSer - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); pon(NE, -.4, 1.4, .3, 0); act(NE, t, ['hablar_gestos', t - tNo]); man(NE, 'D', cab(NE).addScaledVector(fre(NE), .3).addScaledVector(der(NE), .15).add(V3(.04 * Math.sin(t * 18), .05, 0)), U(tNo - .1, tNo + .2, t), 'senalar'); P3D.mirarA(NE, camPos(), .6); return; }
    /* P18 · ya viene del camión con el serrucho (cámara lenta y viñeta roja) */
    if (t < tQui - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); const u = ruta(NE, t, [[tSer - .1, 4.6, 4.4], [tSer + 2.6, .95, .9]], 'caminar_seguro', 0, -2.4); SERR.visible = true; const lev = U(tSer + 2.6, tSer + 3.4, t), m = u < 1 ? junto(NE, .25, .3, -.65) : W(.62, 2.3 * lev + 1.2 * (1 - lev), .2); man(NE, 'D', m, 1, 'agarre'); SERR.position.copy(mh(NE, 'D')); SERR.rotation.set(0, NE.raiz.rotation.y - PI / 2, u < 1 ? -.3 : .6 * lev); P3D.mirarA(NE, u < 1 ? W(0, 2.4, 0) : W(.56, 2.4, 0), .8);
      pon(RO, 2.6, 4.2, -2.2, 0); act(RO, t, ['de_pie', t]); P3D.mirarA(RO, cab(NE), .7); return; }
    /* P19 · Romina le quita el serrucho y le muestra la diagonal */
    if (t < tSal2 - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); pon(NE, .95, .95, -2.6, 0); act(NE, t, ['de_pie', t]); const ru = ruta(RO, t, [[tQui - .4, 2.6, 4.0], [tQui + .9, .2, 1.5]], 'correr', 0, PI - .3); SERR.visible = true; if (t < tQui + 1.0) { man(NE, 'D', W(.62, 2.2, .2), 1, 'agarre'); SERR.position.copy(mh(NE, 'D')); SERR.rotation.set(0, NE.raiz.rotation.y - PI / 2, .6); } else { man(RO, 'I', junto(RO, .1, -.3, -.7), 1, 'agarre'); SERR.position.copy(mh(RO, 'I')); SERR.rotation.set(0, RO.raiz.rotation.y + PI / 2, -1.2); }
      if (t > tMue - .3) { const k = U(tMue - .3, tMue + 1.2, t), a = W(-PW, .02, .06), b = W(PW, PHh, .06); cinta(a, a.clone().lerp(b, Math.max(.001, k))); man(RO, 'D', a.clone().lerp(b, Math.max(.4, k)), 1, 'agarre'); P3D.mirarA(NE, CINTA.position, .8); } P3D.mirarA(RO, cab(NE), .6); return; }
    /* P20 · el marco se salva; Néstor baila un tango con el serrucho */
    if (t < tResp - .05) { espejo(V3(3.1, 1.3, .55), V3(0, .18, 1)); const a = (t - tSal2) * .9; pon(NE, .8 + .3 * Math.cos(a), 2.2 + .3 * Math.sin(a), -a * 2, 0); act(NE, t, [t > tBai - .3 ? 'bailar' : 'de_pie', (t - tBai) * .6]); SERR.visible = true; man(NE, 'D', junto(NE, .45, .2, -.25), 1, 'agarre'); man(NE, 'I', junto(NE, .3, -.25, -.15), 1, 'abierta'); SERR.position.copy(mh(NE, 'D')); SERR.rotation.set(PI / 2, NE.raiz.rotation.y, 0); P3D.mirarA(NE, SERR.position.clone().add(V3(0, .3, 0)), .6);
      pon(RO, -.9, 2.6, .8, 0); act(RO, t, ['reir_fuerte', t - tSal2]); return; }
    /* P21–P23 · noche de milonga: el espejo colgado, las parejas y Néstor con su serrucho */
    espejo(V3(0, 2.7, IZ1 + .14), V3(0, 0, 1)); bailan(t, -1.2, -7.2); milonga(t);
    const a = (t - tResp) * .7; pon(NE, 2.4 + .4 * Math.cos(a), -5.2 + .4 * Math.sin(a), -a * 2, 0); act(NE, t, ['bailar', t * .6]); SERR.visible = true; man(NE, 'D', junto(NE, .45, .2, -.25), 1, 'agarre'); SERR.position.copy(mh(NE, 'D')); SERR.rotation.set(PI / 2, NE.raiz.rotation.y, 0);
    pon(RO, 5.1, -4.7, -1.3, 0); act(RO, t, [t < tDc ? 'aplaudir' : 'reirse', t - tResp]); P3D.mirarA(RO, cab(NE), .6);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pT = planoDe('S', 'tar', { m: 10, z: 2 }), pI = planoDe('S', 'sal', { m: 8, z: -6, near: .05 }), pN = planoDe('S', 'noc', { m: 8, z: -6, near: .05 });
  PLANOS = [
    pT(0, [-6.5, 2.2, 11], [1, 2.8, 0], 44, [-5.0, 2.4, 10.4], [1, 2.8, 0], 44, { x: 2, z: 3, m: 10 }),
    pT(tRos - .05, [-12, 7, 16], [2, 3, 2], 44, [-7, 4.5, 14], [2, 3, 2], 44, { x: 0, z: 6, m: 14 }),
    pI(tMil - .05, [0, 1.8, -1.6], [-1.2, 1.6, -10], 46, [1.2, 1.9, -2.2], [-.8, 1.8, -10], 46, { x: 0, z: -7, m: 8 }),
    pT(tDia - .05, [1.6, 1.9, 6.4], [4.9, 1.9, 6.0], 40, [2.1, 1.9, 6.3], [4.9, 1.9, 6.0], 38, { x: 4, z: 5.5, m: 5 }),
    pT(tNes - .05, [.8, 1.8, 7.8], [4.0, 1.4, 5.4], 42, [1.0, 1.7, 7.4], [3.6, 1.4, 5.2], 42, { x: 3.5, z: 5, m: 6 }),
    pT(tPue - .05, [.4, 1.55, 3.2], [0, 1.3, 0], 44, [.5, 1.5, 2.9], [0, 1.3, 0], 42, { x: 0, z: 1, m: 4 }),
    pT(tRig - .05, [4.6, 1.7, 1.8], [2.2, 1.4, 3.4], 42, [4.4, 1.7, 1.6], [2.2, 1.4, 3.4], 40, { x: 2.2, z: 3.2, m: 5 }),
    pT(tPro - .05, [0, 1.7, 6.6], [0, 1.7, 0], 44, [0, 1.65, 6.2], [0, 1.7, 0], 44, { x: 0, z: 2, m: 5 }),
    pI(tO[0] - .05, [-3.6, 1.5, -3.2], [0, 1.4, -6.8], 40, [-2.6, 1.5, -3.0], [.4, 1.4, -6.8], 40, { x: 0, z: -6.5, m: 5 }),
    pI(tO[2] - .05, [-1.5, 1.35, -11.0], [-.6, 1.05, -12.6], 36, [-1.2, 1.4, -11.2], [-.6, 1.05, -12.6], 34, { x: -.6, z: -12, m: 4 }),
    pT(tO[3] - .05, [3.4, 1.7, 4.2], [1.4, 1.6, 1.8], 38, [3.2, 1.7, 4.0], [1.4, 1.6, 1.8], 36, { x: 1.4, z: 2, m: 4 }),
    pT(tS1 - .05, [2.8, 1.6, 4.6], [0, 1.4, 1.7], 42, [2.4, 1.6, 4.9], [0, 1.4, 1.7], 42, { x: 0, z: 2, m: 5 }),
    pT(tS2 - .05, [.9, 1.5, 3.3], [0, 1.25, 0], 46, [.7, 1.5, 3.1], [0, 1.25, 0], 46, { x: 0, z: 1, m: 4 }),
    pT(tS3 - .05, [3.4, 1.6, 5.4], [.7, 1.5, 3.0], 40, [3.2, 1.6, 5.2], [.7, 1.5, 3.0], 38, { x: .8, z: 3, m: 4 }),
    pT(tSal - .05, [2.6, 1.7, 3.6], [0, 1.2, 0], 46, [2.3, 1.6, 3.3], [0, 1.2, -.2], 46, { x: 0, z: 0, m: 5 }),
    pT(tAnt - .05, [.8, 1.6, 2.5], [-.6, 1.4, .3], 42, [.7, 1.6, 2.3], [-.6, 1.5, .3], 40, { x: -.6, z: .6, m: 3 }),
    pT(tNo - .05, [-.2, 1.65, 3.0], [-.4, 1.6, 1.4], 34, [-.25, 1.65, 2.8], [-.4, 1.6, 1.4], 32, { x: -.4, z: 1.4, m: 3 }),
    pT(tSer - .05, [-1.4, 1.6, 4.2], [2.6, 1.3, 2.6], 44, [-1.2, 1.7, 3.2], [.6, 1.7, .5], 42, { x: 1.5, z: 2.5, m: 5 }),
    pT(tQui - .05, [-1.6, 1.6, 3.8], [.5, 1.5, 1.0], 42, [-1.4, 1.6, 3.6], [.4, 1.4, .8], 42, { x: .5, z: 1.5, m: 4 }),
    pT(tSal2 - .05, [-1.6, 1.6, 5.2], [.6, 1.3, 2.2], 42, [-1.2, 1.7, 5.0], [.6, 1.3, 2.2], 42, { x: .5, z: 2.2, m: 4 }),
    pN(tResp - .05, [0, 2.6, -1.4], [0, 1.6, -10], 50, [1.5, 2.3, -2.2], [0, 1.6, -10], 48, { x: 0, z: -7, m: 8 }),
    pN(tDc - .05, [.6, 1.9, -9.0], [0, 2.7, -13.86], 40, [-.6, 1.8, -9.4], [0, 2.6, -13.86], 38, { x: 0, z: -10, m: 6 }),
    pN(tDd - .05, [4.6, 1.6, -3.0], [2.4, 1.3, -5.2], 40, [4.2, 1.6, -3.2], [2.4, 1.3, -5.2], 38, { x: 2.5, z: -5, m: 4 }),
    pN(tOut - .05, [-4, 1.8, 12], [0, 3, 0], 44, [-6, 9, 18], [0, 3, 0], 48, { x: 0, z: 4, m: 14 })];
  /* portada: Néstor con el serrucho frente al marco; Romina llega corriendo */
  fotoPortada = P.foto(() => { const tt = tSer + 2.9; dibujar(tt); dibujar(tt); P.cam.position.set(-1.3, 1.7, 3.4); P.cam.lookAt(.5, 1.6, .7); P.cam.fov = P.fovAncho(44); P.cam.updateProjectionMatrix(); return tt; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

  /* ---------------------------- reparto: la instructora Shanice (29, raizal) y don Leopoldo (63, turista) ---------------------------- */
  const VS = P3D.VESTUARIO3D, BZ = VS.buzoArrecife;
  const R = await P3D.reparto({
    sh: { cuerpo: 'm', piel: 'oscura', pelo: 'negro', peinado: 'mono', semilla: 41, ropa: Object.assign({}, BZ, { sup: Object.assign({}, BZ.sup, { vivo: '#0b8a96' }), extra: { chaleco: '#0b8a96', chalecoLiso: true } }) },
    le: { cuerpo: 'h', piel: 'media', pelo: 'castanoClaro', peinado: 'corto', barba: 'pelo', semilla: 52, ropa: Object.assign({}, BZ, { sup: Object.assign({}, BZ.sup, { vivo: '#f2b233' }), extra: { chaleco: '#e8741a', chalecoLiso: true } }) } }, P), { sh: SH, le: LE } = R; ACT.push(SH, LE);
  SH.gestos = [[-2, 28.3, 'concentracion'], [28.3, 56.9, 'concentracion'], [56.9, 65.5, 'alegria'], [65.5, 77.9, 'preocupacion'], [77.9, 999, 'alegria']];
  LE.gestos = [[-2, 28.3, 'alegria'], [28.3, 65.5, 'alegria'], [65.5, 73.6, 'concentracion'], [73.6, 79.6, 'sorpresa'], [79.6, 82.8, 'sorpresa'], [82.8, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; };
  const camPos = () => P.cam.position.clone();
  /* el equipo se cuelga de los huesos una sola vez (de pie, mirando a +z): así sigue a la cabeza aunque después la giren mirarA o los gestos */
  FO.set = 'U'; const fija = (o, p, hueso, off) => { const b = p.huesos[hueso]; o.position.copy(b.getWorldPosition(V3())).add(V3(...off)); o.quaternion.identity(); o.scale.setScalar(1); o.visible = true; o.updateMatrixWorld(true); b.attach(o); };
  for (const [p, E] of [[SH, KS], [LE, KL]]) { pon(p, 0, 0, 0, 0); act(p, 0, ['de_pie', 0]); p.raiz.updateMatrixWorld(true); fija(E.tq, p, 'Spine2', [0, -.05, -.2]); fija(E.mk, p, 'Head', [.008, .066, .19]); fija(E.rg, p, 'Head', [.008, -.022, .2]); fija(E.al[0], p, 'LeftFoot', [0, -.07, -.03]); fija(E.al[1], p, 'RightFoot', [0, -.07, -.03]); }
  const KITS = [KS, KL], ocultaKits = () => KITS.forEach(E => { E.ma.visible = false; });
  /* manómetro en la mano izquierda, mirando a la cámara; v = 1 lleno, .25 reserva */
  const mano = (p, E, v) => { E.pan.dib('m' + Math.round(v * 200), tMan(v)); const h = mh(p, 'I'); E.ma.visible = true; E.ma.position.copy(h).addScaledVector(fre(p), .04); E.ma.lookAt(camPos()); };
  /* buzo flotando (de pie en el agua) o nadando (acostado boca abajo): pitch 0…π/2 */
  /* «nadar» ya viene acostado (cabeza hacia +z); «flotar» trae la cabeza a la altura de la raíz: se sube 1,58 m para que cadera y cabeza coincidan con los clips de pie */
  const bucea = (p, t, cx, cy, cz, ry, pitch, clip, tc) => { pon(p, cx, cz, ry, cy); act(p, t, [clip, tc ?? t]); p.raiz.rotation.set(pitch, ry, 0, 'YXZ'); };
  const flota = (p, E, t, x, y, z, ry, o = {}) => { const dy = (o.clip || 'flotar') === 'flotar' ? 1.58 : 0; pon(p, x, z, ry, y + dy + .03 * Math.sin(t * 1.1 + (o.f || 0))); act(p, t, [o.clip || 'flotar', o.tc ?? t]); p.raiz.rotation.set(o.pitch || .12, ry, 0, 'YXZ'); };
  const nada = (p, E, t, x, y, z, ry, o = {}) => { bucea(p, t, x, y, z, ry, o.pitch ?? -.08, o.clip || 'nadar', o.tc ?? t); };
  /* burbujas: ráfagas cada `cada` segundos desde el regulador */
  const PEND = [], burbujas = (...a) => PEND.push(a), burbujas0 = (E, t, cada = 3.2, f = 0) => { const m0 = E.rg.getWorldPosition(V3()), q0 = E.rg.getWorldQuaternion(new THREE.Quaternion()); for (let k = 0; k < 2; k++) { const t0 = (Math.floor((t - f) / cada) - k) * cada + f, u = t - t0; if (u < 0) continue; for (let i = 0; i < 8; i++) { const m = V3(i % 2 ? .12 : -.12, .02, -.07).applyQuaternion(q0).add(m0), v = 1.1 + .4 * hash(i + k * 13), y = m.y + u * v, x = m.x + .06 * Math.sin(u * 5 + i) + (hash(i * 3) - .5) * .12 * u, z = m.z + (hash(i * 7) - .5) * .12 * u; if (y < YS - .05) BUR.pon(x, y, z, .6 + 1.2 * hash(i * 11) + u * .15); } } };
  /* el arrecife vivo en cada cuadro */
  const vida = t => { tCau.offset.set(t * .03, t * .016); tCau2.offset.set(-t * .022, t * .027); tSup.offset.set(t * .01, t * .006); HAZ.forEach((m, i) => { m.material.opacity = .12 + .06 * Math.sin(t * .7 + i); });
    [[0, '#2f6fb8', -2, 2.2, -4, 2.6, .25], [1, '#f2c230', 3, 1.4, -5, 1.8, -.3], [2, '#f0f0e0', -5, 3.0, 2, 2.2, .18]].forEach(([s, col, cx, cy, cz, rr, w]) => { for (let i = 0; i < 22; i++) { const a = t * w + i * .29 + .4 * Math.sin(i), r = rr + .35 * Math.sin(i * 2.3), x = cx + r * Math.cos(a), z = cz + r * Math.sin(a) * .6, y = cy + .25 * Math.sin(i * 1.7 + t), vx = -Math.sin(a) * Math.sign(w), vz = Math.cos(a) * .6 * Math.sign(w); CAR.pon(x, y, z, .7 + .2 * hash(i), [0, Math.atan2(-vz, vx), .1 * Math.sin(t * 6 + i)], col); } });
    const ra = t * .16; RAY.position.set(5 * Math.cos(ra) - 1, .9 + .2 * Math.sin(t * .5), 4 * Math.sin(ra) - 4); RAY.rotation.y = Math.atan2(-5 * Math.sin(ra), 4 * Math.cos(ra)) + PI; RAY.ala(t * 2.2); };
  /* tortuga: cruza el arrecife */
  const tortu = (t, x, y, z, g, n = 1) => { TOR.g.visible = true; TOR.pose(t, { x, y, z, giro: g, nada: n }); };
  /* pez loro: sobre una posición, picotea */
  const loro = (x, y, z, ry, t, pic = 0) => { LORO.visible = true; LORO.position.set(x + .03 * pic * Math.sin(t * 22), y + .02 * Math.sin(t * 3), z); LORO.rotation.set(0, ry, 0); LORO.cola.rotation.y = .5 * Math.sin(t * 9); };
  /* ---------------------------- U · el arrecife ---------------------------- */
  const vestir = () => { [SH, LE].forEach(p => p.raiz.updateMatrixWorld(true)); PEND.splice(0).forEach(a => burbujas0(...a)); };
  ESCENA.U = t => { escU(t); vestir(); }; ESCENA.B = t => { escB(t); vestir(); };
  const escU = t => { PEND.length = 0; [SH, LE].forEach(fuera); ocultaKits(); vida(t); TOR.g.visible = false; LORO.visible = false;
    /* P1 · el descenso por el cabo del ancla; Leopoldo suelta burbujas sin parar */
    if (t < 7.6) { const d = U(0, 7.6, t); flota(SH, KS, t, 2.3, lp(3.9, 1.9, d), -1.9, .4); man(SH, 'D', V3(2.6, SH.raiz.position.y + 1.3, -2.2), .9, 'agarre'); flota(LE, KL, t, 1.6, lp(4.7, 2.5, d), -1.4, .2, { f: 1 }); burbujas(KS, t, 3.2); burbujas(KL, t, 1.2, .4); tortu(t, -3 + t * .25, 2.2, -5, PI / 2); return; }
    /* P3 · Shanice toca fondo y revisa el manómetro */
    if (t < 13.68) { flota(SH, KS, t, 0, .05, 0, 0, { pitch: .05 }); man(SH, 'I', V3(-.1, 1.35 + .1 * U(11.8, 12.6, t), .35), U(11.6, 12.4, t), 'agarre'); if (t > 11.9) mano(SH, KS, 1); P3D.mirarA(SH, t > 12 ? KS.ma.position : V3(0, 1, 2), .8); burbujas(KS, t, 3.2); flota(LE, KL, t, .95, .25, -2.7, -.4, { f: 1 }); burbujas(KL, t, 1.8, .7); return; }
    /* P4 · el manómetro lleno */
    if (t < 16.42) { flota(SH, KS, t, 0, .05, 0, 0, { pitch: .05 }); man(SH, 'I', V3(-.1, 1.45, .35), 1, 'agarre'); mano(SH, KS, 1); burbujas(KS, t, 3.2); return; }
    /* P5 · la regla: al llegar a la reserva, se sube */
    if (t < 21.83) { flota(SH, KS, t, -.2, .05, 0, PI / 2 - .2, { pitch: .05, clip: t > 19.6 ? 'senalar' : 'explicar_manos', tc: t - 16.4 }); P3D.mirarA(SH, cab(LE), .8); flota(LE, KL, t, 1.0, .15, .1, -PI / 2 + .2, { f: 1 }); P3D.mirarA(LE, cab(SH), .8); burbujas(KS, t, 3.2); burbujas(KL, t, 1.8, .7); return; }
    /* P6 · el arrecife: nadan sobre los corales */
    if (t < 28.34) { const u = (t - 21.83) * .35; nada(SH, KS, t, -3 + u, 1.3, -.5 - u * .3, 1.75); nada(LE, KL, t, -3.6 + u, 1.5, .3 - u * .3, 1.75, { tc: t + .4 }); burbujas(KS, t, 3.0); burbujas(KL, t, 1.0, .3); return; }
    /* P7 · ¿cuánto puede quedarse? Shanice mira su computador de buceo */
    if (t < 30.98) { flota(SH, KS, t, 0, .05, 0, 0, { pitch: .05 }); man(SH, 'I', V3(-.05, 1.3, .3), .9, 'agarre'); P3D.mirarA(SH, mh(SH, 'I'), .85); burbujas(KS, t, 3.2); return; }
    /* P8 · Leopoldo ve una tortuga (congelado en la pausa) */
    if (t < 38.12) { tortu(t, lp(-2.6, 1.6, U(30.98, 37.5, t)), 1.15, -.95, PI / 2); flota(LE, KL, t, -.6, .45, .5, PI - .4, { f: 1, clip: t > 31.6 ? 'senalar' : 'flotar', tc: t - 31.5 }); P3D.mirarA(LE, TOR.g.position, .85); flota(SH, KS, t, .5, .2, .9, PI - .1); P3D.mirarA(SH, TOR.g.position, .6); burbujas(KL, t, 1.0, .2); burbujas(KS, t, 3.2); return; }
    /* P9 · paso 1: nadan juntos sobre el arrecife */
    if (t < 46.08) { const u = (t - 38.12) * .25; nada(SH, KS, t, -2.5 + u, 1.3, .2 - u * .25, 1.82); nada(LE, KL, t, -3.1 + u, 1.45, -1.45 - u * .25, 1.82, { tc: t + .5 }); burbujas(KS, t, 3.0); burbujas(KL, t, 1.6, .3); return; }
    /* P10 · paso 2: Leopoldo respira el triple */
    if (t < 50.59) { flota(LE, KL, t, .9, -.05, .2, -.3, { f: 1 }); burbujas(KL, t, .8, .1); P3D.mirarA(LE, V3(0, 1.4, 1.5), .6); return; }
    /* P11 · paso 3: Shanice vuelve a mirar el manómetro */
    if (t < 56.91) { flota(SH, KS, t, 0, .05, 0, 0, { pitch: .05 }); man(SH, 'I', V3(-.1, 1.4, .35), U(50.8, 51.5, t), 'agarre'); if (t > 51.2) mano(SH, KS, .42); P3D.mirarA(SH, t > 51.2 ? KS.ma.position : mh(SH, 'I'), .8); burbujas(KS, t, 3.2); flota(LE, KL, t, 1.4, .5, -1.2, -.4, { f: 1 }); burbujas(KL, t, 1.6, .5); return; }
    /* P12 · TURNO: el manómetro llega a la reserva y Shanice da la señal de subir */
    if (t < 61.2) { flota(SH, KS, t, 0, .05, 0, 0, { pitch: .05, clip: t > 60.2 ? 'pulgar' : 'flotar', tc: t - 60.2 }); if (t < 60.2) { man(SH, 'I', V3(-.1, 1.4, .35), 1, 'agarre'); } mano(SH, KS, lp(.42, .25, U(57.2, 59.7, t))); burbujas(KS, t, 3.2);
      const ins = t < 59.6; EP(3, '10:30', ins ? -.075 : 0, ins ? 1.462 : 2.1, ins ? .38 : .1, AZU, U(t1030 - .1, t1030 + .3, t), ins ? .03 : .2); EP(2, 'reserva: 600 L', 0, 1.93, .1, ROJ, U(t600c - .1, t600c + .3, t), .22); return; }
    /* P13 · Shanice sube despacio por el cabo */
    if (t < 65.55) { const y = lp(.05, 1.6, U(61.2, 65.5, t)); flota(SH, KS, t, 2.35, y, -1.9, .3, { pitch: .08 }); man(SH, 'D', V3(2.6, y + 1.35, -2.2), .95, 'agarre'); P3D.mirarA(SH, V3(1.0, 1.0, 0), .6); burbujas(KS, t, 3.2); return; }
    /* P14 · Leopoldo hace su propia cuenta con los dedos */
    if (t < SLO[0]) { tortu(t, lp(-.5, -3.0, U(65.6, 71.5, t)), 1.6, -2.6, -PI / 2); flota(LE, KL, t, 1.0, -.02, .2, .2, { f: 1, clip: 'explicar_manos', tc: t - 65.5 }); P3D.mirarA(LE, t < 70.5 ? V3(1.2, 1.5, 1.6) : TOR.g.position, .8); burbujas(KL, t, 1.6, .2); return; }
    /* P15 · cámara lenta: se va detrás de la tortuga */
    if (t < 73.6) { const u = U(71.6, 72.3, t); nada(LE, KL, t, lp(.9, .3, u), lp(.6, 1.1, u), -.2 - .3 * u, -PI / 2 - .35, { pitch: lp(-.45, 0, u) }); burbujas(KL, t, 1.0, .2); tortu(t, -3.0, 1.6, -2.6, -PI / 2); return; }
    /* P16 · lo que pasaría: su tanque vacío en el fondo */
    if (t < 77.99) { flota(LE, KL, t, 0, .05, 0, 0, { pitch: .05, f: 1 }); man(LE, 'I', V3(-.1, 1.38, .35), 1, 'agarre'); mano(LE, KL, lp(.2, 0, U(74.2, 75.9, t))); P3D.mirarA(LE, KL.ma.position, .9); if (t < 75.6) burbujas(KL, t, 1.6, .2); return; }
    /* P17 · Shanice le muestra el manómetro; un pez loro le mordisquea las aletas */
    if (t < 82.85) { flota(SH, KS, t, -.15, .1, .45, PI / 2 + .3, { pitch: .06 }); man(SH, 'I', cab(LE, 0, -.1, 0).addScaledVector(fre(LE), .3), U(78.2, 78.9, t), 'agarre'); if (t > 78.6) mano(SH, KS, .25); P3D.mirarA(SH, cab(LE), .8);
      const pat = t > tMord && t < 81.0 ? 1 : 0; flota(LE, KL, t, 1.05, .25, .3, -PI / 2 - .2, { f: 1, clip: t > 81.6 ? 'pulgar' : 'flotar', tc: t - 81.6 }); if (pat) LE.raiz.position.y += .05 * Math.abs(Math.sin(t * 14)); P3D.mirarA(LE, t > 80.3 && t < 81.4 ? P3D.huesoEn(LE, 'RightFoot') : t < 78.8 ? (t > 78.6 ? KS.ma.position : mh(SH, 'I')) : cab(SH), .85);
      const f = P3D.huesoEn(LE, 'RightFoot'); loro(f.x - .25, f.y - .05, f.z + .12 * Math.sin(t * .8), PI / 2, t, t > tMord - .2 && t < 81.2 ? 1 : 0); burbujas(KS, t, 3.2); burbujas(KL, t, pat ? .5 : 1.4, .2); return; }
    /* P18 · suben juntos por el cabo */
    if (t < 84.9) { const y = lp(1.6, 3.0, U(82.85, 84.9, t)); flota(SH, KS, t, 2.35, y, -1.95, .3); man(SH, 'D', V3(2.6, y + 1.35, -2.2), .95, 'agarre'); flota(LE, KL, t, 1.75, y - .45, -2.75, .8, { f: 1 }); burbujas(KS, t, 3.2); burbujas(KL, t, 1.6, .4); return; }
    /* P19–P20 · parada de seguridad; la tortuga pasa junto a ellos */
    if (t < 91.5) { flota(SH, KS, t, 2.35, 3.4, -1.95, .3); man(SH, 'D', V3(2.6, 4.75, -2.2), .95, 'agarre'); flota(LE, KL, t, 1.75, 3.0, -2.75, .8, { f: 1, clip: t > 89.4 ? 'pulgar' : 'flotar', tc: t - 89.4 }); if (t > 87.8) tortu(t, lp(-1.0, 4.5, U(87.8, 91.5, t)), 3.9, -3.9, PI / 2); P3D.mirarA(LE, t > 88 ? TOR.g.position : cab(SH), .8); burbujas(KS, t, 3.2); burbujas(KL, t, 2.0, .4); return; }
  };
  /* ---------------------------- B · el bote ---------------------------- */
  const escB = t => { PEND.length = 0; [SH, LE].forEach(fuera); ocultaKits(); TOR.g.visible = false; LORO.visible = false; MAR.u.t.value = t; AG.VT.value = t; BOTE.position.y = .04 * Math.sin(t * 1.3); BOTE.rotation.set(.02 * Math.sin(t * 1.1), 0, .025 * Math.sin(t * .9));
    if (t < 10.26) { for (let i = 0; i < 30; i++) { const u = ((t * .9 + hash(i) * 3) % 1); BUR.pon(OB + 2.2 + .5 * Math.sin(i * 3), -.02 + u * .04, 1.2 + .5 * Math.cos(i * 5), .8 + 1.5 * u); } return; }
    if (t < 95.86) { flota(SH, KS, t, 1.65, -1.35, 1.0, PI / 2 + .4, { pitch: .1 }); flota(LE, KL, t, 2.35, -1.4, 1.6, PI / 2 - .2, { pitch: .1, f: 1, clip: t > 93.2 ? 'reir' : 'flotar', tc: t - 93.2 }); P3D.mirarA(LE, cab(SH), .7); P3D.mirarA(SH, camPos(), .6); return; }
    pon(SH, -.42, -.75, .35, .5); act(SH, t, ['saludar', t - tOut]); pon(LE, .42, -.3, .15, .5); act(LE, t, ['saludar', t - tOut + .4]);
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pU = planoDe('U', 'sub', { m: 6, z: -1 }), pC = planoDe('U', 'cer', { m: 3, z: 0 }), pB = planoDe('B', 'sup', { m: 14, z: 0 }), pT = planoDe('U', 'tur', { m: 2.5, z: .2 });
  PLANOS = [
    pU(0, [.8, 1.4, 2.6], [2.3, 4.6, -2.0], 52, [1.0, 1.5, 2.4], [2.3, 3.8, -2.0], 50, { x: 2, z: -2 }),
    pB(7.6, [7, 1.1, 9], [0, .8, 0], 46, [5, 1.4, 7], [0, .8, 0], 44, { x: 0, z: 0 }),
    pC(10.26, [.75, 1.45, 2.3], [.1, 1.15, 0], 42, [.6, 1.45, 2.1], [.1, 1.15, 0], 40, { x: .3, z: 0 }),
    pC(13.68, [-.06, 1.44, .68], [-.1, 1.45, .35], 32, [-.07, 1.44, .63], [-.1, 1.45, .35], 30, { x: 0, z: .3, m: 1.5, near: .03 }),
    pC(16.42, [.45, 1.3, 2.7], [.4, 1.2, 0], 46, [.5, 1.3, 2.5], [.4, 1.2, 0], 44, { x: .4, z: 0 }),
    pU(21.83, [-3.9, 2.0, 2.4], [-2.7, 1.35, -.3], 50, [-1.6, 2.1, 2.5], [-.5, 1.35, -1.0], 50, { x: -1.6, z: -.6, m: 7 }),
    pC(28.34, [.42, 1.45, 1.35], [-.03, 1.5, 0], 40, [.35, 1.44, 1.2], [-.03, 1.5, 0], 38, { x: 0, z: 0, near: .05 }),
    pU(30.98, [1.9, 1.75, -3.1], [-.2, 1.7, .6], 50, [1.6, 1.75, -2.9], [-.3, 1.7, .6], 50, { x: 0, z: -.3 }),
    pU(38.12, [1.7, 1.75, .35], [-2.2, 1.35, -.15], 48, [1.55, 1.72, .15], [-.9, 1.35, -.5], 46, { x: -.8, z: -.3 }),
    pC(46.08, [.45, 1.62, 1.8], [.9, 1.62, .2], 42, [.5, 1.62, 1.66], [.9, 1.62, .2], 40, { x: .9, z: .2 }),
    pC(50.59, [-.75, 1.55, 2.0], [0, 1.2, 0], 44, [-.65, 1.55, 1.85], [0, 1.2, 0], 42, { x: 0, z: 0 }),
    pT(56.91, [-.04, 1.42, .7], [-.07, 1.41, .35], 34, [-.05, 1.42, .64], [-.07, 1.41, .35], 32, { x: 0, z: .2, near: .03 }),
    pT(59.6, [.3, 1.66, 1.85], [0, 1.6, 0], 46, [.36, 1.7, 2.0], [0, 1.62, 0], 46, { x: 0, z: .2 }),
    pU(61.2, [1.4, .7, .9], [2.4, 2.4, -2.0], 52, [1.3, .75, .8], [2.4, 2.8, -2.0], 52, { x: 2, z: -1.5 }),
    pC(65.55, [1.4, 1.55, 1.7], [1.0, 1.42, .2], 40, [1.32, 1.55, 1.55], [1.0, 1.42, .2], 38, { x: 1, z: .2 }),
    pU(SLO[0], [2.6, 1.6, 2.8], [-.6, 1.2, -1.2], 50, [2.4, 1.6, 2.6], [-.8, 1.2, -1.2], 50, { x: 0, z: -.5 }),
    pC(73.6, [-.07, 1.38, .66], [-.1, 1.38, .35], 32, [-.08, 1.38, .62], [-.1, 1.38, .35], 30, { x: 0, z: .3, m: 1.5, near: .03 }),
    pC(77.99, [.55, 1.25, 2.7], [.45, 1.15, .35], 50, [.6, 1.2, 2.5], [.45, 1.1, .35], 48, { x: .45, z: .3 }),
    pU(82.85, [1.3, .5, .3], [2.5, 3.6, -2.2], 56, [1.3, .6, .2], [2.5, 4.2, -2.2], 56, { x: 2.4, z: -2 }),
    pC(84.9, [1.0, 4.3, 1.6], [2.6, 4.2, -2.1], 46, [1.1, 4.3, 1.4], [2.6, 4.2, -2.1], 46, { x: 2.5, z: -2 }),
    pC(88.0, [.2, 4.0, 1.9], [2.2, 4.1, -2.0], 50, [.4, 4.0, 1.8], [2.2, 4.1, -2.0], 50, { x: 2.2, z: -2 }),
    pB(91.5, [3.6, .55, 4.6], [1.8, .3, 1.2], 44, [3.4, .6, 4.3], [1.8, .3, 1.2], 42, { x: 1.5, z: 1 }),
    pB(95.86, [2.5, 2.75, 4.3], [0, 1.75, -.6], 40, [7, 8.5, 12], [-3, 0, -30], 54, { x: 0, z: 0, m: 20 })];
  /* portada: Shanice con el manómetro y el pez loro detrás de Leopoldo */
  fotoPortada = P.foto(() => { dibujar(80.4); dibujar(80.4); P.cam.position.set(.75, 1.4, 3.0); P.cam.lookAt(.45, 1.22, .35); P.cam.fov = P.fovAncho(50); P.cam.updateProjectionMatrix(); return 80.4; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

  /* ---------------------------- reparto (la cuidadora es la misma de la ilustración del Reto 10) ---------------------------- */
  const VS = P3D.VESTUARIO3D;
  const R = await P3D.reparto({
    nu: { cuerpo: 'm', piel: 'triguena', pelo: 'castano', peinado: 'cola', liga: '#f2b233', semilla: 2, ropa: VS.cuidadoraAcuario },
    pa: { cuerpo: 'h', piel: 'clara', pelo: 'negro', peinado: 'corto', semilla: 9, ropa: { sup: { tipo: 'polo', color: '#45b8b0', manga: 'corta', cuello: 'polo', colorCuello: '#0f7f8a', dentro: true }, inf: { tipo: 'pantalon', color: '#27364a' }, pies: { tipo: 'botas', color: '#f2b233', caucho: true }, extra: { carne: '#C8102E', correa: '#1c2530' }, cabeza: { tipo: 'gorra', color: '#f2b233' } } } }, P), { nu: NU, pa: PA } = R; ACT.push(NU, PA);
  NU.gestos = [[-2, 27.2, 'concentracion'], [27.2, 31, 'preocupacion'], [31, 74.6, 'concentracion'], [74.6, 94.5, 'alegria'], [94.5, 999, 'alegria']];
  PA.gestos = [[-2, 80, 'alegria'], [80, 87.7, 'concentracion'], [87.7, 91, 'alegria'], [91, 94.6, 'sorpresa'], [94.6, 99, 'preocupacion'], [99, 999, 'alegria']];
  /* ---------- atajos ---------- */
  const fuera = p => { p.raiz.position.y = -60; };
  const minC = t => 510 + 28 * cl(t / 75) + 2 * cl((t - 75) / 38);
  const hhmm = t => { const m = Math.floor(minC(t)); return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
  const lleva = (p, o, f = .34, y = -.78) => { o.visible = true; o.position.copy(junto(p, f, 0, y)); o.rotation.set(0, p.raiz.rotation.y, 0); man(p, 'D', junto(p, f - .02, .16, y + .3), 1, 'agarre'); man(p, 'I', junto(p, f - .02, -.16, y + .3), 1, 'agarre'); };
  const planilla = (p, o, k = 1) => { const q = junto(p, .32, -.04, -.42); man(p, 'I', q, k, 'agarre'); man(p, 'D', junto(p, .3, .12, -.48), k * .8, 'relajada'); o.visible = true; o.position.copy(mh(p, 'I')).addScaledVector(fre(p), .05).add(V3(0, .04, 0)); o.rotation.set(-1.0, p.raiz.rotation.y, 0, 'YXZ'); };
  const arco = (o, a, b, u, h) => { o.visible = true; o.position.lerpVectors(a, b, u); o.position.y += h * 4 * u * (1 - u); o.rotation.set(u * 9, u * 5, u * 3); };
  const camPos = () => P.cam.position.clone();
  /* ---------- los animales ---------- */
  const leoNada = (L, t, i, cy = -1.7) => { const w = .32, a = t * w + i * PI, rx = 5.0, rz = 1.6, x = rx * Math.cos(a), z = -3.2 + rz * Math.sin(a), y = cy + .55 * Math.sin(a * 2 + i), dx = -rx * Math.sin(a), dz = rz * Math.cos(a), dy = 1.1 * Math.cos(a * 2 + i); L.position.set(x, y, z); L.rotation.set(.25 * Math.sin(t * 1.3 + i), Math.atan2(-dz, dx), Math.atan2(dy, Math.hypot(dx, dz)) * .6, 'YZX'); aleteo(L, t, i, 1); };
  const aleteo = (L, t, i, k = 1) => { L.fd.forEach(g => { g.rotation.set(g.k * k * (.35 + .45 * Math.sin(t * 5 + i)), 0, k * .25 * Math.sin(t * 5 + i + .6)); }); L.ft.forEach(g => { g.rotation.set(0, .3 * k * Math.sin(t * 5 + i + 1), 0); }); };
  const leoSup = (L, x, z, ry, t, i, alza = .5) => { L.position.set(x, YAG - .22 + .03 * Math.sin(t * 2 + i), z); L.rotation.set(.06 * Math.sin(t * 1.4 + i), ry, alza, 'YZX'); aleteo(L, t, i, .35); };
  const CN = [[-3.9, -1.9], [-2.6, -3.1], [-1.3, -1.7]], CF = [[-3.6, -5.0], [-2.75, -5.25], [-1.9, -4.95]];
  const nutFlota = (N, t, i) => { const a = t * .18 + i * 2.1, kf = t > 76.4 && t < 80.6 ? U(76.4, 77.3, t) : 0, x = lp(CN[i][0] + .4 * Math.cos(a), CF[i][0], kf), z = lp(CN[i][1] + .4 * Math.sin(a), CF[i][1], kf); N.position.set(x, YAG + .02 + .025 * Math.sin(t * 1.7 + i), z); N.rotation.set(.08 * Math.sin(t * 1.3 + i), Math.atan2(-Math.cos(a), -Math.sin(a)), .05 * Math.sin(t + i), 'YZX'); N.pa.forEach(g => g.rotation.set(0, 0, .15 * Math.sin(t * 2 + i + g.k))); N.ca.rotation.set(0, .2 * Math.sin(t * .7 + i), .1 * Math.sin(t * .9)); };
  const pinIdle = (t, agita = 0, gira = 0) => PIN.forEach((p, i) => { const f = t * (1.6 + .2 * (i % 3)) + i * 1.7; p.rotation.z = (.05 + .12 * agita) * Math.sin(f * (1 + agita)); p.position.y = YAG + .6 + agita * .08 * Math.abs(Math.sin(f * 2.2)); p.rotation.y = lp(p.ry0 ?? (p.ry0 = p.rotation.y), PI - .2 + .1 * (i % 3), gira); p.ca.rotation.y = .45 * Math.sin(t * .6 + i * 1.3) * (1 - gira); p.al.forEach(q => { q.rotation.z = q.k * (.22 + .18 * Math.sin(f) + agita * (.6 + .6 * Math.sin(t * 16 + i))); }); });
  const rayas = t => RAY.forEach((r, i) => { if (t > 24.7 && t < 27.5) { const x = -1.9 + i * .95 + .2 * Math.sin(t + i), z = -5.6 + (t - 24.7) * .85 + (i % 2) * .9 - .3 * (i === 2); r.position.set(x, YFO + .38 + .1 * (i % 3) + .05 * Math.sin(t * 1.3 + i), z); r.rotation.set(.05, .12 * Math.sin(t * .7 + i), -.05 * Math.sin(t + i), 'YXZ'); r.ala(t * 2.6 + i); r.co.rotation.y = .25 * Math.sin(t * 2.6 + i - 1); return; } if (t > 61.6 && t < 64.4 && i === 1) { const u = (t - 61.6) / 2.8; r.position.set(lp(-.6, 2.6, u), -1.55, lp(-4.6, -2.2, u)); r.rotation.set(-.05, Math.atan2(3.2, 2.4), .1, 'YXZ'); r.ala(t * 2.6); return; } const w = .22 + .03 * i, a = t * w + i * 1.3, cx = -3.6 + i * 1.8, cz = -3.4 + .5 * Math.sin(i * 2.1), rr = 1.1 + .25 * (i % 3), x = cx + rr * Math.cos(a), z = cz + rr * .7 * Math.sin(a), dx = -Math.sin(a), dz = .7 * Math.cos(a); r.position.set(x, YFO + .42 + .12 * Math.sin(t * .8 + i), z); r.rotation.set(.04 * Math.sin(t + i), Math.atan2(dx, dz), -.15, 'YXZ'); r.ala(t * 2.6 + i); r.co.rotation.y = .25 * Math.sin(t * 2.6 + i - 1); });
  const vida = t => { /* agua, cáusticas, haces, cardumen, burbujas y gaviotas */
    tAg.offset.set(t * .012, t * .007); tAb.offset.set(-t * .01, t * .008); tCau.offset.set(t * .03, t * .016); tCau2.offset.set(-t * .022, t * .027); HAZ.forEach((m, i) => { m.material.opacity = .14 + .08 * Math.sin(t * .7 + i * 1.9); m.rotation.z = .22 + .03 * Math.sin(t * .4 + i); });
    const sx = -1.2 + 2.2 * Math.cos(t * .21), sz = -3.5 + .9 * Math.sin(t * .21), vx = -Math.sin(t * .21), vz = .4 * Math.cos(t * .21); for (let i = 0; i < 34; i++) { const a = hash(i) * 6.28 + t * (.5 + .3 * hash(i * 3)), r = .25 + .6 * hash(i * 5); CAR.pon(sx + r * Math.cos(a) * .6, -1.6 + .5 * Math.sin(a * .7 + i) + .3 * hash(i * 9), sz + r * Math.sin(a) * .5, .9, [0, Math.atan2(-vz, vx) + .2 * Math.sin(t * 3 + i), 0], CPEZ[i % 4]); }
    for (let i = 0; i < 48; i++) { const src = i % 8, x0 = -5.8 + src * 1.6 + .2 * Math.sin(i), z0 = -5.4 + .3 * (src % 3), u = ((t * (.35 + .1 * hash(i)) + hash(i * 7) * 3) % 3) / 3; BUR.pon(x0 + .06 * Math.sin(t * 4 + i), YFO + .1 + u * (YAG - YFO - .15), z0 + .05 * Math.cos(t * 3 + i), .6 + .9 * u); }
    GAV.forEach((g, i) => { const a = t * .14 + i * 1.25, r = 13 + 3 * (i % 2); g.position.set(r * Math.cos(a), 13 + 2.5 * i + .6 * Math.sin(t + i), -12 + r * .8 * Math.sin(a)); g.rotation.set(0, Math.atan2(Math.cos(a), Math.sin(a)) + PI / 2, .25 * Math.sin(a)); g.al.forEach((q, k) => q.rotation.z = (k ? 1 : -1) * .45 * Math.sin(t * 7 + i)); }); };
  /* ---------------------------- la piscina (T) ---------------------------- */
  ESCENA.T = t => { [NU, PA].forEach(fuera); vida(t);
    const ab = t >= 113.5 ? U(113.6, 115.4, t) : 0; PU[0].position.x = -1.2 - 2.3 * ab; PU[1].position.x = 1.2 + 2.3 * ab; RELE(t >= 113.5 ? '9:00' : hhmm(t), t >= 113.5 ? '#5aff8a' : '#ffb84a');
    { const th = -.5, c = Math.cos(th), s0 = Math.sin(th); VIS.forEach(([x, z, r, cam, piel], i) => { const ent = t > 114 ? cl((t - 114 - i * .35) * .55) * 7 : 0, zl = z - ent, X = 9 + x * c + zl * s0, Zw = 12 - x * s0 + zl * c; GEN.pon(X, 0, Zw, 1, [0, th + PI + r * .3, 0], cam, piel); }); }
    /* pingüinos: alborotados en el gancho, impacientes mirando a la cocina, protesta cuando se llevan su balde */
    const agita = t < 6.3 ? 1 : (t > 93.6 && t < 97.6) ? 1 - U(97.0, 97.6, t) : 0, gira = (t > 56.4 && t < 59.3) ? U(56.4, 57.2, t) : 0; pinIdle(t, agita, gira);
    rayas(t);
    /* leones marinos */
    if (t > 21.9 && t < 25.2) { [0, 1].forEach(i => { const L = LEO[i], u = t - 21.9, x = 3.4 + i * 1.3 - u * 2.3, y = -1.35 - i * .45 + .12 * Math.sin(u * 2 + i), z = -2.7 - i * .7 - .15 * u; L.position.set(x, y, z); L.rotation.set(.2 * Math.sin(u * 2.4 + i), PI + .05, .05 * Math.sin(u * 2 + i), 'YZX'); aleteo(L, t, i, 1); }); }
    else if (t < 87.0 || t > 115) { leoNada(LEO[0], t, 0); leoNada(LEO[1], t, 1, -2.0); if (t > 115) { leoSup(LEO[0], .8 + .15 * Math.sin(t * .2), -3.6, 2.4 + .1 * Math.sin(t * .3), t, 0, .55); if (t > 117.4) LEO[0].fd[1].rotation.set(-1.0 - .5 * Math.sin(t * 6), 0, .7); } }
    else if (t < 91.13) { leoSup(LEO[0], 2.6, -4.9, PI / 2 - .12, t, 0, t > 87.9 ? .75 : .45); leoSup(LEO[1], 4.5, -5.05, PI / 2 + .25, t, 1, .5); }
    else if (t < 94.3) { const L = LEO[0];
      if (t < tSal + .5) { const u = U(tUno, tSal + .5, t); L.position.set(2.6, lp(YAG - .2, .2, u), lp(-4.9, -6.45, u)); L.rotation.set(0, PI / 2 - .12, lp(.55, .25, u), 'YZX'); aleteo(L, t, 0, 1); }
      else if (t < tLle) { const u = U(tSal + .5, tLle, t), w = Math.sin(t * 9); L.position.set(lp(2.6, 3.85, u), .2 + .03 * Math.abs(w), lp(-6.45, -6.75, u)); L.rotation.set(.1 * w, lp(PI / 2 - .12, .25, u), .32, 'YZX'); L.fd.forEach(g => g.rotation.set(g.k * (.6 + .3 * w * g.k), 0, .2)); }
      else { const u = U(tLle, 94.3, t); L.position.set(lp(3.85, 3.2, u), lp(.2, YAG - .25, u * u), lp(-6.75, -5.3, u)); L.rotation.set(0, lp(.25, -2.0, u), lp(.32, -.4, u), 'YZX'); aleteo(L, t, 0, .5); }
      leoSup(LEO[1], 1.5, -4.4, PI / 2 - .45, t, 1, .6); }
    else { leoSup(LEO[0], .6 + .3 * Math.sin(t * .15), -3.6, 2.4, t, 0, .5); if (t > 117.4) LEO[0].fd[1].rotation.set(-.9 - .5 * Math.sin(t * 6), 0, .6); if (t < tDd - .1) leoNada(LEO[1], t, 1, -2.0); else leoSup(LEO[1], -1.6, -5.4, -PI / 2 - .3, t, 1, .7); }
    /* el balde robado: en la boca y luego en la cabeza del león marino */
    if (t > tLle - .05 && t < 999) { const L = LEO[0]; L.updateMatrixWorld(true); BPG.visible = true; BPG.scale.setScalar(1.75); if (t < 94.3) { const b = L.boca.getWorldPosition(V3(0, 0, 0)); BPG.position.set(b.x, Math.max(t < 93.95 ? 0 : -2, b.y - .86), b.z); BPG.rotation.set(0, L.rotation.y, .15); } else { const p = L.localToWorld(V3(.95, .55, 0)); BPG.position.copy(p); BPG.rotation.set(PI, 0, .25 + .08 * Math.sin(t * 2)); BPG.peces(0); } }
    /* nutrias */
    NUT.forEach((n, i) => nutFlota(n, t, i));
    if (t > 36.5 && t < 44.7) { const N = NUT[0]; N.position.set(-2.4, YAG + .03 + .02 * Math.sin(t * 2), -3.0); N.rotation.set(.1, 1.0, .12, 'YZX'); N.updateMatrixWorld(true); const m = N.mano.getWorldPosition(V3(0, 0, 0)), big = t > 42.85 ? Math.sin(PI * cl((t - 42.85) / 1.7)) : 0, j = Math.abs(Math.sin(PI * t * 1.25)); PIEDRA.visible = true; PIEDRA.position.copy(m).add(V3(.04 * Math.sin(t * 7), .1 + (big > 0 ? 1.15 * big : .32 * j), 0)); N.pa.forEach(g => g.rotation.set(0, 0, (t > 42.85 ? .7 : .35 + .35 * j) * (g.k > 0 ? 1 : .8))); N.ca.rotation.set(0, 0, t > 42.85 ? .45 : .15 * j); } else PIEDRA.visible = false;
    if (t > tTres - .2 && t < 80.3) NUT.forEach((n, i) => { n.updateMatrixWorld(true); if (i === 0) { PZN.visible = true; PZN.position.copy(n.mano.getWorldPosition(V3(0, 0, 0))).add(V3(0, .04, 0)); PZN.rotation.set(0, n.rotation.y + PI / 2, .3); } n.ca.rotation.set(0, 0, .25 * Math.abs(Math.sin(t * 5 + i))); });
    if (t > tDa - .1 && t < tDb) { const c0 = [-2.6, -3.2], tir = Math.sin(t * 2.4) * .16; [[-.62, 0], [.48, .36], [.42, -.44]].forEach(([dx, dz], i) => { const n = NUT[i], a = Math.atan2(dz, dx); n.position.set(c0[0] + dx * 1.15 + (i === 0 ? tir : -tir * .5) * Math.cos(a), YAG + .03, c0[1] + dz * 1.15); n.rotation.set(.1, Math.atan2(dz, -dx), .1, 'YZX'); n.ca.rotation.set(0, 0, .3 + .15 * Math.sin(t * 6 + i)); n.pa.forEach(g => g.rotation.set(0, 0, .5)); }); PZN.visible = true; PZN.position.set(c0[0] + tir * .6, YAG + .22, c0[1]); PZN.rotation.set(0, .3 * Math.sin(t * 2.4), 0); }
    /* personas en la cubierta */
    if (t > 75.9 && t < 77.5) { camina(NU, t, 75.95, [-3.0, -10.3], [-3.0, -8.3], 'caminar', .85); CART.visible = true; CART.position.copy(W(-3.0, 0, 0)); CART.position.z = NU.raiz.position.z + .95; CART.rotation.y = PI / 2; man(NU, 'D', V3(CART.position.x + .25, .95, CART.position.z - .62), 1, 'agarre'); man(NU, 'I', V3(CART.position.x - .25, .95, CART.position.z - .62), 1, 'agarre'); BN.forEach((b, k) => { b.visible = true; b.scale.setScalar(1.25); b.position.set(CART.position.x - .42 + k * .28, .64, CART.position.z); b.rotation.set(0, PI, 0); }); }
    if (t > tTres - .1 && t < 80.3) { pon(NU, -3.1, -6.75, .15, 0); act(NU, t, ['pase', (t - tTres) % 1.9]); CART.visible = true; CART.position.set(-4.2, 0, -7.5); CART.rotation.y = PI / 2; BN.forEach((b, k) => { b.visible = true; b.position.set(-4.62 + k * .28, .64, -7.5); b.rotation.set(0, PI, 0); }); const u = ((t - tTres) % 1.9) / 1.9; if (u > .45) arco(PZL[0], W(-3.0, 1.3, -6.5), NUT[1].getWorldPosition(V3(0, 0, 0)).add(V3(0, .15, 0)), cl((u - .45) / .5), .7); }
    if (t > tPau - .1 && t < tCop - .05) { pon(PA, 3.0, -7.15, .25, 0); act(PA, t, [t < tGru ? 'de_pie' : t < tBal + .2 ? 'dejar' : 'pulgar', t < tGru ? t : t < tBal + .2 ? t - tGru : t - tBal]); if (t < tGru) { planilla(PA, PLAN[1]); P3D.mirarA(PA, W(3.8, .7, -3.4), .85); } BPG.visible = true; BPG.scale.setScalar(1.75); BPG.peces(t < tGru ? 0 : 16); if (t < tGru + .9) { BPG.position.copy(junto(PA, .42, .05, -.95 + .5 * U(tGru, tGru + .9, t) * 0)); BPG.position.y = lp(.55, 0, U(tGru, tGru + .9, t)); man(PA, 'D', V3(BPG.position.x, BPG.position.y + .55, BPG.position.z), .8, 'agarre'); } else BPG.position.set(3.75, 0, -6.6); BPG.rotation.set(0, 0, 0); BPL.visible = true; BPL.position.set(2.15, 0, -6.75); BPL.peces(3); }
    if (t > tCop - .1 && t < tUno) { BPG.visible = true; BPG.scale.setScalar(1.75); BPG.position.set(3.75, 0, -6.6); BPG.rotation.set(0, 0, 0); BPG.peces(16); BPL.visible = true; BPL.position.set(2.15, 0, -6.75); BPL.peces(t < 88.3 ? 2 : 0);
      if (t < SLO[0]) { pon(PA, 2.45, -7.15, -.2, 0); act(PA, t, ['recoger', t - tCop]); } else if (t < 90.0) { pon(PA, 2.4, -7.1, .2, 0); const tc = cl((t - SLO[0]) / 1.4) * 1.6; act(PA, t, ['pase', .2 + tc]); const u = U(SLO[0] + .15, SLO[0] + .7, t); if (u > 0 && u < 1) { LEO[0].updateMatrixWorld(true); const bo = LEO[0].boca.getWorldPosition(V3(0, 0, 0)); arco(PZL[0], W(2.5, 1.35, -6.9), bo, u, .9); arco(PZL[1], W(2.4, 1.3, -6.95), bo.clone().add(V3(-.5, -.35, .3)), cl(u * 1.1), .7); } else if (u >= 1 && t < 89.9) { LEO[0].updateMatrixWorld(true); PZL[0].visible = true; PZL[0].position.copy(LEO[0].boca.getWorldPosition(V3(0, 0, 0))); PZL[0].rotation.set(0, PI / 2, .2); } } else { pon(PA, 2.4, -7.1, .2, 0); act(PA, t, ['esperar_joven', t]); P3D.mirarA(PA, W(2.6, .2, -5.4), .8); } }
    if (t > tUno - .1 && t < tResp) { BPL.visible = true; BPL.position.set(2.15, 0, -6.75); BPL.peces(0); if (t < tLle - .05) { BPG.visible = true; BPG.scale.setScalar(1.75); BPG.position.set(3.75, 0, -6.6); BPG.rotation.set(0, 0, 0); BPG.peces(16); }
      pon(PA, 2.6, -7.35, .35, 0); if (t < 93.4) { act(PA, t, ['de_pie', 1.0]); P3D.mirarA(PA, LEO[0].getWorldPosition(V3(0, 0, 0)), .9); } else { act(PA, t, ['de_pie', 1.0]); const k = U(93.55, 94.0, t); P3D.mirarA(PA, camPos(), k); if (t > 93.9 && t < 94.05 && PA.ojos) cierra(PA, 1); }
      if (t > 94.4) { pon(NU, -.5, -7.2, PI / 2 - .25, 0); act(NU, t, ['reir_fuerte', t - 94.4]); } }
    if (t >= tResp && t < tDa) { if (t < 96.0) { pon(NU, -.5, -7.2, PI / 2 - .25, 0); act(NU, t, ['reir_fuerte', t - 94.4]); pon(PA, 2.6, -7.35, .35, 0); act(PA, t, ['de_pie', 1.0]); } else { pon(NU, 2.0, -7.3, PI / 2, 0); pon(PA, 2.95, -7.3, -PI / 2, 0); } if (t < 96.0) {} else if (t < 97.0) { act(NU, t, ['reir', t - tResp + 1]); act(PA, t, ['de_pie', 1.2]); P3D.mirarA(PA, cab(NU), .6); } else { act(NU, t, ['dejar', t - 97.0]); act(PA, t, [t < 98.0 ? 'de_pie' : 'agree', t < 98 ? 1.2 : t - 98.0]); const k = U(97.0, 97.6, t), q = V3(2.48, 1.12, -7.3); man(NU, 'D', q, k, 'agarre'); PLAN[0].visible = true; PLAN[0].position.copy(t < 97.9 ? mh(NU, 'D') : mh(PA, 'I')); PLAN[0].rotation.set(-.4, PI / 2, 0, 'YXZ'); if (t > 97.6) man(PA, 'I', q.clone().add(V3(.06, 0, 0)), U(97.4, 97.9, t), 'agarre'); } P3D.mirarA(NU, cab(PA), .7); }
    if (t > tDb - .1 && t < tDd) { pon(PA, 2.4, -7.3, -1.9, 0); const tc = t - tDb; act(PA, t, [tc < 1.6 ? 'recoger' : 'pase', tc < 1.6 ? tc : tc - 1.6 + .2]); if (tc < 2.0) { BOLA.visible = true; BOLA.position.copy(mh(PA, 'D')); BOLA.scale.setScalar(lp(1.6, 1, U(tDb, tDb + 1.2, t))); } else { const u = U(tDb + 2.0, tNoK, t); arco(BOLA, W(2.1, 1.45, -7.45), W(1.2, .75, -8.2), u, 1.2); } pon(NU, .2, -7.2, PI / 2 + .4, 0); act(NU, t, [t > tNoK - .1 ? 'aplaudir' : 'de_pie', t]); P3D.mirarA(NU, BOLA.position, .6); }
    if (t > tDd - .1 && t < tOut + .2) { pon(NU, -1.3, -6.85, -.15, 0); act(NU, t, ['pase', ((t - tDd) % 1.7) + .1]); BN[2].visible = true; BN[2].scale.setScalar(1.25); BN[2].position.set(-.6, 0, -6.95); BN[2].peces(Math.max(0, 12 - Math.floor((t - tDd) / 1.7) * 2)); const u = ((t - tDd) % 1.7) / 1.7; if (u > .4) arco(PZL[0], W(-1.2, 1.3, -6.6), LEO[1].getWorldPosition(V3(0, 0, 0)).add(V3(0, .3, 0)), cl((u - .4) / .5), .8); camina(PA, t, tDd + .3, [4.6, -7.4], [1.2, -7.4], 'cargar_caminar', .8); lleva(PA, BN[3]); BN[3].scale.setScalar(1.25); BN[3].peces(8); }
    if (t > tOut + .2) { pon(NU, -1.0, -6.9, .1, 0); act(NU, t, ['saludar', t - tOut]); pon(PA, -.1, -6.95, -.1, 0); act(PA, t, ['saludar', t - tOut + .7]); }
  };
  /* ---------------------------- la cocina (C) ---------------------------- */
  const BX = [-.95, -.32, .32, .95], LLN = [14, 9, 12, 8], FILL = (k, t) => Math.round(LLN[k] * U(tF[k] - .1, tFr[k] + .9, t));
  ESCENA.C = t => { [NU, PA].forEach(fuera); REL.hora(minC(t)); HOJA.visible = t > tPeg + .1; pBas(null);
    for (let k = 0; k < 4; k++) { const b = BN[k]; b.visible = t > tS1 - .2; b.scale.setScalar(1.25); b.position.copy(W(BX[k], .95, .15)); b.rotation.set(0, 0, 0); b.peces(t < tS2 ? 0 : FILL(k, t)); }
    CAJA.visible = t > 34.5; CAJA.position.copy(W(.72, .95, .62)); CAJA.rotation.set(0, .1, 0);
    if (t < tTab - .05) { pon(NU, 1.0, -2.8, PI, 0); act(NU, t, [t < tGra ? 'senalar_tablero' : 'de_pie', t < tGra ? t - tNur + .4 : t]); if (t > tGra - .2) P3D.mirarA(NU, W(-.9, 2.45, -3.47), U(tGra - .2, tGra + .4, t)); return; }
    if (t < tPre - .05) { pon(NU, .95, -2.7, PI + .15, 0); act(NU, t, ['de_pie', t]); planilla(NU, PLAN[0]); P3D.mirarA(NU, PLAN[0].position, .7); return; }
    if (t < tO[0] - .05) { pon(NU, 1.0, -2.75, PI, 0); act(NU, t, ['de_pie', t]); man(NU, 'D', cab(NU).addScaledVector(fre(NU), .1).add(V3(0, -.17, 0)), .95, 'agarre'); MARC.visible = true; MARC.position.copy(mh(NU, 'D')); P3D.mirarA(NU, W(1.0, 1.7, -3.4), .8); return; }
    if (t < tS1 - .05) { pon(NU, 1.1, -2.6, PI - .6 + .6 * U(32.0, 33.0, t), 0); act(NU, t, [t < 33 ? 'de_pie' : 'mirar_alrededor', t]); P3D.mirarA(NU, cab(PA), U(32.2, 33.0, t) * .8);
      if (t < 34.4) { camina(PA, t, tO[0] + .1, [4.1, 1.7], [1.3, .95], 'cargar_caminar', .85); lleva(PA, CAJA, .36, -.78); } else { pon(PA, 1.25, .98, -2.6, 0); act(PA, t, [t < 36.0 ? 'dejar' : 'saludar', t < 36.0 ? t - 34.4 : t - 36.0]); } return; }
    if (t < tS2 - .05) { pon(NU, 0, -.6, 0, 0); act(NU, t, [t < tCad - .2 ? 'senalar' : 'explicar_manos', t - tS1]); pon(PA, 1.85, 1.0, -2.3, 0); act(PA, t, ['esperar_joven', t]); P3D.mirarA(PA, cab(NU), .7);
      if (t > tCad - .4 && t < tAxk) { man(NU, 'D', W(.62, 1.22, .55), U(tCad - .4, tCad, t), 'agarre'); PZN.visible = true; PZN.position.copy(mh(NU, 'D')).add(V3(0, -.03, 0)); PZN.rotation.set(0, .4, 1.1); } return; }
    if (t < tS3 - .05) { pon(NU, -.1, -.55, 0, 0); act(NU, t, ['recoger', (t - tS2) * .9]); const k = tF.findIndex((a, i) => t >= a - .1 && t < (tF[i + 1] ?? tS3) - .1); if (k >= 0) { const tk = (t - tF[k]) % .7, u = tk / .45; if (u < 1) arco(PZN, W(.62, 1.25, .6), W(BX[k], 1.15, .15), u, .25); man(NU, 'D', W(lp(.62, BX[k], cl(u)), 1.3, lp(.55, .2, cl(u))), .8, 'agarre'); } pon(PA, 1.7, .4, -1.6, 0); act(PA, t, ['recoger', t - tS2 + .4]); return; }
    if (t < tCoc2 - .05) { pon(NU, 1.0, -2.8, PI, 0); act(NU, t, ['escribir_tablero', t - tS3]); MARC.visible = true; MARC.position.copy(mh(NU, 'D')); pon(PA, -1.4, .9, 2.2, 0); act(PA, t, ['esperar_joven', t]); return; }
    if (t < t56 - .05) { /* turno: cada balde pasa por la báscula */ pon(NU, -.85, -.62, 0, 0); act(NU, t, ['de_pie', t]); const k = tW.findIndex((a, i) => t >= a - .55 && t < (tW[i + 1] ?? 99) - .55);
      for (let q = 0; q < 4; q++) { const b = BN[q], on = q === k, d = q < k, u = on ? U(tW[q] - .55, tW[q] - .15, t) : 0; b.visible = true; b.peces(LLN[q]); if (on) b.position.copy(W(lp(BX[q], -.85, u), .95 + .05 + .12 * Math.sin(PI * u), lp(.15, .2, u))); else if (d) b.position.copy(W(.55 + q * .3, .95, -.15)); else b.position.copy(W(BX[q] + .25, .95, .15)); }
      if (k >= 0) { const b = BN[k]; man(NU, 'D', b.position.clone().add(V3(.16, .42, 0)), .9, 'agarre'); man(NU, 'I', b.position.clone().add(V3(-.16, .42, 0)), .9, 'agarre'); P3D.mirarA(NU, W(-.85, 1.3, -.04), .7); const v = TOT[k], kv = U(tW[k] - .15, tW[k] + .25, t); pBas(Math.round(v * kv)); EP(7, `${v} kg · ${NOME[k].toLowerCase()}`, -.25, 1.28, .45, COLE[k], U(tW[k] - .05, tW[k] + .3, t), .4); } return; }
    if (t < 76.0) { pon(NU, 2.8, .8, PI / 2, 0); act(NU, t, ['caminar', t]); return; }
  };
  escenas();

  /* ---------------------------- planos ---------------------------- */
  const pT = planoDe('T', 'dia', { m: 12, z: -4 }), pS = planoDe('T', 'sub', { m: 10, z: -3 }), pC = planoDe('C', 'coc', { m: 7, z: 0 }), pR = planoDe('C', 'tur', { m: 6, z: 0 });
  PLANOS = [
    pT(0, [6.6, 1.3, 1.2], [3.8, .75, -3.4], 40, [4.6, 1.45, 1.4], [3.6, .75, -3.4], 40, { x: 3.8, z: -3.4 }),
    pT(tLug - .06, [-3.5, 4.6, 13], [0, 1.0, -16], 50, [-1.5, 7.0, 10.5], [0, 2.5, -24], 50, { x: 0, z: -6, m: 40 }),
    pT(9.4, [5.0, 1.7, 21.6], [9.2, 2.6, 12], 46, [6.2, 1.7, 21.0], [9.0, 2.6, 12], 46, { x: 8, z: 14, m: 12 }),
    pC(tNur - .06, [2.6, 1.62, -.9], [1.0, 1.45, -3.3], 46, [2.3, 1.62, -1.1], [1.0, 1.5, -3.3], 46, { x: 1, z: -2.5 }),
    pC(tGra - .06, [-.55, 2.2, -2.15], [-.9, 2.42, -3.47], 32, [-.6, 2.25, -2.35], [-.9, 2.43, -3.47], 30, { x: -.9, z: -3 }),
    pC(tTab - .06, [.25, 1.75, -1.55], [1.05, 1.3, -2.95], 48, [.35, 1.75, -1.7], [1.05, 1.3, -3.0], 46, { x: 1, z: -2.6 }),
    pT(tNut - .06, [-1.7, 1.0, 1.3], [-2.6, -.25, -2.4], 42, [-2.0, .95, 1.0], [-2.6, -.25, -2.4], 40, { x: -2.6, z: -2.4 }),
    pT(tPin - .06, [5.9, 1.55, .9], [3.8, .8, -3.4], 38, [4.5, 1.6, 1.1], [3.7, .8, -3.4], 38, { x: 3.8, z: -3.4 }),
    pS(tLeo - .06, [-.3, -1.45, -.6], [.6, -1.7, -3.6], 54, [-.5, -1.45, -.65], [-.2, -1.7, -3.6], 54, { x: 0, z: -3 }),
    pS(tRay - .06, [0, -2.75, -.7], [0, -3.05, -4.2], 54, [0, -2.55, -.8], [0, -2.6, -4.4], 54, { x: 0, z: -3 }),
    pC(tPre - .06, [1.95, 1.62, -1.85], [1.0, 1.55, -3.25], 36, [1.8, 1.62, -1.95], [1.0, 1.55, -3.3], 34, { x: 1, z: -2.8 }),
    pC(tO[0] - .06, [-3.7, 2.0, 2.9], [1.3, 1.05, -.4], 52, [-3.4, 2.0, 2.7], [1.1, 1.05, -.6], 52, { x: 0, z: 0, m: 8 }),
    pT(tO[2] - .06, [-1.15, .32, -1.55], [-2.4, .0, -3.0], 32, [-1.3, .36, -1.65], [-2.4, .05, -3.0], 30, { x: -2.4, z: -3 }),
    pC(tS1 - .06, [0, 1.72, 2.7], [0, 1.15, -.3], 46, [-.35, 1.72, 2.5], [0, 1.15, -.3], 46, { x: 0, z: 0 }),
    pC(tCad - .45, [1.55, 1.6, 1.75], [.62, 1.12, .45], 34, [1.45, 1.58, 1.65], [.62, 1.12, .45], 32, { x: .6, z: .5 }),
    pC(tAxk - .06, [-1.9, 1.62, 2.3], [.6, 1.3, -.1], 44, [-1.7, 1.62, 2.2], [.5, 1.3, -.1], 44, { x: 0, z: 0 }),
    pC(tS2 - .06, [0, 3.05, 1.0], [0, .95, .15], 42, [0, 3.0, .85], [0, .95, .15], 40, { x: 0, z: 0 }),
    pC(tF[0] - .06, [-.7, 1.85, 1.0], [-.95, 1.1, .15], 32, [-.72, 1.8, .9], [-.95, 1.1, .15], 30, { x: -1, z: .2 }),
    pT(tF[1] - .06, [3.6, 1.3, -7.8], [3.8, .75, -3.4], 42, [4.2, 1.35, -7.7], [3.8, .75, -3.4], 42, { x: 3.8, z: -5 }),
    pC(tF[2] - .06, [.6, 1.85, 1.0], [.32, 1.1, .15], 32, [.58, 1.8, .9], [.32, 1.1, .15], 30, { x: .3, z: .2 }),
    pS(tF[3] - .06, [.8, -3.05, -1.6], [1.6, -1.4, -3.8], 56, [.8, -3.0, -1.8], [1.2, -1.4, -3.9], 56, { x: 1, z: -3 }),
    pC(tS3 - .06, [-.3, 1.72, -1.2], [1.1, 1.6, -3.3], 46, [-.1, 1.72, -1.3], [1.1, 1.6, -3.3], 44, { x: 1, z: -2.6 }),
    pR(tCoc2 - .06, [-.95, 1.45, 1.95], [-.7, 1.22, -.2], 48, [-.9, 1.45, 1.75], [-.7, 1.22, -.2], 46, { x: -.8, z: 0 }),
    pC(t56 - .06, [-.65, 2.3, -2.3], [-.9, 2.45, -3.47], 30, [-.7, 2.32, -2.45], [-.9, 2.45, -3.47], 28, { x: -.9, z: -3 }),
    pT(76.0, [-1.2, 1.55, -5.4], [-3.0, 1.0, -10.4], 46, [-1.4, 1.55, -5.5], [-3.0, 1.0, -9.4], 46, { x: -3, z: -8 }),
    pT(tTres - .06, [-2.1, 1.35, -1.7], [-2.8, .25, -6.0], 46, [-2.3, 1.35, -1.9], [-2.8, .3, -6.0], 44, { x: -2.8, z: -5.5 }),
    pT(tPau - .06, [2.45, 1.85, -8.55], [3.8, .65, -3.4], 40, [2.55, 1.85, -8.5], [3.9, .65, -3.4], 38, { x: 3.4, z: -6 }),
    pT(tGru - .06, [4.7, 1.3, -4.5], [3.4, .95, -7.1], 42, [4.6, 1.3, -4.7], [3.4, .95, -7.1], 40, { x: 3.4, z: -6.6 }),
    pT(tCop - .06, [1.4, 1.3, -4.7], [2.5, .85, -7.0], 44, [1.5, 1.3, -4.8], [2.5, .85, -7.0], 42, { x: 2.5, z: -6.5 }),
    pT(SLO[0], [-.6, .8, -3.4], [2.7, .8, -6.3], 42, [-.55, .8, -3.45], [2.7, .8, -6.3], 40, { x: 2.6, z: -6 }),
    pT(SLO[1], [-1.4, 2.3, -3.4], [2.2, .2, -6.6], 50, [-1.2, 2.3, -3.5], [2.2, .2, -6.6], 50, { x: 2.4, z: -6, m: 10 }),
    pT(tUno - .06, [.2, 1.5, -3.6], [3.2, .35, -6.6], 46, [.5, 1.5, -3.7], [3.3, .35, -6.6], 44, { x: 3, z: -6.4, m: 10 }),
    pT(93.4, [2.35, 1.6, -5.9], [2.6, 1.55, -7.35], 30, [2.36, 1.6, -5.95], [2.6, 1.55, -7.35], 29, { x: 2.6, z: -7 }),
    pT(94.6, [.9, 1.5, -5.4], [-.5, 1.3, -7.2], 38, [.8, 1.5, -5.5], [-.5, 1.3, -7.2], 36, { x: -.5, z: -7 }),
    pT(96.0, [5.5, 1.35, .7], [3.8, .75, -3.4], 40, [5.1, 1.35, .6], [3.8, .75, -3.4], 40, { x: 3.8, z: -3.4 }),
    pT(97.0, [2.5, 1.5, -5.0], [2.5, 1.2, -7.3], 42, [2.5, 1.5, -5.1], [2.5, 1.2, -7.3], 40, { x: 2.5, z: -7 }),
    pT(tDa - .06, [-1.6, .6, -1.3], [-2.6, -.15, -3.2], 36, [-1.75, .58, -1.45], [-2.6, -.15, -3.2], 34, { x: -2.6, z: -3.2 }),
    pT(tDb - .06, [2.3, 1.5, -4.6], [1.2, .85, -7.6], 52, [2.2, 1.5, -4.7], [1.1, .85, -7.6], 50, { x: 1.4, z: -7.5 }),
    pT(tDd - .06, [-3.7, 1.8, -2.4], [-.6, .3, -6.3], 48, [-3.4, 1.8, -2.6], [-.5, .3, -6.3], 46, { x: -.8, z: -5.5, m: 12 }),
    pT(tOut - .06, [4.6, 2.0, 21.2], [9.0, 2.0, 12], 50, [5.4, 2.2, 20.8], [9.0, 2.2, 12], 50, { x: 8, z: 14, m: 14 }),
    pT(117.4, [2.6, 1.6, -.6], [.8, -.1, -3.6], 40, [1.5, 9.5, 12], [0, 2.5, -40], 52, { x: 0, z: -4, m: 30 })];
  /* portada: el león marino se lleva el balde grande */
  fotoPortada = P.foto(() => { dibujar(93.0); dibujar(93.0); P.cam.position.set(.1, 1.6, -3.5); P.cam.lookAt(3.1, .6, -6.6); P.cam.fov = P.fovAncho(46); P.cam.updateProjectionMatrix(); return 93.0; }); peli = t => dibujar(t);
})();
window.ESPERAR.push(armado); CUSTOM.push(t => { if (peli) peli(t); });

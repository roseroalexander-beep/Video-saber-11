  /* pel3.js · actuación con movimientos grabados en la Película 3D (Reto 9): se inserta en la marca //@PEL3, después de //@PEL2.
     El index.html del video debe cargar modelos/movimientos.js y modelos/capturas.js (la plantilla ya lo hace).
     act(per, t, ['pasajero', tc], …)  pone la pose del clip en su segundo tc (una o varias con peso: ['sentarse', tc, .4]); reemplaza a per.pose(t) */
  const durC = (p, n) => p.acc[n].getClip().duration, act = (p, t, ...M) => { p.tramos = M.map(([n, tc, w = 1]) => [n, t + 1 - w, 1e9, 1, tc / w]); p.huesos.LeftFoot.scale.setScalar(1); p.huesos.RightFoot.scale.setScalar(1); p.pose(t); };
  const una = (p, n, tc) => [n, cl(tc, 0, durC(p, n) - .02)];                                           // clip que ocurre una vez y se queda al final: act(p, t, una(p, 'sentarse', t - t0))
  const cierra = (p, k = 1) => p.ojos.forEach(o => { const c = o.children; c[2].rotation.x = lp(c[2].rotation.x, .47, k); c[3].rotation.x = lp(c[3].rotation.x, .08, k); });   // ojos cerrados (después de pose)
  /* sentado(per, t, x, z, ry, alto del asiento, clip): cadera en x, z */
  const sentado = (p, t, x, z, ry, alto = .5, clip = 'pasajero', tc) => { pon(p, x, z, ry, alto - .5); act(p, t, [clip, tc ?? t]); };
  /* acostado(per, t, x, y, z): boca arriba, cabeza hacia −z (a 0,56 m de la cadera) y pies hacia +z; y = superficie del colchón; z = cadera. ry gira todo */
  const acostado = (p, t, x, y, z, ry = 0, o = {}) => { const c = .44; pon(p, x + c * Math.sin(ry), z + c * Math.cos(ry), ry, y + (o.sube ?? .0)); act(p, t, ['dormir', o.tc ?? t * .8]); if (!o.pies) ['Left', 'Right'].forEach(l => p.huesos[l + 'Foot'].scale.setScalar(.01)); };   // sin zapatos debajo de la cobija
  /* camina(per, t, t0, [x, z], [x, z], v) → avanza por la recta a la velocidad del clip; devuelve la fracción recorrida */
  const VEL = new Map(), vel = (p, n) => { const k = p.asp.semilla + n; if (!VEL.has(k)) { const tr = p.tramos; VEL.set(k, P3D.medirVelocidad(p, n)); p.tramos = tr; } return VEL.get(k); };
  const camina = (p, t, t0, a, b, clip = 'caminar', rit = 1, e = 1) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), v = vel(p, clip) * rit * e, u = cl((t - t0) * v / L), ry = Math.atan2(b[0] - a[0], b[1] - a[1]); pon(p, lp(a[0], b[0], u), lp(a[1], b[1], u), ry, 0, e); u < 1 ? act(p, t, [clip, (t - t0) * rit]) : act(p, t, ['idle', t]); return u; };
  /* objeto en la mano: enM(obj, per, 'D' | 'I', { f, d, y, rx, ry, rz }) lo pega a la mano, girado con el cuerpo */
  const enM = (o, p, l, q = {}) => { o.visible = true; o.position.copy(mh(p, l)).addScaledVector(fre(p), q.f ?? .04).addScaledVector(der(p), q.d ?? 0).add(V3(0, q.y ?? .03, 0)); o.rotation.set(q.rx || 0, p.raiz.rotation.y + (q.ry || 0), q.rz || 0, 'YXZ'); return o; };
  const sue = fn => { const g = new THREE.Group(); sc.add(g); fn(g); g.visible = false; UTI.push(g); return g; }, UTI = [];                      // utilería: se esconde sola en cada cuadro (ver escenas())
  const enE = (t, ...L) => L.some(([a, b]) => t >= a && t < b), tira3 = (p, q, r, c, n = 10) => cap(p, q, r, r, c, n);
  const escenas = () => { const e0 = Object.assign({}, ESCENA); for (const k in e0) ESCENA[k] = t => { UTI.forEach(m => m.visible = false); e0[k](t); }; };       // llamar al final, antes de PLANOS
  const planoDe = (S1, l, d = {}) => (a, p1, m1, f, p2, m2, f2, o = {}) => [a, S1, l, p1, m1, f, p2, m2, f2, Object.assign({ m: 7, z: m1[2], cara: .85 }, d, o)];

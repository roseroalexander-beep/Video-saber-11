/* =====================================================================
   fisica.js · Capa de causalidad AlexRMate (se carga DESPUÉS de engine.js)

   Idea: el video declara CAUSAS (caminar, empujar, patear, soltar, soplar),
   el motor calcula la REACCIÓN (trayectorias, rebotes, rodadas, giros,
   retraso humano de ~0,2 s) y la CONSECUENCIA (polvo, huellas que el viento
   borra, poste que vibra, sacudida de cámara y el sonido en el instante del
   choque).

   Regla de oro: todo se HORNEA al cargar con paso fijo (120 Hz) y seek(t)
   solo lee e interpola. El video sigue siendo función de t: funciona con los
   2 procesos intercalados de rend.sh, con congelar() y con cualquier orden
   de cuadros. Nada usa Math.random (solo rng con semilla).

   No cambia engine.js: makePerson, walker, pc, etc. siguen igual.
   Piezas:
     crearMundo   cuerpos (círculo, caja, hoja), suelo con pendiente, viento,
                  choques, sujetar/soltar, patadas, poste que vibra, sacudida
     crearActor   envuelve makePerson: marcha sin patinar y sin salto al parar,
                  anticipación, inclinación por aceleración, giro de papel,
                  poses que se mezclan, mirada que sigue objetivos, respingo,
                  reacción con retraso, carga que cambia la postura
     crearCadena  cola de caballo, bufanda, cuerdas: Verlet con viento
     crearPolvo   partículas con gravedad y arrastre (fórmula cerrada)
     crearHuellas huellas en la arena que el viento va borrando
     sonarChoques los choques del mundo agregan sus efectos de sonido
   ===================================================================== */
const FIS_HZ = 120;
const campanaFis = (t, a, b) => (t <= a || t >= b) ? 0 : Math.sin(Math.PI * (t - a) / (b - a));
const rampaSuave = (t, a, b, c, d) => (t <= a || t >= d) ? 0 : t < b ? smooth((t - a) / (b - a)) : t <= c ? 1 : smooth((d - t) / (d - c));

/* tabla horneada de ch canales a hz muestras por segundo, lectura interpolada */
function tablaFis(dur, ch, hz = FIS_HZ) {
  const N = Math.ceil(dur * hz) + 2, D = new Float32Array(N * ch);
  return {
    N, hz, D,
    set(i, k, v) { D[i * ch + k] = v; },
    at(i, k) { return D[Math.min(N - 1, Math.max(0, i)) * ch + k]; },
    get(t, k) { const f = clamp(t * hz, 0, N - 1.001), i = Math.floor(f), u = f - i; return D[i * ch + k] * (1 - u) + D[(i + 1) * ch + k] * u; },
  };
}
/* resorte horneado que sigue a objetivo(t); impulsos: [[t, Δvelocidad], …] */
function resorteHorneado(dur, objetivo, w = 12, z = .5, impulsos = [], hz = FIS_HZ) {
  const T = tablaFis(dur, 1, hz), dt = 1 / hz, imp = impulsos.slice().sort((a, b) => a[0] - b[0]);
  let x = objetivo(0), v = 0, j = 0;
  for (let i = 0; i < T.N; i++) {
    const t = i * dt;
    while (j < imp.length && imp[j][0] <= t) v += imp[j++][1];
    v += (w * w * (objetivo(t) - x) - 2 * z * w * v) * dt; x += v * dt; T.set(i, 0, x);
  }
  return t => T.get(t, 0);
}
/* mezcla de poses por eventos [{t, v, dur}] con minJerk; v puede ser número, [x,y] o 'libre' (lo resuelve libre(t)) */
function mezclaPoses(lista, base, libre) {
  const L = lista.slice().sort((a, b) => a.t - b.t);
  const res = (v, t) => v === 'libre' ? libre(t) : v;
  return t => {
    let from = base, to = base, t0 = -1e9, dur = 1e-3;
    const val = tq => { const k = minJerk((tq - t0) / dur), A = res(from, tq), B = res(to, tq);
      return Array.isArray(A) ? [lerp(A[0], B[0], k), lerp(A[1], B[1], k)] : lerp(A, B, k); };
    for (const e of L) {
      if (e.t > t) break;
      from = (to === 'libre' && e.t >= t0 + dur) ? 'libre' : val(e.t); to = e.v; t0 = e.t; dur = Math.max(.001, e.dur);
    }
    const k = (t - t0) / dur;
    if (to === 'libre' && k >= 1) return 'libre';
    return val(t);
  };
}

/* ============================== MUNDO ============================== */
/* crearMundo({dur, g, suelo: x→y, viento: (t,x,y)→[wx,wy]})
   cuerpo({forma:'circulo'|'caja'|'hoja', x, y, r | w,h, masa, rebote, rodar, friccion, fijo, rigidez, agarre})
   empujar(b, t, vx, vy, va) · sujetar(b, t0, t1, t→[x,y,ang]) · patada(actor, b, {desde, factor})
   hornear() · b.en(t) → {x,y,ang} · b.vibra(t) (fijos, grados) · reposo(b, desde) · sacudida(t) */
function crearMundo(o = {}) {
  const M = { g: o.g ?? 1350, dur: o.dur ?? DUR, hz: o.hz ?? FIS_HZ, suelo: o.suelo || (() => 600), viento: o.viento || (() => [0, 0]),
    cuerpos: [], choques: [], sucesos: [], patadas: [] };
  const pend = x => (M.suelo(x + 1) - M.suelo(x - 1)) / 2;
  M.cuerpo = c => {
    const b = Object.assign({ forma: 'circulo', x: 0, y: 0, vx: 0, vy: 0, ang: 0, va: 0, r: 16, w: 30, h: 30, masa: 1, rebote: .3, rodar: .35,
      friccion: .6, fijo: false, rigidez: 1, agarre: Infinity, nombre: 'cuerpo' + M.cuerpos.length }, c);
    b.ini = { x: b.x, y: b.y, vx: b.vx, vy: b.vy, ang: b.ang, va: b.va }; b.sujeto = []; b.empujes = []; b.golpes = []; b.id = M.cuerpos.length;
    b.en = t => b.T ? { x: b.T.get(t, 0), y: b.T.get(t, 1), ang: b.T.get(t, 2) } : { x: b.x, y: b.y, ang: b.ang };
    // vibración de un cuerpo fijo (poste, mesa): suma de oscilaciones amortiguadas de sus golpes, en grados
    b.vibra = t => { let a = 0; for (const g of b.golpes) { const u = t - g.t; if (u > 0) a += g.amp * Math.exp(-u * 4) * Math.sin(u * 2 * Math.PI * 3.2); } return a; };
    M.cuerpos.push(b); return b;
  };
  M.empujar = (b, t, vx, vy = 0, va = 0) => b.empujes.push({ t, vx, vy, va });
  M.sujetar = (b, t0, t1, fn) => b.sujeto.push({ t0, t1, fn });
  M.patada = (actor, b, op = {}) => M.patadas.push(Object.assign({ actor, b, factor: 2.6, alto: 120, desde: 0 }, op));
  // fuerza del viento sobre una hoja (aceleración, px/s²)
  const aeroHoja = (b, wx, wy) => {
    const rx = b.vx - wx, ry = b.vy - wy, ca = Math.cos(b.ang), sa = Math.sin(b.ang);
    const vt = rx * ca + ry * sa, vn = -rx * sa + ry * ca;
    const kn = .075, kt = .9, kq = .004, sp = Math.hypot(rx, ry);
    const fn = -kn * Math.abs(vn) * vn, ft = -kt * vt;
    return { ax: fn * -sa + ft * ca - kq * sp * rx, ay: fn * ca + ft * sa - kq * sp * ry, tq: -.0045 * vn * vt, mag: Math.hypot(fn, ft) + kq * sp * sp };
  };
  M.hornear = () => {
    const dt = 1 / M.hz, N = Math.ceil(M.dur * M.hz) + 2, ult = {};
    M.choques = []; M.sucesos = [];
    const choque = (c) => { const k = c.a.id + ':' + (c.b ? c.b.id : c.tipo); if (ult[k] != null && c.t - ult[k] < .12) { ult[k] = c.t; return; } ult[k] = c.t; M.choques.push(c); };
    for (const b of M.cuerpos) { Object.assign(b, b.ini); b.golpes = []; b.T = tablaFis(M.dur, 3, M.hz); b._e = 0; b._fin = b.sujeto.map(s => s.t1); b._en = false; b._held = -1; b.empujes.sort((a, c) => a.t - c.t); }
    for (const p of M.patadas) p.hecha = false;
    const dyn = M.cuerpos.filter(b => !b.fijo), fijos = M.cuerpos.filter(b => b.fijo);
    for (let i = 0; i < N; i++) {
      const t = i * dt;
      for (const b of dyn) {
        while (b._e < b.empujes.length && b.empujes[b._e].t <= t) { const e = b.empujes[b._e++]; b.vx += e.vx; b.vy += e.vy; b.va += e.va; }
        // ¿sujeto por una mano?
        let h = -1; b.sujeto.forEach((s, k) => { if (t >= s.t0 && t < b._fin[k]) h = k; });
        if (h >= 0) {
          const [x, y, a] = b.sujeto[h].fn(t);
          if (b._held === h) { b.vx = (x - b.x) / dt; b.vy = (y - b.y) / dt; b.va = ((a ?? b.ang) - b.ang) / dt; } else { b.vx = 0; b.vy = 0; b.va = 0; }
          b.x = x; b.y = y; b.ang = a ?? b.ang; b._held = h;
          if (b.forma === 'hoja' && b.agarre < Infinity) {   // el viento puede arrancarla de la mano: causa física, no un tiempo escrito
            const [wx, wy] = M.viento(t, b.x, b.y), f = aeroHoja({ vx: 0, vy: 0, ang: b.ang }, wx, wy);   // solo el viento: un tirón de la mano no la arranca
            if (f.mag > b.agarre) { b._fin[h] = t; M.sucesos.push({ tipo: 'arranque', t, b, x: b.x, y: b.y }); }
          }
          b.T.set(i, 0, b.x); b.T.set(i, 1, b.y); b.T.set(i, 2, b.ang); continue;
        }
        if (b._held >= 0) M.sucesos.push({ tipo: 'soltar', t, b, x: b.x, y: b.y, vx: b.vx, vy: b.vy });
        b._held = -1;
        // patadas: el pie del actor toca el cuerpo
        for (const p of M.patadas) {
          if (p.hecha || p.b !== b || t < p.desde) continue;
          const A = p.actor, v = A.vel(t), f = Math.sign(A.cara(t)) || 1, [px, py] = A.pie(t);
          if (Math.abs(v) > 8 && f * (px - (b.x - f * b.r)) >= 0 && Math.abs(py - b.y) < b.r + 26) {
            b.vx += f * (Math.abs(v) * p.factor + 30); b.vy -= p.alto; b.va += f * 6; p.hecha = true;
            choque({ tipo: 'patada', t, x: b.x, y: b.y, v: Math.abs(v) * p.factor, a: b, b: null, actor: A });
          }
        }
        // fuerzas
        let ax = 0, ay = M.g; const [wx, wy] = M.viento(t, b.x, b.y);
        if (b.forma === 'hoja') { const f = aeroHoja(b, wx, wy); ax += f.ax; ay += f.ay; b.va += (f.tq - Math.sin(2 * b.ang) * 6) * dt; b.va *= Math.exp(-3 * dt); b.va = clamp(b.va, -11, 11); }
        else if (b.arrastre) { ax += (wx - b.vx) * b.arrastre; ay += (wy - b.vy) * b.arrastre; }
        b.vx += ax * dt; b.vy += ay * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.ang += b.va * dt;
        // suelo con pendiente
        const rr = b.forma === 'circulo' ? b.r : b.forma === 'caja' ? b.h / 2 : 3;
        const yg = M.suelo(b.x), pen = b.y + rr - yg;
        b._en = pen > -1.5;
        if (pen > 0) {
          const s = pend(b.x), nl = Math.hypot(s, 1), nx = s / nl, ny = -1 / nl, tx = 1 / nl, ty = s / nl;
          b.y -= pen;
          const vn = b.vx * nx + b.vy * ny; let vt = b.vx * tx + b.vy * ty;
          let vn2 = 0;
          if (vn < 0) { const imp = -vn; if (imp > 70) { vn2 = imp * b.rebote; choque({ tipo: 'suelo', t, x: b.x, y: yg, v: imp, a: b, b: null }); } }
          else vn2 = vn;
          if (b.forma === 'circulo') { vt *= Math.exp(-b.rodar * dt); b.va = vt / b.r; }
          else if (b.forma === 'caja') { vt *= Math.exp(-b.friccion * 6 * dt); b.va += (-60 * b.ang - 8 * b.va) * dt; }
          else { vt *= Math.exp(-b.friccion * 7 * dt); b.va *= Math.exp(-14 * dt); b.ang = lerp(b.ang, Math.atan(s), .25); }
          b.vx = vt * tx + vn2 * nx; b.vy = vt * ty + vn2 * ny;
          if (Math.hypot(b.vx, b.vy) < 3 && Math.hypot(wx, wy) < 60) { b.vx = 0; b.vy = 0; }
        }
        // obstáculos fijos (caja con base en y): círculos y cajas rebotan, el obstáculo vibra
        if (b.forma !== 'hoja') for (const F of fijos) {
          const L = F.x - F.w / 2, R = F.x + F.w / 2, Tp = F.y - F.h, B = F.y, px = clamp(b.x, L, R), py = clamp(b.y, Tp, B);
          let dx = b.x - px, dy = b.y - py, dd = Math.hypot(dx, dy); const rad = b.forma === 'circulo' ? b.r : b.w / 2;
          if (dd < rad) {
            if (dd < 1e-6) { dx = b.x < F.x ? -1 : 1; dy = 0; dd = 1; }
            const nx = dx / dd, ny = dy / dd; b.x += nx * (rad - dd); b.y += ny * (rad - dd);
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              b.vx -= (1 + b.rebote) * vn * nx; b.vy -= (1 + b.rebote) * vn * ny; b.va *= -.4;
              const imp = -vn * b.masa; F.golpes.push({ t, amp: clamp(imp / (110 * F.rigidez), 0, 5.5) * -nx });
              choque({ tipo: 'obstaculo', t, x: px, y: py, v: -vn, a: b, b: F });
            }
          }
        }
        // círculos entre sí
        if (b.forma === 'circulo') for (const c of dyn) {
          if (c.id <= b.id || c.forma !== 'circulo' || c._held >= 0) continue;
          const dx = c.x - b.x, dy = c.y - b.y, dd = Math.hypot(dx, dy), rr2 = b.r + c.r;
          if (dd > 0 && dd < rr2) {
            const nx = dx / dd, ny = dy / dd, pen2 = rr2 - dd, mt = b.masa + c.masa;
            b.x -= nx * pen2 * c.masa / mt; b.y -= ny * pen2 * c.masa / mt; c.x += nx * pen2 * b.masa / mt; c.y += ny * pen2 * b.masa / mt;
            const rv = (c.vx - b.vx) * nx + (c.vy - b.vy) * ny;
            if (rv < 0) { const e = Math.min(b.rebote, c.rebote), j = -(1 + e) * rv / (1 / b.masa + 1 / c.masa);
              b.vx -= j * nx / b.masa; b.vy -= j * ny / b.masa; c.vx += j * nx / c.masa; c.vy += j * ny / c.masa;
              if (-rv > 50) choque({ tipo: 'cuerpos', t, x: b.x + nx * b.r, y: b.y + ny * b.r, v: -rv, a: b, b: c }); }
          }
        }
        b.T.set(i, 0, b.x); b.T.set(i, 1, b.y); b.T.set(i, 2, b.ang);
      }
    }
    M.choques.sort((a, b) => a.t - b.t);
    return M;
  };
  M.reposo = (b, desde = 0) => {   // primer momento en que el cuerpo queda quieto 0,3 s
    const N = b.T.N, dt = 1 / M.hz; let q = 0;
    for (let i = Math.max(1, Math.round(desde * M.hz)); i < N; i++) {
      const v = Math.hypot(b.T.at(i, 0) - b.T.at(i - 1, 0), b.T.at(i, 1) - b.T.at(i - 1, 1)) / dt;
      q = v < 6 ? q + dt : 0;
      if (q >= .3) { const tt = (i - Math.round(.3 * M.hz)) * dt; return { t: tt, x: b.T.get(tt, 0), y: b.T.get(tt, 1) }; }
    }
    return { t: M.dur, x: b.T.get(M.dur, 0), y: b.T.get(M.dur, 1) };
  };
  M.suceso = (tipo, b, desde = 0) => M.sucesos.find(s => s.tipo === tipo && (!b || s.b === b) && s.t >= desde);
  M.choque = (tipo, a, b2, desde = 0) => M.choques.find(c => c.tipo === tipo && (!a || c.a === a) && (!b2 || c.b === b2) && c.t >= desde);
  // sacudida de cámara por golpes fuertes (amortiguada, ~3 ciclos)
  M.sacudida = (t, k = 1) => { let x = 0, y = 0; for (const c of M.choques) { const u = t - c.t; if (u < 0 || u > .6 || c.v < 120 || c.tipo === 'patada') continue;
    const a = Math.min(c.v / 260, 1.6) * 5 * k * Math.exp(-u * 9) * (c.a.masa >= 1 ? 1 : .2); x += a * Math.sin(u * 62); y += a * .6 * Math.cos(u * 47); } return [x, y]; };
  return M;
}

/* ============================== ACTOR ============================== */
/* crearActor(parent, aspecto de makePerson, {x, sc, cara, suelo, animo})
   Causas que se declaran:  caminar(t0, x1, {correr, pasos}) → t de llegada · voltear(t, ±1)
   pose(t, {handR, handL, crouch}, dur) ('libre' = brazo suelto) · animo(t, m) · mirar(t, número | {x,y} | t→[x,y] | null)
   reaccionar(tCausa, {animo, mirar, pose, retardo}) · respingo(t, f) · empujon(t, grados/s) · cargar(t0, t1, peso)
   hornear() · upd(t) · mano(t) / pie(t) / punto(t, lx, ly, cabeza) en coordenadas del mundo · pisadas[] */
function crearActor(parent, aspecto, o = {}) {
  const sc = o.sc ?? 1.2, suelo = o.suelo || (() => o.y ?? 600), seed = aspecto.seed || 1, dur = o.dur ?? DUR;
  const atras = s('g', {}, parent), wrap = s('g', {}, parent), delante = s('g', {}, parent);
  // fábrica del personaje: makePerson (por defecto) o cualquiera con la misma interfaz, p. ej. makePersona2
  const upd = (o.fabrica || makePerson)(wrap, aspecto), geo = upd.geo || null, S = upd.paso || 26;
  // v3 · sombra proyectada en el suelo (o.sombra): copia aplastada y sesgada de la silueta, del lado contrario a la luz
  let sombraP = null; const lzX = (aspecto.luz || [.6, -.8])[0], somK = lzX * 1.1, somS = -(o.sombraLargo ?? .28);
  if (o.sombra) { const raiz = parent.ownerSVGElement || parent; let fl = raiz.querySelector('#fSombraActor');
    if (!fl) { const df = s('defs', {}, raiz); fl = s('filter', { id: 'fSombraActor', x: '-50%', y: '-50%', width: '200%', height: '200%' }, df);
      s('feFlood', { 'flood-color': '#2b2d42', 'flood-opacity': o.sombraOp ?? .26 }, fl); s('feComposite', { in2: 'SourceAlpha', operator: 'in' }, fl); s('feGaussianBlur', { stdDeviation: 2.2 }, fl); }
    wrap.id = wrap.id || 'actorW' + (crearActor._n = (crearActor._n || 0) + 1);
    sombraP = s('use', { href: '#' + wrap.id, filter: 'url(#fSombraActor)' }, atras); }
  // la cola de caballo y la punta de la bufanda de makePerson se mueven con un seno: se ocultan y las reemplaza crearCadena
  if (!geo && aspecto.pony) { const p = [...upd.g.querySelectorAll('path')].find(e => e.getAttribute('fill') === aspecto.hair); if (p) p.style.display = 'none'; }
  if (!geo && aspecto.scarf) { const p = [...upd.g.querySelectorAll('path')].filter(e => e.getAttribute('fill') === aspecto.scarf); if (p.length > 1) p[p.length - 1].style.display = 'none'; }
  const A = { sc, upd, persona: upd, atras, delante, wrap, held: upd.held, pisadas: [] };   // A.persona: el personaje (A.upd pasa a ser el dibujo del actor)
  const segs = [], caras = [], poseR = [], poseL = [], poseC = [], animos = [[-1e9, o.animo ?? 0]], miradas = [], resp = [], leanImp = [], anticip = [], cargas = [];
  let xFin = o.x ?? 0, caraFin = o.cara ?? 1;
  A.caminar = (t0, x1, op = {}) => {
    const xa = xFin, D = Math.abs(x1 - xa), dir = Math.sign(x1 - xa) || caraFin;
    const pasos = op.pasos ?? (op.correr ? 3.4 : 2.2), v = pasos * S * sc, ta = op.acel ?? (op.correr ? .42 : .35);
    if (dir !== caraFin) A.voltear(t0 - .24, dir);
    const T = D / v + ta, n = D / (S * sc), k = Math.max(1, Math.round(n)) / Math.max(n, 1e-6);
    // perfil de velocidad: rampas suaves + crucero (área normalizada)
    const K = 200, cum = new Float32Array(K + 1); let acc = 0; const r = ta / T;
    for (let i = 1; i <= K; i++) { const u = (i - .5) / K; acc += smooth(clamp(u / r)) * smooth(clamp((1 - u) / r)); cum[i] = acc; }
    for (let i = 0; i <= K; i++) cum[i] /= acc;
    segs.push({ t0, t1: t0 + T, xa, x1, k, cum, K });
    anticip.push({ a: t0 - .24, b: t0 + .1, dir, corr: !!op.correr });   // anticipación: se agacha y se echa atrás antes de arrancar
    xFin = x1; return t0 + T;
  };
  A.voltear = (t, f, d = .26) => { caras.push({ t, f, d }); caraFin = f; };
  const manos = [], hablas = [];
  A.pose = (t, p, d = .35) => { if ('handR' in p) poseR.push({ t, v: p.handR ?? 'libre', dur: d }); if ('handL' in p) poseL.push({ t, v: p.handL ?? 'libre', dur: d }); if ('crouch' in p) poseC.push({ t, v: p.crouch, dur: d });
    if ('manoR' in p || 'manoL' in p) manos.push({ t: t + d * .4, R: p.manoR, L: p.manoL }); };
  /* habla: la boca se mueve entre t0 y t1, por sílabas de las palabras de la voz (WORDS) si existen; si no, a ~5 sílabas/s */
  A.hablar = (t0, t1) => hablas.push([t0, t1]);
  const hablaAt = t => { for (const [a, b] of hablas) { if (t < a || t > b) continue;
      const env = Math.min(1, (t - a) / .08, (b - t) / .08);
      const W = typeof WORDS !== 'undefined' ? WORDS.find(w => t >= w[1] && t <= w[2]) : null;
      if (W) { const sil = Math.max(1, Math.round(W[0].length / 2.6)), u = (t - W[1]) / Math.max(.05, W[2] - W[1]); return env * (.25 + .75 * Math.abs(Math.sin(Math.PI * sil * u))); }
      if (typeof WORDS !== 'undefined' && WORDS.length) return 0;
      return env * (.3 + .7 * Math.abs(Math.sin(t * Math.PI * 5 + Math.sin(t * 3.1) * .8))); }
    return 0; };
  const manoAt = (t, k) => { let v; for (const e of manos.slice().sort((x, y) => x.t - y.t)) { if (e.t > t) break; if (e[k] !== undefined) v = e[k]; } return v; };
  A.animo = (t, m) => animos.push([t, m]);
  A.mirar = (t, obj) => miradas.push([t, obj]);
  A.respingo = (t, f = 1) => resp.push([t, 230 * f]);
  A.empujon = (t, gv) => leanImp.push([t, gv]);
  A.cargar = (t0, t1, peso = 1) => cargas.push([t0, t1, peso]);
  A.reaccionar = (tc, op = {}) => {   // la reacción llega ~0,2 s después de la causa (tiempo de reacción humano)
    const r = tc + (op.retardo ?? .2);
    if (op.mirar !== undefined) A.mirar(r - .06, op.mirar);
    if ((op.respingo ?? 1) > 0) A.respingo(r, op.respingo ?? 1);
    A.animo(r, 2); if (op.animo != null) A.animo(r + (op.sorpresa ?? .55), op.animo);
    if (op.pose) A.pose(r, op.pose, op.dur ?? .3);
    return r;
  };
  A.tropezar = (t, f = 1) => { const c = Math.sign(caraFin); A.empujon(t + .03, 55 * f * c); A.respingo(t + .02, .45 * f); A.animo(t + .05, 2); };
  // ---- evaluación ----
  const xAt = t => { let x = o.x ?? 0; for (const g of segs) { if (t >= g.t1) { x = g.x1; continue; } if (t > g.t0) { const f = (t - g.t0) / (g.t1 - g.t0) * g.K, i = Math.floor(f), u = f - i; x = lerp(g.xa, g.x1, lerp(g.cum[i], g.cum[Math.min(g.K, i + 1)], u)); } else if (t <= g.t0) x = g.xa; break; } return x; };
  const segK = t => { for (const g of segs) if (t > g.t0 && t < g.t1) return g.k; return 1; };
  const caraAt = t => { let f = o.cara ?? 1; const L = caras.slice().sort((a, b) => a.t - b.t); for (const e of L) { if (t < e.t) break; const p = smooth(clamp((t - e.t) / e.d)); f = lerp(f, e.f, p); if (p < 1) return f; f = e.f; } return f; };
  const cargaAt = t => { let c = 0; for (const [a, b, p] of cargas) c = Math.max(c, p * rampaSuave(t, a - .2, a + .2, b - .2, b + .2)); return c; };
  const animoAt = t => { let m = animos[0][1]; for (const [tt, v] of animos.slice().sort((a, b) => a[0] - b[0])) if (tt <= t) m = v; return m; };
  let TB, swingAt, poseRf, poseLf, crouchF;
  A.hornear = () => {
    const hz = FIS_HZ, dt = 1 / hz; TB = tablaFis(dur, 7, hz); A.pisadas = [];
    let d = 0, xp = xAt(0), vp = 0, jPrev = 0;
    const V = new Float32Array(TB.N), Acc = new Float32Array(TB.N);
    for (let i = 0; i < TB.N; i++) { const t = i * dt, x = xAt(t); d += Math.abs(x - xp) / sc * segK(t - dt / 2); const v = i ? (x - xp) / dt : 0;
      V[i] = v; TB.set(i, 0, x); TB.set(i, 2, d); TB.set(i, 3, caraAt(t));
      const j = Math.floor(d / S + 1e-4); if (j > jPrev && Math.abs(v) > 1) { const f = Math.sign(caraAt(t)) || 1, hx = geo ? geo.huella : S / 2 + 6; A.pisadas.push({ t, x: x + f * sc * hx, y: suelo(x + f * sc * hx), lado: j % 2 }); } jPrev = j; xp = x; }
    for (let i = 0; i < TB.N; i++) { const a = (V[Math.min(TB.N - 1, i + 3)] - V[Math.max(0, i - 3)]) / (6 * dt); Acc[i] = a; TB.set(i, 1, V[i]); }
    const vAt = t => TB.get(t, 1), aAt = t => Acc[Math.min(TB.N - 1, Math.max(0, Math.round(t * hz)))];
    poseC.sort((a, b) => a.t - b.t);
    crouchF = mezclaPoses(poseC, 0, () => 0);
    const antC = t => { let c = 0; for (const e of anticip) c += campanaFis(t, e.a, e.b) * (e.corr ? .32 : .22); return c; };
    const antL = t => { let l = 0; for (const e of anticip) l += -e.dir * campanaFis(t, e.a, e.b) * (e.corr ? 3.5 : 2.4); return l; };
    const crouchS = resorteHorneado(dur, t => crouchF(t) + antC(t) + cargaAt(t) * .18, 16, .55);
    const leanS = resorteHorneado(dur, t => clamp(vAt(t) / sc * .03 + aAt(t) / sc * .006, -10, 10) + antL(t) - cargaAt(t) * 3 * Math.sign(caraAt(t)), 11, .45, leanImp);
    const liftS = resorteHorneado(dur, () => 0, 19, .32, resp);
    const yHead = t => suelo(TB.get(t, 0)) - sc * 150;
    const lookT = t => { let obj = null; for (const [tt, ob] of miradas.slice().sort((a, b) => a[0] - b[0])) if (tt <= t) obj = ob; if (obj == null) return 0; if (typeof obj === 'number') return obj;
      const p = typeof obj === 'function' ? obj(t) : [obj.x, obj.y]; return clamp((p[1] - yHead(t)) / 220, -.9, .9); };
    const lookS = resorteHorneado(dur, lookT, 9, .8);
    for (let i = 0; i < TB.N; i++) { const t = i * dt; TB.set(i, 4, leanS(t)); TB.set(i, 5, Math.max(0, liftS(t))); TB.set(i, 6, lookS(t)); }
    A._crouch = crouchS;
    swingAt = t => Math.sin(Math.PI * TB.get(t, 2) / S) * 16;
    poseRf = mezclaPoses(poseR, 'libre', t => [8 - swingAt(t), 58]);
    poseLf = mezclaPoses(poseL, 'libre', t => [-4 + swingAt(t), 58]);
    return A;
  };
  A.vel = t => TB.get(t, 1);
  A.cara = t => TB.get(t, 3);
  A.x = t => TB.get(t, 0);
  // ánimo anterior y mezcla (0→1 en 0,2 s): makePerson lo ignora; persona2 mezcla los gestos
  const animoMezcla = t => { const L = animos.slice().sort((a, b) => a[0] - b[0]); let i = -1; for (let k = 0; k < L.length; k++) if (L[k][0] <= t) i = k;
    if (i <= 0) return [L[0][1], 1]; return [L[i - 1][1], smooth(clamp((t - L[i][0]) / .2))]; };
  A.estado = t => {
    const x = TB.get(t, 0), f0 = TB.get(t, 3), f = Math.sign(f0 || 1) * Math.max(.07, Math.abs(f0));
    const hr = poseRf(t), hl = poseLf(t), [animoDe, animoK] = animoMezcla(t);
    return { x, y: suelo(x), sc, face: f, d: TB.get(t, 2), paso: S / segK(t), moving: true, mood: animoAt(t), animoDe, animoK, look: TB.get(t, 6), crouch: A._crouch(t), lift: TB.get(t, 5),
      lean: TB.get(t, 4), handR: hr === 'libre' ? undefined : hr, handL: hl === 'libre' ? undefined : hl, habla: hablaAt(t), manoR: manoAt(t, 'R'), manoL: manoAt(t, 'L') };
  };
  const shY = st => { const n = st.d / S, u = n - Math.floor(n); return -150 - Math.abs(Math.sin(Math.PI * u)) * 4 + st.crouch * 22 * .9; };
  const mundo = (st, lx, ly) => { const px = st.x + st.sc * (geo ? (Math.sign(st.face) || 1) : st.face) * lx, py = st.y + st.sc * (ly - st.lift), a = st.lean * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), dx = px - st.x, dy = py - st.y; return [st.x + dx * c - dy * sn, st.y + dx * sn + dy * c]; };
  function ik(sx, sy, tx, ty, l1, l2, bend) { let dx = tx - sx, dy = ty - sy, dd = Math.hypot(dx, dy); const mx = l1 + l2 - .5; if (dd > mx) { dx *= mx / dd; dy *= mx / dd; dd = mx; } if (dd < 1) dd = 1;
    const a = Math.atan2(dy, dx), b = Math.acos(clamp((l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd), -1, 1)) * bend; return [sx + Math.cos(a + b) * l1, sy + Math.sin(a + b) * l1, sx + dx, sy + dy]; }
  /* mano delantera en el mundo (misma cinemática inversa que makePerson): para sujetar objetos y soltarlos con la velocidad real de la mano */
  A.mano = (t, dx = 0, dy = 0) => { if (geo) { const st = A.estado(t), [lx, ly] = geo.mano(st, t, dx, dy); return mundo(Object.assign({}, st, { lift: 0 }), lx, ly); }
    const st = A.estado(t), y0 = shY(st), sF = [10, y0 + 12], h = st.handR ? [sF[0] + st.handR[0], sF[1] + st.handR[1]] : [sF[0] + 8 - swingAt(t), sF[1] + 58];
    const [, , ex, ey] = ik(sF[0], sF[1], h[0], h[1], 30, 28, 1); return mundo(st, ex + dx, ey + dy); };
  /* puntos con nombre del personaje: 'cola' (nuca), 'cuello' (bufanda), 'cabeza' (para mirar a alguien) */
  A.ancla = (nombre, t) => { const st = A.estado(t);
    if (geo) { const [lx, ly] = geo.ancla(nombre, st, t); return mundo(Object.assign({}, st, { lift: 0 }), lx, ly); }
    return nombre === 'cola' ? A.punto(t, -22, -38, true) : nombre === 'cuello' ? A.cuello(t) : A.punto(t, 0, -30, true); };
  A.punto = (t, lx, ly, cabeza) => { const st = A.estado(t); if (cabeza) { const y0 = shY(st), r = (st.look * 8 + jit(t, seed * 9, 1.2)) * Math.PI / 180, c = Math.cos(r), sn = Math.sin(r); return mundo(st, 2 + lx * c - ly * sn, y0 - 2 + lx * sn + ly * c); } return mundo(st, lx, ly); };
  A.cuello = t => { if (geo) return A.ancla('cuello', t); const st = A.estado(t); return mundo(st, -14, shY(st) + 12); };
  /* pie que va adelante (para patadas y tropiezos) */
  A.pie = t => { if (geo) { const st = A.estado(t), [lx, ly] = geo.pie(st); return mundo(Object.assign({}, st, { lift: 0 }), lx, ly); }
    const st = A.estado(t), n = st.d / S, j = Math.floor(n), u = n - j, step = j % 2 === 0, pl = k => k * S - st.d, lift = Math.sin(Math.PI * minJerk(u)) * 10;
    const kA = step ? j : j - 1, kB = step ? j - 1 : j; let fa, fb;
    if (step) { fa = [pl(kA), 0]; fb = [lerp(pl(kB), pl(kB + 2), minJerk(u)), -lift]; } else { fb = [pl(kB), 0]; fa = [lerp(pl(kA), pl(kA + 2), minJerk(u)), -lift]; }
    const lead = fa[0] > fb[0] ? fa : fb; return mundo(st, lead[0] + S / 2 + 6, lead[1]); };
  A.upd = t => { const st = A.estado(t); upd(st, t); T(wrap, `rotate(${st.lean.toFixed(3)} ${st.x.toFixed(2)} ${st.y.toFixed(2)})`);
    if (sombraP) { const X = st.x.toFixed(2), Y = st.y.toFixed(2); sombraP.setAttribute('transform', `translate(${X} ${Y}) matrix(1 0 ${somK.toFixed(3)} ${somS.toFixed(3)} 0 0) translate(${-X} ${-Y})`);
      sombraP.setAttribute('opacity', (1 - clamp(st.lift / 120)).toFixed(3)); }
    return st; };
  return A;
}

/* ============================== CADENAS ============================== */
/* crearCadena(parent, {ancla: t→[x,y], n, largo, forma: t→[dx,dy] (dirección de reposo), rigidez, viento, g, grosor:[inicio, fin], color, dur})
   Verlet con paso fijo: cola de caballo, bufanda, cuerda, cinta, cola de cometa. Llega tarde al movimiento del cuerpo (acción continuada). */
function crearCadena(parent, o) {
  const n = o.n ?? 6, L = o.largo ?? 10, dur = o.dur ?? DUR, hz = FIS_HZ, dt = 1 / hz, g = o.g ?? 900, rig = o.rigidez ?? 120, aire = o.aire ?? 2.2;
  const vi = o.viento || (() => [0, 0]), forma = o.forma || (() => [0, 1]);
  const el = s('path', { fill: o.color || '#3b2a22', stroke: o.borde || 'none', 'stroke-width': o.bordeW || 0 }, parent);
  const TB = tablaFis(dur, n * 2, hz);
  const P = [], Q = []; { const a = o.ancla(0), dd = forma(0); for (let i = 0; i < n; i++) { P.push([a[0] + dd[0] * L * i, a[1] + dd[1] * L * i]); Q.push(P[i].slice()); } }
  for (let k = 0; k < TB.N; k++) {
    const t = k * dt, a = o.ancla(t), dd = forma(t);
    P[0] = [a[0], a[1]]; Q[0] = P[0].slice();
    for (let i = 1; i < n; i++) {
      const vx = P[i][0] - Q[i][0], vy = P[i][1] - Q[i][1], [wx, wy] = vi(t, P[i][0], P[i][1]);
      const rx = a[0] + dd[0] * L * i, ry = a[1] + dd[1] * L * i;   // forma de reposo (resorte suave)
      const ax = (wx * dt - vx) * aire / dt + (rx - P[i][0]) * rig, ay = g + (wy * dt - vy) * aire / dt + (ry - P[i][1]) * rig;
      Q[i] = P[i].slice(); P[i] = [P[i][0] + vx * .985 + ax * dt * dt, P[i][1] + vy * .985 + ay * dt * dt];
    }
    for (let it = 0; it < 6; it++) for (let i = 1; i < n; i++) {
      const dx = P[i][0] - P[i - 1][0], dy = P[i][1] - P[i - 1][1], d0 = Math.hypot(dx, dy) || 1e-6, e = (d0 - L) / d0;
      if (i === 1) { P[i][0] -= dx * e; P[i][1] -= dy * e; } else { P[i][0] -= dx * e * .5; P[i][1] -= dy * e * .5; P[i - 1][0] += dx * e * .5; P[i - 1][1] += dy * e * .5; }
    }
    for (let i = 0; i < n; i++) { TB.set(k, i * 2, P[i][0]); TB.set(k, i * 2 + 1, P[i][1]); }
  }
  const [g0, g1] = o.grosor || [12, 2];
  return t => {
    const p = []; for (let i = 0; i < n; i++) p.push([TB.get(t, i * 2), TB.get(t, i * 2 + 1)]);
    const Lft = [], Rgt = [];
    for (let i = 0; i < n; i++) { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty) || 1, w = lerp(g0, g1, i / (n - 1)) / 2;
      Lft.push([p[i][0] - ty / l * w, p[i][1] + tx / l * w]); Rgt.push([p[i][0] + ty / l * w, p[i][1] - tx / l * w]); }
    const pts = [...Lft, ...Rgt.reverse()];
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) { const m0 = pts[i - 1], m1 = pts[i]; d += ` Q${m0[0].toFixed(1)} ${m0[1].toFixed(1)} ${((m0[0] + m1[0]) / 2).toFixed(1)} ${((m0[1] + m1[1]) / 2).toFixed(1)}`; }
    el.setAttribute('d', d + ' Z'); return p;
  };
}

/* ============================== POLVO ============================== */
/* crearPolvo(parent, {suelo, col}) · emitir(t, x, y, n, {vx, vy, dx, dy, vida, r, k, g, w, col, op, escalonar}) · montar() · upd(t)
   Cada partícula sigue la fórmula cerrada de caída con arrastre hacia el viento: no guarda estado. */
function crearPolvo(parent, o = {}) {
  const P = [], g = s('g', {}, parent), R = rng(o.semilla ?? 7), suelo = o.suelo || (() => 1e9); let els = [];
  return {
    emitir(t, x, y, n, op = {}) { for (let k = 0; k < n; k++) P.push({ tb: t + R() * (op.escalonar || 0), x, y, vx: (op.vx || 0) + (R() - .5) * 2 * (op.dx ?? 60), vy: (op.vy ?? -40) + (R() - .5) * 2 * (op.dy ?? 30),
      vida: (op.vida ?? .9) * (.7 + R() * .6), r: (op.r ?? 6) * (.6 + R() * .8), k: op.k ?? 3, g: op.g ?? 60, w: op.w ?? 0, wy: op.wy ?? 0, col: op.col || o.col || '#e3c595', op: op.op ?? .6, crece: op.crece ?? 1.6, forma: op.forma || 'c' }); },
    montar() { els = P.map(p => p.forma === 'r' ? s('rect', { width: p.r * 1.6, height: p.r * .9, fill: p.col, opacity: 0 }, g) : s('circle', { r: p.r, fill: p.col, opacity: 0 }, g)); },
    upd(t) {
      P.forEach((p, i) => {
        const u = t - p.tb, e = els[i];
        if (u < 0 || u > p.vida) { if (e._on !== false) { e.setAttribute('opacity', 0); e._on = false; } return; }
        const E = (1 - Math.exp(-p.k * u)) / p.k, vy8 = p.wy + p.g / p.k;
        const x = p.x + p.w * u + (p.vx - p.w) * E; let y = p.y + vy8 * u + (p.vy - vy8) * E;
        const r = p.r * (1 + (p.crece - 1) * u / p.vida); y = Math.min(y, suelo(x) - r * .4);
        const op = p.op * Math.pow(1 - u / p.vida, 1.4) * Math.min(1, u / .06);
        e._on = true; e.setAttribute('opacity', op.toFixed(3));
        if (p.forma === 'r') e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(u * 400 + i * 40) % 360})`);
        else { e.setAttribute('cx', x.toFixed(1)); e.setAttribute('cy', y.toFixed(1)); e.setAttribute('r', r.toFixed(1)); }
      });
    },
  };
}

/* ============================== HUELLAS ============================== */
/* crearHuellas(parent, {col, borrado: t→exposición acumulada al viento}) · marcar(t, x, y, ancho) · montar() · upd(t) */
function crearHuellas(parent, o = {}) {
  const H = [], g = s('g', {}, parent); let els = [];
  return {
    marcar(t, x, y, w = 11) { H.push({ t, x, y, w }); },
    montar() { els = H.map(h => s('ellipse', { cx: h.x, cy: h.y + 1, rx: h.w, ry: h.w * .34, fill: o.col || '#c09162', opacity: 0 }, g)); },
    upd(t) { H.forEach((h, i) => { const u = t - h.t; let op = 0; if (u >= 0) { op = (o.op ?? .65) * Math.min(1, u / .08); if (o.borrado) op *= Math.exp(-(o.borrado(t) - o.borrado(h.t)) * (o.k ?? .0016)); } els[i].setAttribute('opacity', op.toFixed(3)); }); },
  };
}
/* exposición acumulada al viento (para borrar huellas, mover arena): tabla de ∫|viento| dt */
function exposicionViento(dur, viento, x = 500, y = 600) { const TB = tablaFis(dur, 1), dt = 1 / FIS_HZ; let e = 0; for (let i = 0; i < TB.N; i++) { const [wx, wy] = viento(i * dt, x, y); e += Math.hypot(wx, wy) * dt; TB.set(i, 0, e); } return t => TB.get(t, 0); }

/* ============================== SONIDO ============================== */
/* sonarChoques(M): cada choque del mundo pone su efecto en el instante exacto (golpe, roce, papel) */
function sonarChoques(M, op = {}) {
  for (const c of M.choques) {
    if (c.a.forma === 'hoja') { if (c.v > 40) sfx('paper', c.t, Math.min(.8, c.v / 300)); continue; }
    if (c.tipo === 'obstaculo') { if (c.v < 60) continue; sfx('thud', c.t, clamp(c.v / 260, .3, 1) * (op.golpe ?? 1)); sfx('tick', c.t, .8); }
    else if (c.tipo === 'patada') sfx('tick', c.t, .9);
    else if (c.v > 90) sfx('thud', c.t, clamp(c.v / 700, .15, .6) * (op.rebote ?? 1));
  }
  for (const e of M.sucesos) if (e.tipo === 'arranque') sfx('paper', e.t, .9);
}

/* ============================== CÁMARA ============================== */
/* crearCamara(cam, {ancho, alto, limites:{x0,x1,y0,y1}}) · plano(t, {tipo:'general'|'medio'|'primer'|número, objetivo:[x,y] | t→[x,y], dur, corte})
   upd(t, [dx,dy]) aplica la transformación al grupo de la escena. Planos más cercanos en los momentos de emoción:
   el personaje 2.0 es vectorial, así que el primer plano muestra el rostro completo sin perder calidad. */
function crearCamara(cam, o = {}) {
  const W = o.ancho ?? 1010, H = o.alto ?? 720, Z = { general: 1, medio: 1.75, primer: 2.9 }, P = [], lim = o.limites;
  const objetivo = (ob, t) => typeof ob === 'function' ? ob(t) : (ob || [W / 2, H / 2]);
  const C = {
    plano(t, op = {}) { P.push({ t, z: typeof op.tipo === 'number' ? op.tipo : Z[op.tipo || 'general'], ob: op.objetivo, dur: op.corte ? 0 : (op.dur ?? .8), deriva: op.deriva ?? .015 }); P.sort((a, b) => a.t - b.t); return C; },
    estado(t) {
      if (!P.length) return { z: 1, x: W / 2, y: H / 2 };
      let prev = { z: 1, ob: null, t: -1e9, dur: 0 }, cur = P[0];
      for (const p of P) { if (p.t <= t) { prev = cur === p ? prev : cur; cur = p; } }
      const i = P.indexOf(cur); prev = i > 0 ? P[i - 1] : { z: P[0].z, ob: P[0].ob, t: -1e9, dur: 0, deriva: 0 };
      if (t < P[0].t) cur = prev = P[0];
      const k = cur.dur ? inOut(clamp((t - cur.t) / cur.dur)) : 1;
      const a = objetivo(prev.ob, t), b = objetivo(cur.ob, t);
      const z = lerp(prev.z, cur.z, k) * (1 + (cur.deriva || 0) * clamp((t - cur.t) / 4));   // acercamiento lento dentro del plano
      let x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k);
      if (lim) { const hw = W / 2 / z, hh = H / 2 / z; x = clamp(x, lim.x0 + hw, lim.x1 - hw); y = clamp(y, lim.y0 + hh, lim.y1 - hh); }
      return { z, x, y };
    },
    upd(t, extra = [0, 0]) { const e = C.estado(t); T(cam, `translate(${(W / 2 + extra[0]).toFixed(2)} ${(H / 2 + extra[1]).toFixed(2)}) scale(${e.z.toFixed(4)}) translate(${(-e.x).toFixed(2)} ${(-e.y).toFixed(2)})`); return e; },
  };
  return C;
}

/* =====================================================================
   engine.js · Motor del lote AlexRMate (papel recortado, pantalla dividida)
   Todo es función de t (tiempo del audio). window.seek(t) dibuja el cuadro.
   Cada video define VIDEO = {...} y su escena en video.js.
   ===================================================================== */
const CUSTOM = [], SFX = [];
const sfx = (k, t, v = 1) => SFX.push({ k, t, v });
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, p) => a + (b - a) * p;
const smooth = p => p * p * (3 - 2 * p);
const minJerk = s => (s = clamp(s), s * s * s * (10 - 15 * s + 6 * s * s));
const outCubic = p => 1 - Math.pow(1 - clamp(p), 3);
const inOut = p => (p = clamp(p), p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const backOut = p => { p = clamp(p); const s = 1.9; return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
function spring(p, w = 15, z = .5) { if (p <= 0) return 0; const wd = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * p) * (Math.cos(wd * p) + (z * w / wd) * Math.sin(wd * p)); }
const prog = (t, a, d) => clamp((t - a) / d);
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const jit = (t, seed, amp = 1) => (hash(Math.floor(t * 12) * 13.7 + seed) - .5) * amp;   // temblor stop-motion a 12 fps
/* tramos: [[t, valor], ...] con interpolación suave */
function keys(K, t, e = inOut) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const [a, va] = K[i - 1], [b, vb] = K[i]; return lerp(va, vb, e((t - a) / (b - a))); }
  return K[K.length - 1][1];
}
/* ---------- DOM ---------- */
const NS = 'http://www.w3.org/2000/svg';
function h(tag, attrs = {}, parent, html) {
  const e = document.createElement(tag);
  for (const k in attrs) k === 'style' ? e.style.cssText = attrs[k] : e.setAttribute(k, attrs[k]);
  if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e;
}
function s(tag, attrs = {}, parent, text) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e;
}
const T = (el, tr) => el.setAttribute('transform', tr);
/* ---------- piezas de papel (HTML) ---------- */
/* pc(el, a, b, {rot, from:'top'|'left'|'right'|'drop', d}) : entra en a con caída y resorte, sale en b cayendo */
function pc(el, a, b = 1e9, o = {}) {
  const r0 = o.rot ?? (hash(a * 7.3) - .5) * .05, seed = a * 3.1, di = o.d ?? .45;
  el.style.opacity = 0;
  if (o.sfx !== false) sfx('paper', a, .7);
  CUSTOM.push(t => {
    if (t < a - .01 || t > b + .6) { el.style.opacity = 0; el.style.visibility = 'hidden'; return; }
    el.style.visibility = 'visible';
    const p = clamp((t - a) / di), e = spring(p * 1.25, 14, .48), q = clamp((t - b) / .5);
    let dx = 0, dy = -60 * (1 - e), rot = r0 + .22 * (1 - e), sc = .55 + .45 * e;
    if (o.from === 'left') { dx = -260 * (1 - e); dy = 0; }
    if (o.from === 'right') { dx = 260 * (1 - e); dy = 0; }
    if (o.from === 'flip') { sc = 1; }
    dy += 260 * q * q; rot += .5 * q * q; dx += 40 * q;
    rot += jit(t, seed, .006);
    el.style.opacity = Math.min(clamp(p * 4), 1 - q);
    el.style.transform = `translate(${dx}px,${dy}px) rotate(${rot}rad) scale(${sc})` + (o.extra ? o.extra(t) : '');
  });
  return el;
}
/* ventanas de opacidad para grupos que aparecen varias veces */
function win(el, ws, f = .3) { el.style.opacity = 0; CUSTOM.push(t => { let o = 0; for (const [a, b] of ws) o = Math.max(o, Math.min(clamp((t - a) / f), clamp((b + f - t) / f))); el.style.opacity = o; el.style.visibility = o > 0 ? 'visible' : 'hidden'; }); }
/* tira de papel posicionada: centro x, top y */
function strip(parent, html, x, y, size, cls = '', o = {}) {
  const w = h('div', { class: 'abs', style: `left:0;width:1080px;top:${y}px;display:flex;justify-content:${o.align || 'center'};` + (o.wstyle || '') }, parent);
  if (x != null && o.align !== 'left') w.style.left = (x - 540) + 'px';
  if (o.align === 'left') w.style.left = x + 'px';
  const e = h('div', { class: 'strip fr ' + cls, style: `position:relative;font-size:${size}px;` + (o.style || '') }, w, html);
  w._e = e; return w;
}
/* ajustar ancho */
const FITS = [];
function refitAll() { for (const [el, m, b] of FITS) { let f = b; el.style.fontSize = f + 'px'; while (el.offsetWidth > m && f > 14) { f -= 2; el.style.fontSize = f + 'px'; } } }
function fit(el, maxW, base) { FITS.push([el, maxW, base]); let f = base; el.style.fontSize = f + 'px'; while (el.offsetWidth > maxW && f > 14) { f -= 2; el.style.fontSize = f + 'px'; } return f; }
/* contador que termina en el valor exacto */
function counter(el, t0, d, v0, v1, fmt = v => Math.round(v)) { CUSTOM.push(t => { const p = outCubic(prog(t, t0, d)); el.textContent = p >= 1 ? fmt(v1, true) : fmt(lerp(v0, v1, p)); }); }
const num = v => (v < 0 ? '−' : '') + Math.abs(v).toLocaleString('es-CO');
/* aro rojo dibujado alrededor de un elemento HTML (coordenadas de stage) */
function ring(parent, x, y, w, hh, a, b, color = '#c94336') {
  const sv = s('svg', { width: 1080, height: 1920, style: 'position:absolute;left:0;top:0;pointer-events:none;overflow:visible;z-index:30' });
  parent.appendChild(sv);
  const rx = w / 2 + 18, ry = hh / 2 + 14, cx = x, cy = y;
  let d = ''; for (let i = 0; i <= 60; i++) { const an = -Math.PI / 2 + i / 60 * Math.PI * 2.15, wob = 1 + .04 * Math.sin(i * .9); d += (i ? 'L' : 'M') + (cx + Math.cos(an) * rx * wob).toFixed(1) + ' ' + (cy + Math.sin(an) * ry * wob).toFixed(1); }
  const p = s('path', { d, fill: 'none', stroke: color, 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': 1 }, sv);
  CUSTOM.push(t => { const k = outCubic(prog(t, a, .45)); p.setAttribute('stroke-dashoffset', 1 - k); sv.style.opacity = clamp((b + .3 - t) / .3) * (t >= a ? 1 : 0); });
  sfx('pencil', a, .5);
  return sv;
}
/* ---------- personaje de papel ---------- */
/* makePerson(parent,{skin,hair,coat,pants,hat,scarf,pony,beard,glasses}) -> upd(st)
   st: {x, y(suelo), sc, face(1/-1), walk:{d}, handL:[x,y], handR:[x,y] (relativos a hombro), mood, look, blink, crouch, hold} */
function makePerson(parent, c) {
  const g = s('g', { class: 'person' }, parent);
  const sh = s('ellipse', { rx: 34, ry: 7, fill: 'rgba(43,45,66,.22)' }, g);
  const body = s('g', {}, g);
  const mk = (col, w) => s('path', { fill: 'none', stroke: col, 'stroke-width': w, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, body);
  const legB = mk(c.pants, 15), shoeB = s('ellipse', { rx: 11, ry: 6, fill: c.shoe || '#2b2d42' }, body);
  const armB = mk(c.coatD || c.coat, 13), handB = s('circle', { r: 7, fill: c.skin }, body);
  const torso = s('path', { fill: c.coat }, body);
  const coatLine = s('path', { fill: 'none', stroke: c.coatD || 'rgba(0,0,0,.15)', 'stroke-width': 3 }, body);
  const legF = mk(c.pants, 15), shoeF = s('ellipse', { rx: 11, ry: 6, fill: c.shoe || '#2b2d42' }, body);
  const head = s('g', {}, body);
  const pony = c.pony ? s('path', { fill: c.hair }, head) : null;
  const neck = s('rect', { x: -6, y: -8, width: 12, height: 12, fill: c.skin }, head);
  const hd = s('ellipse', { cx: 0, cy: -30, rx: 24, ry: 27, fill: c.skin }, head);
  const hair = s('path', { fill: c.hair }, head);
  const ear = s('ellipse', { cx: -2, cy: -28, rx: 5, ry: 7, fill: c.skinD || c.skin }, head);
  const beard = c.beard ? s('path', { fill: c.hair, opacity: .9 }, head) : null;
  const eye = s('ellipse', { rx: 3.4, ry: 4.2, fill: '#1f2233' }, head);
  const brow = s('path', { fill: 'none', stroke: c.hair === '#f1d9a6' ? '#8a6a3a' : '#2b2233', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, head);
  const mouth = s('path', { fill: '#7a2b2b', stroke: '#5a1d1d', 'stroke-width': 2, 'stroke-linecap': 'round' }, head);
  const nose = s('path', { fill: 'none', stroke: c.skinD || '#c98b6b', 'stroke-width': 3, 'stroke-linecap': 'round' }, head);
  const glasses = c.glasses ? s('g', { fill: 'none', stroke: '#2b2d42', 'stroke-width': 2.5 }, head) : null;
  if (glasses) { s('circle', { cx: 13, cy: -32, r: 7 }, glasses); s('path', { d: 'M6 -33 L-4 -36' }, glasses); }
  const hat = c.hat ? s('path', { fill: c.hat }, head) : null;
  const hatB = c.hat ? s('circle', { cx: -4, cy: -62, r: 7, fill: c.hatB || c.hat }, head) : null;
  const scarf = c.scarf ? s('path', { fill: c.scarf }, body) : null;
  const scarfT = c.scarf ? s('path', { fill: c.scarf }, body) : null;
  const armF = mk(c.coat, 13), handF = s('circle', { r: 7, fill: c.skin }, body);
  const held = s('g', {}, body);   // objeto en la mano delantera
  const L1 = 36, L2 = 36, A1 = 30, A2 = 28;
  function ik(sx, sy, tx, ty, l1, l2, bend) {
    let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy); const mx = l1 + l2 - .5;
    if (d > mx) { dx *= mx / d; dy *= mx / d; d = mx; } if (d < 1) d = 1;
    const a = Math.atan2(dy, dx), b = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)) * bend;
    const jx = sx + Math.cos(a + b) * l1, jy = sy + Math.sin(a + b) * l1;
    return [jx, jy, sx + dx, sy + dy];
  }
  const st0 = { x: 0, y: 0, sc: 1, face: 1, d: 0, mood: 0, look: 0, crouch: 0 };
  function upd(st, t) {
    st = Object.assign({}, st0, st);
    const f = st.face;
    // marcha: d = distancia recorrida (px en el mundo, sin escala)
    const S = 26, n = st.d / S, j = Math.floor(n), u = n - j;
    const moving = st.moving ?? false;
    const step = j % 2 === 0;
    let fA, fB;   // pies (relativos al cuerpo, en coordenadas locales)
    const plantA = (k) => (k * S) - st.d, lift = Math.sin(Math.PI * minJerk(u)) * 10;
    // pie A planta en pasos pares, pie B en impares
    const kA = step ? j : j - 1, kB = step ? j - 1 : j;   // último apoyo
    if (moving) {
      if (step) { fA = [plantA(kA + 0) * 1, 0]; fB = [lerp(plantA(kB), plantA(kB + 2), minJerk(u)), -lift]; }
      else { fB = [plantA(kB), 0]; fA = [lerp(plantA(kA), plantA(kA + 2), minJerk(u)), -lift]; }
      fA[0] += S / 2; fB[0] += S / 2;
    } else { fA = [10, 0]; fB = [-8, 0]; }
    const bob = moving ? -Math.abs(Math.sin(Math.PI * u)) * 4 : 0;
    const cr = st.crouch * 22;
    const hipY = -78 + bob + cr, shY = -150 + bob + cr * .9;
    const breathe = 1 + .006 * Math.sin(t * 2 * Math.PI / 3.6 + (c.seed || 0));
    // piernas
    const legP = (foot, bend) => { const [kx, ky, ex, ey] = ik(0, hipY, foot[0], foot[1] - 6, L1, L2, bend); return [`M0 ${hipY} L${kx} ${ky} L${ex} ${ey}`, ex, ey]; };
    const [pB, xb, yb] = legP(fB, -1), [pF, xf, yf] = legP(fA, -1);
    legB.setAttribute('d', pB); legF.setAttribute('d', pF);
    shoeB.setAttribute('cx', xb + 6); shoeB.setAttribute('cy', yb + 2); shoeF.setAttribute('cx', xf + 6); shoeF.setAttribute('cy', yf + 2);
    // torso
    const tw = 30;
    torso.setAttribute('d', `M${-tw} ${shY + 6} Q0 ${shY - 10} ${tw} ${shY + 6} L${tw + 4} ${hipY + 14} Q0 ${hipY + 22} ${-tw - 4} ${hipY + 14} Z`);
    coatLine.setAttribute('d', `M6 ${shY + 4} L8 ${hipY + 16}`);
    T(torso, `translate(0 ${shY}) scale(1 ${breathe}) translate(0 ${-shY})`);
    // brazos (hombro delantero / trasero)
    const sF = [10, shY + 12], sB = [-12, shY + 12];
    const swing = moving ? Math.sin(Math.PI * n) * 16 : 0;
    const hF = st.handR ? [sF[0] + st.handR[0], sF[1] + st.handR[1]] : [sF[0] + 8 - swing, sF[1] + 58];
    const hB = st.handL ? [sB[0] + st.handL[0], sB[1] + st.handL[1]] : [sB[0] - 4 + swing, sB[1] + 58];
    const [ax, ay, ex2, ey2] = ik(sF[0], sF[1], hF[0], hF[1], A1, A2, 1);
    armF.setAttribute('d', `M${sF[0]} ${sF[1]} L${ax} ${ay} L${ex2} ${ey2}`); handF.setAttribute('cx', ex2); handF.setAttribute('cy', ey2);
    const [bx, by, ex3, ey3] = ik(sB[0], sB[1], hB[0], hB[1], A1, A2, 1);
    armB.setAttribute('d', `M${sB[0]} ${sB[1]} L${bx} ${by} L${ex3} ${ey3}`); handB.setAttribute('cx', ex3); handB.setAttribute('cy', ey3);
    T(held, `translate(${ex2} ${ey2})`);
    // cabeza
    const lk = st.look || 0;
    T(head, `translate(2 ${shY - 2}) rotate(${lk * 8 + jit(t, (c.seed || 1) * 9, 1.2)})`);
    hair.setAttribute('d', c.hairD || 'M-25 -36 Q-22 -62 4 -60 Q26 -58 25 -38 Q14 -50 -4 -46 Q-16 -44 -25 -30 Z');
    if (pony) pony.setAttribute('d', `M-22 -40 Q-50 -30 ${-44 + Math.sin(t * 3) * 3} ${-4 + (moving ? Math.abs(Math.sin(Math.PI * n)) * 6 : 0)} Q-36 -26 -18 -30 Z`);
    if (beard) beard.setAttribute('d', 'M-16 -20 Q-14 2 8 2 Q22 0 23 -18 Q12 -10 0 -12 Q-8 -12 -16 -20 Z');
    // ojos: parpadeo con semilla
    const bl = (() => { const per = 3.1 + (c.seed || 0) * .37, ph = (t + (c.seed || 0)) % per; return ph < .12 ? .15 : 1; })();
    eye.setAttribute('cx', 13 + lk * 2); eye.setAttribute('cy', -32); eye.setAttribute('ry', 4.2 * bl);
    const m = st.mood;   // 0 neutro, 1 feliz, -1 preocupado, 2 sorpresa
    brow.setAttribute('d', m === -1 ? 'M7 -44 Q13 -40 20 -42' : m === 2 ? 'M7 -46 Q13 -51 20 -46' : 'M7 -43 Q13 -46 20 -43');
    mouth.setAttribute('d', m === 1 ? 'M8 -16 Q14 -9 20 -16 Z' : m === 2 ? 'M12 -17 a4 5 0 1 0 0.1 0 Z' : m === -1 ? 'M9 -13 Q14 -17 19 -13' : 'M9 -15 Q14 -13 19 -15');
    nose.setAttribute('d', 'M22 -32 Q27 -27 22 -24');
    if (hat) hat.setAttribute('d', 'M-26 -40 Q-24 -66 0 -64 Q24 -62 26 -40 Z');
    if (hatB) hatB.setAttribute('cy', -64);
    if (scarf) { scarf.setAttribute('d', `M-20 ${shY + 2} Q2 ${shY + 14} 22 ${shY + 2} L22 ${shY + 12} Q2 ${shY + 24} -20 ${shY + 12} Z`); scarfT.setAttribute('d', `M-14 ${shY + 12} L${-20 + Math.sin(t * 2.4) * 3} ${shY + 44} L-8 ${shY + 44} L-4 ${shY + 14} Z`); }
    sh.setAttribute('cx', 0); sh.setAttribute('cy', 2); sh.setAttribute('rx', 34 - (st.lift || 0) * .2);
    T(body, `translate(0 ${-(st.lift || 0)})`);
    T(g, `translate(${st.x} ${st.y}) scale(${st.sc * f} ${st.sc})`);
  }
  upd.g = g; upd.held = held;
  return upd;
}
/* distancia recorrida por tramos: [[t0,t1,x0,x1],...] -> {x, d, moving, face} */
function walker(segs, x0) {
  return t => {
    let x = x0, d = 0, moving = false, face = 1;
    for (const [a, b, xa, xb] of segs) {
      if (t >= b) { d += Math.abs(xb - xa); x = xb; face = xb >= xa ? 1 : -1; continue; }
      if (t > a) { const p = (t - a) / (b - a), e = p < .12 ? p * p / (2 * .12) / (1 - .12) : p > .88 ? 1 - (1 - p) * (1 - p) / (2 * .12) / (1 - .12) : (p - .06) / (1 - .12); x = lerp(xa, xb, e); d += Math.abs(xb - xa) * e; moving = true; face = xb >= xa ? 1 : -1; }
      break;
    }
    return { x, d, moving, face };
  };
}
/* ---------- subtítulos ---------- */
function buildSubs(sents, EN, opts = {}) {
  const esW = h('div', { id: 'esW' }, ST), enW = h('div', { id: 'enW' }, ST);
  const eblk = h('div', { class: 'eblk' }, esW), es = h('div', { class: 'es' }, eblk), inn = h('span', { class: 'in' }, es);
  const sblk = h('div', { class: 'sblk' }, enW), en = h('div', {}, sblk);
  outline(en, 6);
  eblk.style.opacity = 0; sblk.style.opacity = 0;   // sin cápsula vacía si el primer cuadro cae en una pausa (render que se reanuda)
  // trozos de <= 44 caracteres
  const CH = [];
  sents.forEach((sn, i) => {
    if (sn.t1 < (opts.from || 5) || sn.hide) return;
    if (!sn.es) { CH.push({ a: Math.max(sn.t0, opts.from || 5), b: sn.t1 + .1, words: [''], en: EN[i] || '' }); return; }
    const words = sn.es.replace(/ ([−+=]) /g, ' $1 ').split(' ');
    const parts = []; let cur = [];
    for (const w of words) { const tryS = [...cur, w].join(' '); if (tryS.length > 44 && cur.length) { parts.push(cur); cur = [w]; } else cur.push(w); }
    if (cur.length) parts.push(cur);
    // equilibrar última parte huérfana
    if (parts.length > 1 && parts[parts.length - 1].length === 1) { const p = parts[parts.length - 2]; parts[parts.length - 1].unshift(p.pop()); }
    const tot = parts.reduce((a, p) => a + p.join(' ').length, 0);
    const enw = (EN[i] || '').split(' '), totE = enw.length;
    let acc = 0, accE = 0;
    parts.forEach((p, k) => {
      const len = p.join(' ').length, a = Math.max(sn.t0 + (sn.t1 - sn.t0) * acc / tot, opts.from || 5);
      acc += len; const b = sn.t0 + (sn.t1 - sn.t0) * acc / tot;
      const ne = k === parts.length - 1 ? totE - accE : Math.round(totE * len / tot);
      const ent = enw.slice(accE, accE + ne).join(' '); accE += ne;
      CH.push({ a, b: k === parts.length - 1 ? b + .1 : b, words: p, en: ent });
    });
  });
  for (let i = 0; i < CH.length - 1; i++) if (CH[i + 1].a - CH[i].b < .35) CH[i].b = CH[i + 1].a;   // sin parpadeos
  let curI = -1, spans = [];
  CUSTOM.push(t => {
    const i = CH.findIndex(c => t >= c.a && t < c.b);
    if (i !== curI) {
      curI = i;
      if (i < 0) { eblk.style.opacity = 0; sblk.style.opacity = 0; return; }
      const c = CH[i]; inn.innerHTML = c.words.map(w => `<i>${w}</i>`).join(' '); spans = [...inn.querySelectorAll('i')];
      inn.style.fontSize = '38px'; let f = 38; while (inn.offsetWidth > 960 && f > 26) { f -= 1; inn.style.fontSize = f + 'px'; }
      en.textContent = c.en; eblk.style.opacity = c.words.join('') ? 1 : 0; sblk.style.opacity = c.en ? 1 : 0;
    }
    if (i < 0) return;
    const c = CH[i], L = c.words.map(w => w.length + 1), tot = L.reduce((a, b) => a + b, 0);
    let acc = 0; const pos = (t - c.a) / Math.max(.2, (c.b - .1 - c.a)) * tot;
    spans.forEach((sp, k) => { const on = pos >= acc && pos < acc + L[k]; acc += L[k]; sp.style.color = on ? 'var(--hi)' : '#fbf3e3'; sp.style.transform = on ? 'scale(1.04)' : 'none'; });
  });
  return CH;
}
function outline(el, r) { const sh = []; for (const [rad, n] of [[r, 36], [r * .55, 18]]) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; sh.push(`${(Math.cos(a) * rad).toFixed(1)}px ${(Math.sin(a) * rad).toFixed(1)}px 0 #C8102E`); } sh.push(`0 ${r * .6}px ${r}px rgba(0,0,0,.35)`); el.style.textShadow = sh.join(','); }
/* ---------- encabezado ---------- */
function buildHeader(title, tIn = 5) {
  const hd = h('div', { id: 'hdr' }, ST), tt = h('div', { id: 'hdrT' }, hd), sp = h('span', {}, tt, title), al = h('div', { id: 'hdrA' }, hd, 'AlexRMate');
  outline(sp, 6); outline(al, 5);
  fit(sp, 1010, 46);
  CUSTOM.push(t => hd.style.opacity = clamp((t - tIn) / .35));
}
/* ---------- portada (tiras fijas de los lotes anteriores) ---------- */
function buildCover(cfg) {
  if (cfg.viva) return portadaViva(cfg);   // portada viva (16-dic-2026): el recuadro es un avance animado de la película
  const cv = h('div', { id: 'cover' }, ST);
  const bgc = h('div', { class: 'abs', style: `inset:0;background:linear-gradient(180deg,${cfg.bg0},${cfg.bg1})` }, cv);
  // ilustración de la historieta (la escena de la película a escala)
  const artW = h('div', { class: 'abs', style: `left:40px;top:${cfg.artY || 700}px;width:1000px;height:${cfg.artH || 560}px;border-radius:24px;overflow:hidden;border:5px solid #1f2a44;box-shadow:9px 13px 12px rgba(31,42,68,.3)` }, cv);
  const art = s('svg', { width: 990, height: (cfg.artH || 560) - 10, viewBox: cfg.artView || '0 0 1010 720', preserveAspectRatio: 'xMidYMid slice' }, artW);
  const artUpd = cfg.art(art);
  const mkS = (html, y, size, cls, rot, st = '') => { const w = strip(cv, html, 540, y, size, cls, { style: st }); w._e.style.transform = `rotate(${rot}rad)`; return w; };
  const s1 = mkS('SABER 11', 40, 150, 'ink', -.02, 'letter-spacing:4px;padding:.02em .35em');
  const s2 = mkS('MATEMÁTICAS', 262, 78, 'teal', .015, 'letter-spacing:3px');
  const t1 = mkS(cfg.tema1, 400, cfg.tema1Size || 96, 'gold', -.012);
  const t2 = cfg.tema2 ? mkS(cfg.tema2, 530, cfg.tema2Size || 64, 'gold', .01) : null;
  const lab = mkS('Historieta: ' + cfg.historieta, (cfg.artY || 700) - 26, 40, 'red', -.025);
  lab.style.zIndex = 3;
  const g1 = mkS(cfg.gancho1, 1290, cfg.ganchoSize || 112, '', -.018, 'padding:.04em .4em');
  const g2 = mkS(cfg.gancho2, 1452, cfg.ganchoSize || 112, '', .014, 'padding:.04em .4em');
  const pq = mkS(cfg.pregunta, 1640, 46, 'red', -.01, 'letter-spacing:2px');
  [t1, t2, g1, g2].forEach(w => w && fit(w._e, 1010, parseFloat(w._e.style.fontSize)));
  const all = [s1, s2, t1, t2, lab, g1, g2, pq].filter(Boolean);
  CUSTOM.push(t => {
    const on = t < 5.0; cv.style.display = on || t > 5.4 ? '' : '';
    cv.style.opacity = clamp((5.0 - t) / .3); cv.style.visibility = t < 5.0 ? 'visible' : 'hidden';
    if (t >= 5.0) return;
    all.forEach((w, i) => { const rb = (i % 2 ? 1 : -1) * .012 * Math.sin(t * 2.1 + i), pop = i >= 5 && i <= 6 ? 1 + .025 * Math.max(0, Math.sin(t * 3.2 - i)) : 1; w.style.transform = `rotate(${rb}rad) scale(${pop})`; });
    artUpd(t);
  });
}
/* ---------- portada viva (16-dic-2026, aprobada por Alex) ----------
   Las mismas tiras, en su sitio desde el primer cuadro (sirven de miniatura), que respiran en el pulso (120 por minuto).
   El recuadro de la historieta es un avance de la película en tres golpes y una entrada:
     0–1,5 s el lugar · 1,5–3 s la acción · 3–4,2 s suspenso (impacto en tres tintas de marca, congelado, sello y latidos) · 4,2–5 s entrada:
     las tiras salen en el pulso y el recuadro crece hasta el lugar de la película, que sigue sin corte.
   Imágenes en cfg.viva.dir (las arma motor/avance.py desde los cuadros ya renderizados): a_00…a_44 (lugar), b_00…b_44 (acción),
   c.jpg (suspenso) y d0.jpg (la película en t = 5,0). cfg.viva.sello: texto del sello («¿ENTRA?»). cfg.viva.peli: [x, y, ancho, alto] de la película. */
function portadaViva(cfg) {
  const V = Object.assign({ dir: 'caja', sello: '¿LO LOGRA?', peli: [0, 975, 1080, 945] }, cfg.viva === true ? {} : cfg.viva), D = V.dir;
  const BEAT = .5, salto = (t, f = 0) => { const u = ((t / BEAT + f) % 1 + 1) % 1; return 4 * u * (1 - u); };
  const sm = x => { x = clamp(x); return x * x * (3 - 2 * x); }, bk = p => { const s = 1.9; p = clamp(p); return 1 + (s + 1) * Math.pow(p - 1, 3) + s * Math.pow(p - 1, 2); };
  const artY = cfg.artY || 700, artH = cfg.artH || 560;
  const cv = h('div', { id: 'cover' }, ST);
  const bgc = h('div', { class: 'abs', style: `inset:0;background:linear-gradient(180deg,${cfg.bg0},${cfg.bg1})` }, cv);
  const artW = h('div', { class: 'abs', style: `left:40px;top:${artY}px;width:1000px;height:${artH}px;border-radius:24px;overflow:hidden;border:5px solid #1f2a44;box-shadow:9px 13px 12px rgba(31,42,68,.3);z-index:2;background:#cfe6f2` }, cv);
  const img = h('img', { style: 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover' }, artW);
  const fx = h('canvas', { style: 'position:absolute;left:0;top:0;width:100%;height:100%' }, artW); fx.width = 990; fx.height = 550; const g = fx.getContext('2d');
  const fl = h('div', { style: 'position:absolute;inset:0;background:#fffcf0;opacity:0' }, artW);
  const mkS = (html, y, size, cls, rot, st = '') => { const w = strip(cv, html, 540, y, size, cls, { style: st }); w._e.style.transform = `rotate(${rot}rad)`; w.style.zIndex = 3; return w; };
  const s1 = mkS('SABER 11', 40, 150, 'ink', -.02, 'letter-spacing:4px;padding:.02em .35em'), s2 = mkS('MATEMÁTICAS', 262, 78, 'teal', .015, 'letter-spacing:3px');
  const t1 = mkS(cfg.tema1, 400, cfg.tema1Size || 96, 'gold', -.012), t2 = cfg.tema2 ? mkS(cfg.tema2, 530, cfg.tema2Size || 64, 'gold', .01) : null;
  const lab = mkS('Historieta: ' + cfg.historieta, artY - 26, 40, 'red', -.025); lab.style.zIndex = 4;
  const g1 = mkS(cfg.gancho1, 1290, cfg.ganchoSize || 112, '', -.018, 'padding:.04em .4em'), g2 = mkS(cfg.gancho2, 1452, cfg.ganchoSize || 112, '', .014, 'padding:.04em .4em');
  const pq = mkS(cfg.pregunta, 1640, 46, 'red', -.01, 'letter-spacing:2px');
  [t1, t2, g1, g2].forEach(w => w && fit(w._e, 1010, parseFloat(w._e.style.fontSize)));
  const SALE = [[s1, 4.22, -1], [s2, 4.27, -1], [t1, 4.32, -1], [t2, 4.37, -1], [lab, 4.2, -1], [g1, 4.22, 1], [g2, 4.27, 1], [pq, 4.32, 1]].filter(x => x[0]);
  { const st = document.createElement('style'); st.textContent = "@font-face{font-family:Fredoka;src:url(../../motor/Fredoka.ttf)}"; document.head.appendChild(st); (window.ESPERAR = window.ESPERAR || []).push(document.fonts.load('700 60px Fredoka').catch(() => {})); }
  const imC = new Image(); imC.src = D + '/c.jpg'; (window.ESPERAR = window.ESPERAR || []).push(imC.decode().catch(() => {}));
  const fuente = t => t < 1.5 ? `${D}/a_${String(Math.min(44, Math.round(t * 30))).padStart(2, '0')}.jpg` : t < 3.0 ? `${D}/b_${String(Math.min(44, Math.round((t - 1.5) * 30))).padStart(2, '0')}.jpg` : t < 4.2 ? D + '/c.jpg' : D + '/d0.jpg';
  function impacto() { g.save(); g.translate(495, 275); g.scale(1.06, 1.06); g.drawImage(imC, -495, -275, 990, 550); g.restore(); const d = g.getImageData(0, 0, 990, 550), a = d.data, C = [[255, 252, 240], [200, 16, 46], [31, 42, 68]];
    for (let i = 0; i < a.length; i += 4) { const L = (a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11) / 255, c = L > .6 ? C[0] : L > .33 ? C[1] : C[2]; a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2]; } g.putImageData(d, 0, 0); }
  function sello(txt, k) { if (k <= 0) return; const tam = 132; g.save(); g.translate(500, 270); g.rotate(-.08 + .03 * Math.sin(k * 9)); g.scale(k, k); g.font = `700 ${tam}px Fredoka, Poppins`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    let f = tam; while (g.measureText(txt).width > 860 && f > 60) { f -= 6; g.font = `700 ${f}px Fredoka, Poppins`; }
    g.fillStyle = '#1f2a44'; g.fillText(txt, 9, 11); g.lineWidth = f * .17; g.strokeStyle = '#1f2a44'; g.strokeText(txt, 0, 0); g.fillStyle = '#FFD234'; g.fillText(txt, 0, 0); g.restore(); }
  function rayos(a, rot) { if (a <= 0) return; g.save(); g.globalAlpha = a; g.translate(500, 270); g.rotate(rot); g.fillStyle = '#FFD234'; g.strokeStyle = '#1f2a44'; g.lineWidth = 4;
    for (let i = 0; i < 18; i++) { const u = i / 18 * Math.PI * 2; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(u) * 260, Math.sin(u) * 260); g.lineTo(Math.cos(u + .1) * 260, Math.sin(u + .1) * 260); g.closePath(); g.fill(); g.stroke(); } g.restore(); }
  function enfoque(t) { g.save(); g.globalAlpha = .55; g.strokeStyle = '#ffffff'; let sd = 7;
    for (let i = 0; i < 70; i++) { sd = (sd * 16807) % 2147483647; const u = (sd / 2147483647) * Math.PI * 2, j = ((i * 37 + Math.floor(t * 12) * 11) % 100) / 100, r0 = 330 + 140 * j;
      g.lineWidth = 2 + 6 * ((i * 13) % 7) / 7; g.beginPath(); g.moveTo(495 + Math.cos(u) * r0, 275 + Math.sin(u) * r0 * .62); g.lineTo(495 + Math.cos(u) * 720, 275 + Math.sin(u) * 446); g.stroke(); } g.restore(); }
  sfx('whoosh', 1.45, .5); sfx('thud', 3.0, .8); sfx('whoosh', 4.2, .5);
  let ult = '';
  CUSTOM.push(t => {
    cv.style.visibility = t < 5.0 ? 'visible' : 'hidden'; if (t >= 5.0) return;
    const f = fuente(t); if (f !== ult) { ult = f; img.src = f; window.DIO_PROMISE = img.decode().catch(() => {}); }
    const lat = t > 3.0 && t < 4.2 ? .028 * (Math.exp(-(((t - 3.5) / .07) ** 2)) + Math.exp(-(((t - 4.0) / .07) ** 2))) : 0;
    img.style.transform = `scale(${(t < 1.5 ? 1 + t * .035 : t < 3.0 ? 1.02 + (t - 1.5) * .02 : t < 4.2 ? 1.06 + (t - 3.0) * .05 : 1) + lat})`;
    fl.style.opacity = (Math.max(0, 1 - Math.abs(t - 1.5) / .12, 1 - Math.abs(t - 4.2) / .12) * .85).toFixed(3);
    g.clearRect(0, 0, 990, 550);
    if (t >= 3.0 && t < 3.067) impacto();
    else if (t >= 3.067 && t < 3.4) { g.fillStyle = `rgba(255,252,240,${(.42 - (t - 3.067) * 1.25).toFixed(3)})`; g.fillRect(0, 0, 990, 550); }
    if (t >= 3.0 && t < 4.2) { enfoque(t); const k = bk((t - 3.2) / .3); rayos(Math.min(1, k) * Math.max(0, 1 - (t - 3.6) / .5), (t - 3.2) * .5); sello(V.sello, k * (1 + .05 * salto(t))); }
    const golpe = t > 3.0 && t < 3.45 ? Math.exp(-(t - 3.0) * 9) * Math.sin((t - 3.0) * 34) : 0;
    SALE.forEach(([w, a0, dir], i) => { const rb = (i % 2 ? 1 : -1) * .012 * Math.sin(t * 2.1 + i), hop = t < 4.2 ? -4 * salto(t, i % 2 ? .5 : 0) : 0, p = clamp((t - a0) / .32), e = p * p;
      w.style.opacity = w === lab ? 1 - clamp((t - 4.2) / .12) : 1;
      w.style.transform = `translate(${(i % 2 ? 1 : -1) * 120 * e}px,${hop + golpe * 10 + dir * 1300 * e}px) rotate(${rb + (i % 2 ? .4 : -.4) * e + golpe * .02}rad) scale(${1 + .04 * golpe})`; });
    const k = sm((t - 4.25) / .55), [px, py, pw, ph] = V.peli;
    Object.assign(artW.style, { left: lerp(40, px, k) + 'px', top: lerp(artY, py, k) + 'px', width: lerp(1000, pw, k) + 'px', height: lerp(artH, ph, k) + 'px', borderWidth: lerp(5, 0, k) + 'px', borderRadius: lerp(24, 0, k) + 'px' });
    bgc.style.opacity = 1 - sm((t - 4.78) / .2); cv.style.opacity = 1 - sm((t - 4.84) / .15);
  });
}
/* ---------- cierre ---------- */
function buildOutro(c) {
  const L = h('div', { class: 'abs', style: 'inset:0;z-index:45' }, ST);
  const q1 = strip(L, '¿Qué tema quieres ver resuelto?', 540, 170, 60, ''), q2 = strip(L, 'Escríbelo en los comentarios ↓', 540, 270, 52, 'teal');
  const q3 = strip(L, 'Guarda la lista de reproducción', 540, 400, 52, ''), q4 = strip(L, 'para tus repasos', 540, 480, 52, '');
  const q5 = strip(L, 'Sigue a @alexrmate', 540, 610, 56, 'red');
  [q1, q2, q3, q4, q5].forEach(w => fit(w._e, 1000, parseFloat(w._e.style.fontSize)));
  pc(q1, c.t0, c.tLink - .3); pc(q2, c.t0 + 1.4, c.tLink - .3); pc(q3, c.t3, c.tLink - .3); pc(q4, c.t3 + .3, c.tLink - .3); pc(q5, c.t5, c.tLink - .3);
  // invitación final (últimos segundos)
  const veil = h('div', { class: 'abs', style: 'inset:0;background:rgba(251,243,227,.0);z-index:46' }, ST);
  const box = h('div', { class: 'abs', style: 'left:120px;width:768px;top:560px;height:640px;z-index:47' }, ST);
  const logo = h('div', { class: 'abs', style: 'left:0;right:0;top:0;text-align:center;font:700 100px/1 Poppins;color:#1f2a44;letter-spacing:2px' }, box, 'ALEX<span style="color:#C8102E">R</span>MATE');
  const tira = h('div', { class: 'abs frs', style: 'left:0;right:0;top:150px;background:#C8102E;color:#fff;border-radius:18px;padding:26px 30px;font:700 62px/1.12 Poppins;text-align:center' }, box, 'Sigue el enlace para adquirir material de estudio Saber 11 de Matemáticas');
  const at = h('div', { class: 'abs', style: 'left:0;right:0;top:520px;text-align:center;font:700 52px/1 Poppins;color:#1f2a44' }, box, '@alexrmate');
  const arrow = s('svg', { width: 220, height: 220, viewBox: '0 0 220 220', style: 'position:absolute;left:-90px;top:430px;overflow:visible' }); box.appendChild(arrow);
  s('path', { d: 'M190 20 Q120 40 60 150', fill: 'none', stroke: '#C8102E', 'stroke-width': 16, 'stroke-linecap': 'round' }, arrow);
  s('path', { d: 'M30 120 L52 182 L104 146 Z', fill: '#C8102E' }, arrow);
  sfx('thud', c.tLink, .8);
  CUSTOM.push(t => {
    const p = clamp((t - c.tLink) / .3), e = backOut(p);
    box.style.opacity = p > 0 ? 1 : 0; veil.style.background = `rgba(251,243,227,${.82 * clamp((t - c.tLink + .2) / .4)})`;
    box.style.transform = `scale(${.9 + .1 * e})`;
    arrow.style.transform = `translate(${-8 * Math.sin(t * 6)}px,${8 * Math.sin(t * 6)}px)`;
    const fo = clamp((t - (DUR - .45)) / .45); ST.style.filter = fo > 0 ? `brightness(${1 + .0 * fo})` : '';
  });
}
/* ---------- pausa congelada ---------- */
function pauseCard(parent, a, b) {
  const v = h('div', { class: 'abs', style: 'inset:0;background:rgba(251,243,227,.70);z-index:20' }, parent);
  const c = h('div', { class: 'abs', style: 'left:0;right:0;top:330px;display:flex;flex-direction:column;align-items:center' }, v);
  const r = h('div', { style: 'display:flex;align-items:center;gap:26px' }, c);
  const ic = s('svg', { width: 110, height: 110, viewBox: '0 0 110 110' }); r.appendChild(ic);
  s('circle', { cx: 55, cy: 55, r: 52, fill: '#C8102E' }, ic); s('rect', { x: 33, y: 30, width: 15, height: 50, rx: 4, fill: '#fff' }, ic); s('rect', { x: 62, y: 30, width: 15, height: 50, rx: 4, fill: '#fff' }, ic);
  h('div', { style: 'font:700 120px/1 Poppins;color:#1f2a44;letter-spacing:6px' }, r, 'PAUSA');
  h('div', { class: 'strip fr', style: 'position:relative;margin-top:40px;font-size:64px' }, c, 'Inténtalo tú');
  win(v, [[a, b]], .15);
  return v;
}
/* ---------- arranque ---------- */
let ST, DUR = 60, OFF = 0;
function boot(VIDEO) {
  ST = document.getElementById('stage');
  const r = document.documentElement.style;
  for (const k in VIDEO.css) r.setProperty(k, VIDEO.css[k]);
  DUR = VIDEO.dur;
  window.seek = t => { for (const f of CUSTOM) f(t + OFF); };
  window.SFX = SFX; window.DUR = DUR; window.OFF = OFF;
}

/* =====================================================================
   AYUDANTES DE ALTO NIVEL (lote 2026-11-28): lo que se repetía en cada video.
   Úsalos para que video.js sea casi solo datos y tiempos.
   ===================================================================== */
/* tiempo de la palabra que empieza por p (sin tildes, minúsculas), a partir de 'after' */
function palabra(p, after = 0) { const w = WORDS.find(w => w[0].startsWith(p) && w[1] >= after - .05); return w ? w[1] : after; }
/* tiempos de una lista de palabras dichas en orden */
function secuencia(ws, a) { const r = []; for (const w of ws) { const tt = palabra(w, a); r.push(tt); a = tt + .05; } return r; }
/* tiempo de inicio de la frase i del guion */
const frase = i => SENTS[i];
/* colores */
function hex2(c) { return [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); }
function mixc(a, b, p) { const A = hex2(a), B = hex2(b); return '#' + A.map((v, i) => Math.round(lerp(v, B[i], p)).toString(16).padStart(2, '0')).join(''); }
/* pausa congelada para la película: mtime = congelar(tP0, tP1) */
const congelar = (a, b) => t => (t >= a && t < b) ? a : t;
/* pastilla de paso (PASO 1 · …) */
function chip(parent, txt, a, b, bg = '#1f2a44', col = '#fbf3e3', x = 60, y = 150, size = 40) {
  return pc(h('div', { class: 'chip frs', style: `left:${x}px;top:${y}px;font-size:${size}px;background:${bg};color:${col}` }, parent, txt), a, b);
}
/* opciones A–D en dos rondas: planteamiento (antes de la pausa) y respuesta (con la correcta en dorado y
   las incorrectas que se doblan al ser descartadas).
   cfg = { Z, opts:[['A','texto'],…], titulo, tTitulo, tIn:[4 tiempos], tPausa, correcta:'C', tDescarte:{A:t,B:t,C:t,D:t},
           tFin, ink, size1, size2, y1, gap1, y2, gap2, dos:true (2×2 en vez de lista) } */
function buildOptions(c) {
  const ink = c.ink || '#1f2a44', CREAM = '#fbf3e3', GOLD = '#e8ad2e';
  const oH = (L, v) => `<span style="display:inline-block;width:1.2em;height:1.2em;line-height:1.2em;border-radius:50%;background:${ink};color:#fbf3e3;text-align:center;margin-right:.35em;font-size:.85em">${L}</span>${v}`;
  if (c.titulo) pc(strip(c.Z, c.titulo, 540, 150, 58, 'teal'), c.tTitulo, c.tPausa - .1);
  const pos = (i, y, gap) => c.dos ? [i % 2 ? 780 : 300, y + Math.floor(i / 2) * gap] : [540, y + i * gap];
  c.opts.forEach(([L, v], i) => { const [x, y] = pos(i, c.y1 ?? 280, c.gap1 ?? 150); const w = strip(c.Z, oH(L, v), x, y, c.size1 || 56, ''); fit(w._e, c.dos ? 500 : 1000, c.size1 || 56); pc(w, c.tIn[i], c.tPausa - .1); });
  c.opts.forEach(([L, v], i) => {
    const [x, y] = pos(i, c.y2 ?? 170, c.gap2 ?? 120); const w = strip(c.Z, oH(L, v), x, y, c.size2 || 50, ''); fit(w._e, c.dos ? 500 : 1000, c.size2 || 50);
    const tj = c.tDescarte[L];
    pc(w, c.tDescarte[c.correcta] - .1 + i * .08, c.tFin - .3, { extra: t => { const k = clamp((t - tj) / .35);
      if (L === c.correcta) { w._e.style.background = k > 0 ? GOLD : CREAM; return ` scale(${1 + .05 * k})`; }
      w._e.style.background = k > .5 ? '#f6c9c2' : CREAM; const f = clamp((t - tj - 2.3) / .5); w._e.style.opacity = 1 - .45 * f; return ` scale(${1 - .07 * f})`; } });
  });
}
/* tiras de razones (una por descarte, en el mismo sitio): [[texto, a, b, clase], …] */
function razones(Z, lista, y = 690, size = 50) { lista.forEach(([txt, a, b, cls]) => { const w = strip(Z, txt, 540, y, size, cls || 'red'); fit(w._e, 1000, size); pc(w, a, b); }); }
/* zona de arriba, película y fondo con lija: devuelve {Z, MV} */
function buildStage(bgCss) {
  const BG = h('div', { id: 'bg', style: `background:${bgCss}` }, ST);
  h('div', { id: 'lija' }, ST);
  const Z = h('div', { class: 'abs', style: 'left:0;top:0;width:1080px;height:960px;z-index:12' }, ST);
  const MW = h('div', { id: 'movieW' }, ST);
  const MV = s('svg', { id: 'movie', viewBox: '0 0 1010 720' }); MW.appendChild(MV);   // el tamaño lo da style.css (1080 × 770 a todo el ancho; 1010 × 720 con .marco)
  return { BG, Z, MV };
}
/* ---------- piezas de película reutilizables (SVG) ---------- */
/* hoja / informe / formulario con título, texto y sello: upd({op,x,y,rot,t1,t2,c2,sello,selloT,selloC}) */
function makeInforme(parent, w = 300, hh = 190, ink = '#1f2a44') {
  const g = s('g', { style: 'filter:drop-shadow(6px 9px 5px rgba(0,0,0,.25))' }, parent);
  s('rect', { x: -w / 2, y: -hh / 2, width: w, height: hh, rx: 10, fill: '#fffdf7', stroke: ink, 'stroke-width': 3 }, g);
  const t1 = s('text', { x: 0, y: -hh / 2 + 44, 'text-anchor': 'middle', 'font-size': 26, 'font-weight': 700, fill: ink, 'font-family': 'Poppins' }, g, '');
  const t2 = s('text', { x: 0, y: 8, 'text-anchor': 'middle', 'font-size': 34, 'font-weight': 700, fill: ink, 'font-family': 'Poppins' }, g, '');
  const st = s('g', {}, g); const sr = s('rect', { x: -w / 2 + 40, y: hh / 2 - 76, width: w - 80, height: 50, rx: 8, fill: 'none', 'stroke-width': 5 }, st);
  const stt = s('text', { x: 0, y: hh / 2 - 40, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, 'font-family': 'Poppins' }, st, '');
  return S => { g.setAttribute('opacity', S.op || 0); if (!S.op) return; T(g, `translate(${S.x} ${S.y}) rotate(${S.rot ?? -3}) scale(${.6 + .4 * Math.min(1, S.op)})`);
    t1.textContent = S.t1 || ''; t2.textContent = S.t2 || ''; t2.setAttribute('fill', S.c2 || ink); t2.setAttribute('font-size', (S.t2 || '').length > 16 ? 26 : 34);
    st.setAttribute('opacity', S.sello || 0); sr.setAttribute('stroke', S.selloC || '#c94336'); stt.setAttribute('fill', S.selloC || '#c94336'); stt.textContent = S.selloT || ''; };
}
/* globo de diálogo: upd({op,x,y,txt,col}) */
function makeBurbuja(parent, w = 260, ink = '#1f2a44') {
  const g = s('g', {}, parent); s('rect', { x: -w / 2, y: -46, width: w, height: 64, rx: 16, fill: '#fffdf7', stroke: ink, 'stroke-width': 3 }, g);
  s('path', { d: 'M-20 18 L-40 46 L10 18 Z', fill: '#fffdf7', stroke: ink, 'stroke-width': 3 }, g);
  const tx = s('text', { x: 0, y: -2, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: ink, 'font-family': 'Poppins' }, g, '');
  return S => { g.setAttribute('opacity', S.op || 0); if (!S.op) return; T(g, `translate(${S.x} ${S.y}) scale(${.6 + .4 * Math.min(1, S.op)})`); tx.textContent = S.txt || ''; tx.setAttribute('fill', S.col || ink); };
}
/* signo de duda que rebota: upd(op, x, y, t) */
function makeDuda(parent, col = '#c94336', txt = '?') { const q = s('text', { 'font-size': 62, 'font-weight': 700, fill: col, 'font-family': 'Poppins' }, parent, txt); return (op, x, y, t) => { q.setAttribute('opacity', op || 0); if (op) { q.setAttribute('x', x); q.setAttribute('y', y - 10 * Math.abs(Math.sin(t * 6))); } }; }
/* confeti con gravedad (determinista): upd(op, t) */
function makeConfeti(parent, n = 60, cols = ['#e8ad2e', '#1FB5C9', '#C8102E', '#ffffff']) {
  const g = s('g', {}, parent); const R = rng(12); const cf = []; for (let i = 0; i < n; i++) cf.push([s('rect', { width: 10, height: 6, fill: cols[i % cols.length] }, g), R() * 1010, R() * 2, R() * 6.28]);
  return (op, t) => { g.setAttribute('opacity', op || 0); if (!op) return; cf.forEach(([r, x, v, a], i) => { const y = ((t * (120 + v * 60) + i * 37) % 760) - 40; r.setAttribute('x', x + Math.sin(t * 2 + a) * 20); r.setAttribute('y', y); r.setAttribute('transform', `rotate(${t * 200 + i * 30} ${x} ${y})`); }); };
}
/* tarjeta de cuadrícula pequeña con un polígono (opciones de plano cartesiano) */
function miniGrid(Z, L, poly, x, y, sz = 260, ink = '#1f2a44') {
  const w = h('div', { class: 'abs strip frs', style: `left:${x}px;top:${y}px;width:${sz + 40}px;height:${sz + 70}px;padding:0` }, Z);
  const sv = s('svg', { width: sz + 40, height: sz + 70, style: 'position:absolute;left:0;top:0' }); w.appendChild(sv);
  const u = sz / 10, gx = v => 30 + v * u, gy = v => 54 + sz - v * u;
  for (let i = 0; i <= 10; i++) { s('line', { x1: gx(i), x2: gx(i), y1: gy(0), y2: gy(10), stroke: '#ddd6c6', 'stroke-width': 1.5 }, sv); s('line', { x1: gx(0), x2: gx(10), y1: gy(i), y2: gy(i), stroke: '#ddd6c6', 'stroke-width': 1.5 }, sv); }
  s('line', { x1: gx(0), x2: gx(10), y1: gy(0), y2: gy(0), stroke: ink, 'stroke-width': 3 }, sv); s('line', { x1: gx(0), x2: gx(0), y1: gy(0), y2: gy(10), stroke: ink, 'stroke-width': 3 }, sv);
  s('path', { d: 'M' + poly.map(p => `${gx(p[0])} ${gy(p[1])}`).join(' L') + ' Z', fill: '#8fcbe8', stroke: ink, 'stroke-width': 3 }, sv);
  s('circle', { cx: 30, cy: 28, r: 22, fill: ink }, sv); s('text', { x: 30, y: 38, 'text-anchor': 'middle', 'font-size': 28, 'font-weight': 700, fill: '#fbf3e3', 'font-family': 'Poppins' }, sv, L);
  return w;
}
/* termina el armado: subtítulos (última frase = invitación al enlace, sin español), encabezado, portada, cierre y READY */
function finish(c) {
  const last = SENTS.length - 1;
  // el cierre se ancla a las frases por su contenido: «Guarda la lista…» y «Sigue el enlace…» (aunque vengan partidas en dos subtítulos)
  const kE = SENTS.findIndex(x => /^sigue el enlace/i.test(x.es.trim())), kLink = kE >= 0 ? kE : last;
  const kG = SENTS.findIndex(x => /^guarda la lista/i.test(x.es.trim())), tG = kG >= 0 && kG < kLink ? SENTS[kG].t0 : SENTS[kLink - 1].t0;
  buildOutro({ t0: c.tOut, t3: c.t3 ?? tG, t5: c.t5 ?? palabra('sigue', tG), tLink: c.tLink ?? SENTS[kLink].t0 });
  buildSubs(SENTS.map((x, i) => i >= kLink ? Object.assign({}, x, { es: '' }) : x), c.EN, { from: 5 });
  buildHeader(c.tema);
  buildCover(c.portada);
  // window.ESPERAR: promesas que deben terminar antes de grabar (p. ej. la película 3D y la foto de la portada)
  Promise.all([document.fonts.ready, ...(window.ESPERAR || [])]).then(() => { refitAll(); window.READY = true; });
}

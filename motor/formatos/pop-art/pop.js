/* =====================================================================
   motor/formatos/pop-art/pop.js · Formato «Pop art» para la película de abajo (Reto 12, dic-2026)
   Se carga después de engine.js. Todo vive en PO.

   El motor de impresión (tres capas —planchas de densidad rojo/amarillo/azul, plancha negra de línea y tinta directa— y el
   sombreador WebGL2 que vuelve las densidades puntos Ben-Day redondos a 45° fijos al papel, con registro corrido, desigualdad de
   tinta y papel tibio), la línea de pincel de ancho variable y el texto con contorno y sombra corrida están adaptados del demo
   «pop-art» de Lemo-Opuscar (engine/pop.js) — licencia MIT:
     Copyright (c) 2026 SecondFirst Pty Ltd, trading as LemoLab (Lemo-Opuscar, https://github.com/lemomo-ai/lemo-opuscar)
     Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files
     (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge,
     publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so,
     subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or
     substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED.
   Lo demás (bustos de personas con gestos, utilería) es del motor AlexRMate.
   ===================================================================== */
const PO = (() => {
  const W = 1080, H = 770;
  const INK = { red: [0xE4, 0x23, 0x2B], yellow: [0xFF, 0xD2, 0x1F], blue: [0x1E, 0x62, 0xB0], black: [0x14, 0x14, 0x14], paper: [0xF8, 0xF2, 0xE2] };
  const T = { papel: {}, rojo: { r: 1 }, amarillo: { y: 1 }, azul: { b: 1 }, naranja: { r: .55, y: 1 }, verde: { y: 1, b: .6 }, morado: { r: .7, b: 1 },
    piel: { r: .34 }, pielS: { r: .55 }, cielo: { b: .32 }, sombra: { b: .45 }, palido: { b: .18 }, sol: { y: .55 } };
  const dens = o => `rgb(${Math.round((o.r || 0) * 255)},${Math.round((o.y || 0) * 255)},${Math.round((o.b || 0) * 255)})`;
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; };
  const cP = mk(), cL = mk(), cS = mk(), P = cP.getContext('2d'), L = cL.getContext('2d'), S = cS.getContext('2d'), ctxs = [P, L, S];
  let cam = { x: 540, y: 385, zoom: 1 }, camM = new DOMMatrix();
  const toPath = s => { if (s instanceof Path2D) return s; const p = new Path2D(); s.forEach((q, i) => i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1])); p.closePath(); return p; };
  const PO = { W, H, T, P, L, S, INK, lineK: .4 };
  PO.save = () => ctxs.forEach(c => c.save()); PO.restore = () => ctxs.forEach(c => c.restore());
  PO.translate = (x, y) => ctxs.forEach(c => c.translate(x, y)); PO.rotate = a => ctxs.forEach(c => c.rotate(a)); PO.scale = (a, b = a) => ctxs.forEach(c => c.scale(a, b));
  PO.localScale = () => { const m = L.getTransform(); return Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) / cam.zoom; };
  PO.begin = c => { cam = Object.assign({ x: 540, y: 385, zoom: 1 }, c); ctxs.forEach(k => { k.setTransform(1, 0, 0, 1, 0, 0); k.globalAlpha = 1; k.globalCompositeOperation = 'source-over'; });
    P.fillStyle = '#000'; P.fillRect(0, 0, W, H); L.clearRect(0, 0, W, H); S.clearRect(0, 0, W, H);
    camM = new DOMMatrix().translate(W / 2, H / 2).scale(cam.zoom).translate(-cam.x, -cam.y); ctxs.forEach(k => k.setTransform(camM)); };
  PO.toScreen = (x, y) => { const p = camM.transformPoint(new DOMPoint(x, y)); return [p.x, p.y]; };
  PO.fill = (s, ink = T.papel) => { const p = toPath(s); P.fillStyle = dens(ink); P.fill(p); L.save(); L.globalCompositeOperation = 'destination-out'; L.fill(p); L.restore(); S.save(); S.globalCompositeOperation = 'destination-out'; S.fill(p); S.restore(); };
  PO.over = (s, ink) => { const p = toPath(s); P.save(); P.globalCompositeOperation = 'lighten'; P.fillStyle = dens(ink); P.fill(p); P.restore(); };
  PO.black = s => { const p = toPath(s); L.fillStyle = '#000'; L.fill(p); S.save(); S.globalCompositeOperation = 'destination-out'; S.fill(p); S.restore(); };
  PO.spot = (s, css) => { const p = toPath(s); S.fillStyle = css; S.fill(p); L.save(); L.globalCompositeOperation = 'destination-out'; L.fill(p); L.restore(); };
  PO.line = (pts, w = 3, o = {}) => { const ls = PO.localScale() || 1; strokeVar(L, pts, w / ls * Math.pow(ls, PO.lineK), o); };
  function strokeVar(g, pts, w, o) { const n = pts.length; if (n < 2) return; const closed = !!o.closed, taper = o.taper ?? .22, tmin = o.tmin ?? .25, weight = o.weight ?? .35, lx = -.6, ly = -.8;
    const cl = [0]; for (let k = 1; k < n; k++) cl.push(cl[k - 1] + Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1])); const len = cl[n - 1] || 1, Lp = [], Rp = [];
    for (let k = 0; k < n; k++) { const a = pts[closed ? (k - 1 + n) % n : Math.max(0, k - 1)], b = pts[closed ? (k + 1) % n : Math.min(n - 1, k + 1)]; let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = -ty, ny = tx, u = cl[k] / len; let f = 1; if (!closed && taper > 0) { const e = Math.min(u, 1 - u) / taper; f = tmin + (1 - tmin) * Math.sqrt(Math.min(1, e)); }
      const side = nx * -lx + ny * -ly, ww = w * f * (1 + weight * side) * .5; Lp.push([pts[k][0] + nx * ww, pts[k][1] + ny * ww]); Rp.push([pts[k][0] - nx * ww, pts[k][1] - ny * ww]); }
    g.beginPath(); if (closed) { Lp.forEach((q, k) => k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); for (let k = n - 1; k >= 0; k--) k === n - 1 ? g.moveTo(Rp[k][0], Rp[k][1]) : g.lineTo(Rp[k][0], Rp[k][1]); g.closePath(); g.fillStyle = '#000'; g.fill('evenodd'); return; }
    Lp.forEach((q, k) => k ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); for (let k = n - 1; k >= 0; k--) g.lineTo(Rp[k][0], Rp[k][1]); g.closePath(); g.fillStyle = '#000'; g.fill();
    const cap = k => { const r = Math.hypot(Lp[k][0] - Rp[k][0], Lp[k][1] - Rp[k][1]) / 2; if (r > .05) { g.beginPath(); g.arc(pts[k][0], pts[k][1], r, 0, 7); g.fill(); } }; cap(0); cap(n - 1); }
  /* forma completa: relleno de planchas + contorno negro cerrado */
  PO.forma = (pts, ink, w = 4) => { PO.fill(pts, ink); if (w) PO.line(pts.concat([pts[0]]), w, { closed: true }); };
  PO.circ = (cx, cy, rx, ry = rx, n = 48) => Array.from({ length: n }, (_, k) => [cx + Math.cos(k / n * Math.PI * 2) * rx, cy + Math.sin(k / n * Math.PI * 2) * ry]);
  PO.rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  /* titular impreso: relleno de color, contorno negro y sombra corrida en otra plancha */
  PO.texto = (str, x, y, o = {}) => { const size = o.size || 80; ctxs.forEach(c => { c.save(); c.font = `${o.weight || ''} ${size}px ${o.font || 'Anton'}`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; });
    if (o.shadow) { const [dx, dy] = o.shadow; P.fillStyle = dens(o.shadowInk || T.azul); P.fillText(str, x + dx, y + dy); L.save(); L.globalCompositeOperation = 'destination-out'; L.fillText(str, x + dx, y + dy); L.restore(); }
    if (o.outline) { L.lineWidth = o.outline; L.lineJoin = 'round'; L.strokeStyle = '#000'; L.strokeText(str, x, y); }
    if (o.fill) { P.fillStyle = dens(o.fill); P.fillText(str, x, y); L.save(); L.globalCompositeOperation = 'destination-out'; L.fillText(str, x, y); L.restore(); } else { L.fillStyle = '#000'; L.fillText(str, x, y); }
    ctxs.forEach(c => c.restore()); };
  /* papelito: papel con marco negro y un bloque de color corrido detrás, inclinado */
  PO.papelito = (x, y, w, h, txt, o = {}) => { PO.save(); PO.translate(x, y); PO.rotate(o.rot ?? -.03); PO.fill(PO.rect(-w / 2 + 10, -h / 2 + 10, w, h), o.bloque || T.rojo); PO.forma(PO.rect(-w / 2, -h / 2, w, h), T.papel, 4); PO.texto(txt, 0, 2, { size: o.size || h * .62, font: o.font || 'Anton' }); PO.restore(); };
  const FSP = `#version 300 es
  precision highp float;
  uniform sampler2D uP, uL, uS; uniform vec2 uR; uniform mat3 uInv; uniform float uZoom, uCell, uGain, uAdd, uSeed, uAge, uRough;
  uniform vec2 uOff0, uOff1, uOff2; uniform vec4 uMask; uniform float uPaperK; uniform vec3 cR, cY, cB, cK, cPaper;
  out vec4 o;
  float h21(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
  vec2 toPage(vec2 s){ return (uInv * vec3(s, 1.)).xy; }
  float plate(int k, vec2 frag, vec2 off, vec2 shift){
    vec2 sp = frag - off;
    vec2 uv = sp / uR;
    vec4 tx = texture(uP, uv);
    float d = k == 0 ? tx.r : (k == 1 ? tx.g : tx.b);
    if (d < .02) return 0.;
    vec2 pp = toPage(sp);
    // ink unevenness (page space, fixed to paper)
    float nz = vn(pp * .02 + uSeed) * .6 + vn(pp * .09 + uSeed * 1.7) * .4;
    if (d > .965) return clamp(1. - uRough * smoothstep(.72, .98, nz) * .5, 0., 1.);
    d = clamp(d * uGain + uAdd, 0., 1.);
    const float c45 = .70710678;
    vec2 q = mat2(c45, -c45, c45, c45) * pp / uCell + shift;
    // true round Ben-Day dots: circles on the lattice (d<=.5), round holes at the lattice corners (d>.5)
    float jit = (vn(pp * 1.1 + uSeed) - .5) * .035;
    vec2 g1 = fract(q) - .5, g2 = fract(q + .5) - .5;
    float dc = length(g1) + jit, dk = length(g2) + jit;
    float fw = max(fwidth(q.x) + fwidth(q.y), 1e-4) * .55;
    float cov;
    if (d <= .5) { float r = sqrt(d / 3.14159265); cov = 1. - smoothstep(r - fw, r + fw, dc); }
    else { float r = sqrt((1. - d) / 3.14159265); cov = smoothstep(r - fw, r + fw, dk); }
    float cellPx = uCell * uZoom;
    return mix(d, cov, smoothstep(2.2, 4.5, cellPx));
  }
  void main(){
    vec2 frag = gl_FragCoord.xy; frag.y = uR.y - frag.y;   // top-left origin like canvas
    vec2 pp = toPage(frag);
    vec3 paper = cPaper;
    float fib = vn(pp * .35 + 3.1) * .55 + vn(pp * 1.7 + 7.7) * .3 + h21(floor(pp * 3.)) * .15;
    paper *= 1. - .035 * fib - uAge * (.05 + .06 * vn(pp * .004 + 1.3));
    paper = mix(paper, paper * vec3(1., .96, .86), uAge * .6);
    float r = plate(0, frag, uOff0, vec2(0., 0.));
    float y = plate(1, frag, uOff1, vec2(.5, .0));
    float b = plate(2, frag, uOff2, vec2(.5, .5));
    r *= uMask.x; y *= uMask.y; b *= uMask.z;
    vec3 col = paper * mix(vec3(1.), cR, r) * mix(vec3(1.), cY, y) * mix(vec3(1.), cB, b);
    vec2 uv = frag / uR;
    vec4 sp = texture(uS, uv);
    col = mix(col, sp.rgb / max(sp.a, 1e-4), sp.a);
    float k = texture(uL, uv).a;
    float kn = 1. - uRough * .04 * smoothstep(.8, .98, vn(pp * .05 + 9.) );
    col = mix(col, cK, k * kn * uMask.w);
    o = vec4(col, 1.);
  }`;
  let gl = null, U = null, tP, tL, tS;
  PO.pelicula = () => { const MW = document.getElementById('movieW'), out = document.createElement('canvas'); out.width = W; out.height = H; out.style.cssText = 'position:absolute;left:0;top:0;width:1080px;height:770px'; MW.insertBefore(out, MW.firstChild);
    gl = out.getContext('webgl2', { preserveDrawingBuffer: true, antialias: false });
    const sh = (t, src) => { const s = gl.createShader(t); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
    const prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, `#version 300 es
  in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FSP)); gl.linkProgram(prog); gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    U = n => gl.getUniformLocation(prog, n);
    const tex = u => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
    tP = tex(0); tL = tex(1); tS = tex(2); gl.uniform1i(U('uP'), 0); gl.uniform1i(U('uL'), 1); gl.uniform1i(U('uS'), 2);
    const c3 = a => a.map(v => v / 255); gl.uniform3fv(U('cR'), c3(INK.red)); gl.uniform3fv(U('cY'), c3(INK.yellow)); gl.uniform3fv(U('cB'), c3(INK.blue)); gl.uniform3fv(U('cK'), c3(INK.black)); gl.uniform3fv(U('cPaper'), c3(INK.paper));
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); };
  PO.imprime = (fx = {}) => { gl.viewport(0, 0, W, H); const up = (u, t, c) => { gl.activeTexture(gl.TEXTURE0 + u); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); };
    up(0, tP, cP); up(1, tL, cL); up(2, tS, cS); const inv = camM.inverse(); gl.uniformMatrix3fv(U('uInv'), false, [inv.a, inv.b, 0, inv.c, inv.d, 0, inv.e, inv.f, 1]);
    gl.uniform2f(U('uR'), W, H); gl.uniform1f(U('uZoom'), cam.zoom); gl.uniform1f(U('uCell'), fx.cell ?? 5.2); gl.uniform1f(U('uGain'), fx.gain ?? 1); gl.uniform1f(U('uAdd'), fx.add ?? 0); gl.uniform1f(U('uSeed'), fx.seed ?? 1); gl.uniform1f(U('uAge'), fx.age ?? .1); gl.uniform1f(U('uRough'), fx.rough ?? .1);
    const offs = fx.off || [[0, 0], [1.2, -.8], [-1, 1]], maxPx = fx.offMax ?? 6; ['uOff0', 'uOff1', 'uOff2'].forEach((n, k) => { let [ox, oy] = offs[k]; ox *= cam.zoom; oy *= cam.zoom; const m = Math.hypot(ox, oy); if (m > maxPx) { ox *= maxPx / m; oy *= maxPx / m; } gl.uniform2f(U(n), ox, oy); });
    const mkk = fx.mask || [1, 1, 1, 1]; gl.uniform4f(U('uMask'), mkk[0], mkk[1], mkk[2], mkk[3]); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  return PO;
})();

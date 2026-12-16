/* energia.js · capa de energía de la película 3D (15-dic-2026; Alex eligió el estilo de las Muestras 6 y 7)
   Se pega en c.js con la marca //@ENERGIA (después de //@PEL, porque usa cab). Dibuja sobre la película, en un lienzo aparte:
   - cámara lenta:      const lento = ENERGIA.lento(5.0, 7.42, .22);  y la acción usa lento(t) en vez de t
   - capa:              const E = ENERGIA.capa(P, MW);   en cada cuadro: E.limpiar(); …efectos FX con E.fg, E.W, E.H y E.scr(vector3)…
   - burbuja:           const bp = E.burbuja(t, [[t0, t1, persona, distancia], …]);  …efectos…;  E.dibujarBurbuja(bp)  (la burbuja va encima)
                        es un primer plano de la reacción con una segunda cámara, junto a la cabeza, mientras sigue el plano general
   - cuadro de impacto: E.impacto(t, t0)  2 cuadros en tres tintas (blanco, rojo, tinta) y destello blanco que se apaga en 0,33 s
   Los efectos (líneas de velocidad y enfoque, onomatopeyas, destellos, gotas, signos, notas, motas, rayas) están en motor/efectos2d.js (FX),
   que plantilla/index3d.html ya carga. Todo depende solo de t: el render por tramos da el mismo resultado. */
const ENERGIA = (() => {
  const W = 1080, H = 945, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lp = (a, b, k) => a + (b - a) * k;
  const lento = (a, b, k = .22) => t => t < a ? t : t < b ? a + (t - a) * k : a + (b - a) * k + (t - b);
  function capa(P, MW, op = {}) {
    const THREE = P.THREE || window.THREE, GLC = MW.querySelector('canvas'), FXC = document.createElement('canvas'); FXC.width = W; FXC.height = H;
    FXC.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;pointer-events:none;z-index:3`; MW.appendChild(FXC);
    const fg = FXC.getContext('2d'), BC = document.createElement('canvas'); BC.width = BC.height = 420; const bg = BC.getContext('2d');
    const tinta = op.tinta || '#1d1020';
    const scr = v => { const q = v.clone().project(P.cam); return [(q.x + 1) / 2 * W, (1 - q.y) / 2 * H]; };
    const E = { fg, W, H, scr, tinta, GLC, limpiar() { fg.clearRect(0, 0, W, H); },
      burbuja(t, lista) {
        const bu = lista.find(x => t >= x[0] && t < x[1]); if (!bu) return null;
        const per = bu[2], c = cab(per, 0, .09, 0), f = new THREE.Vector3(0, 0, 1).applyQuaternion(per.huesos.Head.getWorldQuaternion(new THREE.Quaternion())).setY(0).normalize();
        const s0 = { p: P.cam.position.clone(), q: P.cam.quaternion.clone(), f: P.cam.fov };
        P.cam.position.copy(c).addScaledVector(f, bu[3] || .85); P.cam.up.set(0, 1, 0); P.cam.lookAt(c.x, c.y - .03, c.z); P.cam.fov = bu[4] || 30; P.cam.updateProjectionMatrix(); P.render(t);
        const sz = 600; bg.clearRect(0, 0, 420, 420); bg.drawImage(GLC, (W - sz) / 2, (H - sz) / 2 - 20, sz, sz, 0, 0, 420, 420);
        P.cam.position.copy(s0.p); P.cam.quaternion.copy(s0.q); P.cam.fov = s0.f; P.cam.updateProjectionMatrix(); P.render(t);
        const [hx, hy] = scr(c), lado = hx > W / 2 ? -1 : 1, k = FX.sp(cl((t - bu[0]) / .3) * 1.2, 14, .45) * (1 - cl((t - (bu[1] - .18)) / .18));
        return [cl(hx + lado * 300, 200, W - 200), cl(hy - 220, 300, 560), hx, hy, 165 * k];
      },
      dibujarBurbuja(bp) {
        if (!bp || bp[4] <= 3) return; const [bx, by, hx, hy, R] = bp, an = Math.atan2(hy - by, hx - bx), tx = lp(bx + Math.cos(an) * R, hx, .5), ty = lp(by + Math.sin(an) * R, hy, .5);
        fg.save(); fg.beginPath(); fg.moveTo(bx + Math.cos(an + .3) * (R + 4), by + Math.sin(an + .3) * (R + 4)); fg.lineTo(tx, ty); fg.lineTo(bx + Math.cos(an - .3) * (R + 4), by + Math.sin(an - .3) * (R + 4)); fg.closePath();
        fg.fillStyle = '#ffffff'; fg.fill(); fg.lineWidth = 6; fg.strokeStyle = tinta; fg.stroke();
        fg.beginPath(); fg.arc(bx, by, R + 9, 0, 7); fg.fillStyle = '#ffffff'; fg.fill(); fg.lineWidth = 6; fg.stroke(); fg.beginPath(); fg.arc(bx, by, R, 0, 7); fg.clip(); fg.drawImage(BC, bx - R, by - R, 2 * R, 2 * R); fg.restore();
      },
      /* Ola AlexRMate (16-dic-2026, el sello que Alex eligió para todas las películas): con la respuesta correcta, una ola de color sale del lugar
         de la matemática (punto 3D o [x, y] en pantalla) y recorre la escena: tinte cálido dentro, anillos de marca con contorno tinta y chispas en el frente. */
      ola(t, t0, punto, op = {}) {
        const d = t - t0, dur = op.dur || 1.8; if (d < 0 || d > dur) return;
        const [cx, cy] = punto && punto.isVector3 ? scr(punto) : punto, R = (op.alcance || 1500) * (1 - Math.pow(1 - Math.min(1, d / 1.2), 2)), fin = Math.max(0, 1 - Math.max(0, d - (dur - .8)) / .8);
        const cols = op.colores || ['#FFD234', '#FF5A5F', '#5EDFB0', '#5CC8FF'];
        fg.save(); fg.globalCompositeOperation = 'soft-light'; const gr = fg.createRadialGradient(cx, cy, 0, cx, cy, Math.max(1, R));
        gr.addColorStop(0, `rgba(255,210,52,${.6 * fin})`); gr.addColorStop(.85, `rgba(255,140,90,${.38 * fin})`); gr.addColorStop(1, 'rgba(255,210,52,0)'); fg.fillStyle = gr; fg.fillRect(0, 0, W, H); fg.restore();
        cols.forEach((c, i) => { const r = R - i * 46; if (r <= 0) return; fg.save(); fg.globalAlpha = .85 * fin; fg.lineWidth = 22 - i * 4; fg.strokeStyle = tinta; fg.beginPath(); fg.arc(cx, cy, r, 0, 7); fg.stroke(); fg.lineWidth = 15 - i * 3; fg.strokeStyle = c; fg.stroke(); fg.restore(); });
        for (let i = 0; i < 26; i++) { const u = i / 26 * Math.PI * 2 + d * .6, rr = R + 20 * Math.sin(i * 7.1 + d * 9); fg.globalAlpha = fin; fg.fillStyle = cols[i % cols.length]; fg.beginPath(); fg.arc(cx + Math.cos(u) * rr, cy + Math.sin(u) * rr, Math.max(2, 7 + 4 * Math.sin(i + d * 12)), 0, 7); fg.fill(); }
        fg.globalAlpha = 1;
      },
      impacto(t, t0, colores = [[255, 255, 255], [219, 26, 51], [18, 5, 15]]) {
        if (t >= t0 && t < t0 + .067) { fg.drawImage(GLC, 0, 0); const d = fg.getImageData(0, 0, W, H), a = d.data;
          for (let i = 0; i < a.length; i += 4) { const L = (a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11) / 255, c = L > .62 ? colores[0] : L > .32 ? colores[1] : colores[2]; a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2]; }
          fg.putImageData(d, 0, 0); }
        if (t > t0 + .067 && t < t0 + .4) { fg.fillStyle = `rgba(255,252,240,${.42 - (t - t0 - .067) * 1.25})`; fg.fillRect(0, 0, W, H); }
      } };
    return E;
  }
  return { capa, lento };
})();

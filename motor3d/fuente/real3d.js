/* real3d.js · Película realista para los videos (dic-2026): varios lugares, varios planos, un solo reparto
   const peli = await P3D.peliculaReal(document.getElementById('movieW'), { reparto, sets, planos });  peli.dibuja(t);  peli.foto(t)
   · reparto: ['ana', 'leo'] → nombres de personas.js (humano.py). Cada persona es la misma en todos los sets.
   · sets: { calle: { hora: 'manana', ajuste: {…}, arma(L, R) { …agrega el lugar a L.sc…; return { anima: t => …, din: [grupos que se mueven], … } } }, … }
     hora: manana · mediodia · nublado · atardecer · noche. El lugar se arma la primera vez que un plano lo usa.
   · planos: [{ a, b, set, quien: ['ana'], sombra: [x, y, z, radio, hondo], ao: [radio, fuerza], actua(t, R, S, L) { poses, gestos, miradas… }, camara(t, k, R, L, S) { L.mira(…) o L.primerPlano(…) } }, …]
     t = segundos de la película; k = 0 → 1 dentro del plano. actua y camara dependen solo de t. */
import * as THREE from 'three';
import { crearLuz } from './luz3d.js';
import { crearHumano } from './humano3d.js';
import { huesoEn } from './actuacion3d.js';
const V3 = (...a) => new THREE.Vector3(...a);
export const mano = (t, f = 1) => [.006 * Math.sin(t * 1.3) * f, .005 * Math.sin(t * 1.7 + 1) * f, 0];
/* centro del rostro: para primerPlano y para que otro personaje lo mire */
export const rostroDe = p => { const q = huesoEn(p, 'Head'); q.y += .06; return q; };
export async function peliculaReal(cont, op, cargarModelo) { const W = op.ancho || 1080, H = op.alto || 945, HU = window.P3D_HUMANOS || {}, R = {}, S = {}, orden = [], px = new Uint8Array(4);
  if (cont) { const m = 'linear-gradient(to bottom,transparent 0,#000 130px,#000 100%)'; Object.assign(cont.style, { left: '0px', top: (1920 - H) + 'px', width: W + 'px', height: H + 'px', webkitMaskImage: m, maskImage: m }); const v = document.createElement('div'); v.style.cssText = 'position:absolute;left:0;right:0;bottom:0;height:240px;z-index:2;pointer-events:none;background:linear-gradient(to top,rgba(28,18,10,.5),rgba(28,18,10,0))'; cont.appendChild(v); }   // el inglés se lee sobre la película
  const g = await cargarModelo(); for (const n of op.reparto) { if (!HU[n]) throw new Error('peliculaReal: falta «' + n + '» en personas.js (motor3d/humano/humano.py)'); R[n] = await crearHumano(g, HU[n], (op.aspecto || {})[n]); }
  const gente = Object.values(R), P = { R, S, W, H }; let ult = null, tu = null;
  const abre = n => { if (S[n]) return S[n]; const d = op.sets[n]; if (!d) throw new Error('peliculaReal: no existe el set ' + n); while (orden.length >= (op.vivos || 3)) { const v = orden.shift(); S[v].L.soltar(); delete S[v]; } const c = document.createElement('canvas'); c.width = W; c.height = H; c.style.cssText = `position:absolute;left:0;top:0;width:${W}px;height:${H}px;display:none`; if (cont) cont.insertBefore(c, cont.firstChild); const L = crearLuz(c, W, H, { hora: d.hora, ajuste: d.ajuste, resS: d.resS || 3072 }); L.sangre = !!cont; L.cam.near = d.cerca || .08; L.cam.far = d.lejos || 3000; const x = d.arma(L, R) || {}; orden.push(n); return S[n] = Object.assign(x, { L, c, listo: false }); };
  P.plano = t => { const Q = op.planos; let i = Q.findIndex(p => t >= p.a && t < p.b); if (i < 0) i = t < Q[0].a ? 0 : Q.length - 1; return i; };
  P.dibuja = t => { if (t === tu) return t; tu = t;   /* durante la pausa la película queda congelada: el mismo instante no se vuelve a dibujar */ const i = P.plano(t), p = op.planos[i], s = abre(p.set), L = s.L, k = Math.min(1, Math.max(0, (t - p.a) / (p.b - p.a))), cambio = ult !== i; if (cambio) { gente.forEach(h => { L.sc.add(h.raiz); if (h.piezas.pelo) L.barata(h.piezas.pelo.material); }); for (const n in S) S[n].c.style.display = n === p.set ? '' : 'none'; if (L.re) L.re.forEach(l => { l.intensity = 0; }); L.foco(5, 0); L.ao(...(p.ao || [.5, 1.3])); if (p.sombra) L.sombra(...p.sombra); }
    for (const n in R) { const h = R[n]; h.raiz.visible = !p.quien || p.quien.includes(n); if (cambio) { h.gestos = []; h.habla = []; h.parpadeos = []; h.mira = [0, 0]; h.animo = 'neutro'; h.mezcla = null; h.cara = {}; if (h.vaiven) { h.vaiven({ x: 0, y: 0, z: 0 }); } } }
    if (s.anima) s.anima(t); if (p.actua) p.actua(t, R, s, L); L.sc.updateMatrixWorld(true); p.camara(t, k, R, L, s); if (!s.listo) { L.prepara({ dinamicos: [...gente.map(h => h.raiz), ...(s.din || [])] }); s.listo = true; } else if (cambio && p.sombra) L.fija();
    gente.forEach(h => { if (!h.raiz.visible || !h.cabeza) return; const d = L.cam.position.distanceTo(huesoEn(h, 'Head')); h.cabeza.lente(L.cam, H); h.cabeza.lejos(d * L.cam.fov / 27); }); L.sc.updateMatrixWorld(true); L.render(t); L.r.getContext().readPixels(0, 0, 1, 1, 6408, 5121, px); ult = i; P.lienzo = s.c; return t; };
  P.foto = (t, q = .92) => { P.dibuja(t); return P.lienzo.toDataURL('image/jpeg', q); };
  return P; }

/* entrada.js → p3d.js (paquete que se carga con <script> normal, también desde file://)
   Expone window.THREE y window.P3D. El modelo con los movimientos se lee de modelos/xbot.js (base64), que crea setup3d.sh. */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as PER from './personaje3d.js';
import * as KIT from './kit3d.js';
import * as CINE from './cine3d.js';
import * as ACT from './actuacion3d.js';
import * as AND from './andar3d.js';
import * as PE2 from './persona3d.js';
import { VESTUARIO3D } from './vestuario3d.js';
import * as HUM from './humano3d.js';
import * as ROS from './rostro3d.js';
import * as REA from './real3d.js';
import * as MTR from './materia3d.js';
import * as CIU from './ciudad3d.js';
import * as PLA from './plantas3d.js';
import * as LUZ from './luz3d.js';
import * as LUG from './lugares3d.js';
import * as ANI from './animales3d.js';
import * as INT from './interiores3d.js';
import * as ARB from './arboles3d.js';
window.THREE = THREE;
const b64 = s => { const bin = atob(s), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };
/* movimientos.js (setup3d.sh): unos 70 movimientos cotidianos grabados (nombres en movimientos.py: sentarse, sentado, senalar, hablar_gestos, escribir_tablero, barrer, bicicleta…) */
function masMovimientos(g) { const M = window.P3D_MOV; if (!M) return; const hay = new Set(g.animations.map(a => a.name)), hu = {}; g.scene.traverse(o => { if (o.isBone) hu[o.name.replace('mixamorig', '')] = o.name; }); for (const n in M) { const m = M[n], T = new Float32Array(m.n).map((_, i) => i / (m.n - 1) * m.d), L = []; for (const h in m.q) if (hu[h]) L.push(new THREE.QuaternionKeyframeTrack(hu[h] + '.quaternion', T, new Float32Array(new Int16Array(b64(m.q[h]))).map(v => v / 32767))); if (m.c) L.push(new THREE.VectorKeyframeTrack(hu.Hips + '.position', T, new Float32Array(b64(m.c)))); g.animations.push(new THREE.AnimationClip(hay.has(n) ? n + '2' : n, m.d, L)); } }
let modelo = null;
async function cargarModelo(nombre = 'xbot') {
  if (modelo) return modelo;
  const src = (window.P3D_MODELOS || {})[nombre]; if (!src) throw new Error('P3D: falta motor3d/modelos/' + nombre + '.js (corre bash motor3d/setup3d.sh)');
  modelo = await new Promise((ok, mal) => new GLTFLoader().parse(b64(src), '', ok, mal)); masMovimientos(modelo); return modelo;
}
/* reparto 3D: un solo objeto por video con todos los personajes (pelo y piel fijos en todos los planos) */
async function reparto(def, P) {
  const g = await cargarModelo(), R = {};
  for (const k in def) { R[k] = def[k].ropa ? PE2.crearPersona(g, def[k]) : PER.crearPersonaje(g, def[k]);   // con { ropa }: personaje 2 (cuerpo y telas continuas)
    R[k].clave = k;   // nombre del reparto (lo usa ayudas/movimiento.py en sus avisos)
    if (P) P.sc.add(R[k].raiz); }
  return R;
}
/* los letreros 3D se dibujan con Poppins: esperar la fuente antes de crear el escenario (si no, salen en letra con serifa) */
const fuentes = () => Promise.all([document.fonts.load('700 96px Poppins'), document.fonts.load('700 40px ArialX'), document.fonts.ready]);
window.P3D = Object.assign({ THREE, cargarModelo, reparto, fuentes, VESTUARIO3D, ciu: CIU, mtr: MTR, pla: PLA, luz: LUZ, lug: LUG, ani: ANI, int: INT, arb: ARB, rostroDe: REA.rostroDe, peliculaReal: (c, o) => REA.peliculaReal(c, o, cargarModelo) }, PER, PE2, ROS, HUM, CINE, ACT, AND, KIT);   // KIT al final: su crearPelicula decide entre toon y cine

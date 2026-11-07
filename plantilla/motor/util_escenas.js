'use strict';
const SCENES=[];
// Cortes entre escenas: punto medio entre dos frases (ver datos.json > cortes)
const MID=[0].concat(DATOS.cortes.map(c=>(fin(c[0])+at(c[1]))/2));
const DUR=Math.ceil((window.TIMING.end+0.15)*30)/30;
function mkScene(id,t0,t1){const root=Hh('div',{class:'scene'},document.getElementById('scenes'));root.style.display='none';
 const sc={id,t0,t1,root,upd:[],vis:false,on(f){this.upd.push(f)},update(t){for(const f of this.upd)f(t)}};SCENES.push(sc);return sc}
function svgIn(sc){return S('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`},sc.root)}
function layersFor(sc,svg,list){const L=list.map(k=>({g:S('g',{},svg),k}));sc.layers=L;sc.setCam=function(c){for(const l of L)l.g.setAttribute('transform',layerXf(c,l.k))};return L.map(l=>l.g)}
// revelado de texto SVG/HTML tipo "escrito a mano" (barrido de izquierda a derecha)
function clipReveal(el,p){p=clamp(p);el.style.clipPath=`inset(-20px ${((1-p)*100).toFixed(2)}% -20px 0)`;el.style.display=p<=0?'none':''}
function camPath(t,K){if(t<=K[0][0])return{x:K[0][1],y:K[0][2],z:K[0][3]};for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(t<=b[0]){const u=E.io2(clamp((t-a[0])/(b[0]-a[0])));return{x:lerp(a[1],b[1],u),y:lerp(a[2],b[2],u),z:lerp(a[3],b[3],u)}}}const l=K[K.length-1];return{x:l[1],y:l[2],z:l[3]}}
const ph=(id,f)=>TP[id].s+f*(TP[id].e-TP[id].s);
function pop(D,x,y,s,p,drop=36){p=clamp(p);const e=E.back(p);D.g.setAttribute('transform',`translate(${x},${(y-(1-e)*drop).toFixed(1)}) scale(${(s*(.7+.3*e)).toFixed(3)})`);D.set(clamp(p*1.6))}
function scr(layerK,cam,wx,wy){const z=1+(cam.z-1)*layerK;return[540+z*(wx-540-cam.x*layerK),810+z*(wy-810-cam.y*layerK)]}


'use strict';
// ===== Biblioteca de trazos de grafito y acuarela =====
const G=R(20261107);                       // azar determinista global (mismo resultado en cada carga)
const INK='#2a2a2c';
function smoothD(pts,closed){const n=pts.length;if(n<2)return '';let d=`M${f1(pts[0][0])},${f1(pts[0][1])}`;const segs=closed?n:n-1;
 for(let i=0;i<segs;i++){const p0=closed?pts[(i-1+n)%n]:pts[Math.max(i-1,0)],p1=pts[i],p2=pts[(i+1)%n],p3=closed?pts[(i+2)%n]:pts[Math.min(i+2,n-1)];
  d+=`C${f1(p1[0]+(p2[0]-p0[0])/6)},${f1(p1[1]+(p2[1]-p0[1])/6)} ${f1(p2[0]-(p3[0]-p1[0])/6)},${f1(p2[1]-(p3[1]-p1[1])/6)} ${f1(p2[0])},${f1(p2[1])}`}
 return closed?d+'Z':d}
function polyD(pts,closed){let d=`M${f1(pts[0][0])},${f1(pts[0][1])}`;for(let i=1;i<pts.length;i++)d+=`L${f1(pts[i][0])},${f1(pts[i][1])}`;return closed?d+'Z':d}
const jit=(pts,a)=>pts.map(p=>[p[0]+(G()-.5)*2*a,p[1]+(G()-.5)*2*a]);
function subdiv(pts,closed,step){const out=[];const n=pts.length;const m=closed?n:n-1;for(let i=0;i<m;i++){const a=pts[i],b=pts[(i+1)%n];const L=Math.hypot(b[0]-a[0],b[1]-a[1]);const k=Math.max(1,Math.round(L/step));for(let j=0;j<k;j++)out.push([lerp(a[0],b[0],j/k),lerp(a[1],b[1],j/k)])}if(!closed)out.push(pts[n-1]);return out}
// Trazo de lápiz: 2-3 pasadas con presión variable
class Ink{constructor(parent,pts,o={}){this.g=S('g',{},parent);this.paths=[];this.fade=o.fade;
  const passes=o.passes||2,j=o.j===undefined?1.1:o.j,w=o.w||2,c=o.c||INK,op=o.op===undefined?.88:o.op;
  for(let i=0;i<passes;i++){let q=pts;if(!o.smooth&&o.straight!==false&&o.straight){q=subdiv(pts,o.closed,60)}
   q=jit(q,i===0?j*.6:j*1.5);
   const d=o.straight?polyD(q,o.closed):smoothD(q,o.closed);
   const p=S('path',{d,fill:'none',stroke:c,'stroke-width':i===0?w:w*.55,'stroke-linecap':'round','stroke-linejoin':'round',opacity:i===0?op:op*.62,pathLength:1},this.g);
   p.style.strokeDasharray='1 1';p.style.strokeDashoffset=0;this.paths.push(p)}
  this.p=1}
 draw(p){p=clamp(p);if(p===this.p)return;this.p=p;this.g.style.display=p<=0?'none':'';if(p<=0)return;const off=1-p;for(const q of this.paths)q.style.strokeDashoffset=off}}
const ln=(parent,x1,y1,x2,y2,o={})=>{const mx=(x1+x2)/2,my=(y1+y2)/2,L=Math.hypot(x2-x1,y2-y1),b=(G()-.5)*Math.min(5,L*.04);const nx=-(y2-y1)/(L||1),ny=(x2-x1)/(L||1);return new Ink(parent,[[x1,y1],[mx+nx*b,my+ny*b],[x2,y2]],o)};
// Contenedor de dibujo con revelado progresivo (líneas → acuarela → sombreado)
class Drawing{constructor(parent,tx=0,ty=0,sc=1,rot=0){this.g=S('g',{transform:`translate(${tx},${ty}) rotate(${rot}) scale(${sc})`},parent);this.items=[];this.last=-1;this.inks=[]}
 ink(pts,o){const k=new Ink(this.g,pts,o);this.inks.push(k);return k}
 ln(x1,y1,x2,y2,o){const k=ln(this.g,x1,y1,x2,y2,o);this.inks.push(k);return k}
 poly(pts,o={}){const k=new Ink(this.g,pts,Object.assign({straight:true,closed:true},o));this.inks.push(k);return k}
 fill(pts,color,o={}){const p=S('path',{d:o.straight?polyD(pts,true):smoothD(pts,true),fill:color,opacity:o.op===undefined?1:o.op},this.g);this.items.push({k:'fill',n:p,op:o.op===undefined?1:o.op,a:o.a===undefined?.1:o.a,b:o.b===undefined?.5:o.b});return p}
 wash(pts,color,o={}){const g=S('g',{filter:`url(#${o.f||'wc'})`},this.g);const q=jit(pts,o.j===undefined?5:o.j);const d=smoothD(q,true);S('path',{d,fill:color,opacity:1},g);
  if(o.edge!==false)S('path',{d,fill:'none',stroke:o.edgec||color,'stroke-width':o.ew||4,opacity:.55},g);const op=o.op===undefined?.55:o.op;g.setAttribute('opacity',op);this.items.push({k:'wash',n:g,op,a:o.a===undefined?.3:o.a,b:o.b===undefined?.8:o.b});return g}
 shape(tag,attrs,o={}){const n=S(tag,attrs,this.g);this.items.push({k:'any',n,op:o.op===undefined?1:o.op,a:o.a===undefined?.3:o.a,b:o.b===undefined?.8:o.b});return n}
 hatch(box,ang,gap,o={}){const g=S('g',{},this.g);if(o.clip){const id=uid('c');const cp=S('clipPath',{id},g);S('path',{d:o.clip},cp);g.setAttribute('clip-path',`url(#${id})`)}
  const cx=box.x+box.w/2,cy=box.y+box.h/2,L=Math.hypot(box.w,box.h)/2+8,a=ang*Math.PI/180,ca=Math.cos(a),sa=Math.sin(a);const col=o.c||INK;
  for(let off=-L;off<=L;off+=gap*(.85+G()*.3)){let t0=-L;while(t0<L){const seg=(o.seg||90)*(.5+G()),t1=Math.min(L,t0+seg);if(G()>(o.skip||.08)){
    const px=cx+off*(-sa),py=cy+off*ca;const x1=px+t0*ca,y1=py+t0*sa,x2=px+t1*ca,y2=py+t1*sa;const bw=(G()-.5)*2;
    S('path',{d:`M${f1(x1)},${f1(y1)}Q${f1((x1+x2)/2-sa*bw)},${f1((y1+y2)/2+ca*bw)} ${f1(x2)},${f1(y2)}`,fill:'none',stroke:col,'stroke-width':(o.w||1.1)*(.7+G()*.6),'stroke-linecap':'round',opacity:(o.op===undefined?.5:o.op)*(.55+G()*.45)},g)}
   t0=t1+G()*14}}
  this.items.push({k:'any',n:g,op:1,a:o.a===undefined?.55:o.a,b:o.b===undefined?1:o.b});return g}
 set(p){p=clamp(p);if(p===this.last)return;this.last=p;const lines=this.inks,n=lines.length,span=.6;
  lines.forEach((it,i)=>{const s0=n>1?(i/(n-1))*(1-span):0;it.draw((p-s0)/span)});
  for(const it of this.items){const v=clamp((p-it.a)/(it.b-it.a));it.n.style.opacity=(it.op*v);it.n.style.display=v<=0?'none':''}}}
function Gpt(cx,cy,rx,ry,n=10,rot=0,w=0){const o=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rot;o.push([cx+Math.cos(a)*rx*(1+(G()-.5)*w),cy+Math.sin(a)*ry*(1+(G()-.5)*w)])}return o}
// ===== Elementos ilustrados (coordenadas locales; s = escala) =====
function glow(parent,x,y,r,grad='gGold',op=1){return S('circle',{cx:x,cy:y,r,fill:`url(#${grad})`,opacity:op},parent)}
function nigiri(parent,x,y,s=1,fish='#F0845A',rot=0){const D=new Drawing(parent,x,y,s,rot);
 D.fill(Gpt(0,16,52,9,10),'#7a7770',{op:.18,a:0,b:.2});
 D.fill([[-50,6],[-48,-8],[-30,-18],[0,-21],[30,-18],[48,-8],[50,6],[40,18],[0,22],[-40,18]],'#FBF8F0',{op:1,a:0,b:.2});
 D.ink([[-50,6],[-48,-8],[-30,-18],[0,-21],[30,-18],[48,-8],[50,6],[40,18],[0,22],[-40,18]],{closed:true,w:2.1});
 D.hatch({x:-50,y:-4,w:100,h:30},60,5,{op:.28,w:.9,clip:smoothD([[-50,6],[-48,-8],[-30,-18],[0,-21],[30,-18],[48,-8],[50,6],[40,18],[0,22],[-40,18]],true)});
 const top=[[-58,-6],[-44,-30],[-8,-40],[34,-34],[60,-10],[52,0],[0,-10],[-50,0]];
 D.fill(top,'#FBF8F0',{a:.2,b:.3});D.wash(top,fish,{op:.72,j:2.2,f:'wcs',ew:3,edgec:'#8a2f2f',a:.35,b:.8});
 D.ink(top,{closed:true,w:2.2});
 for(let i=0;i<3;i++){const y0=-26+i*7;D.ink([[-34+i*5,y0+3],[-8,y0-3],[22-i*4,y0]],{w:1.8,c:'#FFF3E4',op:.85,passes:1,j:.6})}
 D.hatch({x:-60,y:-40,w:120,h:40},-35,6,{op:.3,w:.9,c:'#5a2020',clip:smoothD(top,true),a:.6});
 return D}
function bottle(parent,x,y,s=1,col='#8FB9D1',rot=0){const D=new Drawing(parent,x,y,s,rot);
 const body=[[-26,-6],[-26,-100],[-20,-122],[-11,-138],[-10,-172],[-14,-178],[-14,-190],[14,-190],[14,-178],[10,-172],[11,-138],[20,-122],[26,-100],[26,-6],[18,4],[-18,4]];
 D.fill(Gpt(0,6,34,7,10),'#7a7770',{op:.18,a:0,b:.2});
 D.fill(body,'#F6F2E8',{op:.9,a:0,b:.2});D.wash(body,col,{op:.62,j:1.6,f:'wcs',ew:3,edgec:'#294C68',a:.35,b:.8});
 D.ink(body,{closed:true,w:2.1});
 D.ink([[-17,-110],[-17,-40],[-14,-14]],{w:3,c:'#FFFFFF',op:.7,passes:1,j:.3});
 D.poly([[-26,-92],[26,-92],[26,-50],[-26,-50]],{w:1.6,j:.8});D.fill([[-26,-92],[26,-92],[26,-50],[-26,-50]],'#F7F3E9',{op:.85,straight:true,a:.2,b:.5});
 D.ink([[-20,-70],[-9,-78],[0,-70],[9,-62],[20,-70]],{w:1.8,c:'#294C68',op:.85,passes:1});
 D.ink(Gpt(0,-153,6,6,8),{closed:true,w:1.6,c:'#294C68'});
 D.hatch({x:6,y:-130,w:20,h:130},70,5,{op:.28,w:.9,clip:smoothD(body,true),a:.6});
 return D}
function lantern(parent,x,y,s=1,col='#BD3434',withGlow=true,ch='祭',str=120){const D=new Drawing(parent,x,y,s);
 if(withGlow){const gl=S('g',{},D.g);glow(gl,0,0,120,col==='#BD3434'?'gRed':'gGold',.9);D.items.push({k:'any',n:gl,op:1,a:0,b:.4})}
 D.ln(0,-str,0,-58,{w:1.6});
 const body=[[-38,-4],[-30,-34],[-12,-50],[12,-50],[30,-34],[38,-4],[30,30],[12,46],[-12,46],[-30,30]];
 D.fill(body,'#F6EBD2',{op:1,a:0,b:.2});D.wash(body,col,{op:.7,j:2,f:'wcs',ew:3,edgec:'#6e1d1d',a:.35,b:.85});D.ink(body,{closed:true,w:2.2});
 for(let i=-2;i<=2;i++){const yy=i*18;const w=36-Math.abs(i)*3.2;D.ink([[-w,yy],[0,yy+5],[w,yy]],{w:1.1,op:.6,passes:1,j:.5})}
 D.poly([[-18,-58],[18,-58],[16,-48],[-16,-48]],{w:1.8});D.fill([[-18,-58],[18,-58],[16,-48],[-16,-48]],'#2a2a2c',{op:.85,straight:true,a:.3,b:.6});
 D.poly([[-17,46],[17,46],[19,56],[-19,56]],{w:1.8});D.fill([[-17,46],[17,46],[19,56],[-19,56]],'#2a2a2c',{op:.85,straight:true,a:.3,b:.6});
 D.shape('text',{x:0,y:12,'text-anchor':'middle','font-size':34,'font-family':'Noto Serif CJK JP, Noto Serif CJK SC, serif','font-weight':700,fill:'#2a2a2c',opacity:.75},{op:.75}).textContent=ch;
 return D}
function woodGrain(D,x,y,w,h,col='#5b3d22',n=14,op=.35){for(let i=0;i<n;i++){const yy=y+G()*h,x1=x+G()*w*.5,x2=x1+w*(.3+G()*.5);D.ink([[x1,yy],[(x1+x2)/2,yy+(G()-.5)*4],[Math.min(x+w,x2),yy+(G()-.5)*3]],{w:1.1,c:col,op,passes:1,j:.5})}}
// ===== utilidades de cámara 2.5D =====
function layerXf(cam,k){const z=1+(cam.z-1)*k;return `translate(${W/2} ${H/2}) scale(${z.toFixed(4)}) translate(${(-W/2-cam.x*k).toFixed(2)} ${(-H/2-cam.y*k).toFixed(2)})`}

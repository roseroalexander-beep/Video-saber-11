'use strict';
// ===================================================================================
//  ALEXRMATE · "KAMISHIBAI GRAPHITE" — sistema de títeres de papel
//  Personajes recortados (cabeza expresiva + torso + brazos de 2 huesos + manos + piernas)
//  animados con principios de animación: anticipación, sobreimpulso, acciones superpuestas,
//  respiración, parpadeo, ciclo de caminata, efectos de manga (!, ?, ♪, gotas, brillos).
//  Todo es función pura del tiempo: pose(t) → mismos fotogramas siempre.
// ===================================================================================
const OUTFIT={
 haru:{sl:'#BD3434',cuff:'#F4EEDF',bare:false,pant:'#2f3445',shoe:'#F4EEDF'},
 mika:{sl:'#294C68',cuff:'#FBF8F0',bare:false,shoe:'#6b4a32'},
 aoki:{sl:'#294C68',cuff:'#F4EEDF',bare:true},
 ren:{sl:'#6b7a82',cuff:'#FBF8F0',bare:false}};
const UL=250,FL=232,SHX=150,SHY=-92;
function capsulePts(x0,y0,x1,y1,w){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L,ux=dx/L,uy=dy/L,r=w/2;
 return[[x0+nx*r,y0+ny*r],[x1+nx*r*.9,y1+ny*r*.9],[x1+ux*r*.9,y1+uy*r*.9],[x1-nx*r*.9,y1-ny*r*.9],[x0-nx*r,y0-ny*r],[x0-ux*r*.5,y0-uy*r*.5]]}
function skinPart(D,pts,w){D.fill(pts,'#F8F1E4',{a:0,b:.2});D.wash(pts,SKIN,{op:.7,j:1,f:'wcs',edge:false,a:.2,b:.7});D.ink(pts,{closed:true,w:w||1.9,j:.7,passes:2})}
// ---------- manos (origen en la muñeca, dedos hacia +y) ----------
function makeHands(parent){const H={};const mk=name=>{const g=S('g',{display:'none'},parent);const D=new Drawing(g);H[name]={g,D};return D};
 const palm=[[-22,-4],[-27,30],[-21,56],[0,63],[21,56],[27,30],[22,-4]];
 const fan=(D,xs,len,ang,w)=>xs.forEach((x,i)=>{const a=ang[i]*Math.PI/180;skinPart(D,capsulePts(x,52,x+Math.sin(a)*len[i],52+Math.cos(a)*len[i],w),1.6)});
 const curl=D=>{for(const x of[-14,-5,5,14])D.ink(Gpt(x,64,8,9,8),{closed:true,w:1.6,j:.5,passes:1});D.ln(-18,52,18,52,{w:1.3,op:.5,passes:1})};
 let D=mk('open');skinPart(D,palm);fan(D,[-16,-6,5,16],[42,48,46,38],[-16,-5,5,15],15);skinPart(D,capsulePts(-23,16,-52,50,16),1.6);
 D=mk('relax');skinPart(D,palm);fan(D,[-15,-5,5,15],[30,34,32,26],[-3,0,2,4],14);skinPart(D,capsulePts(-23,16,-32,52,15),1.6);
 D=mk('fist');skinPart(D,palm);curl(D);skinPart(D,capsulePts(-22,22,4,50,16),1.6);
 D=mk('point');skinPart(D,palm);skinPart(D,capsulePts(-14,52,-14,112,14),1.6);for(const x of[-2,8,17])D.ink(Gpt(x,62,7,8,8),{closed:true,w:1.5,passes:1});skinPart(D,capsulePts(-22,22,2,48,15),1.6);
 D=mk('pinch');skinPart(D,palm);skinPart(D,capsulePts(-22,18,-3,76,15),1.6);skinPart(D,capsulePts(-12,54,3,80,13),1.6);for(const x of[2,10,18])D.ink(Gpt(x,60,7,8,8),{closed:true,w:1.5,passes:1});
 D=mk('wave');skinPart(D,palm);fan(D,[-17,-7,4,15],[44,52,50,40],[-26,-10,6,22],15);skinPart(D,capsulePts(-23,16,-54,40,16),1.6);
 for(const k in H)H[k].D.set(1);return H}
// ---------- cinemática inversa (muñeca objetivo en coordenadas locales; xo = hacia afuera del cuerpo) ----------
function ikArm(xo,y,out){const dx=xo-SHX,dy=y-SHY;let d=Math.hypot(dx,dy);d=clamp(d,Math.abs(UL-FL)+3,UL+FL-2);
 const cE=clamp((UL*UL+FL*FL-d*d)/(2*UL*FL),-1,1),E_=Math.acos(cE),b=Math.acos(clamp((UL*UL+d*d-FL*FL)/(2*UL*d),-1,1)),phi=Math.atan2(dx,dy);
 const c1=phi+b,c2=phi-b,e1=Math.sin(c1),e2=Math.sin(c2);const pick=((out===undefined?1:out)>0)===(e1>=e2)?c1:c2;return[pick*180/Math.PI,(pick===c1?1:-1)*(180-E_*180/Math.PI)]}
// ---------- brazo de 2 huesos ----------
function makeArm(parent,kind,side){const o=OUTFIT[kind]||OUTFIT.haru;const s=-side;
 const g=S('g',{},parent);const up=S('g',{},g),fo=S('g',{},up),hd=S('g',{},fo);
 const Du=new Drawing(up),Df=new Drawing(fo);
 const sleeve=(D,pts,col)=>{D.fill(pts,'#F4EEDF',{a:0,b:.2});D.wash(pts,col,{op:.82,j:2.5,f:'wcs',a:.3,b:.8,edgec:'#1e1e22'});D.ink(pts,{closed:true,w:2.4,j:1});D.hatch({x:-40,y:-20,w:80,h:UL+40},35,6.5,{op:.28,w:1,clip:smoothD(pts,true),a:.6})};
 sleeve(Du,[[-29,-14],[-33,70],[-26,UL],[26,UL],[33,70],[29,-14],[0,-28]],o.sl);
 Du.ln(-20,34,-14,UL-50,{w:1.3,c:'#1e1e22',op:.35,passes:1});
 if(o.bare){skinPart(Df,[[-23,-4],[-25,80],[-19,FL-8],[19,FL-8],[25,80],[23,-4]]);Df.ink([[-10,20],[-8,60]],{w:1.1,op:.35,passes:1});Df.ink([[8,30],[10,70]],{w:1.1,op:.35,passes:1});
  Df.fill([[-24,FL-30],[24,FL-30],[24,FL-8],[-24,FL-8]],'#F4EEDF',{a:.1,b:.3,straight:true});Df.poly([[-24,FL-30],[24,FL-30],[24,FL-8],[-24,FL-8]],{w:1.8,j:.6})}
 else{sleeve(Df,[[-26,-4],[-28,80],[-21,FL-26],[21,FL-26],[28,80],[26,-4]],o.sl);
  const cf=[[-22,FL-30],[22,FL-30],[21,FL-6],[-21,FL-6]];Df.fill(cf,o.cuff,{a:.1,b:.3,straight:true});Df.poly(cf,{w:2,j:.6})}
 hd.setAttribute('transform',`translate(0,${FL-10})`);const H=makeHands(hd);
 const A={g,up,fo,hd,H,side,cur:'relax',rot:0,
  set(a1,a2,wr,hand){up.setAttribute('transform',`translate(${side*SHX},${SHY}) rotate(${(s*a1).toFixed(2)})`);fo.setAttribute('transform',`translate(0,${UL}) rotate(${(-s*a2).toFixed(2)})`);hd.setAttribute('transform',`translate(0,${FL-10}) rotate(${(s*wr).toFixed(2)}) scale(1.22)`);
   if(hand!==A.cur){H[A.cur].g.setAttribute('display','none');H[hand].g.removeAttribute('display');A.cur=hand}A.rot=s*a1-s*a2+s*wr}};
 A.setIK=(xo,y,wr,hand,out)=>{const r=ikArm(xo,y,out);A.set(r[0],r[1],wr,hand)};
 H.relax.g.removeAttribute('display');A.set(8,10,0,'relax');return A}
// ---------- cuerpo inferior ----------
function makeLower(kind,back,front){const D=new Drawing(front),L=[];
 if(kind==='haru'){const jk=[[-208,-6],[208,-6],[192,120],[152,330],[-152,330],[-192,120]];D.fill(jk,'#F4EEDF',{a:0,b:.2});D.wash(jk,'#BD3434',{op:.82,j:2,f:'wcs',a:.3,b:.8,edgec:'#1e1e22'});D.ink([[-208,2],[-192,120],[-152,330],[152,330],[192,120],[208,2]],{w:2.4,j:1.2});
  D.ln(0,2,0,330,{w:1.8});D.hatch({x:-210,y:0,w:420,h:330},40,6.5,{op:.26,w:1,clip:smoothD(jk,true),a:.6});D.ln(-152,322,152,326,{w:3.2,c:'#8f2424',op:.7,passes:1});
  }
 if(kind==='mika'){const bz=[[-208,-6],[208,-6],[184,100],[150,200],[-150,200],[-184,100]];D.fill(bz,'#F4EEDF',{a:0,b:.2});D.wash(bz,'#294C68',{op:.78,j:2,f:'wcs',a:.3,b:.8,edgec:'#1e1e22'});D.ink([[-208,2],[-184,100],[-150,200],[150,200],[184,100],[208,2]],{w:2.4,j:1.2});
  D.hatch({x:-210,y:0,w:420,h:200},40,6.5,{op:.24,w:1,clip:smoothD(bz,true),a:.6});D.ln(0,40,0,200,{w:1.6,op:.7});
  const sk=[[-152,190],[152,190],[222,436],[-222,436]];D.fill(sk,'#F4EEDF',{a:0,b:.2,straight:true});D.wash(sk,'#294C68',{op:.7,j:2,f:'wcs',a:.3,b:.8,edgec:'#1e1e22'});D.poly(sk,{w:2.4,j:1.2});
  for(let i=-4;i<=4;i++)D.ln(i*30,196,i*44,432,{w:1.3,c:'#1e1e22',op:.35,passes:1});D.ln(-152,190,152,190,{w:3.4,c:'#8f2424',op:.5,passes:1})}
 // piernas
 const legs=[];for(const sx of[-1,1]){const lg=S('g',{},back);const Dl=new Drawing(lg);const hx=sx*(kind==='haru'?58:48),hy=kind==='haru'?300:420;
  const top=kind==='haru'?-30:0;const len=kind==='haru'?640:340;
  if(kind==='haru'){const p=[[-40,top],[40,top],[36,300],[30,len-30],[-30,len-30],[-36,300]];Dl.fill(p,'#F4EEDF',{a:0,b:.2});Dl.wash(p,'#2f3445',{op:.88,j:1.5,f:'wcs',a:.3,b:.8,edgec:'#1e1e22'});Dl.ink(p,{closed:true,w:2.3,j:1});Dl.ln(sx*-6,10,sx*-4,len-40,{w:1.3,c:'#fff',op:.25,passes:1});
   const sh=[[-38,len-34],[38,len-34],[54,len+8],[48,len+34],[-48,len+34],[-56,len+6]];Dl.fill(sh,'#F4EEDF',{a:0,b:.2});Dl.wash(sh,'#E9E3D4',{op:.7,j:1.5,f:'wcs',edge:false});Dl.ink(sh,{closed:true,w:2.3,j:.8});Dl.ln(-50,len+26,50,len+26,{w:3,c:'#BD3434',op:.8,passes:1});Dl.ln(-30,len-4,30,len-4,{w:1.4,op:.5,passes:1})}
  else{const p=[[-30,top],[30,top],[25,170],[21,len-20],[-21,len-20],[-25,170]];skinPart(Dl,p,2.2);Dl.ink([[-12,60],[-10,150]],{w:1,op:.3,passes:1});
   const sk=[[-25,170],[25,170],[24,len-20],[-24,len-20]];Dl.fill(sk,'#FBF8F0',{a:0,b:.2,straight:true});Dl.wash(sk,'#F4EEDF',{op:.8,j:1,f:'wcs',edge:false});Dl.poly(sk,{w:2,j:.7});Dl.ln(-27,170,27,170,{w:2.2,c:'#294C68',op:.7,passes:1});
   const sh=[[-27,len-24],[27,len-24],[42,len+22],[38,len+44],[-38,len+44],[-44,len+20]];Dl.fill(sh,'#F4EEDF',{a:0,b:.2});Dl.wash(sh,'#6b4a32',{op:.85,j:1.4,f:'wcs',edge:false});Dl.ink(sh,{closed:true,w:2.3,j:.8});Dl.ln(-30,len+6,30,len+6,{w:1.5,c:'#F4EEDF',op:.6,passes:1})}
  Dl.set(1);legs.push({g:lg,hx,hy,sx})}
 D.set(1);return{legs,D}}
// ---------- títere completo ----------
function makePuppet(parent,kind,x,y,s,seed,o={}){o=o||{};
 const full=!!o.full;const P={kind,x,y,s,keys:null,ph:(seed||1)*1.7};
 P.back=S('g',{},parent);P.body=makeChar(parent,kind,x,y,s,seed);P.front=S('g',{},o.frontParent||parent);
 if(full&&(kind==='haru'||kind==='mika')){P.lower=makeLower(kind,P.back,P.front)}
 P.armL=makeArm(P.front,kind,-1);P.armR=makeArm(P.front,kind,1);
 P.place=(x_,y_,s_,rot,fl)=>{const tr=`translate(${x_.toFixed(1)},${y_.toFixed(1)}) rotate(${(rot||0).toFixed(2)}) scale(${(fl||1)*s_},${s_})`;P.back.setAttribute('transform',tr);P.body.root.setAttribute('transform',tr);P.front.setAttribute('transform',tr)};
 P.place(x,y,s);P.draw=p=>P.body.draw(p);
 P.setOpacity=v=>{P._op=v;P.back.setAttribute('opacity',v);P.front.setAttribute('opacity',v);P.body.root.setAttribute('opacity',v)};
 // pose: claves [{t,d,e,l:[a1,a2,wr,hand],r:[...]}]
 P.pose=(keys,t)=>{let L=keys[0].l.slice(),R=keys[0].r.slice();
  for(let i=1;i<keys.length;i++){const k=keys[i],t0=k.t-(k.d===undefined?.5:k.d);if(t>=k.t){L=k.l.slice();R=k.r.slice()}else{if(t>t0){const u=(t-t0)/(k.t-t0),e=(k.e==='back'?E.back:k.e==='lin'?E.lin:E.io2)(u);const bl=(a,b)=>[lerp(a[0],b[0],e),lerp(a[1],b[1],e),lerp(a[2],b[2],e),u>.45?b[3]:a[3]];L=bl(L,k.l);R=bl(R,k.r)}break}}
  return{l:L,r:R}};
 P.update=(t,mood,oo)=>{oo=oo||{};if(oo.op===undefined)oo=Object.assign({},oo,{op:P._op===undefined?1:P._op});const ph=P.ph;P.body.update(t,mood,oo);
  const ps=oo.pose||(P.keys?P.pose(P.keys,t):null);
  if(ps){const sw=oo.noIdle?0:1;const i1=Math.sin(t*1.3+ph)*1.6*sw,i2=Math.sin(t*1.7+ph*2)*2.2*sw;
   P.armL.setIK(ps.l[0]+i1*2,ps.l[1]+i2*2,ps.l[2],ps.l[3]);P.armR.setIK(ps.r[0]-i1*2,ps.r[1]-i2*2,ps.r[2],ps.r[3])}
  if(P.lower&&oo.walk!==undefined){const w=oo.walk;P.lower.legs.forEach((lg,i)=>{const sp=Math.sin(w+(i?Math.PI:0)),lift=Math.max(0,sp);lg.g.setAttribute('transform',`translate(${lg.hx},${lg.hy-lift*26}) rotate(${(lg.sx*sp*3).toFixed(2)}) scale(1,${(1-.06*lift).toFixed(3)})`)})}
  else if(P.lower)P.lower.legs.forEach(lg=>lg.g.setAttribute('transform',`translate(${lg.hx},${lg.hy})`))};
 return P}
// ---------- poses base ----------
const POSE={ // [xo (muñeca hacia afuera), y, giro de muñeca, mano]
 rest:{l:[190,372,0,'relax'],r:[190,372,0,'relax']},
 table:{l:[95,128,8,'relax'],r:[95,128,-8,'relax']},
 eat:{l:[70,-118,-10,'pinch'],r:[110,128,-8,'relax']},
 cheer:{l:[250,-330,0,'open'],r:[250,-330,0,'open']},
 belly:{l:[40,64,30,'relax'],r:[40,64,-30,'relax']},
 point:{l:[190,372,0,'relax'],r:[520,-60,0,'point']},
 think:{l:[190,372,0,'relax'],r:[60,-70,0,'fist']},
 umb:{l:[190,372,0,'relax'],r:[59,41,0,'fist']}};
// ---------- utilidades de escena: lluvia, ondas, vapor, efectos de manga ----------
function makeRain(parent,n,seed,o={}){o=o||{};const rnd=R(seed||5);const p=S('path',{fill:'none',stroke:o.c||'#DCE6EE','stroke-width':o.w||2.2,'stroke-linecap':'round',opacity:o.op||.6},parent);
 const drops=[];for(let i=0;i<n;i++)drops.push({x:rnd()*1500-200,y:rnd()*1900,v:1500+rnd()*900,l:34+rnd()*46});
 const sl=o.slant||.22;return{el:p,update(t){let d='';for(const q of drops){const y=((q.y+t*q.v)%1900)-140,xx=(((q.x-t*q.v*sl)%1500)+1500)%1500-200;d+=`M${xx.toFixed(0)},${y.toFixed(0)}l${(-q.l*sl).toFixed(1)},${q.l.toFixed(0)}`}p.setAttribute('d',d)}}}
function makeRipples(parent,pts,period){const gs=pts.map(q=>{const e=S('ellipse',{cx:q[0],cy:q[1],rx:1,ry:1,fill:'none',stroke:'#F4F1E8','stroke-width':2,opacity:0},parent);return{e,q}});
 return{update(t){gs.forEach((g,i)=>{const u=(((t/period)+i*.37)%1+1)%1;const r=6+u*44;g.e.setAttribute('rx',r.toFixed(1));g.e.setAttribute('ry',(r*.32).toFixed(1));g.e.setAttribute('opacity',(.8*(1-u)*(1-u)).toFixed(3))})}}}
function makeSteam(parent,x,y,n,o={}){o=o||{};const rnd=R((o.seed||3)*11);const gs=[];for(let i=0;i<n;i++)gs.push({e:S('ellipse',{rx:o.rx||18,ry:o.ry||26,fill:o.c||'#FFFFFF',filter:'url(#blur6)'},parent),ph:rnd(),dx:(rnd()-.5)*(o.sp||30)});
 return{update(t,amp){amp=amp===undefined?1:amp;gs.forEach(g=>{const u=(((t*(o.v||.28))+g.ph)%1+1)%1;g.e.setAttribute('cx',(x+g.dx+Math.sin(u*7+g.ph*9)*14).toFixed(1));g.e.setAttribute('cy',(y-u*(o.h||150)).toFixed(1));g.e.setAttribute('opacity',(.5*Math.sin(Math.PI*u)*amp).toFixed(3));g.e.setAttribute('transform',`translate(${x} ${y-u*(o.h||150)}) scale(${(.6+u*.9).toFixed(2)}) translate(${-x} ${-(y-u*(o.h||150))})`)})}}}
// efecto de manga que "salta": tipo '!', '?', '♪', '♥', '✦'
function makeMark(parent,type,x,y,size,col){const g=S('g',{},parent);const t=S('text',{x:0,y:0,'text-anchor':'middle','font-family':'Poppins','font-weight':700,'font-size':size,fill:col||'#BD3434',stroke:'#26262a','stroke-width':size*.06,'paint-order':'stroke'},g);t.textContent=type;
 return{g,set(p,rot){p=clamp(p);g.style.display=p<=0?'none':'';const e=E.back(clamp(p/.6));const fade=1-clamp((p-.8)/.2);g.setAttribute('opacity',fade.toFixed(3));g.setAttribute('transform',`translate(${x},${(y-18*E.out3(p)).toFixed(1)}) rotate(${((rot||-8)).toFixed(1)}) scale(${(.2+.8*e).toFixed(3)})`)}}}
// onomatopeya dibujada (sacudida)
function makeOnoma(parent,text,x,y,size,col){const g=S('g',{},parent);const a=S('text',{x:0,y:0,'text-anchor':'middle','font-family':'Orbitron','font-weight':900,'font-size':size,fill:col||'#FFD447',stroke:'#26262a','stroke-width':size*.12,'paint-order':'stroke','stroke-linejoin':'round'},g);a.textContent=text;
 return{g,set(p,t){p=clamp(p);g.style.display=p<=0?'none':'';const e=E.back(clamp(p/.35));const shake=Math.sin((t||0)*55)*3*(1-p);g.setAttribute('opacity',(1-clamp((p-.8)/.2)).toFixed(3));g.setAttribute('transform',`translate(${(x+shake).toFixed(1)},${y}) rotate(-6) scale(${(.3+.7*e).toFixed(3)})`)}}}
// palillos (se anclan a la mano que sostiene)
function makeChopsticks(handG){const g=S('g',{transform:'translate(0,56) rotate(-4)'},handG);const D=new Drawing(g);
 D.ln(-6,-10,-14,150,{w:5.5,c:'#8a5a2c',passes:1,j:.4});D.ln(6,-10,12,150,{w:5.5,c:'#6b4420',passes:1,j:.4});D.set(1);return g}
// paraguas visto de frente; origen = empuñadura
function makeUmbrella(parent,R_=330){const g=S('g',{},parent);const D=new Drawing(g);const top=-440;
 D.ln(0,-6,0,top,{w:6,c:'#3a3a3e',passes:1,j:.4});
 const dome=[];for(let i=0;i<=14;i++){const a=Math.PI+i/14*Math.PI;dome.push([Math.cos(a)*R_,top+Math.sin(a)*R_*.42])}
 const scal=[];for(let i=1;i<=6;i++)scal.push([R_-i*(R_/3),top+10+(i%2?12:0)]);
 const body=dome.concat([[R_,top+8],[R_*.66,top+22],[R_*.33,top+8],[0,top+22],[-R_*.33,top+8],[-R_*.66,top+22],[-R_,top+8]]);
 D.fill(body,'#F4EEDF',{a:0,b:.2,straight:true});D.wash(body,'#BD3434',{op:.86,j:3,f:'wc',a:.3,b:.8,edgec:'#6a1a1a'});D.poly(body,{w:3,j:1.2});
 for(const f of[-.82,-.5,-.2,.2,.5,.82])D.ln(0,top-R_*.42+6,f*R_,top+12,{w:1.8,c:'#6a1a1a',op:.65,passes:1});
 D.ln(0,top-R_*.42,0,top-R_*.42-26,{w:5,c:'#3a3a3e',passes:1});
 D.ink([[0,-6],[0,26],[16,40],[34,30]],{w:6,c:'#3a3a3e',passes:1,j:.3});D.hatch({x:-R_,y:top-R_*.42,w:R_*2,h:R_*.45},20,9,{op:.3,w:1,c:'#6a1a1a',clip:smoothD(body,true),a:.6});D.set(1);
 const dr=S('g',{},g);const drips=[];for(let i=0;i<9;i++){const px=lerp(-R_*.9,R_*.9,i/8);drips.push({e:S('path',{d:'M0,0 q-3,10 0,14 q3,-4 0,-14z',fill:'#9FC3DA',opacity:.9},dr),x:px,y:top+16+(i%3)*4,ph:i*.31})}
 return{g,update(t){drips.forEach(q=>{const u=(((t*1.5)+q.ph)%1+1)%1;q.e.setAttribute('transform',`translate(${q.x},${(q.y+u*u*180).toFixed(1)})`);q.e.setAttribute('opacity',(.9*(1-u)).toFixed(3))})}}}

(function buildCover(){const sc=mkScene('cover',0,MID[1]);const svg=svgIn(sc);const [gFar,gMid,gFig,gNear]=layersFor(sc,svg,[.3,1,1.05,1.7]);
 const VP=[540,640];const topY=x=>640+1.25*(x-540),botY=x=>640-1.4*(x-540);const topYr=x=>640-1.25*(x-540),botYr=x=>640+1.4*(x-540);
 const wallPt=(side,u,v)=>{const xl=-120+u*450;if(side<0){return[xl,topY(xl)+v*(botY(xl)-topY(xl))]}const xr=1080-xl;return[xr,topYr(xr)+v*(botYr(xr)-topYr(xr))]};
 // cielo
 const SK=new Drawing(gFar);const sky=[[-120,-185],[330,377],[750,377],[1200,-185],[1200,-400],[-120,-400]];
 SK.fill([[-200,-300],[1300,-300],[1300,400],[-200,400]],'#F0EBDD',{a:0,b:.1,straight:true});SK.wash([[-60,-250],[1140,-250],[1140,380],[-60,380]],'#8FB9D1',{op:.35,j:30,f:'wc',edge:false,a:.1,b:.6});
 SK.wash([[100,-100],[600,-160],[900,40],[500,140],[150,100]],'#B9C4CC',{op:.35,j:20,f:'wc',edge:false,a:.2,b:.7});
 SK.hatch({x:-100,y:-120,w:1300,h:520},-8,14,{op:.18,w:1,c:'#555',a:.4,b:.9,seg:200});
 // fachada del fondo
 const FA=new Drawing(gMid);const fac=[[330,377],[750,377],[750,934],[330,934]];
 FA.fill(fac,'#EFE6D2',{a:0,b:.2,straight:true});FA.wash(fac,'#C99A63',{op:.4,j:3,f:'wc',a:.3,b:.8,edge:false});FA.poly(fac,{w:2.6});
 for(let x=360;x<750;x+=46)FA.ln(x,380,x,934,{w:1.1,op:.4,passes:1});
 woodGrain(FA,330,390,420,540,'#5b3d22',26,.25);
 FA.hatch({x:330,y:377,w:420,h:100},0,6,{op:.4,w:1.1,clip:polyD([[330,377],[750,377],[750,480],[330,480]],true),a:.5});
 // cartel y puerta
 FA.fill([[400,420],[680,420],[680,500],[400,500]],'#3b2a1b',{op:.92,straight:true,a:.2,b:.5});FA.poly([[400,420],[680,420],[680,500],[400,500]],{w:2.4});
 FA.shape('text',{x:540,y:482,'text-anchor':'middle','font-size':68,'font-family':'Noto Serif CJK JP, serif','font-weight':700,fill:'#F4E4B8'},{op:.95,a:.4,b:.7}).textContent='寿司';
 const door=[[470,640],[610,640],[610,934],[470,934]];FA.fill(door,'#FFF2C8',{a:.1,b:.4,straight:true});
 const glowG=S('g',{},FA.g);glow(glowG,540,800,260,'gGold',1);FA.items.push({k:'any',n:glowG,op:1,a:.2,b:.7});
 FA.poly(door,{w:2.6});FA.ln(540,640,540,934,{w:1.4,op:.7,passes:1});
 const nor=[[455,624],[625,624],[625,700],[455,700]];FA.fill(nor,'#294C68',{op:.85,straight:true,a:.3,b:.7});FA.poly(nor,{w:2});
 for(const sx of[-1,1]){const pn=[[540+sx*8,628],[540+sx*72,628],[540+sx*72,730],[540+sx*8,730]];FA.fill(pn,'#294C68',{op:.88,straight:true,a:.3,b:.7});FA.poly(pn,{w:1.8})}
 for(const q of[[348,520,430,640],[650,520,732,640]]){const w=[[q[0],q[1]],[q[2],q[1]],[q[2],q[3]],[q[0],q[3]]];FA.fill(w,'#FFF2C8',{a:.1,b:.4,straight:true});const gg=S('g',{},FA.g);glow(gg,(q[0]+q[2])/2,(q[1]+q[3])/2,120,'gGold',.9);FA.items.push({k:'any',n:gg,op:1,a:.3,b:.8});FA.poly(w,{w:2.2});FA.ln((q[0]+q[2])/2,q[1],(q[0]+q[2])/2,q[3],{w:1.2,passes:1});FA.ln(q[0],(q[1]+q[3])/2,q[2],(q[1]+q[3])/2,{w:1.2,passes:1})}
 // paredes laterales (torres de grafito)
 const walls=[];for(const side of[-1,1]){const W_=new Drawing(gMid);walls.push(W_);const P=side<0?[[-120,-185],[330,377],[330,934],[-120,1564]]:[[1200,-185],[750,377],[750,934],[1200,1564]];
  W_.fill(P,'#E4DDCE',{a:0,b:.15,straight:true});W_.wash(P,'#6b6d73',{op:.55,j:4,f:'wc',a:.25,b:.7,edge:false});
  const cl=polyD(P,true);const bx={x:Math.min(P[0][0],P[1][0]),y:-185,w:450,h:1750};
  W_.hatch(bx,90,7,{op:.5,w:1.2,clip:cl,a:.45,b:1,seg:260,skip:.03});W_.hatch(bx,side<0?64:116,9,{op:.28,w:1,clip:cl,a:.6,b:1,seg:140});
  W_.poly(P,{w:3,j:1.4});
  // ventanas en perspectiva
  [[.12,.3,.12,.26],[.12,.58,.12,.26],[.4,.3,.14,.22],[.4,.58,.14,.22],[.66,.32,.14,.2],[.66,.58,.14,.2]].forEach((q,qi)=>{const [u0,v0,du,dv]=q;const a=wallPt(side,u0,v0),b=wallPt(side,u0+du,v0),c=wallPt(side,u0+du,v0+dv),d=wallPt(side,u0,v0+dv);const wp=[a,b,c,d];
   const lit=(qi===1||qi===2||qi===5);W_.fill(wp,lit?'#FFF0B8':'#2b2d33',{op:lit?.95:.8,straight:true,a:.3,b:.7});if(lit){const gg=S('g',{},W_.g);glow(gg,(a[0]+c[0])/2,(a[1]+c[1])/2,Math.abs(c[0]-a[0])*1.6+60,'gGold',.7);W_.items.push({k:'any',n:gg,op:1,a:.5,b:.9})}
   W_.poly(wp,{w:2.2});W_.ln((a[0]+d[0])/2,(a[1]+d[1])/2,(b[0]+c[0])/2,(b[1]+c[1])/2,{w:1.2,c:lit?'#7a5a20':'#cfcfd0',passes:1,op:.7})})}
 // suelo mojado
 const FL=new Drawing(gMid);const fl=[[-120,1564],[330,934],[750,934],[1200,1564]];FL.fill(fl,'#E3DDCF',{a:0,b:.15,straight:true});FL.wash(fl,'#8FB9D1',{op:.3,j:6,f:'wc',edge:false,a:.2,b:.7});
 FL.hatch({x:-120,y:934,w:1320,h:640},2,10,{op:.22,w:1,clip:polyD(fl,true),a:.5,seg:240});FL.poly(fl,{w:2.6});
 for(const q of[[330,934,330,-120],[750,934,750,1200]])0;
 // reflejos de farolillos (cálidos) en el suelo
 [[540,1000,'gGold',200],[420,1180,'gRed',150],[680,1200,'gGold',170]].forEach(q=>{const gg=S('g',{},FL.g);const e=S('ellipse',{cx:q[0],cy:q[1],rx:q[3]*.45,ry:q[3]*1.1,fill:`url(#${q[2]})`,opacity:.8},gg);FL.items.push({k:'any',n:gg,op:1,a:.5,b:.9})});
 // cuerdas con farolillos (de lejos a cerca) 
 const ropes=[[.83,.3,1,.5],[.65,.3,3,.7],[.42,.3,3,.95],[.15,.3,3,1.3]];const lant=[];let ci=0;
 for(const [u,v,n,sz] of ropes){const a=wallPt(-1,u,v),b=wallPt(1,u,v);const D=new Drawing(gMid);const sag=34*sz;D.ink([a,[(a[0]+b[0])/2,(a[1]+b[1])/2+sag],b],{w:1.8*sz,op:.8});lant.push(D);
  const cnt=n;for(let i=0;i<cnt;i++){const f=cnt===1?.5:(i+1)/(cnt+1);const px=lerp(a[0],b[0],f),py=lerp(a[1],b[1],f)+sag*(1-Math.pow(2*f-1,2));const ld=lantern(gMid,px,py+52*sz*.9,.82*sz,(ci++%2)?'#D6A83C':'#BD3434',true,(ci%2)?'福':'祭');lant.push(ld)}}
 // ===== títeres Kamishibai: Haru y Mika bajo el paraguas =====
 const gDark=S('g',{},gFig);const shadows=[S('ellipse',{rx:1,ry:1,fill:'#2a2a30',opacity:.3,filter:'url(#blur6)'},gDark),S('ellipse',{rx:1,ry:1,fill:'#2a2a30',opacity:.3,filter:'url(#blur6)'},gDark)];
 const gPup=S('g',{filter:'url(#boil)'},gFig);
 const pH=makePuppet(gPup,'haru',0,0,.3,1,{full:true}),pM=makePuppet(gPup,'mika',0,0,.3,2,{full:true});
 const um=makeUmbrella(pH.armR.hd,470);
 const tg=at('p1b')+.55,tS=at('p1d')+.1;
 pH.keys=[{t:0,...POSE.umb}];
 pM.keys=[{t:0,...POSE.rest},{t:tg,d:.35,e:'back',...POSE.belly},{t:at('p1d')+.3,d:.4,l:POSE.rest.l,r:[565,-130,0,'point']}];
 const rainF=makeRain(gFar,70,5,{op:.35,w:1.6}),rainN=makeRain(gNear,38,9,{op:.55,w:3.2});
 const gRip=S('g',{},gMid);const rip=makeRipples(gRip,[[250,1010],[820,1040],[430,1120],[690,1160],[160,1260],[930,1300],[520,1390],[300,1450],[780,1480],[610,1010],[90,1120],[1000,1180]],1.3);
 const gF1=S('g',{},gFig),gF2=S('g',{},gFig),gF3=S('g',{},gFig);const mk1=makeMark(gF1,'!',0,0,120,'#FFD447'),onoG=makeOnoma(gF2,'¡GRRR!',0,0,84,'#FFD447'),mk2=makeMark(gF3,'♪',0,0,100,'#FF5FA2');
 const spill=S('g',{},gMid);glow(spill,540,880,520,'gGold',1);spill.setAttribute('opacity',0);
 sc.draw=[SK,FA,...walls,FL,...lant];
 // interfaz de portada (espacio de pantalla)
 const ui=svgIn(sc);const cart=new Drawing(ui);const cp=[[40,74],[1040,60],[1048,418],[28,430]];
 const sh=S('path',{d:polyD(cp.map(p=>[p[0]+6,p[1]+12]),true),fill:'#2a2a2c',opacity:.22,filter:'url(#blur6)'},ui);ui.insertBefore(sh,ui.firstChild);
 cart.fill(cp,'#F5F0E2',{op:.96,straight:true,a:0,b:.2});cart.poly(cp,{w:2.8,j:2});cart.poly(cp.map((p,i)=>[p[0]+(i<2?14:14)*(p[0]<500?1:-1),p[1]+(i<2?14:-14)]),{w:1.2,op:.5,passes:1,j:1});
 const txt=S('g',{},ui);
 const t1=S('text',{x:540,y:150,'text-anchor':'middle','font-family':'Orbitron','font-weight':700,'font-size':24,fill:'#BD3434','letter-spacing':5},txt);t1.textContent=DATOS.portada.sobre;
 const t2=S('text',{x:540,y:236,'text-anchor':'middle','font-family':'Orbitron','font-weight':900,'font-size':70,fill:'#25252a'},txt);t2.textContent=DATOS.portada.titulo1;
 const t3=S('text',{x:540,y:340,'text-anchor':'middle','font-family':'Orbitron','font-weight':900,'font-size':96,fill:'#25252a'},txt);t3.textContent=DATOS.portada.titulo2;
 const ul=new Ink(ui,[[200,362],[430,358],[700,364],[880,358]],{w:7,c:'#E6BE62',op:.85,passes:1,j:1});
 const t4=S('text',{x:540,y:378,'text-anchor':'middle','font-family':'Poppins','font-weight':600,'font-size':25,fill:'#454545','letter-spacing':2},txt);t4.textContent=DATOS.portada.subtitulo;t4.setAttribute('y',398);
 // gancho (pregunta)
 const hk=S('g',{},ui);hk.style.display='none';const hkD=new Drawing(hk);const hp=[[96,1168],[984,1154],[996,1318],[86,1332]];
 hkD.fill(hp,'#F5F0E2',{op:.95,straight:true,a:0,b:.2});hkD.poly(hp,{w:2.6,j:1.6});
 const q1=S('text',{x:540,y:1226,'text-anchor':'middle','font-family':'Poppins','font-weight':700,'font-size':50,fill:'#25252a'},hk);q1.textContent='¿Cuánto cuesta cada';const q2=S('text',{x:540,y:1292,'text-anchor':'middle','font-family':'Poppins','font-weight':700,'font-size':50,fill:'#25252a'},hk);q2.textContent='porción de sushi?';
 const hkH=new Drawing(hk);hkH.wash([[240,1296],[640,1292],[840,1300],[840,1312],[240,1316]],'#FFD447',{op:.6,j:2,f:'wcs',edge:false,a:0,b:.5});
 sc.on(t=>{
  const pc=E.io2(clamp((t-at('p1d'))/2.4));const cam={x:lerp(20,0,E.io2(clamp(t/tS))),y:lerp(0,-30,pc),z:lerp(1.0,1.04,E.io2(clamp(t/tS)))+.1*pc};sc.setCam(cam);
  const dp=clamp((t-0.1)/2.6);const dpe=E.io2(dp);SK.set(clamp(dpe*1.4));FA.set(clamp(dpe*1.25-.05));walls.forEach((w,i)=>w.set(clamp(dpe*1.2-.02-i*.05)));FL.set(clamp(dpe*1.2-.15));lant.forEach((d,i)=>d.set(clamp((t-1.0-i*.06)/1.6)));
  const wu=clamp(t/tS),pos=lerp(wu,E.out3(wu),.45),sc_=lerp(.2,.6,pos),feet=lerp(960,1330,pos);const wphi=7.4*Math.min(t,tS),wst=Math.round(7.4*tS/Math.PI)*Math.PI,wk_=lerp(wphi,wst,E.io2(clamp((t-tS)/.5)));
  const moving=1-E.io2(clamp((t-tS)/.5));const bob=i=>Math.abs(Math.sin(wk_+i*1.4))*9*sc_*moving,tilt=i=>Math.sin(wk_+i*1.4)*1.6*moving;
  const hx=lerp(560,430,pos),mx=hx+lerp(78,238,pos);const FY=978;
  const apH=clamp((t-1.1)/.7),apM=clamp((t-1.3)/.7);
  const vis=(P,a)=>{P.setOpacity(clamp(a*1.5));};vis(pH,apH);vis(pM,apM);
  pH.place(hx,feet-FY*sc_-bob(0)*3,sc_,tilt(0));pM.place(mx,feet-FY*sc_*.985-bob(1)*3,sc_*.985,tilt(1)*-1);
  const mH=t>at('p1d')?'happy':(t>at('p1b')&&t<fin('p1b')+.3?'surprised':'calm'),mM=t>at('p1d')?'happy':(t>tg-.1&&t<at('p1d')?'confused':'calm');
  pH.update(t,mH,{walk:wk_});pM.update(t,mM,{walk:wk_+Math.PI*.5});
  um.g.setAttribute('transform',`translate(0,34) rotate(${(-pH.armR.rot+12).toFixed(2)}) scale(${(1.2*(1+.0*pos)).toFixed(3)})`);
  shadows.forEach((e,i)=>{const px=i?mx:hx;e.setAttribute('cx',px.toFixed(1));e.setAttribute('cy',(feet+6).toFixed(1));e.setAttribute('rx',(190*sc_).toFixed(1));e.setAttribute('ry',(26*sc_).toFixed(1));e.setAttribute('opacity',(.3*Math.min(apH,apM)).toFixed(2))});
  rainF.update(t);rainN.update(t);rip.update(t);
  // gags: estómago y asombro
  gF1.setAttribute('transform',`translate(${(mx+95*sc_*1.6).toFixed(1)},${(feet-1130*sc_).toFixed(1)}) scale(${(sc_*1.7).toFixed(3)})`);
  gF2.setAttribute('transform',`translate(${(mx+215*sc_).toFixed(1)},${(feet-760*sc_).toFixed(1)}) scale(${(sc_*2).toFixed(3)})`);
  gF3.setAttribute('transform',`translate(${(hx-120*sc_*1.5).toFixed(1)},${(feet-1150*sc_).toFixed(1)}) scale(${(sc_*1.7).toFixed(3)})`);
  mk1.set(clamp((t-tg+.15)/1.2),-8);onoG.set(clamp((t-tg)/1.5),t);
  mk2.set(clamp((t-at('p1d')-.35)/1.2),8);
  // glow que se enciende al ver el restaurante
  spill.setAttribute('opacity',(.9*E.io2(clamp((t-at('p1d')+.2)/1.2))).toFixed(3));
  // interfaz
  cart.set(clamp((t-.02)/.4));const ti=(a,b)=>clamp((t-a)/b);
  t1.style.opacity=ti(.03,.25);clipReveal(t2,ti(.05,.4));clipReveal(t3,ti(.3,.45));ul.draw(ti(.7,.4));t4.style.opacity=ti(.7,.3);
  const hq=ti(.7,1.3);hkD.set(hq);hk.style.opacity=clamp(hq*3);q1.style.opacity=clamp((t-1.2)/.6);q2.style.opacity=clamp((t-1.5)/.6);
  const pulse=E.bell(clamp((t-at('p1b'))/(fin('p1b')-at('p1b')+.6)));hkH.set(clamp((t-at('p1b')+.1)/.7));hk.setAttribute('transform',`translate(540 1243) scale(${(1+.025*pulse).toFixed(4)}) translate(-540 -1243)`);
  const cf=E.io2(clamp((t-3.1)/.7));ui.style.opacity=1-cf;ui.setAttribute('transform',`translate(0 ${(-60*cf).toFixed(1)})`);
 });
 sfx('paper',0.15,1);sfx('pencil',0.3,2.2);sfx('whoosh',0.5,.5);sfx('rain',0.2,MID[1]-.2);for(let k=0;k*.4+.9<tS;k++)sfx('step',.9+k*.426,.7+.3*(k%2));sfx('growl',tg,1);sfx('pop',tg+.05,1);sfx('chime',at('p1d')+.3,1);
})();
// ---------- utilidades de escena ----------

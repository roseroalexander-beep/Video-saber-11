'use strict';
// ===== Personajes originales (estilo anime en grafito y acuarela): busto con expresiones =====
const SKIN='#EBC7A4';
function eyeG(parent,x,mir,o){const es=o.es||1;const g=S('g',{transform:`translate(${x},-262) scale(${es})${mir?' scale(-1 1)':''}`},parent);const inner=S('g',{},g);
 const wp=[[-22,-1],[-12,-14],[6,-17],[21,-9],[24,1],[12,13],[-6,15]];const wd=smoothD(wp,true);const id=uid('e');const cp=S('clipPath',{id},inner);S('path',{d:wd},cp);
 S('path',{d:wd,fill:'#FBF8F0'},inner);const ig=S('g',{'clip-path':`url(#${id})`},inner);const gz=S('g',{},ig);
 S('ellipse',{cx:2,cy:0,rx:13.5*(o.ir||1),ry:17,fill:o.col},gz);S('ellipse',{cx:2,cy:9,rx:11,ry:7,fill:o.col2||'#FFFFFF',opacity:.35},gz);
 S('ellipse',{cx:2,cy:1,rx:7,ry:10.5,fill:'#17171b'},gz);S('circle',{cx:8,cy:-6,r:4.4,fill:'#fff'},gz);S('circle',{cx:-3,cy:7,r:2.2,fill:'#fff',opacity:.9},gz);
 S('path',{d:'M-24,-2 Q-14,-15 6,-18 Q22,-17 29,-4',fill:'none',stroke:'#1f1f23','stroke-width':o.lash||5,'stroke-linecap':'round'},inner);
 S('path',{d:'M26,-4 L32,-8',fill:'none',stroke:'#1f1f23','stroke-width':2.4,'stroke-linecap':'round'},inner);
 S('path',{d:'M-20,6 Q-6,15 10,13 Q18,10 22,3',fill:'none',stroke:INK,'stroke-width':1.3,opacity:.5},inner);
 if(o.crease)S('path',{d:'M-16,-22 Q4,-26 22,-18',fill:'none',stroke:INK,'stroke-width':1.5,opacity:.55},inner);
 const sy=o.sy||1;return{g,inner,gz,set(b,gx,gy){inner.setAttribute('transform',`scale(1 ${(sy*(1-.92*b)).toFixed(3)})`);gz.setAttribute('transform',`translate(${gx.toFixed(2)} ${gy.toFixed(2)})`)}}}
function browG(parent,x,mir,col,w){const g=S('g',{transform:`translate(${x},-304)${mir?' scale(-1 1)':''}`},parent);
 const p=S('path',{d:'M-22,-1 Q0,-8 26,2',fill:'none',stroke:col,'stroke-width':w||4.6,'stroke-linecap':'round'},g);return g}
function mouthD(st){switch(st){
 case'open':return{d:'M-15,-196 Q0,-190 15,-196 Q12,-172 0,-171 Q-12,-172 -15,-196Z',f:'#6b2a2a'};
 case'big':return{d:'M-19,-198 Q0,-190 19,-198 Q15,-168 0,-166 Q-15,-168 -19,-198Z',f:'#6b2a2a'};
 case'o':return{d:'M-6,-192 Q0,-198 6,-192 Q8,-180 0,-179 Q-8,-180 -6,-192Z',f:'#6b2a2a'};
 case'flat':return{d:'M-11,-190 Q0,-190 11,-190',f:'none'};
 case'wavy':return{d:'M-14,-190 Q-7,-195 0,-190 Q7,-185 14,-190',f:'none'};
 default:return{d:'M-14,-192 Q0,-184 14,-192',f:'none'}}}
function skinFace(D,wid){const fw=wid||1;const pts=[[-84,-300],[-88,-262],[-78,-216],[-52,-172],[-20,-148],[0,-144],[20,-148],[52,-172],[78,-216],[88,-262],[84,-300],[62,-346],[0,-368],[-62,-346]].map(p=>[p[0]*fw,p[1]]);
 D.fill(pts,'#F8F1E4',{a:0,b:.2});D.wash(pts,SKIN,{op:.72,j:1.6,f:'wcs',edge:false,a:.3,b:.7});D.ink(pts,{closed:true,w:2.4,j:.9});
 const cl=smoothD(pts,true);D.hatch({x:44*fw,y:-330,w:50,h:190},65,6,{op:.2,w:.8,clip:cl,a:.6});D.hatch({x:-70,y:-176,w:140,h:34},12,6,{op:.2,w:.8,clip:cl,a:.6});
 D.ink([[-8*fw,-228],[-4*fw,-220],[3*fw,-218]],{w:1.7,passes:1,j:.4});return pts}
function bodyTorso(D,pts,color,op){D.fill(pts,'#F4EEDF',{a:0,b:.2});D.wash(pts,color,{op:op||.7,j:3,f:'wc',a:.3,b:.8,edgec:'#1e1e22'});D.ink(pts,{closed:true,w:2.4,j:1.2});
 D.hatch({x:-210,y:-120,w:420,h:130},40,6.5,{op:.28,w:1,clip:smoothD(pts,true),a:.6})}
const TORSO=[[-206,2],[-198,-66],[-132,-98],[-34,-112],[34,-112],[132,-98],[198,-66],[206,2]];
const NECK=[[-27,-172],[-27,-96],[27,-96],[27,-172]];
function makeChar(parent,kind,x,y,s,seed){const rnd=R((seed||1)*77);const root=S('g',{transform:`translate(${x},${y}) scale(${s})`},parent);
 const bodyG=S('g',{},root);const C={root,kind,mood:'calm',D:[],ph:rnd()*10,blinkT:[]};
 for(let i=0;i<40;i++)C.blinkT.push(1.6+i*3.1+rnd()*2.2);
 const dr=()=>{const d=new Drawing(bodyG);C.D.push(d);return d};
 const cfg={haru:{hair:'#1f2024',brow:'#1f2024',eye:'#6b4a32',e2:'#C99A63',ir:1,sy:.95,lash:5.4,es:1.12},mika:{hair:'#EC4899',brow:'#8b2a5c',eye:'#7038B8',e2:'#FF8FD0',ir:1.1,sy:1.08,lash:5,es:1.2},ren:{hair:'#20D6D2',brow:'#17807e',eye:'#1c6f8c',e2:'#8FE3E8',ir:1,sy:.98,lash:4.8,es:1.1},aoki:{hair:'#a9a9ae',brow:'#7d7d83',eye:'#3a3a40',e2:'#999',ir:.9,sy:.62,lash:3.6,crease:1,es:.95}}[kind];
 // --- torso/ropa
 const T=dr();const head=S('g',{},bodyG);C.head=head;
 const Dback=new Drawing(head);C.D.push(Dback);
 if(kind==='haru'){bodyTorso(T,TORSO,'#BD3434',.82);
  T.fill([[-112,-98],[-96,-150],[-42,-132],[42,-132],[96,-150],[112,-98],[40,-112],[-40,-112]],'#F4EEDF',{a:.2,b:.3});T.wash([[-112,-98],[-96,-150],[-42,-132],[42,-132],[96,-150],[112,-98],[40,-112],[-40,-112]],'#8f2424',{op:.7,j:2,f:'wcs',a:.4,b:.8});
  T.ink([[-112,-98],[-96,-150],[-42,-132],[0,-122],[42,-132],[96,-150],[112,-98]],{w:2.2});T.ln(0,-112,0,2,{w:1.8});T.ln(-20,-110,-24,-48,{w:1.6});T.ln(20,-110,24,-48,{w:1.6});
  T.ink(Gpt(-24,-46,3,3,6),{closed:true,w:1.4});T.ink(Gpt(24,-46,3,3,6),{closed:true,w:1.4});T.ink([[-150,-76],[-110,-60],[-96,-10]],{w:1.4,op:.6,passes:1});T.ink([[150,-76],[110,-60],[96,-10]],{w:1.4,op:.6,passes:1});
  }
 if(kind==='mika'){bodyTorso(T,TORSO,'#294C68',.72);
  const bl=[[-60,-112],[0,-84],[60,-112],[30,-30],[-30,-30]];T.fill(bl,'#FBF8F0',{a:.2,b:.3});T.ink([[-60,-112],[0,-84],[60,-112]],{w:2});T.ink([[-60,-112],[-30,-30]],{w:1.8});T.ink([[60,-112],[30,-30]],{w:1.8});
  T.fill([[-30,-110],[0,-96],[-34,-80]],'#FF5FA2',{a:.3,b:.7});T.fill([[30,-110],[0,-96],[34,-80]],'#FF5FA2',{a:.3,b:.7});T.ink([[-30,-110],[0,-96],[-34,-80],[-30,-110]],{w:1.8,closed:true,smooth:true});T.ink([[30,-110],[0,-96],[34,-80],[30,-110]],{w:1.8,closed:true});T.ink(Gpt(0,-96,6,6,6),{closed:true,w:1.8})}
 if(kind==='ren'){bodyTorso(T,TORSO,'#6b7a82',.62);
  T.fill([[-48,-112],[0,-84],[48,-112],[0,-100]],'#FBF8F0',{a:.2,b:.3});T.ink([[-48,-112],[0,-84],[48,-112]],{w:2});
  T.ink([[-70,-108],[-26,-30],[-26,0]],{w:2});T.ink([[70,-108],[26,-30],[26,0]],{w:2});T.fill([[-8,-94],[8,-94],[10,-40],[0,-30],[-10,-40]],'#20D6D2',{a:.3,b:.7,op:.8});T.ink([[-8,-94],[8,-94],[10,-40],[0,-30],[-10,-40]],{w:1.6,closed:true})}
 if(kind==='aoki'){bodyTorso(T,TORSO,'#294C68',.8);
  T.fill([[-60,-112],[0,-30],[60,-112],[34,-112],[0,-62],[-34,-112]],'#F4EEDF',{a:.2,b:.3});T.ink([[-62,-112],[0,-28],[62,-112]],{w:2.2});T.ink([[-34,-112],[0,-62],[34,-112]],{w:1.8});
  T.ink(Gpt(-110,-40,13,13,8),{closed:true,w:1.6,c:'#F4EEDF'});T.ink(Gpt(110,-40,13,13,8),{closed:true,w:1.6,c:'#F4EEDF'});T.ln(-110,-52,-110,-28,{w:1.4,c:'#F4EEDF'});T.ln(110,-52,110,-28,{w:1.4,c:'#F4EEDF'})}
 // --- cabeza
 if(kind==='haru'){const spikes=[[-92,-300],[-110,-345],[-84,-340],[-96,-402],[-52,-368],[-40,-436],[-8,-384],[22,-446],[44,-384],[78,-430],[78,-360],[112,-376],[94,-322],[92,-296],[88,-236],[-88,-236]];
  Dback.fill(spikes,'#25262b',{op:.95,a:.2,b:.5,straight:true});Dback.poly(spikes.slice(0,14),{w:2.4,closed:false});Dback.ln(-90,-200,-98,-150,{w:1.6})}
 if(kind==='mika'){const cap=[[-100,-290],[-98,-352],[-54,-388],[0,-396],[54,-388],[98,-352],[100,-290],[96,-200],[60,-160],[-60,-160],[-96,-200]];
  Dback.fill(cap,'#F8E6EE',{a:.1,b:.3});Dback.wash(cap,'#EC4899',{op:.7,j:2,f:'wc',a:.3,b:.8,edgec:'#8b2a5c'});Dback.ink(cap,{closed:true,w:2.2})}
 if(kind==='ren'){const cap=[[-98,-290],[-92,-352],[-48,-386],[10,-394],[62,-380],[98,-340],[100,-290],[92,-218],[-92,-218]];
  Dback.fill(cap,'#E6F3F0',{a:.1,b:.3});Dback.wash(cap,'#20D6D2',{op:.68,j:2,f:'wc',a:.3,b:.8,edgec:'#17807e'});Dback.ink(cap,{closed:true,w:2.2})}
 if(kind==='aoki'){const cap=[[-92,-290],[-88,-346],[-46,-380],[10,-388],[62,-374],[92,-338],[94,-290],[88,-232],[-88,-232]];
  Dback.fill(cap,'#EEEAE0',{a:.1,b:.3});Dback.wash(cap,'#9a9aa0',{op:.7,j:2,f:'wc',a:.3,b:.8});Dback.ink(cap,{closed:true,w:2.2})}
 // cuello
 const Dn=new Drawing(head);C.D.push(Dn);Dn.fill(NECK,SKIN,{op:.9,straight:true,a:.1,b:.3});Dn.wash(NECK,SKIN,{op:.5,j:1,f:'wcs',edge:false});Dn.ink([[-27,-170],[-27,-98]],{w:2,passes:1});Dn.ink([[27,-170],[27,-98]],{w:2,passes:1});Dn.hatch({x:-27,y:-170,w:54,h:72},60,5,{op:.3,w:.9,a:.6,clip:smoothD(NECK,true)});
 // cara
 const Df=new Drawing(head);C.D.push(Df);const fw=kind==='aoki'?.93:1;skinFace(Df,fw);
 const blush=S('ellipse',{cx:-54,cy:-214,rx:20,ry:9,fill:'#E8856F',opacity:.3,filter:'url(#blur6)'},head);S('ellipse',{cx:54,cy:-214,rx:20,ry:9,fill:'#E8856F',opacity:.3,filter:'url(#blur6)'},head);
 const eL=eyeG(head,-44,true,{col:cfg.eye,col2:cfg.e2,ir:cfg.ir,sy:cfg.sy,lash:cfg.lash,crease:cfg.crease,es:cfg.es}),eR=eyeG(head,44,false,{col:cfg.eye,col2:cfg.e2,ir:cfg.ir,sy:cfg.sy,lash:cfg.lash,crease:cfg.crease,es:cfg.es});
 C.eL=eL;C.eR=eR;
 C.bL=browG(head,-44,true,cfg.brow,kind==='aoki'?6.5:kind==='haru'?5.4:4.4);C.bR=browG(head,44,false,cfg.brow,kind==='aoki'?6.5:kind==='haru'?5.4:4.4);
 const mouth=S('path',{d:'',stroke:'#3a2a2a','stroke-width':2.4,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'},head);C.mouth=mouth;C.ms='';
 const ears=new Drawing(head);C.D.push(ears);for(const sx of[-1,1]){ears.fill([[sx*86,-278],[sx*104,-268],[sx*104,-244],[sx*88,-234]],SKIN,{op:.8,a:.2,b:.4});ears.ink([[sx*86,-278],[sx*104,-268],[sx*104,-244],[sx*88,-234]],{w:1.8,passes:1})}
 // pelo delantero y accesorios (se dibujan sobre la cara)
 const Dh=new Drawing(head);C.D.push(Dh);
 if(kind==='haru'){const bangs=[[-90,-296],[-86,-346],[-50,-376],[0,-384],[50,-376],[86,-346],[92,-296],[80,-284],[64,-310],[50,-282],[34,-306],[18,-282],[4,-308],[-14,-280],[-30,-306],[-46,-282],[-62,-308],[-78,-282]];
  Dh.fill(bangs,'#25262b',{op:.96,straight:true,a:.2,b:.5});Dh.poly(bangs,{w:2.3});for(const q of[[-40,-370,-24,-320],[10,-376,22,-318],[52,-366,60,-320]])Dh.ink([[q[0],q[1]],[(q[0]+q[2])/2,(q[1]+q[3])/2-4],[q[2],q[3]]],{w:2.2,c:'#8FB9D1',op:.65,passes:1});
  Dh.fill([[-90,-266],[-84,-240],[-92,-224],[-96,-262]],'#25262b',{op:.95,straight:true});Dh.fill([[90,-266],[84,-240],[92,-224],[96,-262]],'#25262b',{op:.95,straight:true})}
 if(kind==='mika'){const fr=[[-94,-292],[-90,-350],[-52,-384],[0,-392],[52,-384],[90,-350],[94,-292],[90,-262],[84,-226],[74,-262],[62,-296],[42,-286],[22,-304],[0,-290],[-22,-304],[-42,-286],[-62,-296],[-74,-262],[-84,-226],[-90,-262]];
  Dh.fill(fr,'#F8E6EE',{a:.1,b:.3});Dh.wash(fr,'#EC4899',{op:.78,j:1.6,f:'wcs',a:.3,b:.8,edgec:'#8b2a5c'});Dh.ink(fr,{closed:true,w:2.3});Dh.hatch({x:-96,y:-392,w:192,h:100},70,5,{op:.4,w:1,c:'#8b2a5c',clip:smoothD(fr,true),a:.6});
  for(const q of[[-34,-380,-28,-310],[20,-384,22,-312]])Dh.ink([[q[0],q[1]],[(q[0]+q[2])/2+4,(q[1]+q[3])/2],[q[2],q[3]]],{w:2.4,c:'#FFD3E8',op:.75,passes:1});
  const tails=S('g',{},head);C.tails=[];for(const sx of[-1,1]){const tg=S('g',{transform:`translate(${sx*100},-320)`},tails);const Dt=new Drawing(tg);C.D.push(Dt);
   const tp=[[0,0],[sx*52,20],[sx*80,80],[sx*72,152],[sx*50,222],[sx*34,190],[sx*34,130],[sx*22,70],[sx*-2,28]];Dt.fill(tp,'#F8E6EE',{a:.1,b:.3});Dt.wash(tp,'#EC4899',{op:.74,j:2,f:'wc',a:.3,b:.8,edgec:'#8b2a5c'});Dt.ink(tp,{closed:true,w:2.3});
   Dt.ink([[sx*10,10],[sx*52,60],[sx*58,150]],{w:1.8,c:'#8b2a5c',op:.6,passes:1});Dt.ink([[sx*16,24],[sx*40,90],[sx*44,190]],{w:1.6,c:'#FFD3E8',op:.7,passes:1});
   Dt.fill(Gpt(0,2,12,9,8),'#FFD447',{a:.3,b:.6});Dt.ink(Gpt(0,2,12,9,8),{closed:true,w:1.8});C.tails.push(tg)}}
 if(kind==='ren'){const fr=[[-92,-290],[-88,-350],[-46,-384],[10,-392],[60,-378],[96,-338],[98,-292],[86,-270],[72,-308],[46,-326],[18,-306],[-6,-288],[-26,-314],[-46,-286],[-68,-312],[-80,-278]];
  Dh.fill(fr,'#E6F3F0',{a:.1,b:.3});Dh.wash(fr,'#20D6D2',{op:.8,j:1.6,f:'wcs',a:.3,b:.8,edgec:'#17807e'});Dh.ink(fr,{closed:true,w:2.3});Dh.hatch({x:-96,y:-392,w:196,h:100},-60,5,{op:.4,w:1,c:'#0f5a58',clip:smoothD(fr,true),a:.6});
  for(const q of[[-30,-380,-20,-330],[30,-382,44,-336]])Dh.ink([[q[0],q[1]],[(q[0]+q[2])/2,(q[1]+q[3])/2],[q[2],q[3]]],{w:2.4,c:'#E8FFFE',op:.8,passes:1});
  for(const sx of[-1,1]){Dh.ink(Gpt(sx*44,-262,35,31,14),{closed:true,w:2.4,c:'#2a2a2c',op:.9});Dh.fill(Gpt(sx*44,-262,35,31,14),'#BFE9F2',{op:.18,a:.5,b:.8});Dh.ink([[sx*28,-282],[sx*40,-290]],{w:2.2,c:'#fff',passes:1,op:.9})}
  Dh.ink([[-9,-262],[0,-266],[9,-262]],{w:2.2,passes:1});Dh.ln(-79,-264,-94,-268,{w:2});Dh.ln(79,-264,94,-268,{w:2})}
 if(kind==='aoki'){const fr=[[-90,-296],[-86,-340],[-44,-368],[10,-374],[60,-362],[90,-332],[92,-296],[88,-258],[82,-236],[76,-268],[70,-300],[40,-328],[0,-336],[-40,-330],[-70,-302],[-78,-268],[-84,-236],[-88,-262]];
  Dh.fill(fr,'#EEEAE0',{a:.1,b:.3});Dh.wash(fr,'#a9a9ae',{op:.8,j:1.6,f:'wcs',a:.3,b:.8});Dh.ink(fr,{closed:true,w:2.3});Dh.hatch({x:-96,y:-380,w:192,h:90},60,5,{op:.4,w:1,c:'#555',clip:smoothD(fr,true),a:.6});
  for(const q of[[-60,-336,-70,-286],[-30,-352,-40,-300],[0,-358,-4,-310],[30,-352,38,-304],[60,-338,70,-290]])Dh.ink([[q[0],q[1]],[(q[0]+q[2])/2+3,(q[1]+q[3])/2],[q[2],q[3]]],{w:1.6,c:'#5c5c62',op:.7,passes:1});
  const mu=[[-34,-212],[-16,-218],[0,-214],[16,-218],[34,-212],[28,-204],[10,-208],[0,-205],[-10,-208],[-28,-204]];Dh.fill(mu,'#EEEAE0',{a:.1,b:.3});Dh.wash(mu,'#b4b4ba',{op:.85,j:.8,f:'wcs',a:.3,b:.8});Dh.ink(mu,{closed:true,w:1.8});
  const gt=[[-12,-176],[0,-172],[12,-176],[8,-150],[0,-146],[-8,-150]];Dh.fill(gt,'#EEEAE0',{a:.1,b:.3});Dh.wash(gt,'#b4b4ba',{op:.85,j:.8,f:'wcs',a:.3,b:.8});Dh.ink(gt,{closed:true,w:1.6});
  for(const sx of[-1,1]){Dh.ink([[sx*70,-258],[sx*80,-262]],{w:1.3,op:.6,passes:1});Dh.ink([[sx*70,-252],[sx*82,-252]],{w:1.3,op:.6,passes:1});Dh.ink([[sx*34,-232],[sx*50,-228]],{w:1.2,op:.5,passes:1});Dh.ink([[-20,-226],[-30,-206]],{w:1.1,op:.45,passes:1})}}
 head.appendChild(C.bL);head.appendChild(C.bR);head.appendChild(mouth);
 // extras
 C.sweat=S('path',{d:'M104,-330 q-9,16 0,22 q9,-6 0,-22z',fill:'#8FB9D1',stroke:'#294C68','stroke-width':1.6,opacity:0},head);
 C.spark=S('g',{opacity:0},head);for(const q of[[-116,-350,12],[118,-330,10],[126,-380,7]])S('path',{d:`M${q[0]},${q[1]-q[2]} L${q[0]+q[2]*.3},${q[1]-q[2]*.3} L${q[0]+q[2]},${q[1]} L${q[0]+q[2]*.3},${q[1]+q[2]*.3} L${q[0]},${q[1]+q[2]} L${q[0]-q[2]*.3},${q[1]+q[2]*.3} L${q[0]-q[2]},${q[1]} L${q[0]-q[2]*.3},${q[1]-q[2]*.3}Z`,fill:'#FFD447',stroke:'#b88a1c','stroke-width':1.3},C.spark);
 C.draw=function(p){for(const d of C.D)d.set(p)};C.draw(1);
 C.update=function(t,mood,o){o=o||{};const ph=C.ph;const br=1+.006*Math.sin(t*1.9+ph);bodyG.setAttribute('transform',`translate(0 0) scale(1 ${br.toFixed(4)})`);
  const bob=Math.sin(t*1.5+ph)*1.6,tilt=(Math.sin(t*.9+ph)*1.2)+(o.tilt||0);head.setAttribute('transform',`translate(${(o.dx||0)} ${bob.toFixed(2)}) rotate(${tilt.toFixed(2)} 0 -110)`);
  if(C.tails)C.tails.forEach((g,i)=>{const sx=i?1:-1;g.setAttribute('transform',`translate(${sx*100},-320) rotate(${(Math.sin(t*1.7+ph+i)*2.6).toFixed(2)} 0 0)`)});
  let b=0;for(const bt of C.blinkT){const d=t-bt;if(d>-.01&&d<.18){b=Math.sin(clamp(d/.18)*Math.PI);break}}
  const gx=(o.gx||0)+Math.sin(t*.7+ph)*1.2,gy=(o.gy||0);C.eL.set(b,gx,gy);C.eR.set(b,gx,gy);
  const M={calm:{m:'smile',l:0,tl:0,sw:0,sp:0},happy:{m:'big',l:-5,tl:1,sw:0,sp:0},think:{m:'flat',l:-2,tl:-3,sw:0,sp:0},surprised:{m:'o',l:-9,tl:0,sw:0,sp:0},confused:{m:'wavy',l:-2,tl:7,sw:1,sp:0},proud:{m:'open',l:-5,tl:1,sw:0,sp:1},talk:{m:'open',l:-2,tl:0,sw:0,sp:0}}[mood]||{m:'smile',l:0,tl:0,sw:0,sp:0};
  let ms=M.m;if(o.talk&&Math.sin(t*14+ph*3)>-.2)ms='open';if(ms!==C.ms){C.ms=ms;const q=mouthD(ms);mouth.setAttribute('d',q.d);mouth.setAttribute('fill',q.f)}
  C.bL.setAttribute('transform',`translate(-44,${-304+M.l}) scale(-1 1) rotate(${-M.tl} 0 0)`);C.bR.setAttribute('transform',`translate(44,${-304+M.l}) rotate(${M.tl} 0 0)`);
  C.sweat.setAttribute('opacity',M.sw*(.65+.35*Math.sin(t*4)));C.spark.setAttribute('opacity',M.sp*(.6+.4*Math.sin(t*6)));
  root.setAttribute('opacity',o.op===undefined?1:o.op)};
 return C}
// ===== globo de diálogo trazado a mano =====
function bubble(parent,x,y,w,h,text,tx,ty,o={}){const g=S('g',{transform:`translate(${x},${y})`},parent);const inner=S('g',{},g);const D=new Drawing(inner);
 const r=22;const pts=[[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2+r],[w/2,h/2-r],[w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2-r],[-w/2,-h/2+r]];
 const tail=[[tx-18,h/2-2],[tx,ty],[tx+14,h/2-2]];
 D.fill(pts.concat([]),'#F8F4EA',{a:0,b:.15});D.fill(tail,'#F8F4EA',{a:0,b:.15,straight:true});
 D.ink(pts,{closed:true,w:2.4,j:1.2});D.ink([[tx-18,h/2],[tx,ty],[tx+14,h/2]],{w:2.2,passes:1});D.ln(tx-14,h/2,tx+10,h/2,{w:3.4,c:'#F8F4EA',passes:1,op:1});
 const lines=text.split('\n');lines.forEach((l,i)=>{const t=S('text',{x:0,y:(i-(lines.length-1)/2)*(o.fs||30)*1.2+(o.fs||30)*.36,'text-anchor':'middle','font-family':'Poppins','font-weight':600,'font-size':o.fs||30,fill:o.col||'#26262a'},inner);t.textContent=l});
 return{g,set(p,t){p=clamp(p);g.style.display=p<=0?'none':'';const s=.7+.3*E.back(clamp(p/.7));inner.setAttribute('transform',`translate(${tx} ${h/2}) scale(${s.toFixed(3)}) translate(${-tx} ${-h/2})`);g.setAttribute('opacity',clamp(p*3))}}}

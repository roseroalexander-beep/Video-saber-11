// ====================== ESCENA C: TABLERO DE MATEMÁTICAS (modelo, determinantes, solución) ======================
const RES='#FFFDF5',BLUE='#6EA8FF',PINK='#FF5FA2',YEL='#FFD447',TUR='#20D6D2',VIO='#B68CFF',GOLD='#FFE08A',WHITE='#F4F1E8',MUTE='#BCC3D6',PENC='#E8E3D9';
const _hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const mixc=(a,b,t)=>{const A=_hx(a),B=_hx(b);return `rgb(${Math.round(lerp(A[0],B[0],t))},${Math.round(lerp(A[1],B[1],t))},${Math.round(lerp(A[2],B[2],t))})`};
const C_=(c,s)=>`\\textcolor{${c}}{${s}}`;
function mt(parent,tex,x,y,fs,color){const e=Hh('div',{class:'mt',html:K(tex)},parent);e.style.left=x+'px';e.style.top=y+'px';e.style.fontSize=fs+'px';e.style.color=color||WHITE;return e}
function lb(parent,text,x,y,fs,color,o={}){const e=Hh('div',{class:'lbl'+(o.orb?' orb':''),html:text},parent);e.style.left=x+'px';e.style.top=y+'px';e.style.fontSize=fs+'px';e.style.color=color||WHITE;e.style.whiteSpace='pre';e.style.textAlign='center';if(o.ls)e.style.letterSpacing=o.ls+'px';if(o.w)e.style.fontWeight=o.w;return e}
function vis(e,p,pop,x,y){p=clamp(p);e.style.opacity=p;e.style.visibility=p<=0?'hidden':'visible';if(pop){const k=E.back(clamp(p));e.style.transform=`translate(-50%,-50%) scale(${(.72+.28*k).toFixed(3)})`}}
function pill(parent,tex,x,y,fs,col){const e=Hh('div',{class:'mt',html:K(tex)},parent);Object.assign(e.style,{left:x+'px',top:y+'px',fontSize:fs+'px',color:WHITE,padding:'8px 24px 10px',borderRadius:'999px',border:`3px solid ${col}`,background:'rgba(255,255,255,.07)',boxShadow:`0 0 18px ${col}55`});return e}
function rectOf(e){const r=e.getBoundingClientRect();return{x:r.left,y:r.top,w:r.width,h:r.height,cx:r.left+r.width/2,cy:r.top+r.height/2}}
function sec(t,a,b){return clamp((t-a)/(b-a))}
function glowDiv(parent,x,y,w,h){const e=Hh('div',{class:'glow'},parent);Object.assign(e.style,{left:(x-w/2)+'px',top:(y-h/2)+'px',width:w+'px',height:h+'px',borderRadius:'50%',opacity:0});return e}
function spiral(cx,cy,rx,ry,a0){const o=[];for(let i=0;i<=18;i++){const a=a0+i/16*Math.PI*2,k=1+.05*i/16;o.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}return o}
function edgeR(dx,dy,rx,ry){const L=Math.hypot(dx,dy);dx/=L;dy/=L;return 1/Math.sqrt((dx/rx)**2+(dy/ry)**2)}
function quadPt(p0,p1,p2,u){const a=1-u;return[a*a*p0[0]+2*a*u*p1[0]+u*u*p2[0],a*a*p0[1]+2*a*u*p1[1]+u*u*p2[1]]}
(function buildC(){const sc=mkScene('board',MID[2],MID[3]);const T0=sc.t0;
 const bgS=svgIn(sc);const bgD=new Drawing(bgS);
 for(const q of[[40,30,1],[1040,40,-1]]){const gg=S('g',{},bgD.g);glow(gg,q[0],q[1],160,'gGold',.9);bgD.items.push({k:'any',n:gg,op:1,a:0,b:.5})}
 const brd=svgIn(sc);const bx0=48,by0=78,bx1=1032,by1=1370;
 const shd=S('path',{fill:'#000',opacity:.36,filter:'url(#blur14)',transform:'translate(0 14)'},brd);
 const bp=[];for(let x=bx0;x<bx1;x+=82)bp.push([x,by0+(G()-.5)*5]);for(let y=by0;y<by1;y+=84)bp.push([bx1+(G()-.5)*5,y]);for(let x=bx1;x>bx0;x-=82)bp.push([x,by1+(G()-.5)*5]);for(let y=by1;y>by0;y-=84)bp.push([bx0+(G()-.5)*5,y]);
 const bd=polyD(bp,true);shd.setAttribute('d',bd);S('path',{d:bd,fill:'url(#gBoard)'},brd);
 const BD=new Drawing(brd);BD.hatch({x:bx0,y:by0,w:bx1-bx0,h:by1-by0},-24,11,{op:.07,w:1.2,c:PENC,clip:bd,a:0,b:.5,seg:240});BD.hatch({x:bx0,y:by0,w:bx1-bx0,h:by1-by0},68,16,{op:.05,w:1.1,c:PENC,clip:bd,a:0,b:.5,seg:200});
 for(let x=bx0+54;x<bx1;x+=54){S('path',{d:`M${x},${by0+4}V${by1-4}`,stroke:PENC,'stroke-width':1,opacity:.045},brd)}for(let y=by0+54;y<by1;y+=54){S('path',{d:`M${bx0+4},${y}H${bx1-4}`,stroke:PENC,'stroke-width':1,opacity:.045},brd)}
 const fr=new Ink(brd,[[bx0+20,by0+20],[bx1-20,by0+20],[bx1-20,by1-20],[bx0+20,by1-20],[bx0+20,by0+20]],{straight:true,w:2.2,c:PENC,op:.32,passes:2,j:1.2});
 const mdiv=Hh('div',{class:'layer'},sc.root);const artU=svgIn(sc);artU.style.pointerEvents='none';
 // el orden visual: artU (dibujos bajo los números) → mdiv (matemáticas) → artO (marcas encima) → personajes
 sc.root.insertBefore(artU,mdiv);const artO=svgIn(sc);const chS=svgIn(sc);
 const d3=Hh('div',{class:'layer'},mdiv),d4=Hh('div',{class:'layer'},mdiv),d5=Hh('div',{class:'layer'},mdiv);
 const g3=S('g',{},artU),g4=S('g',{},artU),g5=S('g',{},artU),o4=S('g',{},artO),o5=S('g',{},artO);
 const DY=150;[d3,d4,d5].forEach(e=>{e.style.transform=`translateY(${DY}px)`});[g3,g4,g5,o4,o5].forEach(e=>e.setAttribute('transform',`translate(0 ${DY})`));
 const topT=lb(mdiv,'REGLA DE CRAMER',540,158,40,GOLD,{orb:1,ls:7}),topS=lb(mdiv,'Misión 2 · El restaurante japonés',540,214,25,MUTE),topU=new Ink(artU,[[270,244],[540,248],[810,242]],{w:4,c:'#E6BE62',op:.8,passes:1});
 const flashes=[];function flash(parent,x,y,w,h,t0,dur=1.3,amp=.9){const e=glowDiv(parent,x,y,w,h);flashes.push({e,t0,dur,amp});return e}
 // ---------------- S3: MODELO ----------------
 const hdr=lb(d3,'MODELO MATEMÁTICO',540,134,30,GOLD,{orb:1,ls:5});const hdrU=new Ink(g3,[[330,164],[540,168],[750,162]],{w:4,c:'#E6BE62',op:.9,passes:1});
 const nigX=nigiri(g3,168,322,1.7,'#F0845A'),botY=bottle(g3,690,392,1.05,'#8FB9D1');
 const lx=mt(d3,'x',372,298,170,BLUE),ly=mt(d3,'y',888,298,170,PINK);
 const cxl=lb(d3,'precio de una\nporción de sushi',272,442,27,MUTE),cyl=lb(d3,'precio de una\nbebida',790,442,27,MUTE);
 const e1=mt(d3,`${C_(BLUE,'2x')}\\,+\\,${C_(PINK,'1y')}\\;=\\;${C_(YEL,'25{.}000')}`,672,592,74,WHITE),e2=mt(d3,`${C_(BLUE,'1x')}\\,+\\,${C_(PINK,'2y')}\\;=\\;${C_(YEL,'20{.}000')}`,672,752,74,WHITE);
 const nm1=lb(d3,'COMPRA 1',186,520,25,GOLD,{orb:1,ls:2}),nm2=lb(d3,'COMPRA 2',186,680,25,GOLD,{orb:1,ls:2});
 const r1=[nigiri(g3,112,606,.95,'#F0845A'),nigiri(g3,214,606,.95,'#C8454B'),bottle(g3,296,644,.55,'#8FB9D1')];const r2=[nigiri(g3,112,768,.95,'#F0845A'),bottle(g3,206,806,.55,'#8FB9D1'),bottle(g3,262,806,.55,'#20D6D2')];
 const ban=lb(d3,'SISTEMA  2 × 2',540,932,46,GOLD,{orb:1,ls:3}),bsub=lb(d3,'2 ecuaciones · 2 incógnitas',540,996,28,MUTE);const banU=new Ink(g3,[[250,962],[540,966],[830,960]],{w:5,c:'#E6BE62',op:.9,passes:1});
 const brace=new Ink(g3,[[958,520],[976,540],[978,600],[990,660],[978,720],[976,780],[958,800]],{w:3.2,c:GOLD,op:.8,passes:1});
 // ---------------- S4: tabla ----------------
 const tbl=Hh('div',{class:'layer'},d4);tbl.style.transformOrigin='540px 480px';const tsv=S('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`,style:'position:absolute;left:0;top:0'},tbl);
 const TD=new Drawing(tsv);TD.wash([[190,222],[360,222],[360,624],[190,624]],BLUE,{op:.22,j:6,f:'wcs',edge:false,a:0,b:1});TD.wash([[392,222],[572,222],[572,624],[392,624]],PINK,{op:.22,j:6,f:'wcs',edge:false,a:0,b:1});TD.wash([[626,222],[958,222],[958,624],[626,624]],YEL,{op:.2,j:6,f:'wcs',edge:false,a:0,b:1});
 const bands=TD.items.slice();bands.forEach(b=>{b.n.style.opacity=0});
 const tb=[new Ink(tsv,[[196,214],[170,214],[168,420],[170,630],[196,630]],{w:4,c:PENC,op:.85}),new Ink(tsv,[[960,214],[986,214],[988,420],[986,630],[960,630]],{w:4,c:PENC,op:.85}),new Ink(tsv,[[646,226],[648,420],[646,620]],{w:3,c:PENC,op:.7,passes:1})];
 const tdig=[['2',270,400,BLUE],['1',480,400,PINK],['25{.}000',790,400,YEL],['1',270,560,BLUE],['2',480,560,PINK],['20{.}000',790,560,YEL]].map(q=>({e:mt(tbl,q[0],q[1],q[2],120,WHITE),col:q[3]}));
 const th=[mt(tbl,'x',270,250,64,BLUE),mt(tbl,'y',480,250,64,PINK),lb(tbl,'T.I.',790,250,42,YEL,{w:700})];const tcap=lb(tbl,'T.I. = términos independientes',790,664,28,YEL);
 // ---------------- S4: etapa de determinantes ----------------
 const SLOT={c11:[470,440],c12:[735,440],c21:[470,565],c22:[735,565]};const MINI={c11:[405,192],c12:[510,192],c21:[405,272],c22:[510,272]},MINT={c1:[665,192],c2:[665,272]};
 const vb=[new Ink(g4,[[300,388],[298,500],[300,622]],{w:5,c:PENC,op:.9}),new Ink(g4,[[900,388],[902,500],[900,622]],{w:5,c:PENC,op:.9})];
 const lab={D:mt(d4,'D\\,=',175,502,76,WHITE),Dx:mt(d4,'D_x\\,=',175,502,76,WHITE),Dy:mt(d4,'D_y\\,=',175,502,76,WHITE)};
 const VAL={c11:[['2',BLUE],['25{.}000',YEL]],c12:[['1',PINK],['25{.}000',YEL]],c21:[['1',BLUE],['20{.}000',YEL]],c22:[['2',PINK],['20{.}000',YEL]]};
 const slots={};for(const k in SLOT){slots[k]={A:mt(d4,VAL[k][0][0],SLOT[k][0],SLOT[k][1],88,VAL[k][0][1]),B:mt(d4,VAL[k][1][0],SLOT[k][0],SLOT[k][1],88,VAL[k][1][1])}}
 // ventanas de tiempo
 const TL={inA:at('p4e')+1.1,swap1:at('p4m')+.2,swap2:at('p4r')+.2};
 function slotUpd(k,t){const col1=(k==='c11'||k==='c21'),S0=SLOT[k],A=slots[k].A,B=slots[k].B,sA=MINI[k],tB=col1?(k==='c11'?MINT.c1:MINT.c2):(k==='c12'?MINT.c1:MINT.c2);
  function place(e,x,y,s,o){e.style.left=x.toFixed(1)+'px';e.style.top=y.toFixed(1)+'px';e.style.transform=`translate(-50%,-50%) scale(${s.toFixed(3)})`;e.style.opacity=o;e.style.visibility=o<=0?'hidden':'visible'}
  function flight(e,from,to,p,o0=1){const u=E.io2(clamp(p));const x=lerp(from[0],to[0],u),y=lerp(from[1],to[1],u)-90*Math.sin(Math.PI*u)*(.6),s=lerp(.68,1,u);place(e,x,y,s,clamp(p*5)*o0)}
  function drop(e,at_,p,dir){const u=E.in2(clamp(p));place(e,at_[0],at_[1]+dir*70*u,1-.12*u,1-u)}
  function rise(e,at_,p,dir){const u=E.out3(clamp(p));place(e,at_[0],at_[1]+dir*(1-u)*70,1,u)}
  // A
  if(t<TL.inA)place(A,S0[0],S0[1],.68,0);
  else if(col1){if(t<TL.swap1)flight(A,sA,S0,(t-TL.inA)/1.0);else if(t<TL.swap1+.8)drop(A,S0,(t-TL.swap1)/.8,1);else if(t<TL.swap2+.4)place(A,S0[0],S0[1],1,0);else rise(A,S0,(t-TL.swap2-.4)/.9,-1)}
  else{if(t<TL.swap2)flight(A,sA,S0,(t-TL.inA)/1.0);else if(t<TL.swap2+.8)drop(A,S0,(t-TL.swap2)/.8,1);else place(A,S0[0],S0[1],1,0)}
  // B
  if(col1){if(t<TL.swap1)place(B,S0[0],S0[1],.68,0);else if(t<TL.swap2)flight(B,tB,S0,(t-TL.swap1-.2)/1.2);else if(t<TL.swap2+.9)flight(B,S0,tB,1-(t-TL.swap2)/.9,clamp(1-(t-TL.swap2)/.9));else place(B,S0[0],S0[1],.68,0)}
  else{if(t<TL.swap2)place(B,S0[0],S0[1],.68,0);else flight(B,tB,S0,(t-TL.swap2-.2)/1.2)}}
 // pasos (D, Dx, Dy)
 const arrowsU=[];
 function mkStep(cfg){const st={cfg};
  const ctr=k=>SLOT[k];const ell={P:[],Q:[]};
  const P1=ctr('c11'),P2=ctr('c22'),Q1=ctr('c12'),Q2=ctr('c21');
  function diag(a,b,ra,rb,col,key){const dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const r1=edgeR(dx,dy,ra[0],ra[1])+14,r2=edgeR(dx,dy,rb[0],rb[1])+14;const s=[a[0]+ux*r1,a[1]+uy*r1],e=[b[0]-ux*r2,b[1]-uy*r2];
   const arr=new Ink(g4,[s,[(s[0]+e[0])/2+uy*6,(s[1]+e[1])/2-ux*6],e],{w:5.5,c:col,op:.95});const glw=new Ink(g4,[s,e],{w:16,c:col,op:.16,passes:1,j:0});
   const hx=e[0],hy=e[1];const ah=[new Ink(g4,[[hx-ux*24+uy*13,hy-uy*24-ux*13],[hx,hy],[hx-ux*24-uy*13,hy-uy*24+ux*13]],{w:5.5,c:col,op:.95,passes:1,straight:true,j:.4})];
   const e1=new Ink(g4,spiral(a[0],a[1],ra[0],ra[1],-1.9),{w:3.6,c:col,op:.9,passes:2}),e2=new Ink(g4,spiral(b[0],b[1],rb[0],rb[1],-1.9),{w:3.6,c:col,op:.9,passes:2});
   return{arr,glw,ah,e1,e2}}
  const R=cfg.rad;st.P=diag(P1,P2,R.c11,R.c22,TUR,'P');st.Q=diag(Q1,Q2,R.c12,R.c21,VIO,'Q');
  st.pP=pill(d4,cfg.pillP,770,688,cfg.pfs||38,TUR);st.pQ=pill(d4,cfg.pillQ,380,688,cfg.pfs||38,VIO);
  st.l1a=mt(d4,cfg.l1a,540,752,54,WHITE);st.l1b=mt(d4,cfg.l1b,540,752,54,WHITE);
  st.l2a=mt(d4,cfg.l2a,540,828,54,WHITE);st.l2b=mt(d4,cfg.l2b,540,828,54,WHITE);
  // se componen centrados: l1a+l1b como una sola línea; l2a+l2b también (se alinean con flex)
  return st}
 // líneas compuestas con flex para que queden centradas
 function row(y,chunks){const w=Hh('div',{class:'mt'},d4);Object.assign(w.style,{left:'540px',top:y+'px',fontSize:'54px',display:'flex',alignItems:'center',color:WHITE});const els=chunks.map(h=>{const s=Hh('span',{html:K(h)},w);s.style.display='inline-block';return s});return{w,els}}
 const rD=[0.0];
 const STEPS={};
 const rad=(A,B)=>({c11:A,c12:[52,60],c21:[52,60],c22:[52,60]});
 const rr=(a,b,c,d)=>({c11:a,c12:b,c21:c,c22:d});
 const sm=[52,60],bg_=[152,60];
 const defs={
  D:{rad:rr(sm,sm,sm,sm),pillP:`${C_(BLUE,'2')}\\cdot${C_(PINK,'2')}=4`,pillQ:`${C_(PINK,'1')}\\cdot${C_(BLUE,'1')}=1`,L1:[`D=(${C_(BLUE,'2')})(${C_(PINK,'2')})`,`\\;-\\;(${C_(PINK,'1')})(${C_(BLUE,'1')})`],L2:[`=\\;4-1`,`\\;=\\;${C_('#FFE08A','3')}`],lab:'D'},
  Dx:{rad:rr(bg_,sm,sm,bg_),pillP:`${C_(YEL,'25{.}000')}\\cdot${C_(PINK,'2')}=50{.}000`,pillQ:`${C_(PINK,'1')}\\cdot${C_(YEL,'20{.}000')}=20{.}000`,L1:[`D_x=(${C_(YEL,'25{.}000')})(${C_(PINK,'2')})`,`\\;-\\;(${C_(PINK,'1')})(${C_(YEL,'20{.}000')})`],L2:[`=\\;50{.}000-20{.}000`,`\\;=\\;${C_('#FFE08A','30{.}000')}`],lab:'Dx'},
  Dy:{rad:rr(sm,bg_,bg_,sm),pillP:`${C_(BLUE,'2')}\\cdot${C_(YEL,'20{.}000')}=40{.}000`,pillQ:`${C_(YEL,'25{.}000')}\\cdot${C_(BLUE,'1')}=25{.}000`,L1:[`D_y=(${C_(BLUE,'2')})(${C_(YEL,'20{.}000')})`,`\\;-\\;(${C_(YEL,'25{.}000')})(${C_(BLUE,'1')})`],L2:[`=\\;40{.}000-25{.}000`,`\\;=\\;${C_('#FFE08A','15{.}000')}`],lab:'Dy'}};
 // reparar rad para D (c11 pequeño) y construir
 function build(key,pRad){const d=defs[key];const st={key,d};const P1=SLOT.c11,P2=SLOT.c22,Q1=SLOT.c12,Q2=SLOT.c21;const R_=d.rad;
  function diag(a,b,ra,rb,col){const dx=b[0]-a[0],dy=b[1]-a[1];const L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;const r1=edgeR(dx,dy,ra[0],ra[1])+10,r2=edgeR(dx,dy,rb[0],rb[1])+10;const s=[a[0]+ux*r1,a[1]+uy*r1],e=[b[0]-ux*r2,b[1]-uy*r2];
   const arr=new Ink(g4,[s,[(s[0]+e[0])/2+uy*5,(s[1]+e[1])/2-ux*5],e],{w:5.5,c:col,op:.95});const glw=new Ink(g4,[s,e],{w:18,c:col,op:.16,passes:1,j:0});
   const ah=new Ink(g4,[[e[0]-ux*26+uy*14,e[1]-uy*26-ux*14],[e[0],e[1]],[e[0]-ux*26-uy*14,e[1]-uy*26+ux*14]],{w:5.5,c:col,op:.95,passes:1,straight:true,j:.4});
   const e1=new Ink(g4,spiral(a[0],a[1],ra[0],ra[1],-1.9),{w:3.6,c:col,op:.9}),e2=new Ink(g4,spiral(b[0],b[1],rb[0],rb[1],-1.9),{w:3.6,c:col,op:.9});return{arr,glw,ah,e1,e2}}
  st.P=diag(P1,P2,R_.c11,R_.c22,TUR);st.Q=diag(Q1,Q2,R_.c12,R_.c21,VIO);[st.P,st.Q].forEach(D_=>[D_.arr,D_.glw,D_.ah,D_.e1,D_.e2].forEach(x=>x.draw(0)));
  st.pP=pill(d4,d.pillP,key==='D'?770:742,690,key==='D'?44:36,TUR);st.pQ=pill(d4,d.pillQ,key==='D'?380:398,690,key==='D'?44:36,VIO);
  st.r1=row(756,d.L1);st.r2=row(832,d.L2);return st}
 STEPS.D=build('D');STEPS.Dx=build('Dx');STEPS.Dy=build('Dy');
 // resumen inferior
 const SUMC={D:[190,1002],Dx:[540,1002],Dy:[890,1002]};const sumTex={D:`D=${C_(RES,'3')}`,Dx:`D_x=${C_(RES,'30{.}000')}`,Dy:`D_y=${C_(RES,'15{.}000')}`};
 const sumE={},sumBox={};for(const k in SUMC){sumE[k]=mt(d4,sumTex[k],SUMC[k][0],SUMC[k][1],50,WHITE);const c=SUMC[k];sumBox[k]=new Drawing(g4);sumBox[k].wash([[c[0]-140,c[1]-46],[c[0]+140,c[1]-46],[c[0]+142,c[1]+46],[c[0]-140,c[1]+46]],'#E6BE62',{op:.2,j:3,f:'wcs',edge:false,a:0,b:.5});sumBox[k].poly([[c[0]-140,c[1]-44],[c[0]+140,c[1]-46],[c[0]+142,c[1]+44],[c[0]-140,c[1]+46]],{w:3,c:GOLD,op:.9,j:1.2,passes:2})}
 const flyers={};for(const k in SUMC){const v={D:'3',Dx:'30{.}000',Dy:'15{.}000'}[k];flyers[k]=mt(d4,C_(RES,v),0,0,64,GOLD);flyers[k].style.visibility='hidden';flyers[k].style.opacity=0}
 const chip=Hh('div',{class:'mt'},d4);chip.innerHTML=K('D\\neq 0')+'<span style="font:600 30px Poppins;margin-left:16px;letter-spacing:.3px">solución única ✓</span>';Object.assign(chip.style,{left:'540px',top:'896px',fontSize:'48px',color:WHITE,display:'flex',alignItems:'center',padding:'6px 28px 10px',borderRadius:'999px',border:`3px solid ${GOLD}`,background:'rgba(230,190,98,.12)',boxShadow:'0 0 22px rgba(255,224,138,.35)'});
 // ---------------- S5: solución y comprobación ----------------
 function rowFlex(parent,y,fs,chunks){const w=Hh('div',{class:'mt'},parent);Object.assign(w.style,{left:'540px',top:y+'px',fontSize:fs+'px',display:'flex',alignItems:'center',color:WHITE});const els=chunks.map(h=>{const s=Hh('span',{html:K(h)},w);s.style.display='inline-block';return s});return{w,els}}
 const sA=rowFlex(d5,200,66,[`${C_(BLUE,'x')}=\\dfrac{D_x}{D}`,`\\;=\\;\\dfrac{30{.}000}{3}`,`\\;=\\;${C_(RES,'10{.}000')}`]),sB=rowFlex(d5,372,66,[`${C_(PINK,'y')}=\\dfrac{D_y}{D}`,`\\;=\\;\\dfrac{15{.}000}{3}`,`\\;=\\;${C_(RES,'5{.}000')}`]);
 const chk=lb(d5,'COMPROBACIÓN',540,505,32,TUR,{orb:1,ls:6});const chkU=new Ink(g5,[[320,531],[540,535],[760,529]],{w:4,c:TUR,op:.8,passes:1});
 const c1=rowFlex(d5,610,56,[`${C_(BLUE,'2(10{.}000)')}+${C_(PINK,'5{.}000')}`,`\\;=\\;${C_(YEL,'25{.}000')}`]),c2=rowFlex(d5,722,56,[`${C_(BLUE,'10{.}000')}+${C_(PINK,'2(5{.}000)')}`,`\\;=\\;${C_(YEL,'20{.}000')}`]);
 const ck1=new Ink(o5,[[930,612],[952,640],[1000,578]],{w:10,c:'#FFD447',op:.95,passes:1,j:.8}),ck2=new Ink(o5,[[930,724],[952,752],[1000,690]],{w:10,c:'#FFD447',op:.95,passes:1,j:.8});
 const chX=Hh('div',{class:'mt',html:K(`${C_(BLUE,'x')}=${C_(RES,'10{.}000')}`)},d5),chY=Hh('div',{class:'mt',html:K(`${C_(PINK,'y')}=${C_(RES,'5{.}000')}`)},d5);
 for(const [e,x,c] of[[chX,330,BLUE],[chY,750,PINK]])Object.assign(e.style,{left:x+'px',top:'850px',fontSize:'54px',color:WHITE,padding:'6px 30px 10px',borderRadius:'999px',border:`3px solid ${c}`,background:'rgba(255,255,255,.07)',boxShadow:`0 0 22px ${c}66`});
 // cajas doradas medidas tras cargar fuentes
 const goldBoxes=[];window.__post=window.__post||[];
 window.__post.push(()=>{sc.root.style.display='';for(const [el,col] of[[sA.els[2],'A'],[sB.els[2],'B']]){const r=rectOf(el);const D=new Drawing(o5);D.poly([[r.x-8,r.y-4-DY],[r.x+r.w+8,r.y-6-DY],[r.x+r.w+10,r.y+r.h+4-DY],[r.x-6,r.y+r.h+6-DY]],{w:4,c:GOLD,op:.95,j:1.4,passes:2});goldBoxes.push(D)}sc.root.style.display='none'});
 // ---------------- personajes inferiores ----------------
 const CL=[200,1452],CR=[880,1452],CSC=.62;
 const chars={};
 const T4=at('p4a')-.5,T5=(fin('p4u')+at('p5a'))/2;
 const CW={haru:[T0,T4],mika3:[T0,T4],mika4:[T4,T5],aoki:[T4,T5],ren:[T5,MID[3]],mika5:[T5,MID[3]]};
 const bub={};const BL={haru:[330,-130],mika3:[745,130],mika4:[330,-130],aoki:[745,130],ren:[330,-130],mika5:[745,130]};
 function mkB(k,text,w,h){const o=BL[k];return bubble(chS,o[0],1136,w,h,text,o[1],86,{fs:28})}
 const BUB=[];
 const MOODS={haru:t=>t<at('p3a')+3?'think':'calm',mika3:t=>t>at('p3i')?'surprised':'calm',mika4:t=>t<at('p4f')?'calm':(t<at('p4j')?'confused':(t<at('p4u')?'calm':'happy')),aoki:t=>t>at('p4k')?'happy':'calm',ren:t=>t<at('p5e')?'calm':'happy',mika5:t=>t>at('p5h')-.2?'proud':(t>at('p5f')?'happy':'calm')};
 // ---------------- actualización por fotograma ----------------
 let lastPost=false;
 sc.on(t=>{
  // cámara suave: deriva leve (dolly)
  const cz=1+.012*Math.sin((t-T0)*.18),cx=Math.sin((t-T0)*.11)*5,cy=Math.cos((t-T0)*.09)*4;
  for(const el of[brd,artU,mdiv,artO])el.style.transform=`translate(${cx.toFixed(2)}px,${cy.toFixed(2)}px) scale(${cz.toFixed(4)})`;
  // entrada del tablero
  const be=sec(t,T0,T0+1.3);brd.style.clipPath=`inset(0 0 ${(100-E.io2(be)*100).toFixed(2)}% 0)`;brd.style.opacity=clamp(be*3);BD.set(clamp(be*1.4));fr.draw(sec(t,T0+.3,T0+1.8));bgD.set(clamp(be*2));
  // ===== S3 =====
  const f3=1-sec(t,at('p4a')-1.0,at('p4a')-.3);d3.style.opacity=f3;g3.style.opacity=f3;d3.style.display=f3<=0?'none':'';g3.style.display=f3<=0?'none':'';
  if(f3>0){vis(hdr,sec(t,T0+.5,T0+1.1),1);hdrU.draw(sec(t,T0+.7,T0+1.5));
   nigX.set(sec(t,at('p3b'),at('p3b')+.8));pop(nigX,168,322,1.7,sec(t,at('p3b'),at('p3b')+.6),50);vis(lx,sec(t,at('p3b')+.5,at('p3b')+1.0),1);vis(cxl,sec(t,at('p3b')+1.0,at('p3b')+1.6));
   pop(botY,690,392,1.05,sec(t,at('p3c'),at('p3c')+.6),50);vis(ly,sec(t,at('p3c')+.35,at('p3c')+.85),1);vis(cyl,sec(t,at('p3c')+.8,at('p3c')+1.4));
   vis(nm1,sec(t,at('p3d'),at('p3d')+.4));r1.forEach((d,i)=>pop(d,[112,214,296][i],[606,606,644][i],[.95,.95,.55][i],sec(t,at('p3d')+.1+i*.3,at('p3d')+.7+i*.3),40));clipReveal(e1,sec(t,at('p3e')+.05,at('p3e')+(fin('p3e')-at('p3e'))*.92));
   vis(nm2,sec(t,at('p3f'),at('p3f')+.4));r2.forEach((d,i)=>pop(d,[112,206,262][i],[768,806,806][i],[.95,.55,.55][i],sec(t,at('p3f')+.05+i*.35,at('p3f')+.6+i*.35),40));clipReveal(e2,sec(t,at('p3g')+.05,at('p3g')+(fin('p3g')-at('p3g'))*.92));
   vis(ban,sec(t,at('p3h')+.1,at('p3h')+.7),1);banU.draw(sec(t,at('p3h')+.4,at('p3h')+1.4));vis(bsub,sec(t,at('p3i'),at('p3i')+.6));brace.draw(sec(t,at('p3h')+.3,at('p3h')+1.6))}
  // ===== S4 =====
  const in4=sec(t,at('p4a')-.3,at('p4a')+.3);const out4=1-sec(t,T5-.5,T5+.2);d4.style.opacity=in4*out4;d4.style.display=(in4*out4<=0)?'none':'';g4.style.opacity=in4*out4;o4.style.opacity=in4*out4;
  if(in4*out4>0){
   // tabla
   const sh=E.io3(sec(t,at('p4e'),at('p4e')+1.2));const ts=lerp(1,.5,sh),ty=lerp(0,-248,sh);tbl.style.transform=`translate(0px,${ty.toFixed(1)}px) scale(${ts.toFixed(4)})`;
   tb.forEach((b,i)=>b.draw(sec(t,at('p4a')+.1+i*.15,at('p4a')+1.0+i*.15)));
   [[0,'p4a',.4],[1,'p4a',.55],[2,'p4a',.7],[3,'p4a',1.1],[4,'p4a',1.25],[5,'p4a',1.4]].forEach(q=>{const d=tdig[q[0]];const ap=sec(t,at(q[1])+q[2],at(q[1])+q[2]+.5);let cp=0;const ci=q[0]%3;cp=sec(t,[at('p4b'),at('p4c'),at('p4d')][ci]+(q[0]>2?.25:0),[at('p4b'),at('p4c'),at('p4d')][ci]+.7+(q[0]>2?.25:0));d.e.style.color=mixc(WHITE,d.col,cp);vis(d.e,ap,1)});
   [[0,at('p4b')],[1,at('p4c')],[2,at('p4d')]].forEach(q=>{bands[q[0]].n.style.opacity=bands[q[0]].op*sec(t,q[1],q[1]+.8);vis(th[q[0]],sec(t,q[1],q[1]+.5),1)});
   vis(tcap,sec(t,at('p4d')+.5,at('p4d')+1.0)*(1-sec(t,at('p4e')-.1,at('p4e')+.4)));
   // matriz
   const bp=sec(t,at('p4e')+.7,at('p4e')+1.8);vb.forEach(b=>b.draw(bp));for(const k in SLOT)slotUpd(k,t);
   const wD=sec(t,ph('p4e',.72),ph('p4e',.72)+.4)*(1-sec(t,at('p4l')-.5,at('p4l')-.1)),wX=sec(t,at('p4l')-.2,at('p4l')+.3)*(1-sec(t,at('p4q')-.5,at('p4q')-.1)),wY=sec(t,at('p4q')-.2,at('p4q')+.3);vis(lab.D,wD,1);vis(lab.Dx,wX,1);vis(lab.Dy,wY,1);
   // pasos
   const TM={D:{P:at('p4f')+.2,pillP:ph('p4g',.55),l1a:at('p4g')+.1,Q:at('p4h')+.2,pillQ:ph('p4i',.62),l1b:at('p4i')+.1,l2a:at('p4j'),l2b:ph('p4j',.55),fadeIn:at('p4e'),out:at('p4l')-.6,fly:fin('p4j')-.3},
    Dx:{P:at('p4n')+.1,pillP:ph('p4n',.66),l1a:at('p4n')+.25,Q:at('p4o')+.1,pillQ:ph('p4o',.68),l1b:at('p4o')+.35,l2a:at('p4p'),l2b:ph('p4p',.55),out:at('p4q')-.6,fly:fin('p4p')-.3},
    Dy:{P:at('p4s')+.1,pillP:ph('p4s',.62),l1a:at('p4s')+.25,Q:at('p4t')+.1,pillQ:ph('p4t',.7),l1b:at('p4t')+.35,l2a:at('p4u'),l2b:ph('p4u',.6),out:T5-.6,fly:fin('p4u')-.3}};
   for(const k of['D','Dx','Dy']){const st=STEPS[k],m=TM[k];const o=1-sec(t,m.out,m.out+.5);const g_=(k==='D'?(m.l1a>0):1);
    const pP=sec(t,m.P,m.P+1.1),pQ=sec(t,m.Q,m.Q+1.1);const pPf=Math.min(1,o+ (k==='D'||k==='Dx'?0:0));
    const dimP=sec(t,m.Q,m.Q+.5)*.65;  // al pasar a la secundaria, la principal se atenúa
    function setDiag(D_,p,dim){D_.arr.draw(p/.85>1?1:p/.85);D_.glw.draw(p/.85);D_.ah.draw(sec(t,0,1)*0+clamp((p-.8)/.2));D_.e1.draw(clamp(p/.35));D_.e2.draw(clamp((p-.45)/.4));const op=o*(1-dim);[D_.arr,D_.glw,D_.ah,D_.e1,D_.e2].forEach(x=>{x.g.style.opacity=op})}
    if(t>=m.P-.05&&t<m.out+.6){setDiag(st.P,pP,dimP);setDiag(st.Q,pQ,0)}else{[st.P,st.Q].forEach(D_=>[D_.arr,D_.glw,D_.ah,D_.e1,D_.e2].forEach(x=>x.draw(0)))}
    const showL=t<m.out+.5;vis(st.pP,sec(t,m.pillP,m.pillP+.45)*o,1);vis(st.pQ,sec(t,m.pillQ,m.pillQ+.45)*o,1);
    st.r1.w.style.opacity=o;st.r2.w.style.opacity=o;clipReveal(st.r1.els[0],sec(t,m.l1a,m.l1a+1.4));clipReveal(st.r1.els[1],sec(t,m.l1b,m.l1b+1.3));clipReveal(st.r2.els[0],sec(t,m.l2a,m.l2a+1.0));clipReveal(st.r2.els[1],sec(t,m.l2b,m.l2b+.7));st.r2.els[1].style.opacity=1-sec(t,m.fly+.05,m.fly+.3);
    st.r1.w.style.display=st.r2.w.style.display=(o<=0||t<m.l1a)?'none':'';
    // vuelo del resultado al resumen
    const fp=sec(t,m.fly,m.fly+.9);const fl=flyers[k];const p0=[k==='D'?640:760,832],p2=SUMC[k];const pt=quadPt(p0,[(p0[0]+p2[0])/2,(p0[1]+p2[1])/2-140],p2,E.io2(fp));fl.style.left=pt[0]+'px';fl.style.top=pt[1]+'px';fl.style.transform=`translate(-50%,-50%) scale(${lerp(1,.8,fp).toFixed(3)})`;fl.style.opacity=(fp>0&&fp<1?1:0)*sec(t,m.fly+.05,m.fly+.3);fl.style.visibility=(fp>0&&fp<1)?'visible':'hidden';
    const sp=sec(t,m.fly+.7,m.fly+1.3);vis(sumE[k],sp,1);sumBox[k].set(sp);
    }
   vis(chip,sec(t,at('p4k')+.2,at('p4k')+.7)*(1-sec(t,at('p4l')-.6,at('p4l')-.2)),1);
  }
  // ===== S5 =====
  const in5=sec(t,T5+.2,T5+.7);const f5=in5;d5.style.opacity=f5;g5.style.opacity=f5;o5.style.opacity=f5;d5.style.display=f5<=0?'none':'';
  if(f5>0){clipReveal(sA.els[0],sec(t,at('p5a')+.1,at('p5a')+1.5));clipReveal(sA.els[1],sec(t,at('p5b')+.05,at('p5b')+1.0));clipReveal(sA.els[2],sec(t,ph('p5b',.62),ph('p5b',.62)+.7));
   clipReveal(sB.els[0],sec(t,at('p5c')+.1,at('p5c')+1.5));clipReveal(sB.els[1],sec(t,at('p5d')+.05,at('p5d')+1.0));clipReveal(sB.els[2],sec(t,ph('p5d',.62),ph('p5d',.62)+.7));
   goldBoxes[0]&&goldBoxes[0].set(sec(t,ph('p5b',.8),ph('p5b',.8)+.7));goldBoxes[1]&&goldBoxes[1].set(sec(t,ph('p5d',.8),ph('p5d',.8)+.7));
   vis(chk,sec(t,at('p5e'),at('p5e')+.5),1);chkU.draw(sec(t,at('p5e')+.2,at('p5e')+.9));
   clipReveal(c1.els[0],sec(t,at('p5f')+.05,at('p5f')+1.6));clipReveal(c1.els[1],sec(t,ph('p5f',.72),ph('p5f',.72)+.8));ck1.draw(sec(t,fin('p5f')-.1,fin('p5f')+.45));
   clipReveal(c2.els[0],sec(t,at('p5g')+.05,at('p5g')+1.6));clipReveal(c2.els[1],sec(t,ph('p5g',.72),ph('p5g',.72)+.8));ck2.draw(sec(t,fin('p5g')-.1,fin('p5g')+.45));
   vis(chX,sec(t,at('p5h')+.1,at('p5h')+.6),1);vis(chY,sec(t,at('p5h')+.4,at('p5h')+.9),1)}
  // resumen inferior permanece visible en S5 (opacidad propia)
  if(t>=T5){for(const k in SUMC){sumE[k].style.opacity=in5>0?(1-.0)*clamp(1):1;}d4.style.display='';d4.style.opacity=1-sec(t,MID[3]-.6,MID[3]-.1);
   // en S5 solo debe verse el resumen: ocultar el resto de la etapa 4
   const hideIds=[lab.D,lab.Dx,lab.Dy,chip,tbl];hideIds.forEach(e=>{e.style.visibility='hidden';e.style.display='none'});for(const k in SLOT){slots[k].A.style.visibility='hidden';slots[k].B.style.visibility='hidden';slots[k].A.style.display=slots[k].B.style.display='none'}
   for(const k of['D','Dx','Dy']){const st=STEPS[k];st.pP.style.visibility=st.pQ.style.visibility='hidden';st.r1.w.style.display=st.r2.w.style.display='none'}for(const k of['D','Dx','Dy']){[STEPS[k].P,STEPS[k].Q].forEach(D_=>[D_.arr,D_.glw,D_.ah,D_.e1,D_.e2].forEach(x=>x.draw(0)))}tb.forEach(b=>b.draw(0));bands.forEach(b=>{b.n.style.opacity=0});vb.forEach(b=>b.draw(0));g4.style.opacity=1-sec(t,MID[3]-.6,MID[3]-.1)}
  if(t<T5){[lab.D,lab.Dx,lab.Dy,chip,tbl].forEach(e=>e.style.display='');for(const k in SLOT){slots[k].A.style.display=slots[k].B.style.display=''}}
  // resaltado del resumen cuando se usa en S5
  const pulse=(a,b)=>E.bell(sec(t,a,b));
  if(t>=T5){const ds=Math.max(pulse(at('p5a')+.4,at('p5a')+1.6),pulse(at('p5b')+.1,at('p5b')+1.2),pulse(at('p5c')+.4,at('p5c')+1.6),pulse(at('p5d')+.1,at('p5d')+1.2));sumE.D.style.transform=`translate(-50%,-50%) scale(${(1+.12*ds).toFixed(3)})`;sumE.Dx.style.transform=`translate(-50%,-50%) scale(${(1+.12*Math.max(pulse(at('p5a')+.4,at('p5a')+1.6),pulse(at('p5b')+.1,at('p5b')+1.2))).toFixed(3)})`;sumE.Dy.style.transform=`translate(-50%,-50%) scale(${(1+.12*Math.max(pulse(at('p5c')+.4,at('p5c')+1.6),pulse(at('p5d')+.1,at('p5d')+1.2))).toFixed(3)})`}
  // ===== personajes y globos =====
  for(const k in chars){const w=CW[k];const a=sec(t,w[0]+.2,w[0]+.8)*(1-sec(t,w[1]-.5,w[1]-.05));const slide=(1-E.out3(sec(t,w[0]+.2,w[0]+.9)))*80;const c=chars[k];
   c.root.setAttribute('transform',`translate(${(BL[k][1]<0?CL[0]:CR[0])},${CL[1]+slide}) scale(${CSC})`);c.update(t,MOODS[k](t),{gx:BL[k][1]<0?3:-3,gy:1,op:a});c.root.style.display=a<=0?'none':''}
  for(const [k,b,a,e] of BUB){const p=sec(t,a,a+.4)*(1-sec(t,e-.3,e));b.set(p)}
  {const tp=sec(t,T0+.8,T0+1.5)*(1-sec(t,MID[3]-.6,MID[3]-.1));topT.style.opacity=tp;topS.style.opacity=tp;topT.style.visibility=topS.style.visibility=tp<=0?'hidden':'visible';topU.draw(sec(t,T0+1.0,T0+1.8)*(tp>0?1:0))}
  // destellos (flashes)
  for(const f of flashes){const u=(t-f.t0)/f.dur;f.e.style.opacity=u>0&&u<1?(E.bell(u)*f.amp).toFixed(3):0}
 });
 sfx('paper',T0,1);sfx('pencil',T0+.3,1.2);sfx('whoosh',T4+.5,.6);
 for(const id of['p3b','p3c','p3d','p3f'])sfx('pop',at(id)+.1,1);
 sfx('pencil',at('p3e'),(fin('p3e')-at('p3e')));sfx('pencil',at('p3g'),(fin('p3g')-at('p3g')));sfx('chime',at('p3h')+.2,.8);
 for(const [id,off] of[['p4a',.4],['p4a',.55],['p4a',.7],['p4a',1.1],['p4a',1.25],['p4a',1.4]])sfx('tick',at(id)+off,1);
 [['p4b'],['p4c'],['p4d']].forEach(q=>sfx('pop',at(q[0]),1));sfx('whoosh',at('p4e'),.9);
 sfx('pencil',at('p4f')+.2,1.2);sfx('pop',ph('p4g',.55),1);sfx('pencil',at('p4g')+.1,1.2);sfx('pencil',at('p4h')+.2,1.2);sfx('pop',ph('p4i',.62),1);sfx('pencil',at('p4i')+.1,1.2);sfx('pencil',at('p4j'),1.2);sfx('result',ph('p4j',.58),1);sfx('chime',at('p4k')+.2,.7);
 sfx('whoosh',at('p4m')+.3,.9);sfx('pencil',at('p4n')+.1,1.2);sfx('pop',ph('p4n',.66),1);sfx('pencil',at('p4n')+.25,1.2);sfx('pencil',at('p4o')+.1,1.2);sfx('pop',ph('p4o',.68),1);sfx('pencil',at('p4o')+.35,1.2);sfx('pencil',at('p4p'),1.2);sfx('result',ph('p4p',.58),1);
 sfx('whoosh',at('p4r')+.3,.9);sfx('pencil',at('p4s')+.1,1.2);sfx('pop',ph('p4s',.62),1);sfx('pencil',at('p4s')+.25,1.2);sfx('pencil',at('p4t')+.1,1.2);sfx('pop',ph('p4t',.7),1);sfx('pencil',at('p4t')+.35,1.2);sfx('pencil',at('p4u'),1.2);sfx('result',ph('p4u',.62),1);
 sfx('pencil',at('p5a')+.1,1.4);sfx('pencil',at('p5b'),1.0);sfx('result',ph('p5b',.62),1);sfx('pencil',at('p5c')+.1,1.4);sfx('pencil',at('p5d'),1.0);sfx('result',ph('p5d',.62),1);
 sfx('pencil',at('p5f')+.05,1.6);sfx('ding',fin('p5f')+.1,1);sfx('pencil',at('p5g')+.05,1.6);sfx('ding',fin('p5g')+.1,1);sfx('chime',at('p5h')+.1,1);
})();

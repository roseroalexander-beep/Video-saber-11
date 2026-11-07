// ---------- fondo del restaurante (compartido por escena B y D) ----------
const CT0=1140,CHY=1060,CHS=.84,TRY=1186;
function woodGrainV(D,x,y,w,h,col,n,op){for(let i=0;i<n;i++){const xx=x+G()*w,y1=y+G()*h*.9,y2=y1+h*(.04+G()*.12);D.ink([[xx,y1],[xx+(G()-.5)*3,(y1+y2)/2],[xx+(G()-.5)*2,y2]],{w:1,c:col,op,passes:1,j:.4})}}
function restaurantBG(gFar,gMid,gCnt){const out={far:[],mid:[],cnt:[]};
 const WL=new Drawing(gFar);const wall=[[-300,-200],[1380,-200],[1380,CT0+60],[-300,CT0+60]];
 WL.fill(wall,'#EDE3CE',{a:0,b:.1,straight:true});WL.wash([[-280,-180],[1360,-180],[1360,CT0+40],[-280,CT0+40]],'#C99A63',{op:.3,j:30,f:'wc',edge:false,a:.1,b:.5});
 for(let x=-290;x<1380;x+=64)WL.ln(x,-190,x,CT0+50,{w:1.1,op:.3,passes:1});
 woodGrainV(WL,-300,-190,1680,CT0+240,'#6b4a2a',150,.22);
 WL.hatch({x:-300,y:-200,w:1680,h:300},0,7,{op:.3,w:1.1,c:'#5b3d22',clip:polyD([[-300,-200],[1380,-200],[1380,60],[-300,60]],true),a:.5,seg:300});
 const gw=S('g',{},WL.g);glow(gw,540,300,560,'gWarm',.8);WL.items.push({k:'any',n:gw,op:1,a:.3,b:.8});out.far.push(WL);
 const WI=new Drawing(gFar);const win=[[-120,260],[250,260],[250,620],[-120,620]];WI.fill(win,'#E9E3D4',{straight:true,a:0,b:.2});WI.wash(win,'#294C68',{op:.65,j:3,f:'wc',a:.3,b:.8,edge:false});
 for(const q of[[-60,360,16],[40,400,10],[120,340,14],[180,480,9],[0,530,12],[90,560,8],[-80,480,10]]){const gg=S('g',{},WI.g);glow(gg,q[0],q[1],q[2]*3,'gGold',.75);WI.items.push({k:'any',n:gg,op:1,a:.5,b:.9})}
 WI.hatch({x:-120,y:260,w:370,h:360},70,9,{op:.35,w:1,c:'#0e1a28',clip:polyD(win,true),a:.5});WI.poly(win,{w:3.4,j:1.4});for(let x=-120+74;x<250;x+=74)WI.ln(x,260,x,620,{w:1.8,op:.8});for(let y=260+90;y<620;y+=90)WI.ln(-120,y,250,y,{w:1.8,op:.8});
 out.far.push(WI);
 const SH=new Drawing(gFar);for(const sy of[470,650]){SH.fill([[860,sy],[1380,sy],[1380,sy+14],[860,sy+14]],'#8A6238',{op:.9,straight:true,a:.2,b:.4});SH.poly([[860,sy],[1380,sy],[1380,sy+14],[860,sy+14]],{w:2.2})}
 const cols=['#8FB9D1','#E6BE62','#BD3434','#20D6D2','#B68CFF','#8FB9D1'];for(let r=0;r<2;r++)for(let i=0;i<6;i++){const bx=900+i*74+(r?18:0),by=(r?650:470);const bh=r?110:130;const b=[[bx-14,by],[bx-14,by-bh*.55],[bx-8,by-bh*.75],[bx-6,by-bh],[bx+6,by-bh],[bx+8,by-bh*.75],[bx+14,by-bh*.55],[bx+14,by]];
  SH.fill(b,'#F6F2E8',{a:0,b:.2});SH.wash(b,cols[(i+r*2)%6],{op:.55,j:1.2,f:'wcs',a:.4,b:.8,edgec:'#294C68'});SH.ink(b,{closed:true,w:1.8,passes:1});SH.ln(bx-14,by-bh*.45,bx+14,by-bh*.45,{w:1,op:.5,passes:1})}
 out.far.push(SH);
 const NO=new Drawing(gMid);NO.ln(380,70,700,70,{w:3.4});NO.ln(380,60,380,86,{w:3});NO.ln(700,60,700,86,{w:3});
 for(let i=0;i<3;i++){const x0=396+i*104,x1=x0+98;const pn=[[x0,74],[x1,74],[x1+(i-1)*3,300],[x0+(i-1)*3,308]];NO.fill(pn,'#F2ECDD',{straight:true,a:0,b:.2});NO.wash(pn,'#294C68',{op:.86,j:1.5,f:'wcs',a:.3,b:.8,edgec:'#0f1c2a'});NO.poly(pn,{w:2,j:.8});NO.hatch({x:x0,y:74,w:98,h:236},80,6,{op:.3,w:.9,c:'#0a1420',clip:polyD(pn,true),a:.6})}
 NO.shape('text',{x:445,y:200,'text-anchor':'middle','font-size':84,'font-family':'Noto Serif CJK JP, serif','font-weight':700,fill:'#F4EEDF'},{op:.92,a:.4,b:.7}).textContent='寿';NO.shape('text',{x:653,y:200,'text-anchor':'middle','font-size':84,'font-family':'Noto Serif CJK JP, serif','font-weight':700,fill:'#F4EEDF'},{op:.92,a:.4,b:.7}).textContent='司';
 NO.ink([[522,170],[540,150],[560,170],[578,150]],{w:2.2,c:'#F4EEDF',passes:1});NO.ink([[522,200],[540,180],[560,200],[578,180]],{w:2.2,c:'#F4EEDF',passes:1});out.mid.push(NO);
 [[-60,200,1.15,'#BD3434','祭'],[190,120,.95,'#D6A83C','福'],[860,150,1.05,'#BD3434','福'],[1100,200,1.15,'#D6A83C','祭'],[1300,120,.95,'#BD3434','祭'],[-250,130,.9,'#D6A83C','福']].forEach(q=>{out.mid.push(lantern(gMid,q[0],q[1],q[2],q[3],true,q[4],360))});
 const CT=new Drawing(gCnt);const top=[[-420,CT0],[1500,CT0],[1560,CT0+210],[-480,CT0+210]],front=[[-480,CT0+210],[1560,CT0+210],[1560,CT0+800],[-480,CT0+800]];
 CT.fill(front,'#E9DFC9',{straight:true,a:0,b:.1});CT.wash(front,'#8A6238',{op:.62,j:6,f:'wc',a:.2,b:.7,edge:false});
 for(let x=-460;x<1560;x+=120)CT.ln(x,CT0+210,x,CT0+800,{w:1.4,op:.4,passes:1});woodGrainV(CT,-480,CT0+210,2040,600,'#3b2810',90,.3);
 CT.hatch({x:-480,y:CT0+210,w:2040,h:100},0,5,{op:.5,w:1.1,c:'#2a1a0a',clip:polyD(front,true),a:.5,seg:300});
 CT.fill(top,'#F1E6CF',{straight:true,a:0,b:.1});CT.wash(top,'#D9A869',{op:.6,j:6,f:'wc',a:.2,b:.7,edge:false});woodGrain(CT,-420,CT0+6,1900,200,'#6b4a2a',40,.28);
 CT.poly(top,{w:3,j:1.6});CT.ln(-480,CT0+210,1560,CT0+210,{w:4.2,c:'#2a1a0a'});CT.ln(-470,CT0+220,1550,CT0+220,{w:1.6,op:.6,passes:1});out.cnt.push(CT);return out}
function tray(parent,x,y,w){const D=new Drawing(parent,x,y,1);const p=[[-w/2,0],[w/2,0],[w/2+26,40],[-w/2-26,40]];D.fill(p,'#F1E6CF',{straight:true,a:0,b:.2});D.wash(p,'#B98A55',{op:.8,j:1.6,f:'wcs',a:.3,b:.8,edgec:'#4a3018'});D.poly(p,{w:2.6,j:.9});woodGrain(D,-w/2,4,w,32,'#4a3018',8,.4);D.fill([[-w/2-26,40],[w/2+26,40],[w/2+26,50],[-w/2-26,50]],'#5b3d22',{straight:true,a:.4,b:.7});D.poly([[-w/2-26,40],[w/2+26,40],[w/2+26,50],[-w/2-26,50]],{w:1.8});return D}
function receipt(parent,x,y,rot,price){const g=S('g',{transform:`translate(${x},${y}) rotate(${rot})`},parent);const D=new Drawing(g);const p=[[-110,-52],[110,-52],[110,52],[-110,52]];
 D.fill([[-104,-44],[118,-44],[118,60],[-104,60]],'#2a2a2c',{straight:true,op:.18,a:0,b:.3});D.fill(p,'#FBF8F0',{straight:true,a:0,b:.2});D.poly(p,{w:2.4,j:1});
 const zig=[];for(let i=0;i<=11;i++)zig.push([-110+i*20,52+(i%2?7:0)]);D.fill([[-110,52],...zig,[110,52]],'#FBF8F0',{a:0,b:.2,straight:true});D.ink(zig,{w:1.8,passes:1,straight:true});
 const lab=S('text',{x:0,y:-26,'text-anchor':'middle','font-family':'Orbitron','font-weight':700,'font-size':15,fill:'#6b6b70','letter-spacing':4},g);lab.textContent='CUENTA';
 D.ln(-90,-14,90,-14,{w:1,op:.4,passes:1});const gh=new Drawing(g);gh.wash([[-92,10],[92,6],[96,34],[-88,38]],'#FFD447',{op:.7,j:2,f:'wcs',edge:false,a:0,b:.6});
 const pr=S('text',{x:0,y:36,'text-anchor':'middle','font-family':'Poppins','font-weight':700,'font-size':40,fill:'#25252a'},g);pr.textContent=price;
 return{g,D,gh,pr,x,y,rot,set(p,hp,sc_){p=clamp(p);g.style.display=p<=0?'none':'';D.set(clamp(p*1.5));pr.style.opacity=clamp((p-.3)*3);gh.set(hp===undefined?p:hp);g.setAttribute('transform',`translate(${x},${y}) rotate(${rot}) scale(${sc_||1})`)}}}
function flag(parent,x,y,text,col){const g=S('g',{transform:`translate(${x},${y})`},parent);const inner=S('g',{},g);const D=new Drawing(inner);const p=[[-62,-24],[62,-24],[62,22],[-62,22]];
 D.fill([[-58,-18],[66,-18],[66,28],[-58,28]],'#2a2a2c',{straight:true,op:.2,a:0,b:.3});D.fill(p,'#FBF8F0',{straight:true,a:0,b:.3});D.wash([[-60,-22],[60,-22],[62,22],[-60,24]],col||'#FFD447',{op:.55,j:2,f:'wcs',edge:false,a:.3,b:.8});D.poly(p,{w:2.2,j:.9});D.fill([[-8,22],[8,22],[0,36]],'#FBF8F0',{straight:true,a:0,b:.3});D.ink([[-8,22],[0,36],[8,22]],{w:2,passes:1});
 const t=S('text',{x:0,y:9,'text-anchor':'middle','font-family':'Poppins','font-weight':700,'font-size':29,fill:'#25252a'},inner);t.textContent=text;
 return{g,set(p){p=clamp(p);g.style.display=p<=0?'none':'';D.set(clamp(p*1.5));t.style.opacity=clamp((p-.3)*3);const e=E.back(p);inner.setAttribute('transform',`translate(0 ${((1-e)*-40).toFixed(1)}) scale(${(.6+.4*e).toFixed(3)})`)}}}
function restaurantScene(id,t0,t1){const sc=mkScene(id,t0,t1);const svg=svgIn(sc);const [gFar,gMid,gCh,gCnt,gArm]=layersFor(sc,svg,[.35,.65,.85,1.2,.85]);const bg=restaurantBG(gFar,gMid,gCnt);
 const gP=S('g',{filter:'url(#boil)'},gCh);const fp=()=>S('g',{filter:'url(#boil)'},gArm);
 const aoki=makePuppet(gP,'aoki',540,CHY-48,.62,3,{frontParent:fp()});
 const haru=makePuppet(gP,'haru',250,CHY,CHS,1,{frontParent:fp()}),mika=makePuppet(gP,'mika',830,CHY,CHS,2,{frontParent:fp()});
 const trH=tray(gCnt,200,TRY,380),trM=tray(gCnt,884,TRY,380);
 const IT={nH:[[110,'#F0845A'],[260,'#C8454B']],bH:[340,'#8FB9D1'],nM:[[800,'#F0845A']],bM:[[910,'#8FB9D1'],[990,'#20D6D2']]};
 const nH=IT.nH.map(q=>nigiri(gCnt,q[0],TRY-14,1.25,q[1])),bH=bottle(gCnt,IT.bH[0],TRY+28,.8,IT.bH[1]);
 const nM=IT.nM.map(q=>nigiri(gCnt,q[0],TRY-14,1.25,q[1])),bM=IT.bM.map(q=>bottle(gCnt,q[0],TRY+28,.8,q[1]));
 const gR=S('g',{},gArm);const rc1=receipt(gR,170,1300,-4,'$25.000'),rc2=receipt(gR,900,1300,3,'$20.000');
 return{sc,svg,bg,haru,mika,aoki,trH,trM,nH,bH,nM,bM,rc1,rc2,gCnt,gCh,gArm,IT}}

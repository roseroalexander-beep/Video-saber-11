'use strict';
// ===== subtítulos =====
const CUES=[];(function(){const ids=Object.keys(TP);let cur=null;for(const id of ids){const p=TP[id];if(p.sub){cur={text:p.sub,s:p.s,e:p.e,gap:p.gap};CUES.push(cur)}else if(cur){cur.e=p.e;cur.gap=p.gap}}})();
const subEl=document.getElementById('subtxt');let _lastSub=-2;
function subs(t){let ci=-1;for(let i=0;i<CUES.length;i++){const c=CUES[i];const end=c.e+Math.min(c.gap,.28);if(t>=c.s-.04&&t<end){ci=i;break}}
 if(ci!==_lastSub){_lastSub=ci;subEl.textContent=ci<0?'':CUES[ci].text}
 if(ci>=0){const c=CUES[ci];subEl.style.opacity=Math.min(1,(t-(c.s-.04))/.12)}else subEl.style.opacity=0}
// ===== transición de papel =====
const wipeEl=document.getElementById('wipe');const wsvg=S('svg',{width:W,height:H,viewBox:`0 0 ${W} ${H}`},wipeEl);
(function(){const d=S('defs',null,wsvg);const pt=S('pattern',{id:'pp',patternUnits:'userSpaceOnUse',width:W,height:H},d);S('image',{href:'tex/paper.png',width:W,height:H},pt)})();
const wSh=S('path',{fill:'#1d1710',opacity:.28,filter:'url(#blur14)'},wsvg),wPap=S('path',{fill:'url(#pp)'},wsvg),wEdge1=S('path',{fill:'none',stroke:INK,'stroke-width':3,opacity:.7,'stroke-linejoin':'round'},wsvg),wEdge2=S('path',{fill:'none',stroke:INK,'stroke-width':2,opacity:.45},wsvg);
const WJ=[];{const r=R(99);for(let i=0;i<=32;i++)WJ.push((r()-.5)*2*26+(i%2?8:-8))}
function edgePts(x){const o=[];for(let i=0;i<=32;i++)o.push([x+WJ[i],i*H/32]);return o}
const WT=MID.slice(1,1);const WIPES=[MID[2],MID[3]];
// ===== cortina noren (portada -> restaurante) =====
const norenG=S('g',{},wsvg);norenG.style.display='none';const NP=[];{const nd=new Drawing(norenG);const pw=W/4+14;for(let i=0;i<4;i++){const x0=i*W/4-7;const g=S('g',{},norenG);const r=S('rect',{x:x0,y:-H-60,width:pw-10,height:H+60,fill:'#294C68',stroke:'#14202c','stroke-width':3,rx:4},g);
 for(let k=0;k<9;k++)S('line',{x1:x0+8+k*(pw/9),y1:-H-60,x2:x0+8+k*(pw/9),y2:0,stroke:'#1c3447','stroke-width':1.6,opacity:.55},g);
 const hem=S('rect',{x:x0,y:-26,width:pw-10,height:26,fill:'#F4EEDF',opacity:.92},g);
 const kj=S('text',{x:x0+(pw-10)/2,y:-120,'text-anchor':'middle','font-family':'Noto Serif CJK JP, serif','font-weight':700,'font-size':150,fill:'#F4EEDF',opacity:.9},g);kj.textContent=['寿','司','味','福'][i];NP.push(g)}}
function noren(t){const a=MID[1]-.7,b=MID[1]+.7;if(t<a||t>b){norenG.style.display='none';return false}const u=(t-a)/(b-a);norenG.style.display='';
 NP.forEach((g,i)=>{const st=i*.07;let y;if(u<.5)y=E.out3(clamp((u*2-st)/(1-st*2.2)))*(H+80);else y=(1-E.io2(clamp(((u-.5)*2-st)/(1-st*2.2))))*(H+80);const sw=Math.sin(t*9+i)*5*(1-Math.abs(u-.5)*1.4);g.setAttribute('transform',`translate(${sw.toFixed(1)},${y.toFixed(1)})`)});return true}
function wipe(t){let on=false;const nr=noren(t);for(const m of WIPES){const a=m-.5,b=m+.5;if(t>=a&&t<=b){const u=(t-a)/(b-a);let L,Rr;if(u<.5){const p=E.io2(u*2);L=-400;Rr=lerp(-120,W+160,p)}else{const p=E.io2((u-.5)*2);L=lerp(-120,W+160,p);Rr=W+400}
  const re=edgePts(Rr),le=edgePts(L);const d=polyD(le.concat(re.slice().reverse()),true);wPap.setAttribute('d',d);wSh.setAttribute('d',polyD(le.concat(re.slice().reverse()).map(p=>[p[0]+10,p[1]+8]),true));
  wEdge1.setAttribute('d',u<.5?polyD(re,false):polyD(le,false));wEdge2.setAttribute('d',u<.5?polyD(re.map(p=>[p[0]-10,p[1]]),false):polyD(le.map(p=>[p[0]+10,p[1]]),false));on=true;break}}
 wipeEl.style.display=(on||nr)?'block':'none'}
// ===== diente de papel (grano que "hierve") y marca =====
const toothEl=document.getElementById('tooth');const TOFF=[[0,0],[-9,6],[7,-11],[-4,13],[11,4],[-12,-5]];
function fx(t){toothEl.style.opacity=(t>MID[2]+1.2&&t<MID[3]-.8)?.3:1;const i=Math.floor(t*10);toothEl.style.backgroundImage=`url(tex/tooth${i%3}.png)`;const o=TOFF[i%TOFF.length];toothEl.style.transform=`translate(${o[0]}px,${o[1]}px)`;}

function seek(t){{const bt=document.getElementById('boilT');if(bt)bt.setAttribute('seed',String(1+Math.floor(t*8)%7))}for(const sc of SCENES){const vis=t>=sc.t0&&t<sc.t1;if(vis!==sc.vis){sc.root.style.display=vis?'':'none';sc.vis=vis}if(vis)sc.update(t)}
 subs(t);wipe(t);fx(t)}
window.seek=seek;

// La validación matemática vive en cada video (validar.js > validarVideo): se ejecuta antes de marcar READY.
function validarAntesDeRenderizar(){if(typeof validarVideo!=='function')throw new Error('Falta validar.js: el video debe definir validarVideo()');validarVideo()}
Promise.all([document.fonts.load('900 40px Orbitron'),document.fonts.load('700 40px Orbitron'),document.fonts.load('600 40px Poppins'),document.fonts.load('700 40px Poppins'),document.fonts.load('500 40px Inter'),document.fonts.load('40px KaTeX_Main'),document.fonts.load('italic 40px KaTeX_Math'),document.fonts.load('40px KaTeX_Size2'),document.fonts.load('700 40px KaTeX_Main')]).then(()=>document.fonts.ready).then(()=>{requestAnimationFrame(()=>{(window.__post||[]).forEach(f=>f());for(const sc of SCENES){sc.root.style.display='none'}validarAntesDeRenderizar();window.READY=true})});

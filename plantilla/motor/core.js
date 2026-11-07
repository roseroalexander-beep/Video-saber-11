'use strict';
const W=1080,H=1620,NS='http://www.w3.org/2000/svg';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
const E={lin:t=>t,out2:t=>1-(1-t)*(1-t),out3:t=>1-Math.pow(1-t,3),in2:t=>t*t,io2:t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,io3:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,
 back:t=>{const c1=1.9,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)},
 bell:t=>Math.sin(Math.PI*clamp(t))};
const prog=(t,t0,d,ease=E.out3)=>ease(clamp((t-t0)/Math.max(d,1e-6)));
const TP=window.TIMING.p; const at=(id,o=0)=>TP[id].s+o, fin=(id,o=0)=>TP[id].e+o;
function R(seed){let a=(seed*2654435761)>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const f1=n=>(Math.round(n*10)/10);
function S(tag,attrs,parent){const e=document.createElementNS(NS,tag);if(attrs)for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function Hh(tag,props,parent){const e=document.createElement(tag);if(props){for(const k in props){if(k==='style')Object.assign(e.style,props[k]);else if(k==='html')e.innerHTML=props[k];else if(k==='text')e.textContent=props[k];else if(k==='class')e.className=props[k];else e.setAttribute(k,props[k])}}if(parent)parent.appendChild(e);return e}
let _uid=0;const uid=p=>(p||'u')+(++_uid);
// KaTeX helper → HTML string
function K(tex){return katex.renderToString(tex,{throwOnError:false,displayMode:false,output:'html',strict:false})}
// ---- sonido: registro de eventos (para sincronizar efectos) ----
window.SFX=[];function sfx(type,t,v){window.SFX.push({type,t:+t.toFixed(3),v:v===undefined?1:v})}

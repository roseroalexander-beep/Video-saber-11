// ====================== ESCENA B: CONTEXTO (la historia en el restaurante) ======================
(function buildB(){const r=restaurantScene('ctx',MID[1],MID[2]);const {sc,bg,haru,mika,aoki,trH,trM,nH,bH,nM,bM,rc1,rc2,IT,gArm}=r;const s0=sc.t0;
 // --- carta mojada (en las manos del sensei) ---
 const mg=S('g',{},aoki.front);const mD=new Drawing(mg);const mp=[[-118,-92],[118,-96],[122,96],[-114,100]];
 mD.fill(mp,'#FBF8F0',{straight:true,a:0,b:.2});mD.wash(mp,'#8FB9D1',{op:.5,j:6,f:'wc',a:.3,b:.8,edge:false});mD.poly(mp,{w:3,j:1.2});
 for(let i=0;i<5;i++)mD.ln(-86,-52+i*30,60+(i%2)*26,-52+i*30+(i%2?3:-2),{w:3,c:'#294C68',op:.55,passes:1});
 const bl=[[-60,-10],[-10,-30],[50,-6],[34,40],[-30,52],[-70,28]];mD.wash(bl,'#294C68',{op:.55,j:5,f:'wc',a:0,b:.6,edge:false});
 const drips=[[-70,100],[-10,100],[60,98],[100,98]].map(q=>S('ellipse',{cx:q[0],cy:q[1],rx:6,ry:10,fill:'#8FB9D1',opacity:.8},mg));
 // --- palillos con sushi ---
 const chop=makeChopsticks(haru.armL.hd);const piece=nigiri(chop,0,160,.7,'#F0845A');piece.set(1);
 // --- efectos ---
 const gE=S('g',{},gArm);const mkM=(ch,x,y,size,col)=>makeMark(S('g',{transform:`translate(${x},${y})`},gE),ch,0,0,size,col);
 const mNote=mkM('♪',420,720,96,'#FF5FA2'),mQ1=mkM('?',130,740,120,'#FFD447'),mQ2=mkM('?',950,740,120,'#FFD447'),mQ3=mkM('?',690,700,100,'#FFD447'),mStar=mkM('✦',540,700,110,'#FFD447');
 const T={a:at('p2a'),b:at('p2b'),c:at('p2c'),d:at('p2d'),e:at('p2e'),f:at('p2f'),g:at('p2g'),h:at('p2h')};
 const Pz=POSE;const TBL={l:[140,290,8,'relax'],r:[140,290,-8,'relax']},ATB={l:[130,330,0,'relax'],r:[130,330,0,'relax']};const op=[190,-250,0,'open'];
 haru.keys=[{t:0,...TBL},{t:T.a+1.3,d:.6,...Pz.eat},{t:T.a+2.2,d:.5,...TBL},{t:T.b+.3,d:.5,e:'back',l:TBL.l,r:[150,-270,0,'open']},{t:T.b+1.9,d:.5,...TBL},
  {t:T.c+1.2,d:.5,e:'back',l:[120,-60,0,'fist'],r:TBL.r},{t:T.d+.9,d:.5,...TBL},{t:T.f+.5,d:.5,...Pz.think},{t:T.h-.3,d:.5,l:TBL.l,r:Pz.think.r}];
 mika.keys=[{t:0,...TBL},{t:T.a+1.2,d:.5,l:[110,-150,0,'open'],r:[110,-150,0,'open']},{t:T.a+2.4,d:.5,...TBL},{t:T.d+.25,d:.5,e:'back',l:TBL.l,r:[150,-280,0,'point']},{t:T.d+2.0,d:.5,...TBL},
  {t:T.f+.4,d:.5,l:[60,-40,-10,'fist'],r:[60,-40,10,'fist']},{t:T.g+1.6,d:.6,...TBL},{t:T.h-.2,d:.5,l:[60,10,10,'relax'],r:Pz.belly.r}];
 const ap=[[0,ATB],[T.a+.1,{l:[250,300,0,'open'],r:[250,300,0,'open']}],[T.c-.1,{l:[330,330,10,'open'],r:[250,300,0,'open']}],[T.c+1.3,{l:ATB.l,r:ATB.r}],[T.e-.1,{l:ATB.l,r:[330,330,-10,'open']}],[T.e+1.2,{l:ATB.l,r:ATB.r}],[T.f+.3,{l:[95,40,0,'pinch'],r:[95,40,0,'pinch']}],[T.g+.2,{l:[260,-120,0,'open'],r:[260,-120,0,'open']}],[T.h-.1,{l:[95,40,0,'pinch'],r:[95,40,0,'pinch']}]];
 aoki.keys=ap.map((q,i)=>({t:q[0],d:i?.5:0,e:'back',l:q[1].l,r:q[1].r}));
 const K=[[MID[1],80,-20,1.0],[18.2,-130,0,1.05],[23.2,-110,0,1.1],[25.0,120,0,1.1],[29.0,110,0,1.08],[31.4,0,0,1.02],[MID[2],0,-10,1.06]];
 const nHp=[ph('p2c',.38),ph('p2c',.58)],bHp=ph('p2c',.86),nMp=ph('p2e',.42),bMp=[ph('p2e',.72),ph('p2e',.92)];
 sc.on(t=>{const cam=camPath(t,K);sc.setCam(cam);
  const dr=clamp((t-s0)/1.4);bg.far.forEach(d=>d.set(E.io2(clamp(dr*1.3))));bg.mid.forEach((d,i)=>d.set(clamp((t-s0-.1-i*.05)/1.0)));bg.cnt.forEach(d=>d.set(E.io2(clamp((t-s0)/1.1))));
  trH.set(clamp((t-s0-.2)/.8));trM.set(clamp((t-s0-.3)/.8));
  const hp=clamp((t-s0-.1)/.7),mp_=clamp((t-s0-.2)/.7),ak=clamp((t-s0-.1)/.7);haru.draw(hp);mika.draw(mp_);aoki.draw(ak);haru.setOpacity(clamp(hp*3));mika.setOpacity(clamp(mp_*3));aoki.setOpacity(clamp(ak*3));
  const wet=t>T.f-.1&&t<T.g+1.3;
  haru.update(t,(t>T.f&&t<T.g)?'surprised':(t>T.h-.4?'think':'happy'),{gx:3,gy:3});mika.update(t,(t>T.h-.2||(t>T.f&&t<T.g))?'confused':'happy',{gx:-3,gy:3});aoki.update(t,t>T.f-.3?'happy':'calm',{gx:0,gy:3});
  mg.style.display=(t>T.f-.2&&t<T.g+1.3)?'':'none';const mpg=E.back(clamp((t-T.f+.2)/.5));mg.setAttribute('transform',`translate(0,${(70-10*Math.sin(t*3)).toFixed(1)}) scale(${(.9*mpg).toFixed(3)}) rotate(${(-3+2*Math.sin(t*2.2)).toFixed(2)})`);
  drips.forEach((d,i)=>{const u=((t*.9+i*.31)%1+1)%1;d.setAttribute('cy',(100+u*70).toFixed(1));d.setAttribute('opacity',(.8*(1-u)).toFixed(2))});
  const eatOn=t>T.a+.9&&t<T.a+2.3;chop.setAttribute('display',eatOn?'':'none');piece.g.style.display=(t<T.a+1.85)?'':'none';
  const p1=a=>clamp((t-a)/.5);
  pop(nH[0],IT.nH[0][0],TRY-14,1.25,p1(nHp[0]),50);pop(nH[1],IT.nH[1][0],TRY-14,1.25,p1(nHp[1]),50);pop(bH,IT.bH[0],TRY+28,.8,p1(bHp),60);
  pop(nM[0],IT.nM[0][0],TRY-14,1.25,p1(nMp),50);pop(bM[0],IT.bM[0][0],TRY+28,.8,p1(bMp[0]),60);pop(bM[1],IT.bM[1][0],TRY+28,.8,p1(bMp[1]),60);
  rc1.set(p1(T.d),clamp((t-T.d-.5)/.9),1+.06*E.bell(clamp((t-T.d)/.7)));rc2.set(p1(T.f),clamp((t-T.f-.4)/.9),1+.06*E.bell(clamp((t-T.f)/.7)));
  const sh=(x,y,s_)=>`translate(${x},${y}) scale(${s_})`;
  mNote.set(clamp((t-T.a-1.7)/1.4),8);
  mQ1.set(clamp((t-T.f-.5)/1.0),-10);mQ2.set(clamp((t-T.f-.8)/1.0),8);mQ3.set(clamp((t-T.h-.2)/1.2),-6);mStar.set(clamp((t-T.g-.6)/1.1),0);
 });
 sfx('paper',MID[1]+.05,1);sfx('pencil',MID[1]+.2,2.5);sfx('doorbell',MID[1]+.7,.8);sfx('whoosh',23.6,.7);[nHp[0],nHp[1],bHp,nMp,bMp[0],bMp[1]].forEach(x=>sfx('pop',x,1));sfx('clink',at('p2a')+.9,1);sfx('slice',at('p2a')+1.8,1);sfx('cheer',at('p2a')+2.3,.6);sfx('chime',at('p2d'),.8);sfx('chime',at('p2f'),.8);sfx('growl',at('p2f')+.35,.5);sfx('pop',at('p2f')+.6,1);sfx('chime',at('p2g')+.7,.9);sfx('rain',MID[1],6);
})();

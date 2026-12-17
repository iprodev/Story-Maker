/* ============ STYLE 1: Luxe minimal ============ */
function drawLuxe(ctx,d,P,prod,logo,v){
  const dark=v===1,tint=v===2;
  const ink=dark?C(P.h,.2,.95):c(P.deep);
  const muted=dark?C(P.h,.14,.72):C(P.h,clamp(P.s*.35,.06,.22),.40);
  const line=dark?C(40,.5,.66):c(P.mid,.85);
  E(ctx,'bg',q=>{const g=q.createLinearGradient(0,0,0,H);
    if(dark){g.addColorStop(0,c(P.dark));g.addColorStop(1,c(P.deep));}
    else if(tint){g.addColorStop(0,c(adj(P.soft,0,0,.03)));g.addColorStop(1,c(adj(P.soft,0,0,-.05)));}
    else{g.addColorStop(0,c(P.light));g.addColorStop(1,c(P.paper));}
    q.fillStyle=g;q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);
    if(dark)blob(q,W/2,640,820,P.mid,.35);else softLight(q,W/2,640,800,'rgba(255,255,255,.6)');});
  let top=262;
  if(logo){E(ctx,'brand',q=>drawLogo(q,logo,W/2,250,300,96,dark?'rgba(255,255,255,.94)':null));top=334;}
  else if(d.brand){const bw=tw(ctx,d.brand,'m',600,50);E(ctx,'brand',q=>T(q,d.brand,W/2,252,{fam:'m',w:600,size:50,color:ink}));
    E(ctx,'brandline',q=>{q.save();q.strokeStyle=line;q.lineWidth=2;q.beginPath();q.moveTo(W/2+bw/2+28,256);q.lineTo(W/2+bw/2+120,256);q.moveTo(W/2-bw/2-28,256);q.lineTo(W/2-bw/2-120,256);q.stroke();q.restore();});top=326;}
  const ti=layoutText(ctx,d.title,{fam:'m',w:600,max:118,min:66,maxW:900,lines:2,lh:1.08});
  const ta=layoutText(ctx,d.tagline,{fam:'v',w:300,max:38,min:30,maxW:840,lines:2,lh:1.55});
  const items=[];
  if(ti)items.push({h:ti.h,draw:y=>E(ctx,'title',q=>drawLines(q,ti,W/2,y,{color:ink,dy:-.04}),{lines:true})});
  if(ta)items.push({mt:12,h:ta.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,ta,W/2,y,{color:muted}))});
  if(d.price)items.push({mt:34,h:84,draw:y=>{
    const po={fam:'v',w:700,size:66,cs:30,color:ink,ccolor:muted,cdy:4};const pw=priceW(ctx,d,po);
    const ow=d.old?tw(ctx,d.old,'v',400,40)+34:0;const xr=W/2+(pw+ow)/2;
    E(ctx,'price',q=>drawPrice(q,d,xr,y+42,po),{dyn:true});if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,xr-pw-34,y+46,{w:400,size:40,color:muted,align:'right'}));}});
  if(d.cta)items.push({mt:38,h:96,draw:y=>E(ctx,'cta',q=>{const w=tw(q,d.cta,'v',700,34)+130;q.save();rr(q,W/2-w/2,y,w,96,48);
    if(dark){q.strokeStyle=line;q.lineWidth=2.5;q.stroke();}else{q.fillStyle=ink;q.fill();}q.restore();
    T(q,d.cta,W/2,y+48,{w:700,size:34,color:dark?C(40,.55,.78):c(P.light)});})});
  if(d.contact)items.push({mt:22,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,W/2,y+21,{w:500,size:30,color:muted}))});
  const sTop=BOTTOM-stackH(items);
  const archTop=top+18,pBottom=sTop-62;
  const archBottom=prod.cut?pBottom-44:sTop-58;
  const archH=Math.max(420,archBottom-archTop);const aw=clamp(archH*.86,520,800);const ax=W/2-aw/2;
  E(ctx,'archline',q=>{q.save();q.strokeStyle=line;q.lineWidth=2;archP(q,ax-24,archTop-24,aw+48,archH+24+(prod.cut?0:24),true);q.stroke();q.restore();});
  E(ctx,'diamond',q=>{q.save();q.fillStyle=line;q.translate(W/2,archTop-24);q.rotate(Math.PI/4);q.fillRect(-8,-8,16,16);q.restore();});
  E(ctx,'arch',q=>{const ag=q.createLinearGradient(0,archTop,0,archTop+archH);
    if(dark){ag.addColorStop(0,c(adj(P.mid,0,0,-.08)));ag.addColorStop(1,c(adj(P.dark,0,0,-.03)));}
    else if(tint){ag.addColorStop(0,c(P.light));ag.addColorStop(1,c(adj(P.paper,0,0,-.03)));}
    else{ag.addColorStop(0,c(P.soft));ag.addColorStop(1,c(adj(P.soft,0,0,-.06)));}
    archP(q,ax,archTop,aw,archH);q.fillStyle=ag;q.fill();});
  if(prod.cut){
    const[w,h]=fitIn(prod.w,prod.h,Math.min(900,aw*1.1),pBottom-archTop-40);
    E(ctx,'pshadow',q=>contactShadow(q,W/2,pBottom-6,w*.95,dark?.6:.34));
    E(ctx,'product',q=>drawCut(q,prod.img,W/2,pBottom,w,h,{sh:dark?'rgba(0,0,0,.5)':'rgba(40,28,18,.24)',sb:70,sy:34}));
  }else E(ctx,'product',q=>{q.save();archP(q,ax,archTop,aw,archH);q.clip();cover(q,prod.img,ax,archTop,aw,archH);
    const vg=q.createLinearGradient(0,archTop+archH*.6,0,archTop+archH);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.18)');q.fillStyle=vg;q.fillRect(ax,archTop,aw,archH);q.restore();});
  const b=badgeOf(d);
  if(b)E(ctx,'badge',q=>seal(q,ax+aw-8,archTop+aw*.36,94,b,{fill:dark?C(40,.5,.64):c(P.deep),ring:line,text:dark?c(P.deep):c(P.light),sh:'rgba(0,0,0,.18)'}));
  drawStack(items,sTop);
  noise(ctx,dark?.06:.045);
}

/* ============ STYLE 2: Aurora glass ============ */
function drawAurora(ctx,d,P,prod,logo,v){
  const light=v===2;
  E(ctx,'bg',q=>{q.fillStyle=light?C(P.h,.3,.955):C(P.h,clamp(P.s*.5,.2,.5),.06);q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);});
  const hh=((P.h%360)+360)%360,dir=(hh>=90&&hh<=290)?1:-1,sat=clamp(Math.max(P.s,.6),0,.9);
  const h1=[hh+dir*38,sat,.55],h2=[hh+dir*80,sat,.5];
  const cols=v===1?[P.vivid,P.comp,h1]:[P.vivid,h1,h2];const A=light?.5:.75;
  [[150,420,640,cols[0],A],[980,800,600,cols[1],A*.9],[260,1380,700,cols[2],A*.85],[940,1760,560,cols[0],A*.8]].forEach(([x,y,r,cl,a])=>E(ctx,'blob',q=>blob(q,x,y,r,cl,a),{dyn:true,anc:[x,y]}));
  if(!light)E(ctx,'grid',q=>{q.save();q.strokeStyle='rgba(255,255,255,.035)';q.lineWidth=1;q.beginPath();for(let x=60+Math.floor((VX0-60)/96)*96;x<VX1;x+=96){q.moveTo(x,0);q.lineTo(x,H);}for(let y=48;y<H;y+=96){q.moveTo(VX0,y);q.lineTo(VX1,y);}q.stroke();q.restore();});
  noise(ctx,light?.05:.07);
  const ink=light?c(P.deep):'#fff',sub=light?C(P.h,.2,.32):'rgba(255,255,255,.74)';
  const chipT=light?'rgba(255,255,255,.55)':'rgba(255,255,255,.09)',chipB=light?'rgba(255,255,255,.9)':'rgba(255,255,255,.35)';
  // top bar
  if(logo)E(ctx,'brand',q=>drawLogo(q,logo,W-70-120,256,220,80,'rgba(255,255,255,.94)'));
  else if(d.brand)E(ctx,'brand',q=>T(q,d.brand,W-72,256,{w:900,size:36,color:ink,align:'right'}));
  if(d.contact){setF(ctx,'v',500,28);const w=tw(ctx,d.contact,'v',500,28)+56;E(ctx,'contact',q=>{glass(q,72,226,w,60,30,chipT,chipB);T(q,d.contact,72+w/2,257,{w:500,size:28,color:ink});});}
  // card measurements
  const cx0=60,cw=960,pad=58,inner=cw-pad*2;
  const ti=layoutText(ctx,d.title,{fam:'v',w:900,max:84,min:52,maxW:inner,lines:2,lh:1.24});
  const ta=layoutText(ctx,d.tagline,{fam:'v',w:400,max:34,min:28,maxW:inner,lines:2,lh:1.6});
  const rowH=(d.price||d.cta)?(d.price&&d.old?150:104):0;
  const cardH=pad*2+(ti?ti.h:0)+(ta?(ti?16:0)+ta.h:0)+(rowH?40+rowH:0);
  const cardBottom=BOTTOM-10,cardTop=cardBottom-cardH;
  const regTop=330,regBot=cardTop-56;
  if(prod.cut){
    const[w,h]=fitIn(prod.w,prod.h,880,regBot-regTop);const cy=regBot-h/2;const R=Math.max(w,h)*.56;
    E(ctx,'halo',q=>blob(q,W/2,cy,R*1.35,P.vivid,light?.35:.55));
    E(ctx,'ring',q=>{q.save();q.lineWidth=2.5;const rg=q.createLinearGradient(W/2-R,cy-R,W/2+R,cy+R);rg.addColorStop(0,light?'rgba(255,255,255,.9)':'rgba(255,255,255,.35)');rg.addColorStop(1,'rgba(255,255,255,0)');q.strokeStyle=rg;q.beginPath();q.arc(W/2,cy,R,0,Math.PI*2);q.stroke();q.beginPath();q.arc(W/2,cy,R*1.18,0,Math.PI*2);q.globalAlpha=.5;q.stroke();q.restore();});
    E(ctx,'product',q=>drawCut(q,prod.img,W/2,regBot,w,h,{glow:c(P.vivid,light?.55:.9),gb:110,sh:light?'rgba(0,0,0,.22)':'rgba(0,0,0,.5)',sb:50,sy:28}));
  }else{
    const ph=regBot-regTop-10,pw=Math.min(760,ph*.82);const cy=regTop+ph/2+4;
    E(ctx,'product',q=>{q.save();q.translate(W/2,cy);q.rotate(-.04);
      q.save();q.shadowColor=c(P.vivid,.75);q.shadowBlur=(120)*RS;rr(q,-pw/2,-ph/2,pw,ph,54);q.fillStyle=c(P.vivid);q.fill();q.restore();
      q.save();rr(q,-pw/2,-ph/2,pw,ph,54);q.clip();cover(q,prod.img,-pw/2,-ph/2,pw,ph);q.restore();
      rr(q,-pw/2+1.5,-ph/2+1.5,pw-3,ph-3,53);q.strokeStyle='rgba(255,255,255,.45)';q.lineWidth=3;q.stroke();q.restore();});
  }
  E(ctx,'card',q=>glass(q,cx0,cardTop,cw,cardH,56,light?'rgba(255,255,255,.42)':'rgba(255,255,255,.075)',light?'rgba(255,255,255,.95)':'rgba(255,255,255,.4)'));
  let y=cardTop+pad;const xr=cx0+cw-pad;
  if(ti){const y0=y;E(ctx,'title',q=>drawLines(q,ti,xr,y0,{align:'right',color:ink,dy:-.03}),{lines:true});y+=ti.h;}
  if(ta){y+=ti?16:0;const y0=y;E(ctx,'tagline',q=>drawLines(q,ta,xr,y0,{align:'right',color:sub}),{lines:true});}
  if(rowH){const rowBot=cardBottom-pad;
    const ctaW=d.cta?tw(ctx,d.cta,'v',900,32)+92:0;
    if(d.price){const po={fam:'v',w:900,size:66,cs:30,color:light?c(P.deep):C(P.h,.9,.86),ccolor:sub,cdy:4};
      E(ctx,'price',q=>drawPrice(q,d,xr,rowBot-48,po),{dyn:true});if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,xr,rowBot-118,{w:400,size:32,color:sub,align:'right'}));}
    if(d.cta){const bw=d.price?ctaW:inner,bx=d.price?cx0+pad:cx0+pad,by=rowBot-96;
      E(ctx,'cta',q=>{q.save();rr(q,bx,by,bw,96,48);const gg=q.createLinearGradient(bx,0,bx+bw,0);gg.addColorStop(0,c(h1));gg.addColorStop(1,c(P.vivid));q.fillStyle=gg;q.shadowColor=c(P.vivid,.6);q.shadowBlur=(40)*RS;q.shadowOffsetY=(10)*RS;q.fill();q.restore();
        T(q,d.cta,bx+bw/2,by+48,{w:900,size:32,color:lum(P.vivid)>.5?c(P.deep):'#fff'});});}}
  const b=badgeOf(d);
  if(b){const bx=cx0+pad+62,by=cardTop-36;E(ctx,'badge',q=>{q.save();q.beginPath();q.arc(bx,by,84,0,Math.PI*2);const gg=q.createLinearGradient(bx-84,by-84,bx+84,by+84);gg.addColorStop(0,c(h1));gg.addColorStop(1,c(P.vivid));q.fillStyle=gg;q.shadowColor=c(P.vivid,.7);q.shadowBlur=(50)*RS;q.fill();q.restore();
    q.save();q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=2;q.beginPath();q.arc(bx,by,84,0,Math.PI*2);q.stroke();q.restore();
    sealText(q,bx,by,84,b,{text:lum(P.vivid)>.5?c(P.deep):'#fff'});});}
}

/* ============ STYLE 3: Editorial ============ */
function drawEditorial(ctx,d,P,prod,logo,v){
  const night=v===1,pastel=v===2;
  const paper=night?C(P.h,.08,.07):c(P.paper);
  const blockC=night?P.vivid:pastel?P.soft:P.dark;
  const onBlock=night?(lum(P.vivid)>.45?c(P.deep):'#fff'):pastel?c(P.deep):c(P.paper);
  const ink=night?C(P.h,.12,.95):c(P.deep);
  const muted=night?C(P.h,.08,.66):C(P.h,clamp(P.s*.3,.05,.2),.38);
  const stampC=night?[P.h,.15,.95]:P.vivid;
  E(ctx,'bg',q=>{q.fillStyle=paper;q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);});
  const L=70,R=1010;
  // bottom section measure
  const b=badgeOf(d);
  const ruleY=BOTTOM-68,footY=BOTTOM-20;
  let pz=null;
  if(d.price){const room=b?R-(L+262):R-L;const extra=(d.priceNum&&d.currency?tw(ctx,d.currency,'v',700,32)+26:0)+(d.old?tw(ctx,d.old,'v',400,32)+26:0);
    let z=116;while(z>64&&tw(ctx,d.price,'l',400,z)*1+z*.18+extra>room)z-=2;pz={size:z};}
  const ta=layoutText(ctx,d.tagline,{fam:'m',w:600,max:50,min:38,maxW:b?600:900,lines:3,lh:1.22});
  const bh=(ta?ta.h:0)+(ta&&pz?26:0)+(pz?pz.size*1.02:0);
  const bTop=(bh||d.contact||d.cta)?ruleY-46-bh:BOTTOM-20;
  // headline
  const head=layoutText(ctx,d.title,{fam:'l',w:400,max:220,min:84,maxW:940,lines:d.title.length>34?3:2,lh:1.02});
  const mast=!!(logo||d.brand||(d.label&&d.discount));const hTop=mast?312:290;const hBot=hTop+(head?head.h:0);
  let blockBottom,draw;
  if(prod.cut){
    const regTop=head?(head.lines.length>2?hBot+6:hBot-head.size*.16):hTop,regBot=bTop-52;
    const[w,h]=fitIn(prod.w,prod.h,940,regBot-regTop);
    blockBottom=Math.max(hBot+60,regBot-h*.3);
    draw=()=>{E(ctx,'pshadow',q=>contactShadow(q,W/2,regBot-4,w*.9,night?.5:.3));E(ctx,'product',q=>drawCut(q,prod.img,W/2,regBot,w,h,{sh:night?'rgba(0,0,0,.55)':'rgba(0,0,0,.28)',sb:56,sy:30}));};
  }else{
    const fy=hBot+36,fh=bTop-52-fy,fw=Math.min(820,fh*.9),fx=W/2-fw/2;
    blockBottom=fy+fh*.55;
    draw=()=>{E(ctx,'frame',q=>{q.save();q.strokeStyle=c(stampC);q.lineWidth=3;q.strokeRect(fx+22,fy+22,fw,fh);q.restore();});
      E(ctx,'product',q=>{q.save();q.shadowColor='rgba(0,0,0,.3)';q.shadowBlur=(50)*RS;q.shadowOffsetY=(24)*RS;q.fillStyle='#000';q.fillRect(fx,fy,fw,fh);q.restore();
        q.save();q.beginPath();q.rect(fx,fy,fw,fh);q.clip();cover(q,prod.img,fx,fy,fw,fh);q.restore();});};
  }
  E(ctx,'block',q=>{q.fillStyle=c(blockC);q.fillRect(VX0,0,VX1-VX0,blockBottom);});
  noise(ctx,.05);
  // masthead
  if(mast){
    if(logo)E(ctx,'brand',q=>drawLogo(q,logo,R-90,246,180,64,night||pastel?null:'rgba(255,255,255,.94)'));
    else if(d.brand)E(ctx,'brand',q=>T(q,d.brand,R,248,{w:900,size:32,color:onBlock,align:'right'}));
    if(d.label&&d.discount)E(ctx,'label',q=>T(q,d.label,L,248,{w:500,size:28,color:onBlock,align:'left',alpha:.85}));
    E(ctx,'rule',q=>{q.save();q.strokeStyle=onBlock;q.globalAlpha=.35;q.lineWidth=2;q.beginPath();q.moveTo(L,290);q.lineTo(R,290);q.stroke();q.restore();});}
  if(head)E(ctx,'title',q=>drawLines(q,head,R,hTop,{align:'right',color:onBlock,dy:.06}),{lines:true});
  draw();
  // bottom
  let y=bTop;
  if(ta){const y0=y;E(ctx,'tagline',q=>drawLines(q,ta,R,y0,{align:'right',color:ink}),{lines:true});y+=ta.h+(pz?26:0);}
  if(pz){const y0=y;let pw=0;E(ctx,'price',q=>{pw=T(q,priceTxt(d),R,y0+pz.size*.5,{fam:'l',w:400,size:pz.size,color:ink,align:'right',dy:.06});},{dyn:true});
    let xx=R-pw-pz.size*.18;if(d.priceNum&&d.currency){let cw=0;const x0=xx;E(ctx,'currency',q=>{cw=T(q,d.currency,x0,y0+pz.size*.56,{w:700,size:32,color:muted,align:'right'});});xx-=cw+26;}
    if(d.old){const x0=xx;E(ctx,'oldprice',q=>struck(q,d.old,x0,y0+pz.size*.56,{w:400,size:32,color:muted,align:'right'}));}}
  if(b){const sx=L+120,sy=bTop+bh/2;E(ctx,'badge',q=>{q.save();q.translate(sx,sy);q.rotate(-.2);
    q.beginPath();q.arc(0,0,112,0,Math.PI*2);q.fillStyle=c(stampC);q.fill();
    q.setLineDash([6,8]);q.strokeStyle=night?c(P.deep,.5):'rgba(255,255,255,.75)';q.lineWidth=2;q.beginPath();q.arc(0,0,96,0,Math.PI*2);q.stroke();q.setLineDash([]);
    sealText(q,0,0,100,b,{text:lum(night?[P.h,.15,.95]:P.vivid)>.5?c(P.deep):'#fff'});q.restore();});}
  if(d.contact||d.cta)E(ctx,'rule2',q=>{q.save();q.strokeStyle=ink;q.globalAlpha=.25;q.lineWidth=2;q.beginPath();q.moveTo(L,ruleY);q.lineTo(R,ruleY);q.stroke();q.restore();});
  if(d.contact)E(ctx,'contact',q=>T(q,d.contact,R,footY,{w:700,size:30,color:ink,align:'right'}));
  if(d.cta)E(ctx,'cta',q=>{T(q,d.cta,L+62,footY,{w:700,size:30,color:ink,align:'left'});arrow(q,L,footY,44,ink,3);});
}

/* ============ STYLE 4: Bold pop ============ */
function drawPop(ctx,d,P,prod,logo,v){
  const bgT=P.vivid,bl=lum(bgT),onBg=bl>.45?c(P.deep):'#fff',deep=C(P.h,clamp(P.s*.8,.3,.8),.13);
  E(ctx,'bg',q=>{q.fillStyle=c(bgT);q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);});
  const patC=bl>.45?'rgba(0,0,0,':'rgba(255,255,255,';
  // measure
  const head=layoutText(ctx,d.title,{fam:'l',w:400,max:176,min:96,maxW:960,lines:2,lh:1.04});
  const ta=layoutText(ctx,d.tagline,{fam:'v',w:700,max:40,min:30,maxW:940,lines:1,lh:1.4});
  const hTop=(logo||d.brand||d.contact)?318:280;
  let regTop=hTop+(head?head.h:0)+(ta?ta.h+8:0)+30;
  const ctaH=d.cta?100:0;const tagH=d.price?150:0;const oldH=d.price&&d.old?58:0;
  let botTop=BOTTOM-ctaH-(d.cta&&d.price?30:0)-tagH-oldH;
  const regBot=botTop-(d.old?40:30);const pcy=(regTop+regBot)/2;
  // pattern (in a video it turns or slides by whole steps, so the last frame is the design)
  E(ctx,'pattern',q=>{q.save();const sc=AV.scroll;
    if(v===0){const n=36,o=sc*2*Math.PI*2/n;for(let i=0;i<n;i+=2){const a0=i/n*Math.PI*2+o,a1=(i+1)/n*Math.PI*2+o;q.beginPath();q.moveTo(W/2,pcy);q.arc(W/2,pcy,2000,a0,a1);q.closePath();q.fillStyle=patC+'.09)';q.fill();}}
    else if(v===1){for(let y=0;y<H+40;y+=38)for(let x=(y/38%2)*19+Math.floor(VX0/38)*38-(sc?38:0)+(sc%1)*38;x<VX1+40;x+=38){const r=2+9*Math.pow(y/H,1.3);q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fillStyle=patC+'.16)';q.fill();}}
    else{q.translate(W/2,H/2);q.rotate(-.6);q.fillStyle=patC+'.1)';for(let x=-1600-(sc?120:0)+(sc%1)*120;x<1600;x+=120)q.fillRect(x,-1600,56,3200);}
    q.restore();},{dyn:true});
  E(ctx,'light',q=>softLight(q,W/2,pcy,760,'rgba(255,255,255,.22)'));
  noise(ctx,.06);
  // top row
  if(logo)E(ctx,'brand',q=>drawLogo(q,logo,W-70-110,250,200,72,'#fff'));
  else if(d.brand){const w=tw(ctx,d.brand,'v',900,30)+60;E(ctx,'brand',q=>{q.save();rr(q,W-70-w,220,w,62,31);q.fillStyle='#fff';q.fill();q.restore();T(q,d.brand,W-70-w/2,251,{w:900,size:30,color:deep});});}
  if(d.contact)E(ctx,'contact',q=>T(q,d.contact,72,251,{w:900,size:30,color:onBg,align:'left'}));
  // headline
  const hsh={c:deep,x:-8,y:10};
  if(head)E(ctx,'title',q=>drawLines(q,head,W/2,hTop,{color:onBg,dy:.06,sh:hsh}),{lines:true});
  if(ta)E(ctx,'tagline',q=>T(q,ta.lines[0],W/2,hTop+(head?head.h:0)+8+ta.h/2,{w:700,size:ta.size,color:onBg}));
  // product
  let pr=null;
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,800,regBot-regTop-70);
    E(ctx,'product',q=>{q.save();q.translate(W/2,pcy);q.rotate(-.07);q.shadowColor='rgba(0,0,0,.28)';q.shadowOffsetX=(-14)*RS;q.shadowOffsetY=(20)*RS;stickerDraw(q,prod.img,0,0,w,h,16,'#fff');q.restore();});
    pr={x:W/2-w/2,y:pcy-h/2,w,h};}
  else{const fh=regBot-regTop-20,fw=Math.min(780,fh*.86);E(ctx,'product',q=>{q.save();q.translate(W/2,pcy);q.rotate(-.06);
    q.shadowColor='rgba(0,0,0,.3)';q.shadowOffsetX=(-14)*RS;q.shadowOffsetY=(22)*RS;q.fillStyle='#fff';q.fillRect(-fw/2-22,-fh/2-22,fw+44,fh+44);q.shadowColor='transparent';
    q.save();q.beginPath();q.rect(-fw/2,-fh/2,fw,fh);q.clip();cover(q,prod.img,-fw/2,-fh/2,fw,fh);q.restore();q.restore();});pr={x:W/2-fw/2,y:pcy-fh/2,w:fw,h:fh};}
  // badge
  const b=badgeOf(d);
  if(b){const yel=(P.h>35&&P.h<80)||(P.h>160&&P.h<200&&bl>.4);const bc=yel?'#fff':C(52,1,.6),btx=yel?c(P.deep):deep;
    const bx=Math.min(W-170,pr.x+pr.w+10),by=Math.max(regTop+120,pr.y+90);
    E(ctx,'badge',q=>{q.save();q.translate(bx,by);q.rotate(.2);starP(q,0,0,150,16,.84);q.fillStyle=bc;q.shadowColor='rgba(0,0,0,.22)';q.shadowOffsetX=(-8)*RS;q.shadowOffsetY=(12)*RS;q.fill();q.shadowColor='transparent';
    sealText(q,0,0,118,b,{fam:b.small?'l':'v',fw:b.small?400:900,text:btx});q.restore();});}
  // price tag
  let y=botTop;
  if(d.price){if(d.old){const y0=y;E(ctx,'oldprice',q=>struck(q,d.old,W/2,y0+24,{w:700,size:42,color:onBg,alpha:.9}));y+=oldH;}
    const po={fam:'l',w:400,size:92,cs:34,cw:900,color:'#fff',cdy:6};const pw=priceW(ctx,d,po);const w=pw+110;const y0=y;
    E(ctx,'price',q=>{q.save();q.translate(W/2,y0+tagH/2);q.rotate(-.025);rr(q,-w/2,-tagH/2+10,w,tagH-20,34);q.fillStyle=deep;q.shadowColor='rgba(0,0,0,.25)';q.shadowOffsetX=(-6)*RS;q.shadowOffsetY=(10)*RS;q.fill();q.shadowColor='transparent';
    drawPrice(q,d,pw/2,4,po);q.restore();},{dyn:true});y+=tagH+30;}
  if(d.cta){const w=Math.max(420,tw(ctx,d.cta,'v',900,36)+120);const y0=y;E(ctx,'cta',q=>{q.save();rr(q,W/2-w/2,y0,w,100,50);q.fillStyle='#fff';q.shadowColor='rgba(0,0,0,.18)';q.shadowOffsetY=(10)*RS;q.shadowBlur=(20)*RS;q.fill();q.restore();
    T(q,d.cta,W/2,y0+50,{w:900,size:36,color:deep});});}
}

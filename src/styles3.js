/* ============ the second set of designs: occasions, trades and new looks ============ */

// a line over the title (the occasion: شب یلدا، نوروز…), as part of the text stack
function topLine(ctx,inf,s,o){const z=o.size||46,h=Math.round(z*1.32),fam=o.fam||'l',fw=o.w||400;
  inf.items.unshift({h,draw:y=>E(ctx,'top',q=>{const x=o.x??W/2,al=o.align||'center';
    if(o.pill){const w=tw(q,s,fam,fw,z)+z*1.4,x0=al==='right'?x-w:al==='left'?x:x-w/2;q.save();rr(q,x0,y,w,h,h/2);q.fillStyle=o.pill;q.fill();q.restore();T(q,s,x0+w/2,y+h/2,{fam,w:fw,size:z,color:o.color});}
    else T(q,s,x,y+h/2,{fam,w:fw,size:z,color:o.color,align:al,sh:o.sh});})});
  if(inf.items[1])inf.items[1].mt=Math.max(inf.items[1].mt||0,o.mt??10);inf.h=stackH(inf.items);return inf;}
// where a cut-out product is really drawn (the editor can move and scale it), for things drawn from its shape
function cutBox(prod,b,valign){const[w,h]=fitIn(prod.w,prod.h,b.w,b.h),cx=b.x+b.w/2,bottom=valign==='center'?b.y+b.h/2+h/2:b.y+b.h;
  return{cx:cx+PX.dx,bottom:bottom+PX.dy,w:w*PX.s,h:h*PX.s,x:cx+PX.dx-w*PX.s/2,y:bottom+PX.dy-h*PX.s};}
function silhouette(img,w,h,col){const cv=mk(w*RS,h*RS),x=g2d(cv);x.drawImage(img,0,0,cv.width,cv.height);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,cv.width,cv.height);return cv;}
function crescent(q,x,y,r,col,k=.8){q.save();q.beginPath();q.rect(x-r*2,y-r*2,r*4,r*4);q.moveTo(x+r*.42+r*k,y-r*.26);q.arc(x+r*.42,y-r*.26,r*k,0,Math.PI*2);q.clip('evenodd');
  q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fillStyle=col;q.fill();q.restore();}
function seed(q,x,y,s,rot,col){q.save();q.translate(x,y);q.rotate(rot);q.beginPath();q.moveTo(0,-s);q.bezierCurveTo(s*.78,-s*.55,s*.7,s*.72,0,s);q.bezierCurveTo(-s*.7,s*.72,-s*.78,-s*.55,0,-s);q.fillStyle=col;q.fill();q.restore();}
const sheenH=(q,y0,y1,col,dk,lt)=>lin(q,0,y0,0,y1,[[0,dk],[.42,col],[.55,lt],[.7,col],[1,dk]]);
const sheenV=(q,x0,x1,col,dk,lt)=>lin(q,x0,0,x1,0,[[0,dk],[.42,col],[.55,lt],[.7,col],[1,dk]]);
function flower(q,x,y,r,rot,p1,p2){q.save();q.translate(x,y);q.rotate(rot);for(let k=0;k<5;k++){q.rotate(Math.PI*2/5);q.beginPath();q.ellipse(0,-r*.6,r*.44,r*.62,0,0,Math.PI*2);q.fillStyle=p1;q.fill();}
  q.beginPath();q.arc(0,0,r*.26,0,Math.PI*2);q.fillStyle=p2;q.fill();q.restore();}
function wob(R,a){return(R()-.5)*2*a;}
// a hand-drawn line: a few wobbles along the way
function handLine(q,pts,R,a){q.beginPath();q.moveTo(pts[0][0]+wob(R,a),pts[0][1]+wob(R,a));for(let i=1;i<pts.length;i++){const p=pts[i-1],n=pts[i];
  q.quadraticCurveTo((p[0]+n[0])/2+wob(R,a*2),(p[1]+n[1])/2+wob(R,a*2),n[0]+wob(R,a),n[1]+wob(R,a));}}
function handRect(q,x,y,w,h,R,a){handLine(q,[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y+a*.5]],R,a);}
// the text stack, its top, and the room left for the product above it
function regionOf(inf,any,gap=64){const sTop=BOTTOM-inf.h,regTop=any?330:280,regBot=Math.max(regTop+260,sTop-gap);return{sTop,regTop,regBot,cy:(regTop+regBot)/2,rh:regBot-regTop};}

/* ============ 21: شب یلدا ============ */
function melon(q,x,y,r,rot){q.save();q.translate(x,y);q.rotate(rot);
  const half=k=>{q.beginPath();q.moveTo(r*k,0);q.arc(0,0,r*k,0,Math.PI,false);q.closePath();};
  half(1);q.fillStyle='#2f6b2a';q.fill();half(.93);q.fillStyle='#7fb84e';q.fill();half(.87);q.fillStyle='#f4ead2';q.fill();
  half(.82);q.fillStyle=lin(q,0,0,0,r*.82,[[0,'#ff5a6a'],[1,'#d9213a']]);q.fill();
  q.fillStyle='#1d0d0d';for(let i=0;i<7;i++){const a=.35+i*(Math.PI-.7)/6,rr0=r*(i%2?.5:.62);seed(q,Math.cos(a)*rr0,Math.sin(a)*rr0,r*.055,a+Math.PI/2,'#1d0d0d');}
  q.restore();}
function pomegranate(q,x,y,r){const g=q.createRadialGradient(x-r*.38,y-r*.38,r*.08,x,y,r);g.addColorStop(0,'#ff8a8a');g.addColorStop(.45,'#cf2236');g.addColorStop(1,'#64091a');
  q.beginPath();q.moveTo(x-r*.26,y-r*.8);for(let i=0;i<5;i++){const px=x-r*.26+i*r*.13;q.lineTo(px,y-r*1.08);q.lineTo(px+r*.065,y-r*.9);}q.lineTo(x+r*.26,y-r*.8);q.closePath();q.fillStyle='#7d1424';q.fill();
  q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fillStyle=g;q.fill();
  q.save();q.globalAlpha=.32;q.beginPath();q.ellipse(x-r*.36,y-r*.42,r*.22,r*.12,-.6,0,Math.PI*2);q.fillStyle='#fff';q.fill();q.restore();}
function drawYalda(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#4b0e1d',b1:'#14040a',d0:'#a1243a',d1:'#3c0714',gold:'#e8c07a',ink:'#fcf1e4',sub:'rgba(252,241,228,.74)',seed:'rgba(255,110,125,.12)',dark:true}
    :v===1?{b0:'#f8efe1',b1:'#ecd8bd',d0:'#c3283d',d1:'#6c0e1c',gold:'#a8772c',ink:'#3d0b13',sub:'#7b4b42',seed:'rgba(170,20,45,.09)',dark:false}
    :{b0:c(adj(P.dark,0,0,.03)),b1:c(P.deep),d0:c(adj(P.vivid,0,0,-.04)),d1:c(adj(P.dark,0,0,-.04)),gold:'#e8c07a',ink:'#fff',sub:'rgba(255,255,255,.74)',seed:c(P.vivid,.13),dark:true};
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]])));
  E(ctx,'seeds',q=>{const R=rng(31);for(let i=0;i<48;i++)seed(q,VX0+R()*(VX1-VX0),VY0+R()*(VY1-VY0),9+R()*8,R()*6.3,pal.seed);});
  noise(ctx,.05);
  const inf=info(ctx,d,{title:{w:900,max:86,min:54,color:pal.ink},tag:{size:34,color:pal.sub},price:{size:72,color:pal.ink,ccolor:pal.sub},
    cta:pal.dark?{fill:pal.gold,color:'#2a0710',fw:900}:{fill:pal.d0,color:'#fff',fw:900},contact:{color:pal.sub}});
  topLine(ctx,inf,'شب یلدا',{size:60,color:pal.dark?pal.gold:pal.d0});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:pal.dark?'rgba(255,255,255,.94)':null});
  const g=regionOf(inf,any,70),R=clamp(g.rh/2*.86,180,380),cx=W/2,cy=g.cy;
  E(ctx,'stars',q=>{const Rn=rng(9);for(let i=0;i<16;i++){const x=VX0+70+Rn()*(VX1-VX0-140),y=g.regTop+Rn()*(g.rh*.55),s=5+Rn()*9;if(Math.hypot(x-cx,y-cy)<R+50)continue;sparkle(q,x,y,s,pal.dark?'rgba(255,236,200,.9)':'rgba(168,119,44,.7)');}});
  const mx=cx-R*.98,my=cy-R*.9;
  E(ctx,'moon',q=>{softLight(q,mx,my,170,pal.dark?'rgba(255,220,160,.22)':'rgba(255,255,255,.5)');crescent(q,mx,my,62,pal.gold,.78);},{anc:[mx,my]});
  E(ctx,'disc',q=>{const gr=q.createRadialGradient(cx,cy-R*.3,R*.1,cx,cy,R);gr.addColorStop(0,pal.d0);gr.addColorStop(1,pal.d1);q.beginPath();q.arc(cx,cy,R,0,Math.PI*2);q.fillStyle=gr;q.fill();},{anc:[cx,cy]});
  E(ctx,'ring',q=>{q.save();q.strokeStyle=pal.gold;q.lineWidth=3;q.beginPath();q.arc(cx,cy,R+16,0,Math.PI*2);q.stroke();q.fillStyle=pal.gold;
    for(let a=0;a<360;a+=4){const t=a*Math.PI/180;q.beginPath();q.arc(cx+Math.cos(t)*(R+38),cy+Math.sin(t)*(R+38),a%20?2.2:4.2,0,Math.PI*2);q.fill();}q.restore();},{anc:[cx,cy]});
  E(ctx,'fruit',q=>pomegranate(q,cx-R*.7,cy+R*.62,R*.25),{anc:[cx-R*.7,cy+R*.62]});
  E(ctx,'fruit',q=>melon(q,cx+R*.58,cy+R*.6,R*.36,-.18),{anc:[cx+R*.58,cy+R*.7]});
  if(prod.cut)prodBox(ctx,prod,{x:cx-R*.68,y:cy-R*.92,w:R*1.36,h:R*1.56},{sh:'rgba(0,0,0,.4)',sb:50,sy:24,ca:.35});
  else prodBox(ctx,prod,{x:cx-R*.8,y:cy-R*.8,w:R*1.6,h:R*1.6},{shape:'circle',border:pal.gold,bw:8});
  const b=badgeOf(d);if(b){const a=-Math.PI*.22;seal(ctx,cx+Math.cos(a)*(R+12),cy+Math.sin(a)*(R+12),84,b,{fill:pal.gold,text:'#2a0710',sh:'rgba(0,0,0,.3)'});}
  drawStack(inf.items,g.sTop);
}

/* ============ 22: نوروز ============ */
function blossomBranch(q,x0,y0,x1,y1,bend,col,p1,p2,sd){const R=rng(sd),mx=(x0+x1)/2,my=(y0+y1)/2+bend;q.save();q.strokeStyle=col;q.lineCap='round';
  q.lineWidth=9;q.beginPath();q.moveTo(x0,y0);q.quadraticCurveTo(mx,my,x1,y1);q.stroke();
  for(let i=1;i<=7;i++){const t=i/7.6,px=(1-t)*(1-t)*x0+2*(1-t)*t*mx+t*t*x1,py=(1-t)*(1-t)*y0+2*(1-t)*t*my+t*t*y1,a=(i%2?-1:1)*(1.2+R()*.6)+Math.atan2(y1-y0,x1-x0),l=24+R()*30;
    const tx=px+Math.cos(a)*l,ty=py+Math.sin(a)*l;q.lineWidth=4;q.beginPath();q.moveTo(px,py);q.lineTo(tx,ty);q.stroke();
    flower(q,tx,ty,15+R()*9,R()*6,p1,p2);if(R()<.7)flower(q,px+wob(R,18),py+wob(R,18),9+R()*6,R()*6,p1,p2);}
  flower(q,x1,y1,13,1,p1,p2);q.restore();}
function sabzeh(q,x,base,s,g1,g2,rib){const R=rng(17),bw=200*s,bh=62*s,top=base-bh;
  for(let i=0;i<80;i++){const t=R(),bx=x-bw*.38+t*bw*.76,len=(150+R()*120)*s*(1-Math.abs(t-.5)*.6),lean=(t-.5)*90*s+wob(R,22*s);
    q.strokeStyle=i%3?g1:g2;q.lineWidth=(3+R()*2.5)*s;q.lineCap='round';q.beginPath();q.moveTo(bx,top+4*s);q.quadraticCurveTo(bx+lean*.3,top-len*.6,bx+lean,top-len);q.stroke();}
  q.beginPath();q.ellipse(x,top,bw/2,bh,0,0,Math.PI);q.closePath();q.fillStyle=lin(q,x-bw/2,0,x+bw/2,0,[[0,'#d9e4ef'],[.5,'#ffffff'],[1,'#c9d6e3']]);q.fill();
  q.strokeStyle='#4f7fb4';q.lineWidth=3*s;q.beginPath();q.ellipse(x,top+bh*.18,bw*.42,bh*.5,0,.15,Math.PI-.15);q.stroke();
  q.fillStyle=rib;q.fillRect(x-bw*.4,top-36*s,bw*.8,20*s);q.beginPath();q.ellipse(x-16*s,top-26*s,20*s,12*s,-.5,0,Math.PI*2);q.ellipse(x+16*s,top-26*s,20*s,12*s,.5,0,Math.PI*2);q.fill();}
function egg(q,x,y,s,col,dec){q.save();q.beginPath();q.ellipse(x,y,36*s,48*s,0,0,Math.PI*2);q.fillStyle=col;q.fill();q.clip();q.strokeStyle=dec;q.lineWidth=5*s;
  q.beginPath();for(let k=-3;k<=3;k++)q.lineTo(x+k*12*s,y+(k%2?-8:8)*s);q.stroke();q.fillStyle=dec;for(let k=-1;k<=1;k++){q.beginPath();q.arc(x+k*18*s,y-24*s,4*s,0,Math.PI*2);q.fill();}
  q.restore();q.save();q.globalAlpha=.35;q.beginPath();q.ellipse(x-12*s,y-18*s,8*s,14*s,-.4,0,Math.PI*2);q.fillStyle='#fff';q.fill();q.restore();}
function drawNowruz(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#f6f9ee',b1:'#d9ebcd',ink:'#1f3a24',sub:'#557058',g1:'#4f9e4c',g2:'#2f7a3c',p1:'#f6b3c4',p2:'#e2668a',wood:'#7a5541',tray:'#efe0b4',dark:false}
    :v===1?{b0:'#185034',b1:'#0b2a1b',ink:'#fff',sub:'rgba(255,255,255,.74)',g1:'#86cf73',g2:'#55a64f',p1:'#f8c1cf',p2:'#ee86a3',wood:'#c9a27e',tray:'#d7b86a',dark:true}
    :{b0:c(P.light),b1:c(P.soft),ink:c(P.deep),sub:C(P.h,.2,.38),g1:'#4f9e4c',g2:'#2f7a3c',p1:c(adj(P.vivid,0,-.1,.24)),p2:c(P.vivid),wood:'#7a5541',tray:c(adj(P.soft,0,0,-.08)),dark:false};
  E(ctx,'bg',q=>{fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]]));softLight(q,W/2,VY0+260,760,pal.dark?'rgba(255,240,190,.16)':'rgba(255,255,255,.7)');});
  noise(ctx,.04);
  const inf=info(ctx,d,{title:{w:900,max:86,min:54,color:pal.ink},tag:{size:34,color:pal.sub},price:{size:72,color:pal.ink,ccolor:pal.sub},
    cta:pal.dark?{fill:pal.p1,color:'#3a1020',fw:900}:{fill:pal.g2,color:'#fff',fw:900},contact:{color:pal.sub}});
  topLine(ctx,inf,'نوروز مبارک',{size:58,color:pal.dark?pal.p1:pal.p2});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:pal.dark?'rgba(255,255,255,.94)':null});
  const g=regionOf(inf,any,70),s=clamp(g.rh/820,.55,1),cx=W/2,ty=g.regBot-34*s;
  E(ctx,'branch',q=>blossomBranch(q,VX1+20,g.regTop+20,W*.6,g.regTop+150*s,70,pal.wood,pal.p1,pal.p2,5),{anc:[VX1,g.regTop+20]});
  E(ctx,'branch',q=>blossomBranch(q,VX0-20,g.regTop+90*s,W*.32,g.regTop+30*s,-40,pal.wood,pal.p1,pal.p2,8),{anc:[VX0,g.regTop+90*s]});
  E(ctx,'petals',q=>{const R=rng(4);for(let i=0;i<12;i++){const x=VX0+80+R()*(VX1-VX0-160),y=g.regTop+g.rh*(.3+R()*.55);q.save();q.translate(x,y);q.rotate(R()*6);q.beginPath();q.ellipse(0,0,10,6,0,0,Math.PI*2);q.fillStyle=pal.p1;q.globalAlpha=.7;q.fill();q.restore();}});
  E(ctx,'tray',q=>{q.save();q.beginPath();q.ellipse(cx,ty,400*s,46*s,0,0,Math.PI*2);q.fillStyle=lin(q,0,ty-46*s,0,ty+46*s,[[0,pal.tray],[1,c([42,.5,.45])]]);shadow(q,'rgba(0,0,0,.2)',30,0,12);q.fill();unshadow(q);
    q.strokeStyle='rgba(255,255,255,.55)';q.lineWidth=3;q.beginPath();q.ellipse(cx,ty-4,380*s,38*s,0,Math.PI*1.05,Math.PI*1.95);q.stroke();q.restore();},{anc:[cx,ty]});
  E(ctx,'sabzeh',q=>sabzeh(q,cx-300*s,ty+6*s,s,pal.g1,pal.g2,'#d9303f'),{anc:[cx-300*s,ty]});
  if(prod.cut)prodBox(ctx,prod,{x:cx-250*s,y:g.regTop+60*s,w:500*s,h:ty-g.regTop-60*s},{sh:'rgba(0,0,0,.25)',sb:44,sy:22,ca:.25});
  else prodBox(ctx,prod,{x:cx-230*s,y:g.regTop+50*s,w:460*s,h:ty-g.regTop-80*s},{shape:'arch',border:'#fff',bw:12});
  E(ctx,'eggs',q=>{egg(q,cx+290*s,ty-40*s,s,'#e2668a','#fff3c4');egg(q,cx+360*s,ty-30*s,s*.85,'#5aa6d6','#fff');},{anc:[cx+320*s,ty]});
  const b=badgeOf(d);if(b)seal(ctx,cx+300*s,g.regTop+150*s,80,b,{fill:pal.p2,text:'#fff',sh:'rgba(0,0,0,.2)'});
  drawStack(inf.items,g.sTop);
}

/* ============ 23: رمضان ============ */
function lantern(q,x,top,len,s,gold){q.save();q.strokeStyle=gold;q.lineWidth=2;q.beginPath();q.moveTo(x,top);q.lineTo(x,top+len);q.stroke();
  const y=top+len,w=64*s;softLight(q,x,y+76*s,130*s,'rgba(255,190,90,.28)');q.fillStyle=gold;
  q.beginPath();q.arc(x,y+4*s,6*s,0,Math.PI*2);q.fill();
  q.beginPath();q.moveTo(x-w*.32,y+28*s);q.quadraticCurveTo(x,y-2*s,x+w*.32,y+28*s);q.closePath();q.fill();
  q.beginPath();q.moveTo(x-w*.34,y+28*s);q.lineTo(x+w*.34,y+28*s);q.lineTo(x+w*.5,y+44*s);q.lineTo(x-w*.5,y+44*s);q.closePath();q.fill();
  q.fillStyle=lin(q,0,y+44*s,0,y+118*s,[[0,'#ffe3a0'],[.5,'#ffb54d'],[1,'#e57a24']]);q.fillRect(x-w*.46,y+44*s,w*.92,74*s);
  q.strokeStyle=gold;q.lineWidth=3*s;q.strokeRect(x-w*.46,y+44*s,w*.92,74*s);for(const k of[-.16,.16]){q.beginPath();q.moveTo(x+w*k,y+44*s);q.lineTo(x+w*k,y+118*s);q.stroke();}
  q.fillStyle=gold;q.beginPath();q.moveTo(x-w*.5,y+118*s);q.lineTo(x+w*.5,y+118*s);q.lineTo(x+w*.26,y+136*s);q.lineTo(x-w*.26,y+136*s);q.closePath();q.fill();
  q.beginPath();q.moveTo(x,y+164*s);q.quadraticCurveTo(x+12*s,y+146*s,x,y+136*s);q.quadraticCurveTo(x-12*s,y+146*s,x,y+164*s);q.fill();q.restore();}
function drawRamadan(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#13244a',b1:'#050b1d',sky0:'#1f3768',sky1:'#0b1631',gold:'#e9c46e',ink:'#f6efe0',sub:'rgba(246,239,224,.72)',dark:true}
    :v===1?{b0:'#0e4746',b1:'#032120',sky0:'#16605d',sky1:'#06302f',gold:'#e9c46e',ink:'#f6efe0',sub:'rgba(246,239,224,.72)',dark:true}
    :{b0:'#f8f2e4',b1:'#eee2c8',sky0:'#20366a',sky1:'#0e1b3d',gold:'#b38a2e',ink:'#16264d',sub:'#5b6380',dark:false};
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]])));
  noise(ctx,.05);
  const inf=info(ctx,d,{title:{w:900,max:86,min:54,color:pal.ink},tag:{size:34,color:pal.sub},price:{size:72,color:pal.ink,ccolor:pal.sub},
    cta:{fill:pal.dark?pal.gold:pal.sky0,color:pal.dark?'#1a1405':'#fff',fw:900},contact:{color:pal.sub}});
  topLine(ctx,inf,'ماه مبارک رمضان',{size:56,color:pal.gold});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:pal.dark?'rgba(255,255,255,.94)':null});
  const g=regionOf(inf,any,66),gy=g.regTop-20,s=clamp(g.rh/820,.6,1);
  const gyAt=x=>{const t=(x-(VX0-10))/(VX1-VX0+20);return gy+4*t*(1-t)*60;};
  E(ctx,'garland',q=>{q.save();q.strokeStyle=pal.gold;q.lineWidth=2.5;q.beginPath();q.moveTo(VX0-10,gy);q.quadraticCurveTo(W/2,gy+120,VX1+10,gy);q.stroke();
    q.fillStyle=pal.gold;for(let i=1;i<12;i++){const x=VX0+(VX1-VX0)*i/12;if(Math.abs(x-W/2)<40)continue;const y=gyAt(x),l=18+(i%3)*14;q.lineWidth=1.5;q.beginPath();q.moveTo(x,y);q.lineTo(x,y+l);q.stroke();starP(q,x,y+l+9,9,5,.45);q.fill();}q.restore();});
  const lx=[VX0+120,VX1-120];lx.forEach((x,i)=>E(ctx,'lantern',q=>lantern(q,x,gyAt(x),(i?150:80)*s,(i?.9:1)*s,pal.gold),{anc:[x,gyAt(x)]}));
  const aw=Math.min(660,g.rh*.78),ah=g.rh-30,ax=W/2-aw/2,ay=g.regTop+20;
  E(ctx,'arch',q=>{q.save();pArch(q,ax,ay,aw,ah);q.fillStyle=lin(q,0,ay,0,ay+ah,[[0,pal.sky0],[1,pal.sky1]]);q.fill();q.lineWidth=4;q.strokeStyle=pal.gold;q.stroke();
    pArch(q,ax-18,ay-18,aw+36,ah+18);q.lineWidth=2;q.stroke();q.restore();});
  E(ctx,'sky',q=>{q.save();pArch(q,ax,ay,aw,ah);q.clip();const R=rng(3);for(let i=0;i<26;i++){q.beginPath();q.arc(ax+R()*aw,ay+R()*ah*.6,1+R()*2.4,0,Math.PI*2);q.fillStyle=`rgba(255,246,220,${.4+R()*.5})`;q.fill();}
    softLight(q,ax+aw*.68,ay+ah*.2,150,'rgba(255,226,160,.22)');crescent(q,ax+aw*.68,ay+ah*.2,Math.min(70,aw*.11),'#f6dc9a',.8);q.restore();});
  const pb={x:ax+aw*.14,y:ay+ah*.22,w:aw*.72,h:ah*.78-26};
  if(prod.cut)prodBox(ctx,prod,pb,{sh:'rgba(0,0,0,.45)',sb:50,sy:24,glow:'rgba(255,200,120,.35)',gb:90,ca:.4});
  else prodBox(ctx,prod,{x:ax+aw*.1,y:ay+ah*.3,w:aw*.8,h:ah*.62},{r:26,border:pal.gold,bw:6});
  const b=badgeOf(d);if(b)seal(ctx,ax+aw-10,ay+ah*.42,80,b,{fill:pal.gold,text:'#1a1405',sh:'rgba(0,0,0,.3)'});
  drawStack(inf.items,g.sTop);
}

/* ============ 24: هدیه ============ */
function bow(q,x,y,s,col,dk,lt){const loop=dir=>{q.beginPath();q.moveTo(x,y);q.bezierCurveTo(x+dir*s*1.25,y-s*1.05,x+dir*s*1.5,y+s*.42,x,y);q.closePath();
    q.fillStyle=lin(q,x,y-s,x+dir*s*1.4,y+s*.4,[[0,lt],[.5,col],[1,dk]]);q.fill();};
  const tail=dir=>{q.beginPath();q.moveTo(x-dir*s*.06,y);q.lineTo(x+dir*s*.62,y+s*1.25);q.lineTo(x+dir*s*.42,y+s*1.12);q.lineTo(x+dir*s*.3,y+s*1.32);q.lineTo(x+dir*s*.08,y+s*.08);q.closePath();q.fillStyle=dk;q.fill();};
  tail(-1);tail(1);loop(-1);loop(1);q.beginPath();rr(q,x-s*.2,y-s*.2,s*.4,s*.4,s*.12);q.fillStyle=lin(q,0,y-s*.2,0,y+s*.2,[[0,lt],[1,dk]]);q.fill();}
function drawGift(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#fff0f1',b1:'#f8d2d9',rib:'#d8324f',dk:'#8f1a30',lt:'#ff8a9c',ink:'#5a1424',sub:'#8f4a57',conf:'rgba(216,50,79,.18)',dark:false}
    :v===1?{b0:'#40122f',b1:'#1e0715',rib:'#e2b45a',dk:'#9a7128',lt:'#ffe7a8',ink:'#fff',sub:'rgba(255,255,255,.72)',conf:'rgba(226,180,90,.2)',dark:true}
    :{b0:c(P.light),b1:c(adj(P.soft,0,0,-.04)),rib:c(P.vivid),dk:c(adj(P.vivid,0,0,-.2)),lt:c(adj(P.vivid,0,-.1,.18)),ink:c(P.deep),sub:C(P.h,.2,.38),conf:c(P.vivid,.18),dark:false};
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]])));
  E(ctx,'confetti',q=>{const R=rng(12);for(let i=0;i<34;i++){const x=VX0+R()*(VX1-VX0),y=VY0+R()*(VY1-VY0),z=10+R()*16;if(i%3)heart(q,x,y,z,pal.conf,3);else{q.beginPath();q.arc(x,y,z*.3,0,Math.PI*2);q.fillStyle=pal.conf;q.fill();}}});
  noise(ctx,.035);
  const inf=info(ctx,d,{title:{w:900,max:86,min:54,color:pal.ink},tag:{size:34,color:pal.sub},price:{size:72,color:pal.ink,ccolor:pal.sub},
    cta:{fill:pal.rib,color:pal.dark?'#2a1405':'#fff',fw:900},contact:{color:pal.sub}});
  topLine(ctx,inf,'یک هدیهٔ خاص',{size:56,color:pal.rib});
  const g=regionOf(inf,!!(logo||d.brand||d.contact),70),hy=g.regTop+g.rh*.56,rx=W*.79,bs=clamp(g.rh/820,.62,1)*130;
  E(ctx,'ribbon',q=>{q.save();shadow(q,'rgba(0,0,0,.18)',20,0,8);q.fillStyle=sheenH(q,hy-40,hy+40,pal.rib,pal.dk,pal.lt);q.fillRect(VX0,hy-40,VX1-VX0,80);q.restore();},{anc:[W/2,hy]});
  const vEnd=g.regBot+10;
  // the ribbon goes up to the top edge unless the brand is in its way there
  const bw0=logo?230:d.brand?tw(ctx,d.brand,'v',900,32):0,vTop=1010-bw0>rx+60?VY0:hy-40;
  E(ctx,'ribbon',q=>{q.save();shadow(q,'rgba(0,0,0,.18)',20,8,0);q.fillStyle=sheenV(q,rx-38,rx+38,pal.rib,pal.dk,pal.lt);q.beginPath();q.moveTo(rx-38,vTop);q.lineTo(rx+38,vTop);q.lineTo(rx+38,vEnd);q.lineTo(rx,vEnd-34);q.lineTo(rx-38,vEnd);q.closePath();q.fill();q.restore();},{anc:[rx,vTop]});
  const pw=Math.min(600,(rx-60-VX0-40)),pb={x:Math.max(VX0+60,rx-60-pw-20),y:g.regTop+20,w:pw,h:g.rh-40};
  if(prod.cut)prodBox(ctx,prod,pb,{sh:'rgba(0,0,0,.28)',sb:48,sy:24});else prodBox(ctx,prod,pb,{r:36,border:'#fff',bw:14});
  E(ctx,'bow',q=>{q.save();shadow(q,'rgba(0,0,0,.25)',26,0,12);bow(q,rx,hy,bs,pal.rib,pal.dk,pal.lt);q.restore();},{anc:[rx,hy]});
  topBar(ctx,d,logo,{ink:pal.ink,chip:pal.dark?'rgba(255,255,255,.94)':null});
  const tag=d.label||'تقدیم به تو',tx=rx-bs*.2,ty=hy+bs*1.5;
  E(ctx,'label',q=>{const z=30,w=Math.max(150,tw(q,tag,'v',800,z)+60),h=70;q.save();q.strokeStyle=pal.dk;q.lineWidth=2;q.beginPath();q.moveTo(rx,hy+bs*.2);q.lineTo(tx,ty);q.stroke();
    q.translate(tx,ty);q.rotate(.12);shadow(q,'rgba(0,0,0,.18)',16,0,6);q.beginPath();q.moveTo(-18,0);q.lineTo(0,-h/2+4);q.lineTo(w-14,-h/2);q.lineTo(w-14,h/2);q.lineTo(0,h/2-4);q.closePath();q.fillStyle='#fffaf3';q.fill();unshadow(q);
    q.beginPath();q.arc(4,0,7,0,Math.PI*2);q.fillStyle=pal.dk;q.fill();T(q,tag,w/2+2,2,{w:800,size:z,color:pal.dk});q.restore();},{anc:[tx,ty]});
  if(d.discount)seal(ctx,pb.x+70,pb.y+80,84,badgeOf(d),{fill:pal.rib,text:pal.dark?'#2a1405':'#fff',sh:'rgba(0,0,0,.2)'});
  drawStack(inf.items,g.sTop);
}

/* ============ 25: جمعهٔ سیاه ============ */
function priceTag(q,x,y,w,h,rot,fill,ink,s){q.save();q.translate(x,y);q.rotate(rot);shadow(q,'rgba(0,0,0,.45)',30,0,14);q.beginPath();q.moveTo(-w/2,-h/2+16);q.lineTo(-w/2+h*.42,-h/2);q.lineTo(w/2,-h/2);q.lineTo(w/2,h/2);q.lineTo(-w/2+h*.42,h/2);q.lineTo(-w/2,h/2-16);q.closePath();
  q.fillStyle=fill;q.fill();unshadow(q);q.beginPath();q.arc(-w/2+h*.3,0,10,0,Math.PI*2);q.fillStyle='#0a0a0b';q.fill();let z=h*.56;while(z>20&&tw(q,s,'l',400,z)>w-h*.7)z-=2;T(q,s,h*.2,4,{fam:'l',size:z,color:ink});q.restore();}
function drawBlackFriday(ctx,d,P,prod,logo,v){
  const acc=v===1?'#ffd400':v===2?'#ff2d55':(lum(P.vivid)<.06?c(P.comp):c(adj(P.vivid,0,0,.04))),accInk=v===1?'#111':'#fff';
  E(ctx,'bg',q=>fillBg(q,'#0a0a0b'));
  const inf=info(ctx,d,{title:{w:900,max:80,min:50,color:'#fff'},tag:{size:32,color:'rgba(255,255,255,.7)'},price:{fam:'l',w:400,size:100,cw:900,color:acc,ccolor:'#fff'},
    cta:{fill:acc,color:accInk,fw:900,minW:420},contact:{color:'rgba(255,255,255,.6)'}});
  const any=topBar(ctx,d,logo,{ink:'#fff',chip:'rgba(255,255,255,.94)'});
  const g=regionOf(inf,any,60),hs=clamp(g.rh*.2,110,190),hy=g.regTop+hs*.55;
  E(ctx,'glow',q=>{const y=g.regBot-g.rh*.32;q.save();q.globalAlpha=.55;q.fillStyle=q.createRadialGradient(W/2,y,0,W/2,y,520);q.fillStyle.addColorStop(0,acc);q.fillStyle.addColorStop(1,'rgba(0,0,0,0)');q.fillRect(VX0,y-520,VX1-VX0,1040);q.restore();});
  noise(ctx,.06);
  const head='بلک فرایدی';E(ctx,'big',q=>{let z=hs;while(z>60&&tw(q,head,'l',400,z)>940)z-=4;outlineText(q,head,W/2,hy,{fam:'l',size:z,fill:'#0a0a0b',stroke:acc,sw:.06});});
  E(ctx,'bigsub',q=>T(q,'B L A C K    F R I D A Y',W/2,hy+hs*.62,{w:700,size:28,color:'rgba(255,255,255,.62)'}));
  const pTop=hy+hs*.62+40,bandY=g.regBot-50;
  if(prod.cut)prodBox(ctx,prod,{x:W/2-330,y:pTop,w:660,h:bandY-pTop+10},{sh:'rgba(0,0,0,.6)',sb:60,sy:30,glow:acc,gb:110,contact:false});
  else prodBox(ctx,prod,{x:W/2-300,y:pTop,w:600,h:bandY-pTop-30},{r:24,border:acc,bw:6});
  band(ctx,bandY,-.05,acc,accInk,'حراج ویژه',88);
  if(d.discount)E(ctx,'badge',q=>priceTag(q,VX0+250,pTop+90,250,110,-.22,acc,accInk,toFa(d.discount)+'٪'),{anc:[VX0+250,pTop+90]});
  else if(d.label)seal(ctx,W-190,pTop+90,84,{big:d.label,small:''},{fill:acc,text:accInk});
  drawStack(inf.items,g.sTop);
}

/* ============ 26: منوی کافه (تخته‌سیاه) ============ */
function bean(q,x,y,s,rot,col){q.save();q.translate(x,y);q.rotate(rot);q.beginPath();q.ellipse(0,0,s*.62,s,0,0,Math.PI*2);q.strokeStyle=col;q.lineWidth=3;q.stroke();
  q.beginPath();q.moveTo(0,-s*.85);q.quadraticCurveTo(-s*.3,0,0,s*.85);q.stroke();q.restore();}
function sprig(q,x,y,s,rot,col){q.save();q.translate(x,y);q.rotate(rot);q.strokeStyle=col;q.lineWidth=3;q.lineCap='round';q.beginPath();q.moveTo(0,0);q.quadraticCurveTo(s*.2,-s*.6,0,-s*1.2);q.stroke();
  for(let i=1;i<=4;i++){const t=i/5,yy=-s*1.2*t;for(const dir of[-1,1]){q.beginPath();q.ellipse(dir*s*.2,yy,s*.2,s*.09,dir*.6,0,Math.PI*2);q.stroke();}}q.restore();}
function drawMenu(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#272c2b',b1:'#161a19',ink:'#f4f2eb',sub:'rgba(244,242,235,.72)',acc:'#f2d06b',chalk:true}
    :v===1?{b0:'#22422f',b1:'#13281d',ink:'#f4f2eb',sub:'rgba(244,242,235,.72)',acc:'#f7b8c2',chalk:true}
    :{b0:'#d2ab80',b1:'#b98e62',ink:'#2b1b0f',sub:'rgba(43,27,15,.74)',acc:'#7d2a12',chalk:false};
  E(ctx,'bg',q=>{fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]]));const R=rng(21);
    for(let i=0;i<9;i++)softLight(q,VX0+R()*(VX1-VX0),VY0+R()*(VY1-VY0),200+R()*260,pal.chalk?'rgba(255,255,255,.05)':'rgba(255,240,210,.12)');});
  noise(ctx,.09);
  const story=VY0===0,fx0=VX0+40,fx1=VX1-40,fy0=story?150:VY0+18,fy1=Math.min(VY1-16,BOTTOM+66);
  E(ctx,'frame',q=>{const R=rng(2);q.save();q.strokeStyle=pal.ink;q.globalAlpha=.75;q.lineWidth=3.2;q.lineCap='round';q.lineJoin='round';handRect(q,fx0,fy0,fx1-fx0,fy1-fy0,R,2.5);q.stroke();
    q.globalAlpha=.45;q.lineWidth=2;handRect(q,fx0+16,fy0+16,fx1-fx0-32,fy1-fy0-32,R,2.5);q.stroke();q.globalAlpha=.8;q.fillStyle=pal.ink;
    for(const[x,y]of[[fx0,fy0],[fx1,fy0],[fx0,fy1],[fx1,fy1]]){q.beginPath();q.arc(x,y,7,0,Math.PI*2);q.fill();}q.restore();});
  // the menu: a heading, then «name ...... price» on one line, the description under it
  const xr=960,xl=120,items=[],po={fam:'l',w:400,size:66,cs:28,cw:700,color:pal.acc,ccolor:pal.sub,cdy:6};
  const pw=d.price?priceW(ctx,d,po):0,ti=layoutText(ctx,d.title,{fam:'l',w:400,max:68,min:44,maxW:d.price?Math.max(360,xr-xl-pw-90):840,lines:2,lh:1.25});
  items.push({h:80,draw:y=>E(ctx,'top',q=>{const s='منوی امروز',z=58,w=tw(q,s,'l',400,z);T(q,s,W/2,y+40,{fam:'l',size:z,color:pal.acc});
    q.save();q.strokeStyle=pal.acc;q.lineWidth=3;q.lineCap='round';for(const dir of[-1,1]){const x0=W/2+dir*(w/2+24),x1=x0+dir*110;q.beginPath();q.moveTo(x0,y+44);q.quadraticCurveTo((x0+x1)/2,y+28,x1,y+44);q.stroke();q.beginPath();q.arc(x1+dir*12,y+44,5,0,Math.PI*2);q.fillStyle=pal.acc;q.fill();}q.restore();})});
  if(ti||d.price){const th=ti?ti.h:0,ph=d.price?66*1.2+(d.old?46:0):0,h=Math.max(th,ph);
    items.push({mt:16,h,draw:y=>{
      if(ti){const lastY=y+ti.size*ti.lh*(ti.lines.length-.5),al=d.price?'right':'center',x=d.price?xr:W/2;E(ctx,'title',q=>drawLines(q,ti,x,y,{align:al,color:pal.ink}),{lines:true});
        if(d.price){const lw=tw(ctx,ti.lines[ti.lines.length-1],'l',400,ti.size),a=xl+pw+26,b=xr-lw-26;
          if(b-a>40)E(ctx,'leader',q=>{q.save();q.fillStyle=pal.sub;for(let x=b;x>a;x-=20){q.beginPath();q.arc(x,lastY+ti.size*.3,3.2,0,Math.PI*2);q.fill();}q.restore();});
          E(ctx,'price',q=>drawPrice(q,d,xl+pw,lastY,po),{dyn:true});if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,xl+pw,lastY+56,{w:400,size:30,color:pal.sub,align:'right'}));}}
      else{E(ctx,'price',q=>drawPrice(q,d,W/2+pw/2,y+40,po),{dyn:true});if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,W/2,y+96,{w:400,size:30,color:pal.sub}));}}});}
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:400,max:32,min:26,maxW:840,lines:2,lh:1.55});items.push({mt:14,h:ta.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,ta,ti&&d.price?xr:W/2,y,{align:ti&&d.price?'right':'center',color:pal.sub}),{lines:true})});}
  if(d.cta)items.push({mt:34,h:92,draw:y=>ctaBtn(ctx,d.cta,W/2,y,{h:92,style:'outline',stroke:pal.ink,lw:3,color:pal.ink,fw:800,r:22})});
  if(d.contact)items.push({mt:16,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,W/2,y+21,{w:500,size:30,color:pal.sub}))});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:pal.chalk?'rgba(255,255,255,.94)':null});
  const sTop=BOTTOM-stackH(items),regTop=any?330:280,regBot=Math.max(regTop+260,sTop-60),cy=(regTop+regBot)/2;
  E(ctx,'doodle',q=>{bean(q,VX0+150,regTop+40,26,.5,pal.sub);bean(q,VX0+200,regTop+92,20,-.4,pal.sub);sprig(q,VX1-140,regBot-20,90,.35,pal.sub);
    q.save();q.fillStyle=pal.sub;sparkle(q,VX1-170,regTop+60,16,pal.sub);sparkle(q,VX0+140,regBot-60,12,pal.sub);q.restore();});
  const pb={x:W/2-330,y:regTop+90,w:660,h:regBot-regTop-90};
  if(prod.cut){const r=cutBox(prod,pb);E(ctx,'steam',q=>{q.save();q.strokeStyle=pal.ink;q.globalAlpha=.55;q.lineWidth=5;q.lineCap='round';
      for(const k of[-1,0,1]){const x=r.cx+k*60,y0=r.y-14,hh=Math.min(110,r.y-regTop-6);if(hh<40)continue;q.beginPath();q.moveTo(x,y0);q.bezierCurveTo(x-26,y0-hh*.35,x+26,y0-hh*.6,x,y0-hh);q.stroke();}q.restore();},{anc:[r.cx,r.y]});
    prodBox(ctx,prod,pb,{sh:'rgba(0,0,0,.4)',sb:40,sy:20,ca:.3});}
  else prodBox(ctx,prod,{x:W/2-300,y:regTop+30,w:600,h:regBot-regTop-30},{r:18,border:pal.ink,bw:6,psh:'rgba(0,0,0,.35)'});
  const b=badgeOf(d);if(b){const bx=W/2+320,by=regTop+110;E(ctx,'badge',q=>{const R=rng(6);q.save();q.strokeStyle=pal.acc;q.lineWidth=4;q.lineCap='round';
    handLine(q,Array.from({length:14},(_,i)=>[bx+Math.cos(i/12*Math.PI*2)*88,by+Math.sin(i/12*Math.PI*2)*80]),R,3);q.stroke();q.restore();sealText(q,bx,by,82,b,{fam:'l',fw:400,text:pal.acc});});}
  drawStack(items,sTop);
}

/* ============ 27: بیوتی ============ */
function drop(q,x,y,r){q.save();const g=q.createRadialGradient(x-r*.3,y-r*.35,r*.05,x,y,r);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.35,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,.08)');
  q.beginPath();q.arc(x,y,r,0,Math.PI*2);q.fillStyle=g;q.fill();q.lineWidth=Math.max(1.5,r*.06);q.strokeStyle='rgba(120,60,70,.12)';q.stroke();
  q.beginPath();q.ellipse(x+r*.28,y+r*.42,r*.3,r*.12,-.5,0,Math.PI*2);q.fillStyle='rgba(255,255,255,.45)';q.fill();q.restore();}
function petal(q,x,y,s,rot,c0,c1){q.save();q.translate(x,y);q.rotate(rot);q.beginPath();q.moveTo(0,s);q.bezierCurveTo(-s*.9,s*.2,-s*.6,-s*.9,0,-s*.6);q.bezierCurveTo(s*.6,-s*.9,s*.9,s*.2,0,s);
  q.fillStyle=lin(q,0,-s,0,s,[[0,c0],[1,c1]]);q.fill();q.restore();}
function drawBeauty(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#fdf1ef',b1:'#f1d2ce',arch0:'#f8e1dc',arch1:'#eecac4',ink:'#5b2b33',sub:'#8d5e66',acc:'#c97a86',p0:'#f7c6cc',p1:'#d97c8b'}
    :v===1?{b0:'#f5f0fc',b1:'#dbcff2',arch0:'#ebe2fa',arch1:'#d6c8f0',ink:'#3b2a5c',sub:'#6e5f8f',acc:'#9a7fd0',p0:'#e2d4fa',p1:'#a48ad6'}
    :{b0:c(P.light),b1:c(P.soft),arch0:c(adj(P.soft,0,0,.05)),arch1:c(adj(P.soft,0,0,-.04)),ink:c(P.deep),sub:C(P.h,.2,.38),acc:c(P.vivid),p0:c(adj(P.vivid,0,-.1,.25)),p1:c(P.vivid)};
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]])));
  E(ctx,'silk',q=>{q.save();q.lineCap='round';for(let i=0;i<3;i++){const y=VY0+300+i*420;q.globalAlpha=.4;q.strokeStyle=lin(q,0,y-120,0,y+120,[[0,'rgba(255,255,255,0)'],[.5,'rgba(255,255,255,.85)'],[1,'rgba(255,255,255,0)']]);
    q.lineWidth=150;q.beginPath();q.moveTo(VX0-100,y+120);q.bezierCurveTo(W*.3,y-160,W*.6,y+260,VX1+100,y-40);q.stroke();}q.restore();});
  noise(ctx,.03);
  const inf=info(ctx,d,{title:{fam:'m',w:600,max:112,min:64,color:pal.ink,lh:1.05,dy:-.04},tag:{w:300,size:34,color:pal.sub},price:{w:700,size:64,color:pal.ink,ccolor:pal.sub},
    cta:{fill:pal.ink,color:pal.b0,fw:700},contact:{color:pal.sub}});
  const any=topBar(ctx,d,logo,{ink:pal.ink});
  const g=regionOf(inf,any,60),aw=Math.min(620,g.rh*.72),ax=W/2-aw/2,ay=g.regTop+10,ah=g.rh-10,sy=g.regBot-40;
  E(ctx,'arch',q=>{q.save();archP(q,ax,ay,aw,ah);q.fillStyle=lin(q,0,ay,0,ay+ah,[[0,pal.arch0],[1,pal.arch1]]);shadow(q,'rgba(120,60,70,.12)',40,0,16);q.fill();unshadow(q);
    q.strokeStyle='rgba(255,255,255,.7)';q.lineWidth=3;archP(q,ax+18,ay+18,aw-36,ah-18,true);q.stroke();q.restore();});
  const sw=Math.min(aw*.78,440);
  E(ctx,'stand',q=>{q.save();q.fillStyle=lin(q,W/2-sw/2,0,W/2+sw/2,0,[[0,pal.arch1],[.5,'#fff'],[1,pal.arch1]]);q.fillRect(W/2-sw/2,sy,sw,40);
    q.beginPath();q.ellipse(W/2,sy+40,sw/2,26,0,0,Math.PI);q.fill();q.beginPath();q.ellipse(W/2,sy,sw/2,26,0,0,Math.PI*2);q.fillStyle=lin(q,0,sy-26,0,sy+26,[[0,'#fff'],[1,pal.arch0]]);q.fill();q.restore();},{anc:[W/2,sy]});
  if(prod.cut)prodBox(ctx,prod,{x:W/2-aw*.42,y:ay+aw*.12,w:aw*.84,h:sy-ay-aw*.12+6},{sh:'rgba(110,50,60,.25)',sb:46,sy:22,ca:.2});
  else prodBox(ctx,prod,{x:ax+28,y:ay+28,w:aw-56,h:sy-ay-46},{shape:'arch',psh:null});
  E(ctx,'drops',q=>{const R=rng(14),pts=[[-.62,.18,46],[-.7,.5,24],[.64,.3,38],[.72,.58,20],[-.5,.78,18],[.55,.06,16],[.08,-.02,14]];
    for(const[px,py,r]of pts)drop(q,W/2+px*aw,ay+py*ah,r*(.9+R()*.3));});
  E(ctx,'petals',q=>{petal(q,W/2-sw*.62,sy+30,34,-.9,pal.p0,pal.p1);petal(q,W/2-sw*.48,sy+52,26,-.3,pal.p0,pal.p1);petal(q,W/2+sw*.6,sy+38,30,.8,pal.p0,pal.p1);},{anc:[W/2,sy+40]});
  const b=badgeOf(d);if(b)seal(ctx,ax+aw-20,ay+ah*.28,82,b,{fill:pal.acc,text:'#fff',sh:'rgba(0,0,0,.15)',fam:'m',fw:700});
  drawStack(inf.items,g.sTop);
}

/* ============ 28: مد (جلد مجله) ============ */
function drawFashion(ctx,d,P,prod,logo,v){
  const photo=!prod.cut,dark=v===1||photo,bgc=v===0?'#f3f0ea':v===1?'#0e0e0f':c(adj(P.vivid,0,0,-.04));
  const ink=dark?'#fff':v===2?onC(P.vivid):'#111',sub=dark?'rgba(255,255,255,.78)':v===2?ink:'#4a4a4a',acc=photo?'#fff':v===2?ink:c(adj(P.vivid,0,0,v===1?.08:-.02));
  if(photo){E(ctx,'photo',q=>cover(q,prod.img,VX0,VY0,VX1-VX0,VY1-VY0));E(ctx,'shade',q=>{fillBg(q,lin(q,0,VY0,0,VY1,[[0,'rgba(0,0,0,.45)'],[.3,'rgba(0,0,0,0)'],[.55,'rgba(0,0,0,.05)'],[1,'rgba(0,0,0,.82)']]));});}
  else E(ctx,'bg',q=>{fillBg(q,bgc);softLight(q,W*.35,VY0+900,800,dark?'rgba(255,255,255,.08)':'rgba(255,255,255,.5)');});
  noise(ctx,.04);
  const story=VY0===0,mTop=story?190:VY0+76,mast=d.brand||'ویژه';
  let mh=0;
  if(logo){const[lw,lh]=fitIn(logo.width,logo.height,560,190);mh=lh;E(ctx,'brand',q=>drawLogo(q,logo,W/2,mTop+lh/2,560,190,dark||photo?'rgba(255,255,255,.94)':null));}
  else{let z=230;while(z>90&&tw(ctx,mast,'l',400,z)>960)z-=4;mh=z*.92;E(ctx,'big',q=>T(q,mast,W/2,mTop+mh/2,{fam:'l',size:z,color:acc,dy:.06}));}
  const capY=mTop-30;E(ctx,'caption',q=>{const s='کالکشن تازه · ویژهٔ این فصل',w=tw(q,s,'v',700,26);T(q,s,W/2,capY,{w:700,size:26,color:sub});
    q.save();q.strokeStyle=sub;q.lineWidth=2;for(const dir of[-1,1]){q.beginPath();q.moveTo(W/2+dir*(w/2+20),capY+2);q.lineTo(W/2+dir*(w/2+150),capY+2);q.stroke();}q.restore();});
  const inf=info(ctx,d,{x:1010,align:'right',maxW:740,title:{w:900,max:96,min:56,lines:2,color:ink,lh:1.12},tag:{size:32,color:sub},price:{size:70,color:ink,ccolor:sub},
    cta:{fill:photo?'#fff':v===2?ink:acc,color:photo?'#111':v===2?bgc:onC(adj(P.vivid,0,0,v===1?.08:-.02)),fw:800},contact:{color:sub}});
  const sTop=BOTTOM-inf.h,pTop=mTop+mh*.7;
  // the product stands in front of the masthead, as on a magazine cover
  if(!photo)prodBox(ctx,prod,{x:110,y:pTop,w:860,h:sTop-50-pTop},{valign:'center',sh:'rgba(0,0,0,.28)',sb:54,sy:28,contact:false});
  E(ctx,'barcode',q=>{const x0=VX0+80,y0=BOTTOM-74,R=rng(19);q.save();q.fillStyle=dark?'#fff':'#111';q.fillRect(x0-12,y0-12,184,94);
    q.fillStyle=dark?'#111':'#fff';let x=x0;while(x<x0+160){const w=1+Math.floor(R()*4);q.fillRect(x,y0,w,70);x+=w+1+Math.floor(R()*3);}q.restore();});
  const b=badgeOf(d);if(b)seal(ctx,VX0+210,sTop-110,96,b,{fill:photo?'#fff':v===2?ink:acc,text:photo?'#111':v===2?bgc:'#fff',fam:'l',fw:400,sh:'rgba(0,0,0,.2)'});
  drawStack(inf.items,sTop);
}

/* ============ 29: دیجیتال ============ */
function drawGadget(ctx,d,P,prod,logo,v){
  const light=v===2,acc=v===0?'#36d6ff':c(adj(P.vivid,0,0,light?-.04:.06));
  const b0=v===0?'#1c2027':v===1?'#0d1631':'#f2f4f7',b1=v===0?'#0a0b0e':v===1?'#040812':'#dde2ea',ink=light?'#10141c':'#fff',sub=light?'#5a6372':'rgba(255,255,255,.66)';
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,b0],[1,b1]])));
  const parts=(d.tagline||'').split(/[،,؛;]/).map(s=>s.trim()).filter(Boolean),chips=parts.length>=2?parts.slice(0,4):null;
  const inf=info(ctx,d,{title:{w:900,max:84,min:52,color:ink},tag:chips?false:{size:34,color:sub},price:{size:74,color:ink,ccolor:sub},
    cta:{grad:[acc,c(adj(P.vivid,40,0,0))],color:light?'#fff':'#06121a',fw:900,minW:440,arrow:true},contact:{color:sub}});
  if(chips){const z=28,h=62,gap=14,ws=chips.map(s=>Math.min(560,tw(ctx,s,'v',700,z)+h+34)),rows=[[]];let rw=0;
    ws.forEach((w,i)=>{if(rw&&rw+gap+w>900){rows.push([]);rw=0;}rows[rows.length-1].push(i);rw+=(rw?gap:0)+w;});
    inf.items.splice(inf.items.length&&d.title?1:0,0,{mt:22,h:rows.length*h+(rows.length-1)*12,draw:y=>rows.forEach((row,r)=>{const tot=row.reduce((a,i)=>a+ws[i],0)+gap*(row.length-1);let x=W/2+tot/2;
      row.forEach(i=>{const w=ws[i],x0=x-w,yy=y+r*(h+12);E(ctx,'feat',q=>{q.save();rr(q,x0,yy,w,h,h/2);q.fillStyle=light?'rgba(16,20,28,.06)':'rgba(255,255,255,.08)';q.fill();q.strokeStyle=light?'rgba(16,20,28,.14)':'rgba(255,255,255,.18)';q.lineWidth=2;q.stroke();
        q.beginPath();q.arc(x0+w-h/2,yy+h/2,15,0,Math.PI*2);q.fillStyle=acc;q.fill();q.strokeStyle=light?'#fff':'#06121a';q.lineWidth=3.5;q.lineCap='round';q.beginPath();q.moveTo(x0+w-h/2-7,yy+h/2);q.lineTo(x0+w-h/2-2,yy+h/2+5);q.lineTo(x0+w-h/2+7,yy+h/2-6);q.stroke();q.restore();
        let s=chips[i];setF(q,'v',700,z);while(s.length>4&&q.measureText(s).width>w-h-30)s=s.slice(0,-2)+'…';T(q,s,x0+w-h-8,yy+h/2,{w:700,size:z,color:ink,align:'right'});});x-=w+gap;});})});
    inf.h=stackH(inf.items);}
  const any=topBar(ctx,d,logo,{ink,chip:light?null:'rgba(255,255,255,.94)'});
  const g=regionOf(inf,any,70),floorY=g.regBot-g.rh*.12,pb={x:W/2-360,y:g.regTop+30,w:720,h:floorY-g.regTop-30};
  E(ctx,'beam',q=>{q.save();q.globalAlpha=light?.6:.5;const gr=q.createRadialGradient(W/2,g.regTop,0,W/2,g.regTop+g.rh*.4,g.rh*.8);gr.addColorStop(0,light?'rgba(255,255,255,.95)':'rgba(255,255,255,.16)');gr.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);q.restore();});
  E(ctx,'floor',q=>{const fw=VX1-VX0,fh=Math.max(1,g.sTop-floorY-10),cv=mk(fw*RS,fh*RS),x=g2d(cv);x.scale(RS,RS);x.translate(-VX0,-floorY);
    x.strokeStyle=light?'rgba(16,20,28,.16)':c([195,.8,.6],.22);x.lineWidth=2;const vy=floorY-360;for(let k=-10;k<=10;k++){x.beginPath();x.moveTo(W/2,vy);x.lineTo(W/2+k*150,floorY+900);x.stroke();}
    x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='destination-out';x.fillStyle=lin(x,0,0,0,360*RS,[[0,'rgba(0,0,0,1)'],[.3,'rgba(0,0,0,.25)'],[1,'rgba(0,0,0,1)']]);x.fillRect(0,0,cv.width,cv.height);
    q.drawImage(cv,VX0,floorY,fw,fh);});
  E(ctx,'glow',q=>{q.save();q.globalAlpha=light?.35:.5;const cy=floorY-pb.h*.42,gr=q.createRadialGradient(W/2,cy,0,W/2,cy,430);gr.addColorStop(0,acc);gr.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=gr;q.fillRect(W/2-440,cy-440,880,880);q.restore();});
  if(prod.cut){const r=cutBox(prod,pb);
    E(ctx,'reflect',q=>{const h=Math.min(r.h*.45,g.sTop-floorY-20);if(h<20)return;const cv=mk(r.w*RS,h*RS),x=g2d(cv);x.save();x.translate(0,0);x.scale(1,-1);x.drawImage(prod.img,0,-r.h*RS,r.w*RS,r.h*RS);x.restore();
      x.globalCompositeOperation='destination-in';x.fillStyle=lin(x,0,0,0,cv.height,[[0,'rgba(0,0,0,.32)'],[1,'rgba(0,0,0,0)']]);x.fillRect(0,0,cv.width,cv.height);q.drawImage(cv,r.cx-r.w/2,r.bottom+4,r.w,h);});
    prodBox(ctx,prod,pb,{sh:light?'rgba(0,0,0,.25)':'rgba(0,0,0,.6)',sb:50,sy:24,ca:light?.25:.5});}
  else prodBox(ctx,prod,{x:W/2-320,y:g.regTop+30,w:640,h:floorY-g.regTop-50},{r:30,border:light?'#fff':'rgba(255,255,255,.85)',bw:4});
  const b=badgeOf(d);if(b)E(ctx,'badge',q=>{const s=b.small?`${b.big} ${b.small}`:b.big,z=32,w=tw(q,s,'v',900,z)+56,x0=W/2+300-w/2,y0=g.regTop+40;q.save();rr(q,x0,y0,w,64,14);q.fillStyle=acc;shadow(q,acc,30);q.fill();q.restore();T(q,s,x0+w/2,y0+33,{w:900,size:z,color:light?'#fff':'#06121a'});});
  drawStack(inf.items,g.sTop);
}

/* ============ 30: جواهر ============ */
// gold leaf; on a light design (dk) deeper, so it reads
const goldG=(q,x0,y0,x1,y1,dk)=>lin(q,x0,y0,x1,y1,dk?[[0,'#a77a2a'],[.35,'#7a5718'],[.6,'#b88a33'],[1,'#6e4f16']]:[[0,'#fff1c4'],[.3,'#e9c46e'],[.55,'#b88a33'],[.8,'#f3d88e'],[1,'#a77a2a']]);
function twinkle(q,x,y,r,col){q.save();shadow(q,col,r*1.4);q.beginPath();q.moveTo(x,y-r);q.lineTo(x+r*.18,y-r*.18);q.lineTo(x+r,y);q.lineTo(x+r*.18,y+r*.18);q.lineTo(x,y+r);q.lineTo(x-r*.18,y+r*.18);q.lineTo(x-r,y);q.lineTo(x-r*.18,y-r*.18);q.closePath();q.fillStyle=col;q.fill();q.restore();}
function drawJewel(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#1d1619',b1:'#060405',vel:'#2a1f24',ink:'#f6ead0',sub:'rgba(246,234,208,.66)',dark:true}
    :v===1?{b0:'#0f4535',b1:'#03130e',vel:'#145442',ink:'#f6ead0',sub:'rgba(246,234,208,.66)',dark:true}
    :{b0:'#fbf6ec',b1:'#eee2cb',vel:'#e7d8bb',ink:'#3a2c14',sub:'#7a6a4c',dark:false};
  const gold=(q,x0,y0,x1,y1)=>goldG(q,x0,y0,x1,y1,!pal.dark);
  E(ctx,'bg',q=>{fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]]));const gr=q.createRadialGradient(W/2,VY0+(VY1-VY0)*.4,100,W/2,VY0+(VY1-VY0)*.45,(VY1-VY0)*.8);
    gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(1,pal.dark?'rgba(0,0,0,.55)':'rgba(120,90,40,.16)');q.fillStyle=gr;q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);});
  noise(ctx,.06);
  const m=46,x0=VX0+m,y0=VY0+m,x1=VX1-m,y1=VY1-m;
  E(ctx,'frame',q=>{q.save();q.strokeStyle=gold(q,x0,y0,x1,y1);q.lineWidth=2.5;q.strokeRect(x0,y0,x1-x0,y1-y0);q.lineWidth=1.2;q.strokeRect(x0+12,y0+12,x1-x0-24,y1-y0-24);
    q.fillStyle=gold(q,x0,y0,x1,y1);for(const[x,y]of[[x0,y0],[x1,y0],[x0,y1],[x1,y1]]){q.save();q.translate(x,y);q.rotate(Math.PI/4);q.fillRect(-9,-9,18,18);q.restore();}q.restore();});
  const items=[],ti=layoutText(ctx,d.title,{fam:'m',w:600,max:110,min:62,maxW:880,lines:2,lh:1.06});
  items.push({h:46,draw:y=>E(ctx,'top',q=>{q.save();q.fillStyle=gold(q,W/2-120,y,W/2+120,y+40);for(const dir of[-1,1]){q.fillRect(W/2+dir*40-(dir<0?100:0),y+22,100,2);}
    q.translate(W/2,y+23);q.rotate(Math.PI/4);q.fillRect(-8,-8,16,16);q.restore();})});
  if(ti)items.push({mt:14,h:ti.h,draw:y=>E(ctx,'title',q=>drawLines(q,ti,W/2,y,{color:gold(q,W/2-400,y,W/2+400,y+ti.h),dy:-.04}),{lines:true})});
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:300,max:34,min:28,maxW:840,lines:2,lh:1.6});items.push({mt:10,h:ta.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,ta,W/2,y,{color:pal.sub}),{lines:true})});}
  if(d.price)items.push({mt:30,h:84,draw:y=>priceRow(ctx,d,W/2,y+42,{fam:'m',w:600,size:76,cs:30,color:pal.dark?'#f3d88e':'#8a6424',ccolor:pal.sub,oldColor:pal.sub})});
  if(d.cta)items.push({mt:32,h:92,draw:y=>ctaBtn(ctx,d.cta,W/2,y,{h:92,style:'outline',stroke:pal.dark?'#e9c46e':'#a77a2a',lw:2.5,color:pal.dark?'#f3d88e':'#7a5a1e',fw:700})});
  if(d.contact)items.push({mt:18,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,W/2,y+21,{w:500,size:30,color:pal.sub}))});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:pal.dark?'rgba(255,255,255,.94)':null});
  const sTop=BOTTOM-stackH(items),regTop=any?330:280,regBot=Math.max(regTop+260,sTop-56),rh=regBot-regTop,cw=Math.min(560,rh*.75),cy=regBot-40;
  E(ctx,'beam',q=>{q.save();q.globalAlpha=pal.dark?.55:.7;q.fillStyle=lin(q,0,regTop-60,0,cy,[[0,'rgba(255,240,200,.0)'],[.4,'rgba(255,240,200,.18)'],[1,'rgba(255,240,200,.04)']]);
    q.beginPath();q.moveTo(W/2-90,regTop-80);q.lineTo(W/2+90,regTop-80);q.lineTo(W/2+cw*.62,cy);q.lineTo(W/2-cw*.62,cy);q.closePath();q.fill();q.restore();});
  E(ctx,'pedestal',q=>{q.save();q.fillStyle=lin(q,W/2-cw/2,0,W/2+cw/2,0,[[0,pal.dark?'#0c0809':'#cdb98f'],[.5,pal.vel],[1,pal.dark?'#0c0809':'#cdb98f']]);q.fillRect(W/2-cw/2,cy,cw,46);
    q.beginPath();q.ellipse(W/2,cy+46,cw/2,30,0,0,Math.PI);q.fill();q.beginPath();q.ellipse(W/2,cy,cw/2,30,0,0,Math.PI*2);q.fillStyle=lin(q,0,cy-30,0,cy+30,[[0,pal.dark?c(adj([340,.1,.2],0,0,.06)):'#f3e8d2'],[1,pal.vel]]);q.fill();
    q.strokeStyle=gold(q,W/2-cw/2,0,W/2+cw/2,0);q.lineWidth=3;q.beginPath();q.ellipse(W/2,cy,cw/2,30,0,0,Math.PI*2);q.stroke();q.restore();},{anc:[W/2,cy]});
  if(prod.cut)prodBox(ctx,prod,{x:W/2-cw*.55,y:regTop+30,w:cw*1.1,h:cy-regTop-14},{sh:'rgba(0,0,0,.45)',sb:40,sy:18,contact:false});
  else prodBox(ctx,prod,{x:W/2-cw*.45,y:regTop+20,w:cw*.9,h:cy-regTop-60},{shape:'arch',border:'#e9c46e',bw:5});
  E(ctx,'sparkle',q=>{const R=rng(8),pts=[[-.62,.2,30],[.6,.12,22],[.7,.5,34],[-.7,.62,18],[.42,-.02,14],[-.4,.02,16]];for(const[px,py,r]of pts)twinkle(q,W/2+px*cw*1.05,regTop+py*rh,r*(.8+R()*.4),'#fff4d6');});
  const b=badgeOf(d);if(b)seal(ctx,W/2+cw*.62,regTop+rh*.28,80,b,{fill:'#c99a3e',text:'#1a1206',ring:'#e9c46e',fam:'m',fw:700});
  drawStack(items,sTop);
}

/* ============ 31: رترو ============ */
function drawRetro(ctx,d,P,prod,logo,v){
  const st=v===2?[c(P.vivid),c(P.an1),c(adj(P.an1,14,0,.14)),c(adj(P.comp,0,-.1,-.06))]:['#e4572e','#f29e4c','#f6c85f','#3d8a7f'];
  const pal=v===0?{bg:'#f6ecd8',ink:'#3b2416',sub:'#7a5b45'}:v===1?{bg:'#2c1b12',ink:'#f6ecd8',sub:'rgba(246,236,216,.74)'}:{bg:c(P.paper),ink:c(P.deep),sub:C(P.h,.2,.38)};
  E(ctx,'bg',q=>fillBg(q,pal.bg));noise(ctx,.07);
  const inf=info(ctx,d,{title:{fam:'l',w:400,max:100,min:62,color:pal.ink,sh:{c:st[0],b:0,x:5,y:5}},tag:{size:34,color:pal.sub},price:{fam:'l',w:400,size:92,cw:800,color:st[0],ccolor:pal.sub},
    cta:{fill:st[3],color:'#fff8ea',fw:900,r:24},contact:{color:pal.sub}});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:v===1?'rgba(255,255,255,.94)':null});
  const g=regionOf(inf,any,96),base=g.regBot,R0=clamp(Math.min(g.rh*.95,470),260,470),t=R0*.09;
  E(ctx,'rainbow',q=>{q.save();q.lineCap='butt';st.forEach((col,k)=>{q.strokeStyle=col;q.lineWidth=t+1;q.beginPath();q.arc(W/2,base,R0-t*(k+.5),Math.PI,Math.PI*2);q.stroke();});q.restore();},{anc:[W/2,base]});
  const Rs=R0-t*4-24;
  E(ctx,'sun',q=>{q.save();q.beginPath();q.arc(W/2,base,Rs,Math.PI,Math.PI*2);q.closePath();q.clip();q.fillStyle=lin(q,0,base-Rs,0,base,[[0,st[2]],[1,st[1]]]);q.fillRect(W/2-Rs,base-Rs,Rs*2,Rs);
    q.fillStyle=pal.bg;for(let k=0;k<4;k++){const y=base-Rs*(.46-k*.12),h=6+k*5;q.fillRect(W/2-Rs,y,Rs*2,h);}q.restore();},{anc:[W/2,base]});
  E(ctx,'wave',q=>{q.save();[st[0],st[1],st[3]].forEach((col,k)=>{q.strokeStyle=col;q.lineWidth=14;q.lineCap='round';q.beginPath();const y=base+18+k*20;
    for(let x=VX0-20;x<=VX1+20;x+=8)q.lineTo(x,y+Math.sin(x/70+k*.8)*6);q.stroke();});q.restore();});
  if(prod.cut)prodBox(ctx,prod,{x:W/2-R0*.6,y:g.regTop+(base-g.regTop)*.12,w:R0*1.2,h:(base-g.regTop)*.88-6},{sh:'rgba(60,30,10,.3)',sb:30,sy:18,contact:false});
  else prodBox(ctx,prod,{x:W/2-Rs*.86,y:base-Rs*1.7,w:Rs*1.72,h:Rs*1.7-4},{shape:'arch',border:pal.bg,bw:12,psh:'rgba(0,0,0,.25)'});
  E(ctx,'star',q=>{for(const[x,y,r,k]of[[VX0+120,g.regTop+70,30,0],[VX1-140,g.regTop+150,22,3],[VX0+190,base-110,18,1]]){q.save();starP(q,x,y,r,4,.32);q.fillStyle=st[k];q.fill();q.restore();}});
  const b=badgeOf(d);if(b)E(ctx,'badge',q=>{const x=W/2+R0*.7,y=g.regTop+80;q.save();q.translate(x,y);q.rotate(.14);starP(q,0,0,96,14,.8);q.fillStyle=st[0];q.fill();q.restore();sealText(q,x,y,84,b,{fam:'l',fw:400,text:'#fff8ea'});},{anc:[W/2+R0*.7,g.regTop+80]});
  drawStack(inf.items,g.sTop);
}

/* ============ 32: نئوبروتال ============ */
function hardBox(q,x,y,w,h,r,fill,o=12){q.save();rr(q,x+o,y+o,w,h,r);q.fillStyle='#111';q.fill();rr(q,x,y,w,h,r);q.fillStyle=fill;q.fill();q.lineWidth=6;q.strokeStyle='#111';q.stroke();q.restore();}
function drawBrutal(ctx,d,P,prod,logo,v){
  const K='#111',bg=v===0?C(P.h,.85,.8):v===1?'#f4efe4':C(P.h+180,.72,.8),card=v===1?C(P.h,.85,.74):'#fffdf6',acc=v===2?C(P.h,.9,.62):C(P.h+180,.8,.66),tag='#ffe14d';
  E(ctx,'bg',q=>fillBg(q,bg));
  E(ctx,'dots',q=>{q.fillStyle='rgba(0,0,0,.13)';for(let y=VY0+22;y<VY1;y+=44)for(let x=VX0+22;x<VX1;x+=44){q.beginPath();q.arc(x,y,3,0,Math.PI*2);q.fill();}});
  const items=[],ti=layoutText(ctx,d.title,{w:900,max:90,min:56,maxW:900,lines:2,lh:1.16});
  if(ti)items.push({h:ti.h,draw:y=>E(ctx,'title',q=>drawLines(q,ti,W/2,y,{color:K}),{lines:true})});
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:600,max:34,min:28,maxW:860,lines:2,lh:1.5});items.push({mt:10,h:ta.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,ta,W/2,y,{color:'#2b2b2b'}),{lines:true})});}
  if(d.price){const po={fam:'v',w:900,size:70,cs:30,cw:700,color:K,cdy:5},pw=priceW(ctx,d,po),ow=d.old?tw(ctx,d.old,'v',600,34)+30:0,bw=pw+ow+80;
    items.push({mt:30,h:118,draw:y=>{E(ctx,'pricebox',q=>{q.save();q.translate(W/2,y+50);q.rotate(-.03);hardBox(q,-bw/2,-48,bw,96,14,tag,10);q.restore();},{anc:[W/2,y+50]});
      const xr=W/2+bw/2-40;E(ctx,'price',q=>{q.save();q.translate(W/2,y+50);q.rotate(-.03);q.translate(-W/2,-(y+50));drawPrice(q,d,xr,y+52,po);q.restore();},{dyn:true});
      if(d.old)E(ctx,'oldprice',q=>{q.save();q.translate(W/2,y+50);q.rotate(-.03);q.translate(-W/2,-(y+50));struck(q,d.old,xr-pw-30,y+54,{w:600,size:34,color:'#444',align:'right'});q.restore();});}});}
  if(d.cta)items.push({mt:26,h:96,draw:y=>E(ctx,'cta',q=>{const w=Math.max(420,tw(q,d.cta,'v',900,36)+150);q.save();rr(q,W/2-w/2+10,y+10,w,86,18);q.fillStyle=acc;q.fill();q.restore();
    hardBox(q,W/2-w/2,y,w,86,18,K,0);T(q,d.cta,W/2,y+43,{w:900,size:36,color:'#fff'});})});
  if(d.contact)items.push({mt:20,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,W/2,y+21,{w:800,size:30,color:K}))});
  const any=topBar(ctx,d,logo,{ink:K});
  const sTop=BOTTOM-stackH(items),regTop=any?320:270,regBot=Math.max(regTop+260,sTop-56);
  E(ctx,'card',q=>hardBox(q,90,regTop,900,regBot-regTop,34,card,14));
  if(prod.cut)prodBox(ctx,prod,{x:150,y:regTop+50,w:780,h:regBot-regTop-90},{sh:null,contact:false});
  else E(ctx,'pic',q=>{q.save();rr(q,90,regTop,900,regBot-regTop,34);q.clip();cover(q,prod.img,90,regTop,900,regBot-regTop);q.restore();q.save();rr(q,90,regTop,900,regBot-regTop,34);q.lineWidth=6;q.strokeStyle=K;q.stroke();q.restore();});
  E(ctx,'deco',q=>{sparkle(q,VX0+60,regBot-40,26,K);sparkle(q,VX0+110,regBot+10,14,K);});
  const b=badgeOf(d);if(b){const x=920,y=regTop+80;E(ctx,'badge',q=>{q.save();q.translate(x,y);q.rotate(.2);starP(q,6,8,100,12,.78);q.fillStyle=K;q.fill();starP(q,0,0,100,12,.78);q.fillStyle=acc;q.fill();q.lineWidth=5;q.strokeStyle=K;q.stroke();q.restore();sealText(q,x,y,84,b,{text:K});},{anc:[x,y]});}
  drawStack(items,sTop);
}

/* ============ 33: سکو ============ */
function cyl(q,cx,top,w,h,lt,dk,ry){q.fillStyle=lin(q,cx-w/2,0,cx+w/2,0,[[0,dk],[.32,lt],[.58,lt],[1,dk]]);q.beginPath();q.moveTo(cx-w/2,top);q.lineTo(cx-w/2,top+h);q.ellipse(cx,top+h,w/2,ry,0,Math.PI,0,true);q.lineTo(cx+w/2,top);q.closePath();q.fill();
  q.beginPath();q.ellipse(cx,top,w/2,ry,0,0,Math.PI*2);q.fillStyle=lin(q,0,top-ry,0,top+ry,[[0,lt],[1,dk]]);q.fill();}
function drawPodium(ctx,d,P,prod,logo,v){
  const h=v===2?P.h+180:P.h,dark=v===1;
  const b0=dark?C(h,.3,.2):C(h,.36,.9),b1=dark?C(h,.34,.1):C(h,.3,.82),arch=dark?C(h,.3,.24):C(h,.32,.85),lt=dark?C(h,.25,.36):C(h,.3,.96),dk=dark?C(h,.3,.16):C(h,.25,.74),ink=dark?'#fff':C(h,.45,.18),sub=dark?'rgba(255,255,255,.7)':C(h,.18,.38);
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,b0],[1,b1]])));noise(ctx,.03);
  const inf=info(ctx,d,{title:{w:900,max:84,min:54,color:ink},tag:{size:34,color:sub},price:{size:72,color:ink,ccolor:sub},cta:{fill:ink,color:dark?C(h,.4,.15):'#fff',fw:800},contact:{color:sub}});
  const any=topBar(ctx,d,logo,{ink,chip:dark?'rgba(255,255,255,.94)':null});
  const g=regionOf(inf,any,60),s=clamp(g.rh/820,.62,1),w1=640*s,w2=w1*.7,h1=64*s,h2=96*s,ry1=w1*.1,ry2=w2*.1,lowTop=g.regBot-h1-ry1,upTop=lowTop-h2;
  E(ctx,'arch',q=>{const aw=w1*.94,ah=lowTop-g.regTop+10;q.save();archP(q,W/2-aw/2,g.regTop,aw,ah);q.fillStyle=lin(q,0,g.regTop,0,lowTop,[[0,arch],[1,dark?C(h,.3,.2):C(h,.3,.8)]]);q.fill();q.restore();});
  E(ctx,'podium',q=>{q.save();shadow(q,'rgba(0,0,0,.18)',40,0,20);cyl(q,W/2,lowTop,w1,h1,lt,dk,ry1);unshadow(q);cyl(q,W/2,upTop,w2,h2,lt,dk,ry2);q.restore();},{anc:[W/2,g.regBot]});
  if(prod.cut)prodBox(ctx,prod,{x:W/2-w1*.5,y:g.regTop+30,w:w1,h:upTop-g.regTop-26},{sh:'rgba(0,0,0,.22)',sb:30,sy:14,ca:.3});
  else prodBox(ctx,prod,{x:W/2-w2*.5,y:g.regTop+30,w:w2,h:upTop-g.regTop-50},{r:28,border:'#fff',bw:10});
  E(ctx,'sphere',q=>sphere(q,W/2-w1*.58,upTop-40*s,44*s,h),{anc:[W/2-w1*.58,upTop-40*s]});
  E(ctx,'sphere',q=>sphere(q,W/2+w1*.56,g.regTop+150*s,30*s,h+30),{anc:[W/2+w1*.56,g.regTop+150*s]});
  E(ctx,'sphere',q=>sphere(q,W/2-w1*.42,g.regTop+70*s,18*s,h-30),{anc:[W/2-w1*.42,g.regTop+70*s]});
  const b=badgeOf(d);if(b)seal(ctx,W/2+w1*.5,upTop-60*s,80,b,{fill:ink,text:dark?C(h,.4,.15):'#fff',sh:'rgba(0,0,0,.18)'});
  drawStack(inf.items,g.sTop);
}

/* ============ 34: دست‌نویس ============ */
function drawHand(ctx,d,P,prod,logo,v){
  const pal=v===0?{bg:'#fbfaf5',line:'rgba(80,130,200,.22)',ink:'#1c1c1e',pen:'#e23b3b',hi:'rgba(255,226,64,.8)'}
    :v===1?{bg:'#d9c19b',line:null,ink:'#22170d',pen:'#1f3b8c',hi:'rgba(255,255,255,.55)'}
    :{bg:'#f6f9fd',line:'rgba(60,110,190,.16)',ink:'#14213d',pen:c(adj(P.vivid,0,0,-.06)),hi:c(adj(P.vivid,0,0,.15),.42)};
  E(ctx,'bg',q=>fillBg(q,pal.bg));
  E(ctx,'ruled',q=>{if(!pal.line)return;q.save();q.strokeStyle=pal.line;q.lineWidth=2;if(v===0){for(let y=VY0+60;y<VY1;y+=58){q.beginPath();q.moveTo(VX0,y);q.lineTo(VX1,y);q.stroke();}q.strokeStyle='rgba(226,59,59,.35)';q.beginPath();q.moveTo(VX1-110,VY0);q.lineTo(VX1-110,VY1);q.stroke();}
    else{for(let y=VY0;y<VY1;y+=46){q.beginPath();q.moveTo(VX0,y);q.lineTo(VX1,y);q.stroke();}for(let x=VX0;x<VX1;x+=46){q.beginPath();q.moveTo(x,VY0);q.lineTo(x,VY1);q.stroke();}}q.restore();});
  noise(ctx,v===1?.08:.04);
  const items=[],ti=layoutText(ctx,d.title,{w:900,max:88,min:56,maxW:860,lines:2,lh:1.2});
  if(ti)items.push({h:ti.h,draw:y=>{const L=ti.lines.length,lw=tw(ctx,ti.lines[L-1],'v',900,ti.size),ly=y+ti.size*ti.lh*(L-.5);
    E(ctx,'marker',q=>{q.save();q.translate(W/2,ly+ti.size*.12);q.rotate(-.015);q.fillStyle=pal.hi;q.beginPath();q.moveTo(-lw/2-22,-ti.size*.18);q.lineTo(lw/2+26,-ti.size*.26);q.lineTo(lw/2+18,ti.size*.36);q.lineTo(-lw/2-26,ti.size*.32);q.closePath();q.fill();q.restore();});
    E(ctx,'title',q=>drawLines(q,ti,W/2,y,{color:pal.ink}),{lines:true});}});
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:500,max:34,min:28,maxW:840,lines:2,lh:1.5});items.push({mt:12,h:ta.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,ta,W/2,y,{color:pal.ink,alpha:.78}),{lines:true})});}
  if(d.price){const po={fam:'v',w:900,size:72,cs:30,color:pal.ink,cdy:5},pw=priceW(ctx,d,po);items.push({mt:34,h:96,draw:y=>{
    priceRow(ctx,d,W/2,y+48,{size:72,color:pal.ink,oldColor:pal.ink});
    E(ctx,'circle',q=>{const R=rng(4),rx=pw/2+70,ry=64;q.save();q.strokeStyle=pal.pen;q.lineWidth=4.5;q.lineCap='round';const cx=W/2+(d.old?tw(q,d.old,'v',400,34)/2+14:0);
      handLine(q,Array.from({length:15},(_,i)=>{const a=-2.6+i/13*Math.PI*2.15;return[cx+Math.cos(a)*rx*(1+i*.012),y+48+Math.sin(a)*ry];}),R,3);q.stroke();q.restore();});}});}
  if(d.cta)items.push({mt:30,h:92,draw:y=>E(ctx,'cta',q=>{const w=tw(q,d.cta,'v',800,36)+120,R=rng(9);q.save();q.strokeStyle=pal.ink;q.lineWidth=3.5;q.lineJoin='round';handRect(q,W/2-w/2,y,w,88,R,3);q.stroke();handRect(q,W/2-w/2+5,y+4,w-6,82,R,3);q.stroke();q.restore();T(q,d.cta,W/2,y+44,{w:800,size:36,color:pal.ink});})});
  if(d.contact)items.push({mt:16,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,W/2,y+21,{w:600,size:30,color:pal.ink,alpha:.75}))});
  const any=topBar(ctx,d,logo,{ink:pal.ink});
  const sTop=BOTTOM-stackH(items),regTop=any?330:280,regBot=Math.max(regTop+260,sTop-70),rh=regBot-regTop,cy=(regTop+regBot)/2;
  const note=d.discount?`${toFa(d.discount)}٪ تخفیف!`:d.label||'تازه رسید!',nx=VX0+110,ny=regTop+50;
  let pr;
  if(prod.cut){const bx={x:W/2-300,y:regTop+60,w:640,h:rh-80},r=cutBox(prod,bx,'center'),[w0,h0]=fitIn(prod.w,prod.h,bx.w,bx.h),cy0=bx.y+bx.h/2;pr=r;
    E(ctx,'product',q=>{q.save();q.translate(W/2+20,cy0);q.rotate(.025);shadow(q,'rgba(0,0,0,.18)',24,0,10);stickerDraw(q,prod.img,0,0,w0,h0,12,'#fff');q.restore();},{anc:[r.cx,r.bottom-r.h/2]});}
  else{const bw=Math.min(600,rh*.8),bh=rh-70,x=W/2-bw/2+40,y=regTop+50;pr={x,y,w:bw,h:bh,cx:x+bw/2};E(ctx,'pic',q=>{q.save();q.translate(x+bw/2,y+bh/2);q.rotate(.03);shadow(q,'rgba(0,0,0,.2)',30,0,12);q.fillStyle='#fff';q.fillRect(-bw/2-16,-bh/2-16,bw+32,bh+32);unshadow(q);cover(q,prod.img,-bw/2,-bh/2,bw,bh);q.restore();});}
  if(!prod.cut)E(ctx,'tape',q=>{for(const[dx,rot]of[[-.36,-.5],[.36,.45]]){const x=pr.cx+dx*pr.w,y=pr.y+12;q.save();q.translate(x,y);q.rotate(rot);q.fillStyle='rgba(240,228,190,.82)';q.fillRect(-70,-22,140,44);q.restore();}});
  E(ctx,'note',q=>{q.save();q.translate(nx,ny);q.rotate(-.1);T(q,note,0,0,{fam:'l',size:52,color:pal.pen,align:'left'});q.restore();},{anc:[nx,ny]});
  E(ctx,'arrow',q=>{const R=rng(3),x0=nx+60,y0=ny+44,x1=pr.cx-pr.w*.38,y1=pr.y+pr.h*.3;q.save();q.strokeStyle=pal.pen;q.lineWidth=5;q.lineCap='round';q.lineJoin='round';
    q.beginPath();q.moveTo(x0,y0);q.bezierCurveTo(x0-30,y0+120,x1-140,y1+10,x1,y1);q.stroke();const a=Math.atan2(y1-(y1+10),x1-(x1-140));
    q.beginPath();q.moveTo(x1-Math.cos(a-.5)*30,y1-Math.sin(a-.5)*30);q.lineTo(x1,y1);q.lineTo(x1-Math.cos(a+.5)*30,y1-Math.sin(a+.5)*30);q.stroke();q.restore();});
  E(ctx,'doodle',q=>{q.save();q.fillStyle=pal.pen;sparkle(q,VX1-150,regTop+70,22,pal.pen);sparkle(q,VX1-110,regTop+120,12,pal.pen);heart(q,VX1-170,regBot-40,40,pal.pen,4);q.restore();});
  drawStack(items,sTop);
}

/* ============ 35: ریزوگراف ============ */
function drawRiso(ctx,d,P,prod,logo,v){
  const[i1,i2,paper]=v===0?['#ff48b0','#0078bf','#f3eee4']:v===1?['#ff6c2f','#00838a','#f5efe2']:[c(adj(P.vivid,0,0,.04)),c(adj(P.comp,0,0,-.12)),c(P.paper)];
  const MUL={op:'multiply'},mul=(q,f)=>{q.save();q.globalCompositeOperation='multiply';f();q.restore();};
  E(ctx,'bg',q=>fillBg(q,paper));
  const items=[],ti=layoutText(ctx,d.title,{fam:'l',w:400,max:110,min:66,maxW:880,lines:2,lh:1.12});
  if(ti)items.push({h:ti.h,draw:y=>E(ctx,'title',q=>mul(q,()=>{drawLines(q,ti,W/2+7,y+6,{color:i1});drawLines(q,ti,W/2,y,{color:i2});}),{lines:true,...MUL})});
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:600,max:34,min:28,maxW:840,lines:2,lh:1.5});items.push({mt:8,h:ta.h,draw:y=>E(ctx,'tagline',q=>mul(q,()=>drawLines(q,ta,W/2,y,{color:i2})),{lines:true,...MUL})});}
  if(d.price)items.push({mt:26,h:92,draw:y=>{const po={fam:'l',w:400,size:92,cs:32,cw:800,color:i1,ccolor:i2,cdy:6},pw=priceW(ctx,d,po),ow=d.old?tw(ctx,d.old,'v',400,36)+32:0,xr=W/2+(pw+ow)/2;
    E(ctx,'price',q=>mul(q,()=>drawPrice(q,d,xr,y+46,po)),{dyn:true,...MUL});if(d.old)E(ctx,'oldprice',q=>mul(q,()=>struck(q,d.old,xr-pw-32,y+50,{w:400,size:36,color:i2,align:'right'})),MUL);}});
  if(d.cta)items.push({mt:28,h:92,draw:y=>{const w=Math.max(400,tw(ctx,d.cta,'v',900,36)+130);E(ctx,'cta',q=>mul(q,()=>{q.fillStyle=i1;q.fillRect(W/2-w/2+10,y+8,w,88);q.fillStyle=i2;q.fillRect(W/2-w/2,y,w,88);}),MUL);
    E(ctx,'cta',q=>T(q,d.cta,W/2,y+44,{w:900,size:36,color:paper}));}});
  if(d.contact)items.push({mt:16,h:42,draw:y=>E(ctx,'contact',q=>mul(q,()=>T(q,d.contact,W/2,y+21,{w:700,size:30,color:i2})),MUL)});
  const any=topBar(ctx,d,logo,{ink:i2});
  const sTop=BOTTOM-stackH(items),regTop=any?330:280,regBot=Math.max(regTop+260,sTop-60),rh=regBot-regTop,cy=(regTop+regBot)/2,R=Math.min(390,rh*.48);
  E(ctx,'halftone',q=>mul(q,()=>{const hx=W/2+R*.55,hy=cy-R*.35,HR=R*1.05;q.fillStyle=i2;for(let y=hy-HR;y<hy+HR;y+=24)for(let x=hx-HR;x<hx+HR;x+=24){const dd=Math.hypot(x-hx,y-hy)/HR;if(dd>1)continue;q.beginPath();q.arc(x,y,10*(1-dd)+.5,0,Math.PI*2);q.fill();}}),MUL);
  E(ctx,'shape',q=>mul(q,()=>{q.beginPath();q.arc(W/2-R*.3,cy+R*.12,R*.92,0,Math.PI*2);q.fillStyle=i1;q.fill();}),{anc:[W/2-R*.3,cy],...MUL});
  if(prod.cut){const pb={x:W/2-R*1.05,y:regTop+20,w:R*2.1,h:rh-30},r=cutBox(prod,pb);
    E(ctx,'ghost',q=>mul(q,()=>q.drawImage(silhouette(prod.img,r.w,r.h,i2),r.x+16,r.y+12,r.w,r.h)),MUL);prodBox(ctx,prod,pb,{sh:null,contact:false});}
  else{const bw=Math.min(620,rh*.82),bh=rh-40,x=W/2-bw/2,y=regTop+20;E(ctx,'ghost',q=>mul(q,()=>{q.fillStyle=i2;q.fillRect(x+18,y+14,bw,bh);}),MUL);prodBox(ctx,prod,{x,y,w:bw,h:bh},{r:0,psh:null});}
  E(ctx,'marks',q=>{q.save();q.strokeStyle=i2;q.lineWidth=2;for(const[x,y]of[[VX0+70,regBot+20],[VX1-70,regTop-10]]){q.beginPath();q.arc(x,y,14,0,Math.PI*2);q.moveTo(x-26,y);q.lineTo(x+26,y);q.moveTo(x,y-26);q.lineTo(x,y+26);q.stroke();}q.restore();});
  const b=badgeOf(d);if(b){const x=W/2+R*.95,y=regTop+80;E(ctx,'badge',q=>mul(q,()=>{q.beginPath();q.arc(x+8,y+6,84,0,Math.PI*2);q.fillStyle=i2;q.fill();q.beginPath();q.arc(x,y,84,0,Math.PI*2);q.fillStyle=i1;q.fill();}),{anc:[x,y],...MUL});
    E(ctx,'badge',q=>sealText(q,x,y,82,b,{fam:'l',fw:400,text:paper}),{anc:[x,y]});}
  noise(ctx,.1);
  drawStack(items,sTop);
}

/* ============ 36: تایپوگرافی ============ */
function drawTypo(ctx,d,P,prod,logo,v){
  const bg=v===0?c(P.vivid):v===1?'#0d0d0e':c(P.paper),ink=v===0?onC(P.vivid):v===1?'#fff':c(P.deep),sub=v===0?ink:v===1?'rgba(255,255,255,.7)':C(P.h,.2,.38),ty=v===1?c(adj(P.vivid,0,0,.08)):ink;
  E(ctx,'bg',q=>fillBg(q,bg));noise(ctx,.04);
  const word=((d.brand||d.title||'جدید').trim()).slice(0,22);
  const inf=info(ctx,d,{title:{w:900,max:84,min:54,color:ink},tag:{size:34,color:sub},price:{size:74,color:ink,ccolor:sub},
    cta:{fill:v===1?c(P.vivid):ink,color:v===1?onC(P.vivid):bg,fw:900,minW:420},contact:{color:sub}});
  const sTop=BOTTOM-inf.h,z=170,rowH=182,top=(logo||d.brand||d.contact)?300:VY0-20,step=tw(ctx,word,'l',400,z)+z*.7;
  const vx0=VX0,vx1=VX1,vy0=VY0;
  let k=0;for(let y=top;y<sTop-60;y+=rowH,k++){const kk=k,yy=y+rowH/2,fill=kk%2===1,dir=kk%2?1:-1;
    E(ctx,'type',q=>{const off=(((kk*.37+dir*AV.scroll)%1)+1)%1*step;q.save();q.beginPath();q.rect(vx0,vy0,vx1-vx0,sTop-60-vy0);q.clip();setF(q,'l',400,z);q.textAlign='center';q.textBaseline='middle';try{q.direction='rtl';}catch(e){}
      for(let x=vx0-step+off;x<vx1+step;x+=step){if(fill){q.globalAlpha=v===1?.22:.16;q.fillStyle=ty;q.fillText(word,x,yy+z*.06);}else{q.globalAlpha=v===1?.6:.45;q.lineWidth=2.5;q.strokeStyle=ty;q.strokeText(word,x,yy+z*.06);}}q.restore();},{dyn:true});}
  E(ctx,'panel',q=>{q.fillStyle=bg;q.fillRect(VX0,sTop-60,VX1-VX0,VY1-sTop+60);q.fillStyle=ink;q.fillRect(VX0,sTop-60,VX1-VX0,5);});
  const any=topBar(ctx,d,logo,{ink,chip:v===0&&lum(P.vivid)<.45||v===1?'rgba(255,255,255,.94)':null});
  const regTop=any?330:280,regBot=sTop-100;
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,760,regBot-regTop),cy=(regTop+regBot)/2;E(ctx,'product',q=>{q.save();q.translate(W/2,cy);shadow(q,'rgba(0,0,0,.35)',40,0,22);stickerDraw(q,prod.img,0,0,w,h,v===1?0.01:14,'#fff');q.restore();},{anc:[W/2,cy]});}
  else prodBox(ctx,prod,{x:W/2-330,y:regTop+10,w:660,h:regBot-regTop-10},{r:0,border:ink,bw:8});
  const b=badgeOf(d);if(b)seal(ctx,W/2+330,regTop+90,90,b,{fill:v===1?c(P.vivid):ink,text:v===1?onC(P.vivid):bg});
  drawStack(inf.items,sTop);
}

/* ============ 37: کروم ============ */
const chromeG=(q,x0,y0,x1,y1)=>lin(q,x0,y0,x1,y1,[[0,'#ffffff'],[.18,'#c9ced6'],[.36,'#6e7682'],[.5,'#f4f6f9'],[.68,'#8b939e'],[.85,'#e6e9ee'],[1,'#5d6570']]);
function drawChrome(ctx,d,P,prod,logo,v){
  const light=v===2,b0=v===0?'#0a0a10':v===1?'#c7b3ff':'#f1f3f6',b1=v===0?'#020204':v===1?'#5b3bf0':'#c6ccd6',ink=light?'#151821':'#fff',sub=light?'#4d5566':'rgba(255,255,255,.72)';
  E(ctx,'bg',q=>{fillBg(q,lin(q,0,VY0,0,VY1,[[0,b0],[1,b1]]));});
  E(ctx,'aura',q=>{blob(q,VX0+200,VY0+(VY1-VY0)*.3,560,P.vivid,v===0?.5:.4);blob(q,VX1-160,VY0+(VY1-VY0)*.62,520,P.comp,v===0?.4:.32);blob(q,W/2,VY0+(VY1-VY0)*.5,420,[P.h+60,.8,.6],.25);});
  noise(ctx,.05);
  const inf=info(ctx,d,{title:{fam:'l',w:400,max:104,min:62,color:light?ink:'#fff'},tag:{size:34,color:sub},price:{size:74,color:ink,ccolor:sub},
    cta:{grad:['#ffffff','#b9c0ca'],color:'#151821',fw:900,minW:420,sh:'rgba(0,0,0,.35)'},contact:{color:sub}});
  if(!light){const t=inf.items[0];if(d.title&&t){const lay=layoutText(ctx,d.title,{fam:'l',w:400,max:104,min:62,maxW:900,lines:2,lh:1.18});t.draw=y=>E(ctx,'title',q=>drawLines(q,lay,W/2,y,{color:chromeG(q,0,y,0,y+lay.h),sh:{c:'rgba(0,0,0,.45)',b:18,y:6}}),{lines:true});}}
  const any=topBar(ctx,d,logo,{ink,chip:light?null:'rgba(255,255,255,.94)'});
  const g=regionOf(inf,any,64),R=clamp(g.rh*.38,170,340),cy=g.cy;
  E(ctx,'ring',q=>{q.save();q.lineWidth=R*.16;let gr;try{gr=q.createConicGradient(0,W/2,cy);[[0,'#fff'],[.12,'#7c8591'],[.3,'#eef1f5'],[.48,'#5f6774'],[.62,'#f6f8fb'],[.8,'#8c95a1'],[1,'#fff']].forEach(([o,cc])=>gr.addColorStop(o,cc));}catch(e){gr=chromeG(q,W/2-R,cy-R,W/2+R,cy+R);}
    q.strokeStyle=gr;shadow(q,'rgba(0,0,0,.35)',30,0,14);q.beginPath();q.arc(W/2,cy,R,0,Math.PI*2);q.stroke();q.restore();},{anc:[W/2,cy]});
  const cs=(x,y,r)=>E(ctx,'cstar',q=>{q.save();shadow(q,'rgba(0,0,0,.3)',20,0,8);sparkle(q,x,y,r,chromeG(q,x-r,y-r,x+r,y+r));unshadow(q);q.strokeStyle='rgba(255,255,255,.8)';q.lineWidth=2;q.stroke();q.restore();},{anc:[x,y]});
  cs(VX0+170,g.regTop+110,82);cs(VX1-150,g.regBot-170,58);cs(VX1-230,g.regTop+50,26);cs(VX0+130,g.regBot-50,32);
  if(prod.cut)prodBox(ctx,prod,{x:W/2-R*.85,y:cy-R*.95,w:R*1.7,h:R*1.8},{sh:'rgba(0,0,0,.4)',sb:44,sy:22,glow:c(P.vivid,.55),gb:90,contact:false});
  else prodBox(ctx,prod,{x:W/2-R*.86,y:cy-R*.86,w:R*1.72,h:R*1.72},{shape:'circle',border:'#e9edf2',bw:6});
  const b=badgeOf(d);if(b)seal(ctx,W/2+R*.92,cy-R*.86,82,b,{fill:'#f4f6f9',text:'#151821',sh:'rgba(0,0,0,.35)'});
  drawStack(inf.items,g.sTop);
}

/* ============ 38: سینمایی ============ */
function drawCinema(ctx,d,P,prod,logo,v){
  const pal=v===0?{bg:'#140d07',lit:'rgba(255,190,110,',ink:'#fff3e2',sub:'#ffe082',acc:'#ffb35c'}:v===1?{bg:'#051519',lit:'rgba(80,220,225,',ink:'#eafcff',sub:'#ffd166',acc:'#ff9a3c'}:{bg:'#0b0b0b',lit:'rgba(255,255,255,',ink:'#ffffff',sub:'#f2f2f2',acc:'#ffffff'};
  const photo=!prod.cut,story=VY0===0;
  if(photo){E(ctx,'photo',q=>cover(q,prod.img,VX0,VY0,VX1-VX0,VY1-VY0));E(ctx,'shade',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,'rgba(0,0,0,.5)'],[.35,'rgba(0,0,0,.1)'],[.55,'rgba(0,0,0,.35)'],[1,'rgba(0,0,0,.92)']])));}
  else E(ctx,'bg',q=>{fillBg(q,pal.bg);const gr=q.createRadialGradient(W/2,VY0+(VY1-VY0)*.4,50,W/2,VY0+(VY1-VY0)*.5,(VY1-VY0)*.75);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'rgba(0,0,0,.7)');q.fillStyle=gr;q.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);});
  const items=[];
  const pres=logo?null:d.brand?`${d.brand} تقدیم می‌کند`:null;
  if(logo)items.push({h:92,draw:y=>E(ctx,'brand',q=>drawLogo(q,logo,W/2,y+40,220,80,'rgba(255,255,255,.94)'))});
  else if(pres)items.push({h:46,draw:y=>E(ctx,'brand',q=>T(q,pres,W/2,y+23,{w:500,size:30,color:pal.ink,alpha:.75}))});
  items.push({mt:14,h:34,draw:y=>E(ctx,'rating',q=>{q.save();q.fillStyle=pal.acc;for(let i=-2;i<=2;i++){starP(q,W/2+i*40,y+17,15,5,.45);q.fill();}q.restore();})});
  const ti=layoutText(ctx,d.title,{fam:'m',w:600,max:120,min:64,maxW:900,lines:2,lh:1.04});
  if(ti)items.push({mt:12,h:ti.h,draw:y=>E(ctx,'title',q=>drawLines(q,ti,W/2,y,{color:pal.ink,dy:-.04,sh:{c:pal.lit+'.45)',b:30}}),{lines:true})});
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:600,max:34,min:28,maxW:860,lines:2,lh:1.5});items.push({mt:14,h:ta.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,ta,W/2,y,{color:pal.sub,sh:{c:'rgba(0,0,0,.9)',b:6,y:2}}),{lines:true})});}
  if(d.price)items.push({mt:26,h:84,draw:y=>priceRow(ctx,d,W/2,y+42,{size:70,color:pal.ink,ccolor:pal.ink,oldColor:'rgba(255,255,255,.6)'})});
  if(d.cta)items.push({mt:28,h:90,draw:y=>ctaBtn(ctx,d.cta,W/2,y,{h:90,style:'outline',stroke:pal.acc,lw:2.5,color:pal.ink,fw:700,r:8,minW:380})});
  if(d.contact)items.push({mt:16,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,W/2,y+21,{w:500,size:30,color:'rgba(255,255,255,.7)'}))});
  const sTop=BOTTOM-stackH(items),bar=story?140:0,regTop=VY0+bar+60,regBot=Math.max(regTop+260,sTop-50);
  if(!photo){E(ctx,'beam',q=>{q.save();q.fillStyle=lin(q,0,VY0,0,regBot,[[0,pal.lit+'.0)'],[.3,pal.lit+'.14)'],[1,pal.lit+'.05)']]);q.beginPath();q.moveTo(W/2-60,VY0);q.lineTo(W/2+60,VY0);q.lineTo(W/2+460,regBot+40);q.lineTo(W/2-460,regBot+40);q.closePath();q.fill();q.restore();});
    E(ctx,'dust',q=>{const R=rng(13);for(let i=0;i<40;i++){const t=R(),y=VY0+t*(regBot-VY0),hw=60+t*400,x=W/2+(R()-.5)*2*hw;q.beginPath();q.arc(x,y,1+R()*2.2,0,Math.PI*2);q.fillStyle=pal.lit+(.25+R()*.4)+')';q.fill();}});
    prodBox(ctx,prod,{x:W/2-380,y:regTop+20,w:760,h:regBot-regTop-20},{sh:'rgba(0,0,0,.7)',sb:60,sy:30,glow:pal.lit+'.3)',gb:120,ca:.6});}
  noise(ctx,.09);
  if(bar)E(ctx,'bars',q=>{q.fillStyle='#000';q.fillRect(VX0,VY0,VX1-VX0,bar);q.fillRect(VX0,VY1-90,VX1-VX0,90);});
  const b=badgeOf(d);if(b)seal(ctx,W/2+340,regTop+90,84,b,{fill:pal.acc,text:'#111',sh:'rgba(0,0,0,.5)'});
  drawStack(items,sTop);
}

/* ============ 39: فقط امروز ============ */
function drawToday(ctx,d,P,prod,logo,v){
  const pal=v===0?{b0:'#e8282f',b1:'#a9121b',ink:'#fff',sub:'rgba(255,255,255,.82)',acc:'#ffd84d',ray:'rgba(255,255,255,.07)',trk:'rgba(255,255,255,.22)',accInk:'#3a0b0b'}
    :v===1?{b0:'#18181b',b1:'#070708',ink:'#fff',sub:'rgba(255,255,255,.7)',acc:c(adj(P.vivid,0,0,.06)),ray:'rgba(255,255,255,.04)',trk:'rgba(255,255,255,.16)',accInk:onC(P.vivid)}
    :{b0:'#ffffff',b1:'#efefef',ink:'#141414',sub:'#555',acc:'#e3262f',ray:'rgba(0,0,0,.035)',trk:'rgba(0,0,0,.12)',accInk:'#fff'};
  E(ctx,'bg',q=>fillBg(q,lin(q,0,VY0,0,VY1,[[0,pal.b0],[1,pal.b1]])));
  const inf=info(ctx,d,{title:{w:900,max:84,min:54,color:pal.ink},tag:{size:34,color:pal.sub},price:{fam:'l',w:400,size:100,cw:900,color:pal.acc,ccolor:pal.ink},
    cta:{fill:pal.acc,color:pal.accInk,fw:900,minW:440,arrow:true},contact:{color:pal.sub}});
  topLine(ctx,inf,'فقط امروز!',{size:76,color:pal.acc,mt:6});
  const any=topBar(ctx,d,logo,{ink:pal.ink,chip:v===2?null:'rgba(255,255,255,.94)'});
  const g=regionOf(inf,any,70),R=clamp(g.rh*.4,170,330),cx=W/2,cy=g.cy+20;
  E(ctx,'rays',q=>{q.save();q.translate(cx,cy);q.rotate(AV.scroll*Math.PI*2/12);q.fillStyle=pal.ray;for(let i=0;i<12;i++){q.rotate(Math.PI*2/12);q.beginPath();q.moveTo(0,0);q.lineTo(-90,-1400);q.lineTo(90,-1400);q.closePath();q.fill();}q.restore();},{dyn:true});
  E(ctx,'dial',q=>{q.save();q.strokeStyle=pal.trk;q.lineWidth=R*.07;q.beginPath();q.arc(cx,cy,R,0,Math.PI*2);q.stroke();q.strokeStyle=pal.ink;q.lineCap='round';
    for(let i=0;i<60;i++){const a=i/60*Math.PI*2,l=i%5?12:26,r0=R+R*.07+10;q.lineWidth=i%5?3:6;q.globalAlpha=i%5?.45:.9;q.beginPath();q.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);q.lineTo(cx+Math.cos(a)*(r0+l),cy+Math.sin(a)*(r0+l));q.stroke();}
    q.globalAlpha=1;q.fillStyle=pal.ink;const ty=cy-R-R*.07-50;q.beginPath();rr(q,cx-34,ty-24,68,30,8);q.fill();q.fillRect(cx-12,ty+4,24,18);
    q.save();q.translate(cx,cy);q.rotate(-Math.PI/4);q.fillRect(-14,-R-R*.07-46,28,26);q.restore();q.restore();},{anc:[cx,cy]});
  E(ctx,'progress',q=>{q.save();q.strokeStyle=pal.acc;q.lineWidth=R*.07;q.lineCap='round';q.beginPath();q.arc(cx,cy,R,-Math.PI/2,Math.PI);q.stroke();q.restore();},{anc:[cx,cy]});
  if(prod.cut)prodBox(ctx,prod,{x:cx-R*.78,y:cy-R*.82,w:R*1.56,h:R*1.6},{sh:'rgba(0,0,0,.35)',sb:40,sy:20,contact:false});
  else prodBox(ctx,prod,{x:cx-R*.84,y:cy-R*.84,w:R*1.68,h:R*1.68},{shape:'circle',psh:null});
  const b=badgeOf(d);if(b)seal(ctx,cx-R*.95,cy+R*.62,90,b,{fill:pal.acc,text:pal.accInk,sh:'rgba(0,0,0,.3)'});
  drawStack(inf.items,g.sTop);
}

/* ============ 40: کوپن ============ */
function couponPath(q,x0,y0,x1,y1,yT,n,R){q.beginPath();q.moveTo(x0+R,y0);q.lineTo(x1-R,y0);q.arcTo(x1,y0,x1,y0+R,R);q.lineTo(x1,yT-n);q.arc(x1,yT,n,-Math.PI/2,Math.PI/2,true);q.lineTo(x1,y1-R);q.arcTo(x1,y1,x1-R,y1,R);
  q.lineTo(x0+R,y1);q.arcTo(x0,y1,x0,y1-R,R);q.lineTo(x0,yT+n);q.arc(x0,yT,n,Math.PI/2,-Math.PI/2,true);q.lineTo(x0,y0+R);q.arcTo(x0,y0,x0+R,y0,R);q.closePath();}
function drawCoupon(ctx,d,P,prod,logo,v){
  const pal=v===0?{bg:c(P.vivid),pat:onC(P.vivid)==='#fff'?'rgba(255,255,255,.12)':'rgba(0,0,0,.08)',cp:'#fffdf8',ink:c(P.deep),sub:C(P.h,.15,.42),acc:c(adj(P.vivid,0,0,-.04)),accInk:onC(P.vivid),top:onC(P.vivid)}
    :v===1?{bg:'#1d1d1f',pat:'rgba(255,255,255,.07)',cp:'#ffd84d',ink:'#1d1d1f',sub:'#5c4a12',acc:'#1d1d1f',accInk:'#ffd84d',top:'#fff'}
    :{bg:c(P.paper),pat:c(P.deep,.07),cp:c(P.deep),ink:'#fff',sub:'rgba(255,255,255,.72)',acc:c(P.vivid),accInk:onC(P.vivid),top:c(P.deep)};
  E(ctx,'bg',q=>{fillBg(q,pal.bg);});
  E(ctx,'pattern',q=>{const R=rng(5);for(let y=VY0+40;y<VY1;y+=150)for(let x=VX0+40+((y/150)%2)*75;x<VX1;x+=150)T(q,'٪',x+wob(R,14),y+wob(R,14),{fam:'l',size:70,color:pal.pat});});
  noise(ctx,.04);
  const inf=info(ctx,d,{maxW:820,title:{w:900,max:80,min:50,color:pal.ink,maxW:820},tag:{size:32,color:pal.sub,maxW:820},price:{size:72,color:pal.ink,ccolor:pal.sub},
    cta:{fill:pal.acc,color:pal.accInk,fw:900,minW:420,r:18},contact:{color:pal.sub}});
  const any=topBar(ctx,d,logo,{ink:pal.top,chip:v===1?'rgba(255,255,255,.94)':null});
  const x0=70,x1=1010,y0=any?320:270,y1=BOTTOM+20,yT=y1-inf.h-80,n=34;
  E(ctx,'card',q=>{q.save();couponPath(q,x0,y0,x1,y1,yT,n,36);shadow(q,'rgba(0,0,0,.28)',50,0,24);q.fillStyle=pal.cp;q.fill();q.restore();});
  E(ctx,'cut',q=>{q.save();q.strokeStyle=v===2?'rgba(255,255,255,.45)':'rgba(0,0,0,.28)';q.lineWidth=3;q.setLineDash([18,14]);q.beginPath();q.moveTo(x0+n+90,yT);q.lineTo(x1-n-16,yT);q.stroke();q.setLineDash([]);
    const sx=x0+n+44;q.lineWidth=3.5;q.strokeStyle=pal.ink;for(const s2 of[-1,1]){q.beginPath();q.arc(sx-14,yT+s2*13,9,0,Math.PI*2);q.stroke();q.beginPath();q.moveTo(sx-6,yT+s2*8);q.lineTo(sx+30,yT-s2*12);q.stroke();}q.restore();});
  const pb={x:x0+70,y:y0+60,w:x1-x0-140,h:yT-y0-100};
  if(prod.cut)prodBox(ctx,prod,pb,{sh:'rgba(0,0,0,.22)',sb:40,sy:20,ca:.2});else prodBox(ctx,prod,{x:x0+40,y:y0+40,w:x1-x0-80,h:yT-y0-80},{r:24,psh:null});
  const b=badgeOf(d);if(b)E(ctx,'badge',q=>{const x=x1-60,y=y0+40;q.save();rr(q,x-230,y,230,b.small?150:110,22);q.fillStyle=pal.acc;q.fill();q.restore();
    let z=b.small?78:46;while(z>26&&tw(q,b.big,'l',400,z)>200)z-=2;T(q,b.big,x-115,y+(b.small?62:55),{fam:'l',size:z,color:pal.accInk});if(b.small)T(q,b.small,x-115,y+122,{w:800,size:28,color:pal.accInk});});
  drawStack(inf.items,yT+50);
}

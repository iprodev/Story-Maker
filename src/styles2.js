/* ============ shared building blocks for styles 5-20 ============ */
function shadow(ctx,col,b,x=0,y=0){ctx.shadowColor=col;ctx.shadowBlur=b*RS;ctx.shadowOffsetX=x*RS;ctx.shadowOffsetY=y*RS;}
function unshadow(ctx){ctx.shadowColor='rgba(0,0,0,0)';ctx.shadowBlur=0;ctx.shadowOffsetX=0;ctx.shadowOffsetY=0;}
function fillBg(ctx,f){ctx.fillStyle=f;ctx.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);}
function lin(ctx,x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
const onC=t=>lum(t)>.45?C(t[0],clamp(t[1]*.7,.1,.7),.1):'#fff';
function topBar(ctx,d,logo,o){let any=false;const y=o.y||252;
  if(logo){const[w]=fitIn(logo.width,logo.height,200,72);E(ctx,'brand',q=>drawLogo(q,logo,1010-w/2-(o.chip?24:0),y,200,72,o.chip||null));any=true;}
  else if(d.brand&&o.brand!==false){E(ctx,'brand',q=>T(q,d.brand,1010,y,{w:900,size:32,color:o.ink,align:'right'}));any=true;}
  if(o.contact!==false&&d.contact){E(ctx,'tcontact',q=>T(q,d.contact,70,y,{w:600,size:28,color:o.ink2||o.ink,align:'left'}));any=true;}
  return any;}
function priceRow(ctx,d,x,y,o){
  const po={fam:o.fam||'v',w:o.w||900,size:o.size,cs:o.cs||Math.round(o.size*.4),cw:o.cw||600,color:o.color,ccolor:o.ccolor||o.color,cdy:o.size*.06,sh:o.sh};
  const pw=priceW(ctx,d,po),os=o.oldSize||Math.max(28,Math.round(o.size*.46)),gap=o.size*.38;
  const ow=d.old?tw(ctx,d.old,'v',400,os)+gap:0,tot=pw+ow;
  const xr=o.align==='right'?x:o.align==='left'?x+tot:x+tot/2;
  E(ctx,'price',q=>drawPrice(q,d,xr,y,po),{dyn:true});
  if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,xr-pw-gap,y+o.size*.06,{w:400,size:os,color:o.oldColor||o.ccolor||o.color,align:'right',alpha:.85}));
  if(o.underline)E(ctx,'underline',ctx=>{ctx.save();ctx.strokeStyle=o.underline;ctx.lineWidth=o.size*.09;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(xr,y+o.size*.62);ctx.quadraticCurveTo(xr-pw*.5,y+o.size*.42,xr-pw,y+o.size*.66);ctx.stroke();ctx.restore();});
  return tot;}
function ctaBtn(ctx0,s,x,y,o){
  const h=o.h||96,z=o.size||Math.round(h*.36),fw=o.fw||800,aw=o.arrow?z*1.3:0,tw0=tw(ctx0,s,'v',fw,z);
  const w=Math.max(o.minW||0,tw0+(o.padX??h*1.2)+aw),x0=o.align==='right'?x-w:o.align==='left'?x:x-w/2,r=o.r??h/2;
  E(ctx0,'cta',ctx=>{ctx.save();rr(ctx,x0,y,w,h,r);
  if(o.style==='outline'){ctx.lineWidth=o.lw||2.5;ctx.strokeStyle=o.stroke||o.color;ctx.stroke();}
  else if(o.style!=='text'){if(o.sh)shadow(ctx,o.sh,30,0,12);
    ctx.fillStyle=o.grad?lin(ctx,x0,0,x0+w,0,[[0,o.grad[0]],[1,o.grad[1]]]):o.fill;ctx.fill();}
  ctx.restore();
  const cs=x0+(w-tw0-aw)/2;
  if(o.arrow)arrow(ctx,cs,y+h/2,z*.9,o.color,Math.max(2.5,z*.08));
  T(ctx,s,cs+aw+tw0/2,y+h/2,{w:fw,size:z,color:o.color});});return w;}
function info(ctx,d,o){
  const items=[],x=o.x??W/2,al=o.align||'center',mw=o.maxW||900;
  if(o.title!==false&&d.title){const t=o.title||{};const lay=layoutText(ctx,d.title,{fam:t.fam||'v',w:t.w||900,max:t.max||92,min:t.min||54,maxW:t.maxW||mw,lines:t.lines||2,lh:t.lh||1.18});
    items.push({h:lay.h,draw:y=>E(ctx,'title',q=>drawLines(q,lay,x,y,{align:al,color:t.color,dy:t.dy||0,sh:t.sh}),{lines:true})});}
  if(o.tag!==false&&d.tagline){const t=o.tag||{};const z=t.size||34;const lay=layoutText(ctx,d.tagline,{fam:t.fam||'v',w:t.w||400,max:z,min:Math.min(z,28),maxW:t.maxW||mw,lines:t.lines||2,lh:t.lh||1.55});
    items.push({mt:t.mt??10,h:lay.h,draw:y=>E(ctx,'tagline',q=>drawLines(q,lay,x,y,{align:al,color:t.color}),{lines:true})});}
  if(o.price!==false&&d.price){const p=o.price||{};const z=p.size||72;
    items.push({mt:p.mt??28,h:z*1.22,draw:y=>priceRow(ctx,d,x,y+z*.6,{...p,align:al,size:z})});}
  if(o.cta!==false&&d.cta){const b=o.cta||{};const h=b.h||94;
    items.push({mt:b.mt??30,h,draw:y=>ctaBtn(ctx,d.cta,x,y,{...b,align:al,h})});}
  if(o.contact!==false&&d.contact){const k=o.contact||{};items.push({mt:k.mt??18,h:42,draw:y=>E(ctx,'contact',q=>T(q,d.contact,x,y+21,{w:k.w||500,size:k.size||30,color:k.color,align:al}))});}
  return{items,h:stackH(items)};}
function prodBox(ctx,prod,b,o={}){
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,b.w,b.h);const cx=b.x+b.w/2,bottom=o.valign==='center'?b.y+b.h/2+h/2:b.y+b.h;
    if(o.contact!==false)E(ctx,'pshadow',q=>contactShadow(q,cx,bottom-4,w*.9,o.ca??.3));
    E(ctx,'product',q=>drawCut(q,prod.img,cx,bottom,w,h,{sh:o.sh===undefined?'rgba(0,0,0,.28)':o.sh,sb:o.sb??56,sy:o.sy??30,glow:o.glow,gb:o.gb,rot:o.rot}));
    return{x:cx-w/2,y:bottom-h,w,h};}
  const shp=o.shape||'rect',cx=b.x+b.w/2,cy=b.y+b.h/2;
  E(ctx,'product',ctx=>{const path=()=>{if(shp==='circle'){ctx.beginPath();ctx.arc(cx,cy,Math.min(b.w,b.h)/2,0,Math.PI*2);}else if(shp==='arch')archP(ctx,b.x,b.y,b.w,b.h);else if(typeof shp==='function')shp();else rr(ctx,b.x,b.y,b.w,b.h,o.r??40);};
  ctx.save();if(o.rot){ctx.translate(cx,cy);ctx.rotate(o.rot);ctx.translate(-cx,-cy);}
  if(o.psh!==null){ctx.save();path();shadow(ctx,o.psh||'rgba(0,0,0,.3)',o.psb??50,0,o.psy??24);ctx.fillStyle=o.border||'#000';ctx.fill();ctx.restore();}
  ctx.save();path();ctx.clip();
  if(shp==='circle'){const s=Math.min(b.w,b.h);cover(ctx,prod.img,cx-s/2,cy-s/2,s,s);}else cover(ctx,prod.img,b.x,b.y,b.w,b.h);
  ctx.restore();
  if(o.border){ctx.save();path();ctx.lineWidth=o.bw||14;ctx.strokeStyle=o.border;ctx.stroke();ctx.restore();}
  ctx.restore();});return{x:b.x,y:b.y,w:b.w,h:b.h};}
function sparkle(ctx,x,y,r,col){ctx.beginPath();ctx.moveTo(x,y-r);ctx.quadraticCurveTo(x,y,x+r,y);ctx.quadraticCurveTo(x,y,x,y+r);ctx.quadraticCurveTo(x,y,x-r,y);ctx.quadraticCurveTo(x,y,x,y-r);ctx.closePath();ctx.fillStyle=col;ctx.fill();}
function blobPath(ctx,cx,cy,r,seed,amp=.16,n=7){const R=rng(seed),pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=r*(1-amp+R()*amp*2);pts.push([cx+Math.cos(a)*q,cy+Math.sin(a)*q]);}
  ctx.beginPath();for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];if(!i)ctx.moveTo(p1[0],p1[1]);
    ctx.bezierCurveTo(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6,p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6,p2[0],p2[1]);}ctx.closePath();}
function leaf(ctx,x,y,len,rot,col){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.5,-len*.34,len,0);ctx.quadraticCurveTo(len*.5,len*.34,0,0);ctx.fillStyle=col;ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.35)';ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(len*.06,0);ctx.lineTo(len*.88,0);ctx.stroke();ctx.restore();}
function star8(ctx,x,y,r){ctx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.66:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}ctx.closePath();}
function hexP(ctx,x,y,r){ctx.beginPath();for(let i=0;i<6;i++){const a=Math.PI/6+i*Math.PI/3;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}ctx.closePath();}
function pArch(ctx,x,y,w,h){const R=w*.78,dx=w/2-R,spring=y+Math.sqrt(R*R-dx*dx),ax=x+w/2;
  ctx.beginPath();ctx.moveTo(x,y+h);ctx.lineTo(x,spring);ctx.arc(x+R,spring,R,Math.PI,Math.atan2(y-spring,ax-(x+R)),false);
  ctx.arc(x+w-R,spring,R,Math.atan2(y-spring,ax-(x+w-R)),0,false);ctx.lineTo(x+w,y+h);ctx.closePath();}
function band(ctx0,cy,rot,fill,ink,text,h=104){E(ctx0,'band',ctx=>{ctx.save();ctx.translate(W/2,cy);ctx.rotate(rot);shadow(ctx,'rgba(0,0,0,.25)',24,0,10);ctx.fillStyle=fill;ctx.fillRect(-1000,-h/2,2000,h);unshadow(ctx);
  if(text){const z=h*.42,w0=tw(ctx,text,'v',900,z),step=w0+z*2.4,off=((AV.scroll%1)+1)%1*step;for(let x=-1000-step+off;x<1000;x+=step){T(ctx,text,x+w0/2,0,{w:900,size:z,color:ink});sparkle(ctx,x+w0+z*1.2,0,z*.36,ink);}}
  ctx.restore();},{dyn:true});}
function sphere(ctx,x,y,r,hue){const g=ctx.createRadialGradient(x-r*.35,y-r*.4,r*.05,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(.35,C(hue,.8,.82));g.addColorStop(1,C(hue,.6,.5));
  ctx.save();shadow(ctx,C(hue,.6,.4,.35),30,0,14);ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=g;ctx.fill();ctx.restore();}
function neonText(ctx,s,x,y,o){const base={fam:o.fam||'v',w:o.w||900,size:o.size,align:o.align||'center'};
  T(ctx,s,x,y,{...base,color:o.core,sh:{c:o.glow,b:60}});T(ctx,s,x,y,{...base,color:o.core,sh:{c:o.glow,b:22}});T(ctx,s,x,y,{...base,color:o.core});}
function neonStroke(ctx,path,col,lw){ctx.save();path();ctx.lineWidth=lw;ctx.strokeStyle=col;shadow(ctx,col,60);ctx.stroke();shadow(ctx,col,20);ctx.stroke();unshadow(ctx);ctx.lineWidth=lw*.35;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.stroke();ctx.restore();}
function outlineText(ctx,s,x,y,o){ctx.save();setF(ctx,o.fam||'l',o.w||400,o.size);ctx.textAlign=o.align||'center';ctx.textBaseline='middle';try{ctx.direction=FA_RE.test(s)?'rtl':'ltr';}catch(e){}
  const yy=y+(o.dy||0)*o.size;ctx.lineJoin='round';ctx.lineWidth=o.size*(o.sw||.16);ctx.strokeStyle=o.stroke;if(o.sh)shadow(ctx,o.sh,0,o.sx||0,o.sy||10);ctx.strokeText(s,x,yy);unshadow(ctx);
  ctx.fillStyle=o.fill;ctx.fillText(s,x,yy);ctx.restore();}

/* ============ 5: diagonal split ============ */
function drawDiag(ctx,d,P,prod,logo,v){
  const topC=v===1?P.deep:v===2?P.dark:P.paper,botT=v===2?P.soft:P.vivid,inkTop=v===0?c(P.deep):'#fff',onBot=onC(botT);
  E(ctx,'bg',q=>fillBg(q,c(topC)));if(v)E(ctx,'glow',q=>blob(q,860,360,640,P.vivid,.28));else E(ctx,'glow',q=>softLight(q,260,280,760,'rgba(255,255,255,.8)'));
  const yL=1250,yR=690;
  const yAt=x=>yL+(yR-yL)*x/W;
  E(ctx,'slab',q=>{q.beginPath();q.moveTo(VX0,yAt(VX0));q.lineTo(VX1,yAt(VX1));q.lineTo(VX1,H);q.lineTo(VX0,H);q.closePath();q.fillStyle=lin(q,0,yR,W,H,[[0,c(botT)],[1,c(adj(botT,0,0,-.1))]]);q.fill();});
  E(ctx,'line',q=>{q.save();q.strokeStyle=v===0?c(P.vivid,.55):'rgba(255,255,255,.35)';q.lineWidth=3;q.beginPath();q.moveTo(VX0,yAt(VX0)-50);q.lineTo(VX1,yAt(VX1)-50);q.stroke();q.restore();});
  E(ctx,'dots',q=>{q.save();q.fillStyle=v===0?c(P.deep,.18):'rgba(255,255,255,.18)';for(let i=0;i<6;i++)for(let j=0;j<4;j++){q.beginPath();q.arc(80+i*36,560+j*36,4,0,7);q.fill();}q.restore();});
  noise(ctx,.05);
  topBar(ctx,d,logo,{ink:inkTop,chip:v?'rgba(255,255,255,.94)':null});
  let y=330;const ti=layoutText(ctx,d.title,{fam:'v',w:900,max:118,min:64,maxW:900,lines:2,lh:1.14});
  if(ti){const y0=y;E(ctx,'title',q=>drawLines(q,ti,1010,y0,{align:'right',color:inkTop}),{lines:true});y+=ti.h;}
  const ta=layoutText(ctx,d.tagline,{w:400,max:36,min:30,maxW:760,lines:2,lh:1.5});
  if(ta){y+=10;const y0=y;E(ctx,'tagline',q=>drawLines(q,ta,1010,y0,{align:'right',color:v===0?c(P.mid):'rgba(255,255,255,.75)'}),{lines:true});y+=ta.h;}
  const inf=info(ctx,d,{x:1010,align:'right',title:false,tag:false,price:{size:100,color:onBot,ccolor:onBot},cta:{fill:onBot,color:c(botT),arrow:true},contact:{color:onBot}});
  const sTop=BOTTOM-inf.h,regTop=y+40,regBot=sTop-40;
  if(prod.cut)prodBox(ctx,prod,{x:100,y:regTop,w:880,h:regBot-regTop},{sh:'rgba(0,0,0,.35)',sb:60,sy:34,ca:.35});
  else{const bh=regBot-regTop,bw=Math.min(760,bh*.85);prodBox(ctx,prod,{x:W/2-bw/2,y:regTop,w:bw,h:bh},{r:36,rot:-.05,border:'#fff',bw:14});}
  drawStack(inf.items,sTop);
  const b=badgeOf(d);if(b)seal(ctx,190,regTop+110,100,b,{fill:c(P.vivid),text:onC(P.vivid),ring:v===0?c(P.vivid,.5):'rgba(255,255,255,.5)',sh:'rgba(0,0,0,.2)'});
}

/* ============ 6: polaroid ============ */
function drawPolaroid(ctx,d,P,prod,logo,v){
  const bgT=v===1?[34,.34,.8]:v===2?P.dark:P.soft;
  E(ctx,'bg',q=>fillBg(q,lin(q,0,0,0,H,[[0,c(adj(bgT,0,0,.03))],[1,c(adj(bgT,0,0,-.04))]])));
  E(ctx,'dots',q=>{q.save();q.fillStyle=v===2?'rgba(255,255,255,.08)':'rgba(0,0,0,.07)';for(let y=40;y<H;y+=48)for(let x=40+Math.floor((VX0-40)/48)*48;x<VX1;x+=48){q.beginPath();q.arc(x,y,2.6,0,7);q.fill();}q.restore();});
  noise(ctx,.05);
  const ink=v===2?C(P.h,.15,.95):c(P.deep);
  topBar(ctx,d,logo,{ink,chip:v===2?'rgba(255,255,255,.94)':null});
  const inf=info(ctx,d,{title:false,tag:{fam:'m',w:600,size:48,color:ink},price:{fam:'l',w:400,size:104,cw:900,color:ink,underline:c(P.vivid,.85)},cta:{fill:c(P.vivid),color:onC(P.vivid),h:92},contact:{color:ink}});
  const sTop=BOTTOM-inf.h,top=310,avail=sTop-70-top;
  let PW=Math.min(780,avail/1.2),PH=PW*1.2;const py=top+(avail-PH)/2;
  ctx.save();ctx.translate(W/2,py+PH/2);ctx.rotate(-.045);
  E(ctx,'frame',q=>{shadow(q,'rgba(0,0,0,.3)',44,0,24);q.fillStyle='#fdfcf8';q.fillRect(-PW/2,-PH/2,PW,PH);unshadow(q);});
  const m=PW*.06,iw=PW-m*2,ih=iw,ix=-PW/2+m,iy=-PH/2+m;
  if(prod.cut){E(ctx,'photo',q=>{q.fillStyle=lin(q,0,iy,0,iy+ih,[[0,c(P.light)],[1,c(P.soft)]]);q.fillRect(ix,iy,iw,ih);});
    const[w,h]=fitIn(prod.w,prod.h,iw*.84,ih*.84);E(ctx,'product',q=>{q.save();q.beginPath();q.rect(ix,iy,iw,ih);q.clip();contactShadow(q,0,iy+ih*.94,w*.9,.25);drawCut(q,prod.img,0,iy+ih*.94,w,h,{sh:'rgba(0,0,0,.22)',sb:30,sy:14});q.restore();});}
  else E(ctx,'product',q=>{q.save();q.beginPath();q.rect(ix,iy,iw,ih);q.clip();cover(q,prod.img,ix,iy,iw,ih);q.restore();});
  const capT=iy+ih,capH=PH/2-capT;
  if(d.title){const lay=layoutText(ctx,d.title,{fam:'m',w:600,max:Math.min(78,capH*.5),min:36,maxW:iw*.92,lines:capH>170?2:1,lh:1.08});E(ctx,'caption',q=>drawLines(q,lay,0,capT+capH/2-lay.h/2,{color:'#2b2420'}));}
  for(const sgn of[-1,1])E(ctx,'tape',q=>{q.save();q.translate(sgn*(PW/2-50),-PH/2+4);q.rotate(sgn*.6);q.fillStyle=v===1?'rgba(255,255,255,.55)':c(P.vivid,.55);q.fillRect(-95,-28,190,56);q.restore();});
  ctx.restore();
  const b=badgeOf(d);if(b)seal(ctx,W/2+PW/2-30,py+70,96,b,{fill:c(P.vivid),text:onC(P.vivid),sh:'rgba(0,0,0,.25)'});
  if(d.price){const ay=sTop+(d.tagline?120:60);E(ctx,'arrow',q=>{q.save();q.strokeStyle=ink;q.lineWidth=4;q.lineCap='round';q.globalAlpha=.75;
    q.beginPath();q.moveTo(110,ay-150);q.bezierCurveTo(70,ay-60,110,ay,200,ay+10);q.stroke();q.beginPath();q.moveTo(176,ay-16);q.lineTo(202,ay+10);q.lineTo(172,ay+30);q.stroke();q.restore();});}
  drawStack(inf.items,sTop);
}

/* ============ 7: neon night ============ */
function drawNeon(ctx,d,P,prod,logo,v){
  const n1=v===2?[320,1,.62]:[P.h,.95,.6],n2=v===2?[188,1,.55]:v===1?[P.h+180,.95,.6]:[P.h+40,.95,.6];
  E(ctx,'bg',q=>fillBg(q,lin(q,0,0,0,H,[[0,C(P.h,.35,.075)],[1,C(P.h,.4,.03)]])));
  E(ctx,'grid',q=>{q.save();q.strokeStyle='rgba(255,255,255,.035)';q.lineWidth=2;for(let y=0,r=0;y<H;y+=64,r++){q.beginPath();q.moveTo(VX0,y);q.lineTo(VX1,y);q.stroke();for(let x=(r%2)*90+Math.floor(VX0/180)*180;x<VX1;x+=180){q.beginPath();q.moveTo(x,y);q.lineTo(x,y+64);q.stroke();}}q.restore();});
  noise(ctx,.06);
  E(ctx,'top',q=>topBar(q,d,logo,{ink:'rgba(255,255,255,.85)',chip:'rgba(255,255,255,.94)'}));
  let y=320;const head=layoutText(ctx,d.title,{fam:'l',w:400,max:150,min:84,maxW:920,lines:2,lh:1.1});
  if(head){const y0=y;E(ctx,'title',q=>head.lines.forEach((l,i)=>neonText(q,l,W/2,y0+head.size*head.lh*(i+.5),{fam:'l',w:400,size:head.size,glow:c(n1),core:C(n1[0],1,.92)})));y+=head.h;}
  if(d.tagline){const ta=layoutText(ctx,d.tagline,{w:500,max:34,min:28,maxW:900,lines:1,lh:1.5}),y0=y;E(ctx,'tagline',q=>T(q,ta.lines[0],W/2,y0+34,{w:500,size:ta.size,color:'rgba(255,255,255,.78)'}));y+=66;}
  const pz=86,pw=d.price?priceW(ctx,d,{fam:'v',w:900,size:pz,cs:34}):0,items=[];
  if(d.price)items.push({h:(d.old?58:0)+170,draw:yy=>{if(d.old){const y0=yy;E(ctx,'oldprice',q=>struck(q,d.old,W/2,y0+22,{w:400,size:38,color:'rgba(255,255,255,.72)'}));yy+=58;}
    const bw=pw+130,bh=150;E(ctx,'pricebox',q=>neonStroke(q,()=>rr(q,W/2-bw/2,yy+10,bw,bh,40),c(n2),8));E(ctx,'price',q=>drawPrice(q,d,W/2+pw/2,yy+10+bh/2+4,{fam:'v',w:900,size:pz,cs:34,color:'#fff',sh:{c:c(n2),b:30}}),{dyn:true});}});
  if(d.cta)items.push({mt:28,h:80,draw:yy=>E(ctx,'cta',q=>neonText(q,d.cta,W/2,yy+40,{w:900,size:42,glow:c(n1),core:'#fff'}))});
  if(d.contact)items.push({mt:12,h:42,draw:yy=>E(ctx,'contact',q=>T(q,d.contact,W/2,yy+21,{w:500,size:30,color:'rgba(255,255,255,.7)'}))});
  const sTop=BOTTOM-stackH(items),regTop=y+50,regBot=sTop-50,cy=(regTop+regBot)/2,R=Math.max(200,Math.min(400,(regBot-regTop)/2-10));
  E(ctx,'ring',q=>neonStroke(q,()=>{q.beginPath();q.arc(W/2,cy,R,0,Math.PI*2);},c(n2),10));
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,R*1.6,R*1.78);E(ctx,'product',q=>drawCut(q,prod.img,W/2,cy+R*.86,w,h,{glow:c(n1,.55),gb:90,sh:'rgba(0,0,0,.6)',sb:40,sy:20}));}
  else E(ctx,'product',q=>prodBox(q,prod,{x:W/2-R+16,y:cy-R+16,w:R*2-32,h:R*2-32},{shape:'circle',psh:null}));
  const b=badgeOf(d);if(b){const bx=W/2+R*.78,by=cy-R*.72;E(ctx,'badge',q=>{q.save();q.beginPath();q.arc(bx,by,86,0,7);q.fillStyle=C(P.h,.4,.06);q.fill();q.restore();
    neonStroke(q,()=>{q.beginPath();q.arc(bx,by,86,0,Math.PI*2);},c(n1),6);sealText(q,bx,by,86,b,{text:'#fff'});});}
  drawStack(items,sTop);
}

/* ============ 8: spotlight showcase ============ */
function drawSpot(ctx,d,P,prod,logo,v){
  const base=v===1?[P.h,.06,.06]:v===2?[P.h,clamp(P.s*.7,.3,.7),.1]:[P.h,clamp(P.s*.4,.12,.4),.08],gold=C(40,.5,.68);
  E(ctx,'bg',q=>fillBg(q,lin(q,0,0,0,H,[[0,c(adj(base,0,0,.03))],[1,c(adj(base,0,0,-.03))]])));
  const inf=info(ctx,d,{title:{fam:'m',w:600,max:100,min:60,color:'#fff',lh:1.1},tag:{w:300,size:34,color:'rgba(255,255,255,.72)'},price:{size:68,color:gold,ccolor:'rgba(255,255,255,.7)'},cta:{style:'outline',stroke:gold,color:gold,h:90,fw:700},contact:{color:'rgba(255,255,255,.6)'}});
  const sTop=BOTTOM-inf.h;
  topBar(ctx,d,logo,{ink:'rgba(255,255,255,.85)',chip:'rgba(255,255,255,.94)'});
  const pedW=560,pedY=sTop-200;
  E(ctx,'beam',q=>{q.save();q.beginPath();q.moveTo(W/2-60,0);q.lineTo(W/2+60,0);q.lineTo(W/2+pedW*.8,pedY+50);q.lineTo(W/2-pedW*.8,pedY+50);q.closePath();
    q.fillStyle=lin(q,0,0,0,pedY,[[0,'rgba(255,255,255,.24)'],[1,'rgba(255,255,255,.03)']]);q.fill();q.restore();});
  E(ctx,'lamp',q=>softLight(q,W/2,0,280,'rgba(255,255,255,.55)'));
  E(ctx,'floor',q=>{q.save();q.translate(W/2,pedY+150);q.scale(1,.2);softLight(q,0,0,720,'rgba(255,255,255,.16)');q.restore();});
  E(ctx,'dust',q=>{const R=rng(11);for(let i=0;i<46;i++){const yy=R()*pedY,half=60+(pedW*.8-60)*yy/pedY,xx=W/2+(R()*2-1)*half;q.globalAlpha=.12+R()*.45;q.fillStyle='#fff';q.beginPath();q.arc(xx,yy,1.5+R()*3,0,7);q.fill();}q.globalAlpha=1;});
  noise(ctx,.06);
  if(prod.cut){const pc=v===2?P.mid:[P.h,.08,.24],ph=150,x0=W/2-pedW/2;
    E(ctx,'pedestal',q=>{q.save();q.translate(W/2,pedY+ph);q.scale(1,.16);q.beginPath();q.arc(0,0,pedW/2,0,7);q.fillStyle=c(adj(pc,0,0,-.08));q.fill();q.restore();
      q.fillStyle=lin(q,x0,0,x0+pedW,0,[[0,c(adj(pc,0,0,-.1))],[.45,c(adj(pc,0,0,.08))],[1,c(adj(pc,0,0,-.12))]]);q.fillRect(x0,pedY,pedW,ph);
      q.save();q.translate(W/2,pedY);q.scale(1,.16);q.beginPath();q.arc(0,0,pedW/2,0,7);q.fillStyle=c(adj(pc,0,0,.14));q.fill();q.restore();});
    const[w,h]=fitIn(prod.w,prod.h,pedW*1.2,pedY-340);E(ctx,'pshadow',q=>contactShadow(q,W/2,pedY+4,w*.85,.5));E(ctx,'product',q=>drawCut(q,prod.img,W/2,pedY+10,w,h,{sh:'rgba(0,0,0,.55)',sb:40,sy:16}));}
  else{const fh=pedY+100-340,fw=Math.min(720,fh*.82),fx=W/2-fw/2;prodBox(ctx,prod,{x:fx,y:340,w:fw,h:fh},{r:6,border:gold,bw:6,psh:'rgba(0,0,0,.6)'});}
  const b=badgeOf(d);if(b)seal(ctx,W-190,440,90,b,{fill:gold,text:c(base),ring:C(40,.5,.68,.5)});
  drawStack(inf.items,sTop);
}

/* ============ 9: bento grid ============ */
function drawBento(ctx,d,P,prod,logo,v){
  const dark=v===1,bg=dark?C(P.h,.15,.07):v===2?c(P.soft):c(P.paper);E(ctx,'bg',q=>fillBg(q,bg));
  const tile=dark?C(P.h,.15,.14):'#fff',ink=dark?'#fff':c(P.deep),mut=dark?'rgba(255,255,255,.62)':C(P.h,.15,.42);
  const M=60,G=22,RR=46,b=badgeOf(d);
  const any=topBar(ctx,d,logo,{ink,chip:dark?'rgba(255,255,255,.94)':null});const top=any?300:240;
  const bw=b?300:0,tw2=W-2*M-(b?bw+G:0);
  const ti=layoutText(ctx,d.title,{fam:'v',w:900,max:72,min:44,maxW:tw2-100,lines:2,lh:1.2});
  const ta=layoutText(ctx,d.tagline,{w:400,max:30,min:26,maxW:tw2-100,lines:2,lh:1.5});
  const r2h=(ti||ta||b)?Math.max(230,(ti?ti.h:0)+(ta?ta.h+12:0)+110):0;
  const hasR3=!!(d.price||d.cta),r3h=hasR3?(d.price&&d.old?230:200):0;
  const y3=BOTTOM-r3h,y2=y3-(hasR3?G:0)-r2h,y1=top,h1=y2-(r2h?G:0)-y1;
  const tileF=(q,x,y,w,h,f)=>{q.save();shadow(q,dark?'rgba(0,0,0,.45)':'rgba(0,0,0,.07)',30,0,10);rr(q,x,y,w,h,RR);q.fillStyle=typeof f==='function'?f(q):f;q.fill();q.restore();};
  E(ctx,'tile',q=>tileF(q,M,y1,W-2*M,h1,q=>dark?lin(q,0,y1,0,y1+h1,[[0,c(P.mid)],[1,c(P.dark)]]):lin(q,0,y1,0,y1+h1,[[0,c(P.soft)],[1,c(adj(P.soft,0,0,-.08))]])));
  // a photo cut to its tile only fades in (moving it would spill out of the tile)
  if(prod.cut){E(ctx,'plight',q=>{q.save();rr(q,M,y1,W-2*M,h1,RR);q.clip();softLight(q,W/2,y1+h1*.5,h1*.6,'rgba(255,255,255,.5)');q.restore();});
    E(ctx,'product',q=>{q.save();rr(q,M,y1,W-2*M,h1,RR);q.clip();prodBox(q,prod,{x:M+70,y:y1+70,w:W-2*M-140,h:h1-120},{sh:'rgba(0,0,0,.25)',sb:50,sy:26});q.restore();});}
  else E(ctx,'pic',q=>{q.save();rr(q,M,y1,W-2*M,h1,RR);q.clip();cover(q,prod.img,M,y1,W-2*M,h1);q.restore();});
  if(r2h){E(ctx,'tile',q=>tileF(q,W-M-tw2,y2,tw2,r2h,tile));let yy=y2+(r2h-((ti?ti.h:0)+(ta?ta.h+12:0)))/2;
    if(ti){const y0=yy;E(ctx,'title',q=>drawLines(q,ti,W-M-50,y0,{align:'right',color:ink}),{lines:true});yy+=ti.h+12;}if(ta){const y0=yy;E(ctx,'tagline',q=>drawLines(q,ta,W-M-50,y0,{align:'right',color:mut}),{lines:true});}
    if(b)E(ctx,'badge',q=>{tileF(q,M,y2,bw,r2h,c(P.vivid));sealText(q,M+bw/2,y2+r2h/2,bw*.4,b,{text:onC(P.vivid)});});}
  if(hasR3){const ctaW=d.cta?Math.min(440,tw(ctx,d.cta,'v',900,34)+150):0,pW=W-2*M-(d.cta&&d.price?ctaW+G:d.price?0:W);
    if(d.price){E(ctx,'tile',q=>tileF(q,W-M-pW,y3,pW,r3h,tile));if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,W-M-50,y3+62,{w:400,size:32,color:mut,align:'right'}));
      E(ctx,'price',q=>drawPrice(q,d,W-M-50,y3+r3h-(d.old?82:r3h/2),{fam:'v',w:900,size:68,cs:30,color:ink,ccolor:mut,cdy:4}),{dyn:true});}
    if(d.cta){const cw=d.price?ctaW:W-2*M;E(ctx,'cta',q=>{tileF(q,M,y3,cw,r3h,c(P.deep));T(q,d.cta,M+cw/2,y3+r3h/2-14,{w:900,size:34,color:'#fff'});arrow(q,M+cw/2-24,y3+r3h/2+38,48,c(P.soft),3.5);});}}
}

/* ============ 10: flash sale ============ */
function drawSale(ctx,d,P,prod,logo,v){
  const bgT=v===1?[50,1,.55]:v===2?[P.h,.6,.1]:[P.h,clamp(Math.max(P.s,.75),0,.95),.5],ink=onC(bgT);
  E(ctx,'bg',q=>{fillBg(q,c(bgT));softLight(q,W/2,900,900,'rgba(255,255,255,.18)');
    q.save();q.fillStyle=lum(bgT)>.45?'rgba(0,0,0,.1)':'rgba(255,255,255,.1)';for(let y=0;y<H;y+=34)for(let x=(y/34%2)*17+Math.floor(VX0/34)*34;x<VX1;x+=34){const r=Math.max(0,8-Math.hypot(x-VX1,y-VY0)/120);if(r>.3){q.beginPath();q.arc(x,y,r,0,7);q.fill();}}q.restore();});
  noise(ctx,.06);
  const b1=v===1?'#111':'#ffe14d',b1i=v===1?'#ffe14d':'#111',b2=v===1?c([P.h,.9,.5]):'#fff',b2i=v===1?'#fff':c(P.deep);
  E(ctx,'top',q=>topBar(q,d,logo,{ink,chip:'#fff'}));
  const big=d.discount?toFa(d.discount)+'٪':(d.label||d.title||'');
  let y=290;
  if(big){let z=330;while(z>140&&tw(ctx,big,'l',400,z)>920)z-=10;const y0=y;E(ctx,'big',q=>T(q,big,W/2,y0+z*.5,{fam:'l',w:400,size:z,color:ink,dy:.08,sh:{c:'rgba(0,0,0,.25)',x:-10,y:14}}));y+=z*.98;
    if(d.discount){const y1=y;E(ctx,'bigsub',q=>T(q,'تخفیف',W/2,y1+10,{w:900,size:64,color:ink}));y+=80;}}
  if(d.title&&big!==d.title){const ti=layoutText(ctx,d.title,{w:900,max:56,min:40,maxW:900,lines:1,lh:1.3}),y0=y;E(ctx,'title',q=>T(q,ti.lines[0],W/2,y0+30,{w:900,size:ti.size,color:ink}));y+=74;}
  const items=[];
  if(d.price){if(d.old)items.push({h:52,draw:yy=>E(ctx,'oldprice',q=>struck(q,d.old,W/2,yy+24,{w:700,size:40,color:ink,alpha:.85}))});
    items.push({mt:8,h:150,draw:yy=>{const po={fam:'l',w:400,size:92,cs:34,cw:900,color:b1i,cdy:6},pw=priceW(ctx,d,po),w=pw+110;
      E(ctx,'price',q=>{q.save();q.translate(W/2,yy+75);q.rotate(-.02);rr(q,-w/2,-65,w,130,22);q.fillStyle=b1;shadow(q,'rgba(0,0,0,.25)',0,-8,10);q.fill();unshadow(q);drawPrice(q,d,pw/2,4,po);q.restore();},{dyn:true});}});}
  if(d.cta)items.push({mt:26,h:96,draw:yy=>E(ctx,'cta',q=>ctaBtn(q,d.cta,W/2,yy,{h:96,fill:b2,color:b2i,minW:420,fw:900}))});
  if(d.contact)items.push({mt:14,h:42,draw:yy=>E(ctx,'contact',q=>T(q,d.contact,W/2,yy+21,{w:600,size:30,color:ink}))});
  const sTop=BOTTOM-stackH(items),regTop=y+30,regBot=sTop-40,cy=(regTop+regBot)/2;
  const t1=d.label||(d.discount?'تخفیف ویژه':d.title)||'',t2=d.brand||d.title||t1;
  const bh=regBot-regTop;E(ctx,'band1',q=>band(q,cy-Math.min(110,bh*.2),-.16,b1,b1i,t1),{dyn:true});E(ctx,'band2',q=>band(q,cy+Math.min(150,bh*.28),.1,b2,b2i,t2),{dyn:true});
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,760,regBot-regTop-40);E(ctx,'product',q=>{q.save();q.translate(W/2,cy);q.rotate(-.04);shadow(q,'rgba(0,0,0,.3)',0,-12,18);stickerDraw(q,prod.img,0,0,w,h,14,'#fff');q.restore();});}
  else{const bh=regBot-regTop-20,bw=Math.min(700,bh*.85);E(ctx,'product',q=>prodBox(q,prod,{x:W/2-bw/2,y:cy-bh/2,w:bw,h:bh},{r:20,rot:-.05,border:'#fff',bw:18}));}
  drawStack(items,sTop);
}

/* ============ 11: Y2K holographic ============ */
function drawHolo(ctx,d,P,prod,logo,v){
  const hs=v===1?[P.h,P.h+50,P.h+170,P.h+280]:v===2?[280,320,200,170]:[P.h,P.h+60,P.h+180,P.h+300];
  E(ctx,'bg',q=>fillBg(q,C(hs[0],.45,.93)));
  [[120,300,620,[hs[1],.85,.78]],[1000,760,600,[hs[2],.8,.78]],[160,1350,640,[hs[3],.8,.8]],[980,1780,560,[hs[0],.85,.78]]].forEach(([x,y,r,cl])=>E(ctx,'blob',q=>blob(q,x,y,r,cl,.9),{dyn:true,anc:[x,y]}));
  noise(ctx,.04);
  E(ctx,'sphere',q=>sphere(q,150,640,70,hs[2]));E(ctx,'sphere',q=>sphere(q,950,1180,54,hs[1]));E(ctx,'sphere',q=>sphere(q,880,420,36,hs[3]));
  [[960,560,44],[130,1080,34],[220,420,24],[880,1420,26]].forEach(s=>E(ctx,'sparkle',q=>{q.save();shadow(q,'rgba(255,255,255,.9)',20);sparkle(q,s[0],s[1],s[2],'#fff');q.restore();},{anc:[s[0],s[1]]}));
  const ink=c(P.deep);
  topBar(ctx,d,logo,{ink,chip:'rgba(255,255,255,.88)'});
  let y=320;const head=layoutText(ctx,d.title,{fam:'l',w:400,max:146,min:80,maxW:900,lines:2,lh:1.24});
  if(head){const y0=y;E(ctx,'title',q=>head.lines.forEach((l,i)=>outlineText(q,l,W/2,y0+head.size*head.lh*(i+.5),{size:head.size,stroke:c(P.deep),fill:'#fff',dy:.06,sw:.12,sh:C(hs[1],.7,.5,.5)})),{lines:true});y+=head.h;}
  const inf=info(ctx,d,{title:false,tag:{w:700,size:34,color:ink},price:{size:72,color:ink,ccolor:ink},cta:{grad:[c([hs[1],.85,.6]),c([hs[0],.85,.55])],color:'#fff',sh:C(hs[0],.8,.5,.4)},contact:{color:ink}});
  if(d.price){const it=inf.items.find(i=>i.h===72*1.22);if(it){const dr=it.draw;it.draw=yy=>{const pw=priceW(ctx,d,{fam:'v',w:900,size:72,cs:29})+(d.old?tw(ctx,d.old,'v',400,33)+28:0)+110;
    E(ctx,'pricebox',q=>{q.save();rr(q,W/2-pw/2,yy-10,pw,108,54);q.fillStyle='rgba(255,255,255,.75)';shadow(q,'rgba(0,0,0,.08)',20,0,8);q.fill();unshadow(q);q.lineWidth=3;q.strokeStyle='#fff';q.stroke();q.restore();});dr(yy);};}}
  const sTop=BOTTOM-inf.h,regTop=y+40,regBot=sTop-40,cy=(regTop+regBot)/2;
  E(ctx,'light',q=>softLight(q,W/2,cy,(regBot-regTop)*.55,'rgba(255,255,255,.85)'));
  if(prod.cut)prodBox(ctx,prod,{x:110,y:regTop,w:860,h:regBot-regTop},{sh:C(hs[0],.5,.3,.35),sb:50,sy:26,ca:.18});
  else{const bh=regBot-regTop,bw=Math.min(620,bh*.66);prodBox(ctx,prod,{x:W/2-bw/2,y:regTop,w:bw,h:bh},{r:bw/2,border:'#fff',bw:16,psh:C(hs[0],.6,.4,.45)});}
  const b=badgeOf(d);if(b)E(ctx,'badge',q=>{q.save();q.translate(W-200,regTop+100);q.rotate(.18);starP(q,0,0,128,12,.8);q.fillStyle=c(P.vivid);shadow(q,'rgba(0,0,0,.18)',20,0,10);q.fill();unshadow(q);sealText(q,0,0,100,b,{text:onC(P.vivid)});q.restore();});
  drawStack(inf.items,sTop);
}

/* ============ 12: swiss typographic ============ */
function drawSwiss(ctx,d,P,prod,logo,v){
  const bg=v===1?'#0e0e0e':v===2?c(P.vivid):'#f1efe9',ink=v===1?'#f1efe9':v===2?onC(P.vivid):'#111',acc=v===2?(lum(P.vivid)>.45?'#111':'#fff'):c(P.vivid);
  E(ctx,'bg',q=>fillBg(q,bg));noise(ctx,.04);const L=70,R=1010;
  if(logo)E(ctx,'brand',q=>drawLogo(q,logo,R-90,248,180,60,v===1?'rgba(255,255,255,.94)':null));else if(d.brand)E(ctx,'brand',q=>T(q,d.brand,R,250,{w:900,size:30,color:ink,align:'right'}));
  if(d.label&&d.discount)E(ctx,'label',q=>T(q,d.label,L,250,{w:500,size:28,color:ink,align:'left'}));
  E(ctx,'rule',q=>{q.fillStyle=ink;q.fillRect(L,288,R-L,3);});
  E(ctx,'accent',q=>{q.fillStyle=acc;q.fillRect(R-150,336,150,20);});
  let y=380;const ti=layoutText(ctx,d.title,{fam:'v',w:900,max:100,min:56,maxW:940,lines:2,lh:1.1});
  if(ti){const y0=y;E(ctx,'title',q=>drawLines(q,ti,R,y0,{align:'right',color:ink}),{lines:true});y+=ti.h;}
  const ta=layoutText(ctx,d.tagline,{w:400,max:32,min:28,maxW:560,lines:3,lh:1.5});if(ta){y+=16;const y0=y;E(ctx,'tagline',q=>drawLines(q,ta,R,y0,{align:'right',color:ink,alpha:.75}),{lines:true});y+=ta.h;}
  const foot=!!(d.contact||d.cta),ruleY=foot?BOTTOM-60:BOTTOM+20;
  let pz=0;if(d.price){pz=230;const extra=(d.priceNum&&d.currency?tw(ctx,d.currency,'v',700,40)+30:0);while(pz>90&&tw(ctx,d.price,'v',900,pz)+extra>940)pz-=6;}
  const pTop=ruleY-30-(pz?pz*1.05:0)-(d.old?56:0);
  if(pz){if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,R,pTop+24,{w:400,size:38,color:ink,align:'right'}));const py=ruleY-30-pz*.52;
    let pw=0;E(ctx,'price',q=>{pw=T(q,priceTxt(d),R,py,{w:900,size:pz,color:ink,align:'right'});},{dyn:true});if(d.priceNum&&d.currency){const px=R-pw-24;E(ctx,'currency',q=>T(q,d.currency,px,py+pz*.22,{w:700,size:40,color:acc===ink?ink:acc,align:'right'}));}}
  const regTop=y+40,regBot=pTop-30,cy=(regTop+regBot)/2,rad=Math.min(380,(regBot-regTop)/2);
  E(ctx,'disc',q=>{q.beginPath();q.arc(W*.4,cy,rad,0,7);q.fillStyle=v===2?(lum(P.vivid)>.45?'rgba(0,0,0,.12)':'rgba(255,255,255,.18)'):acc;q.fill();});
  if(prod.cut)prodBox(ctx,prod,{x:140,y:regTop,w:800,h:regBot-regTop},{sh:'rgba(0,0,0,.3)',sb:40,sy:22,ca:.25});
  else{const s=Math.min(700,regBot-regTop);prodBox(ctx,prod,{x:W*.55-s/2,y:cy-s/2,w:s,h:s},{r:0,psh:'rgba(0,0,0,.25)'});}
  const b=badgeOf(d);if(b)E(ctx,'badge',q=>{q.save();q.fillStyle=ink;q.beginPath();q.arc(L+100,regTop+90,96,0,7);q.fill();q.restore();sealText(q,L+100,regTop+90,96,b,{text:bg});});
  if(foot){E(ctx,'rule2',q=>{q.fillStyle=ink;q.fillRect(L,ruleY,R-L,3);});if(d.contact)E(ctx,'contact',q=>T(q,d.contact,R,BOTTOM-10,{w:700,size:30,color:ink,align:'right'}));
    if(d.cta)E(ctx,'cta',q=>{T(q,d.cta,L+62,BOTTOM-10,{w:700,size:30,color:ink,align:'left'});arrow(q,L,BOTTOM-10,44,ink,3);});}
}

/* ============ 13: halo / orbit ============ */
function drawHalo(ctx,d,P,prod,logo,v){
  const dark=v===1;
  E(ctx,'bg',q=>{if(v===0)fillBg(q,lin(q,0,0,0,H,[[0,c(P.light)],[1,c(P.soft)]]));else if(dark)fillBg(q,lin(q,0,0,0,H,[[0,c(P.dark)],[1,c(P.deep)]]));else fillBg(q,lin(q,0,0,W,H,[[0,c(adj(P.vivid,0,0,.06))],[1,c(adj(P.vivid,0,0,-.12))]]));});
  noise(ctx,.05);
  const ink=v===0?c(P.deep):dark?'#fff':onC(P.vivid),sub=v===0?C(P.h,.2,.38):dark?'rgba(255,255,255,.7)':ink;
  const ctaO=v===0?{fill:c(P.deep),color:c(P.light)}:dark?{fill:c(P.vivid),color:onC(P.vivid)}:{fill:'#fff',color:c(adj(P.vivid,0,0,-.15))};
  const inf=info(ctx,d,{title:{w:900,max:84,min:54,color:ink},tag:{size:34,color:sub},price:{size:70,color:ink,ccolor:sub},cta:ctaO,contact:{color:sub}});
  const sTop=BOTTOM-inf.h;topBar(ctx,d,logo,{ink,chip:dark||v===2?'rgba(255,255,255,.94)':null});
  const regTop=320,regBot=sTop-60,cy=(regTop+regBot)/2,R=Math.max(220,Math.min(410,(regBot-regTop)/2/1.28));
  const ringC=v===0?c(P.deep,.18):'rgba(255,255,255,.28)',Rn=rng(5);
  // the rings' moons: in a video they orbit, whole turns, so the last frame is the design
  [1.14,1.28,1.42].forEach((k,i)=>{const ang=[Rn()*Math.PI*2,Rn()*Math.PI*2];E(ctx,'ring',q=>{const turn=AV.scroll*Math.PI*2;q.save();q.strokeStyle=ringC;q.lineWidth=2;q.beginPath();q.arc(W/2,cy,R*k,0,7);q.stroke();
    for(let j=0;j<2;j++){const a=ang[j]+turn;q.beginPath();q.arc(W/2+Math.cos(a)*R*k,cy+Math.sin(a)*R*k,i===1&&!j?14:7,0,7);q.fillStyle=i===1&&!j?c(P.comp):ringC.replace(/[\d.]+\)$/,'.6)');q.fill();}q.restore();},{dyn:true,anc:[W/2,cy]});});
  E(ctx,'disc',q=>{q.beginPath();q.arc(W/2,cy,R,0,7);q.fillStyle=v===2?'rgba(255,255,255,.22)':lin(q,W/2-R,cy-R,W/2+R,cy+R,[[0,c(adj(P.vivid,0,0,.12))],[1,c(adj(P.vivid,0,0,-.08))]]);q.fill();},{anc:[W/2,cy]});
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,R*1.75,R*1.9);E(ctx,'product',q=>drawCut(q,prod.img,W/2,cy+R*.88,w,h,{sh:'rgba(0,0,0,.3)',sb:50,sy:26}));}
  else prodBox(ctx,prod,{x:W/2-R*.94,y:cy-R*.94,w:R*1.88,h:R*1.88},{shape:'circle',border:'#fff',bw:12});
  const b=badgeOf(d);if(b){const a=-Math.PI/4,bx=W/2+Math.cos(a)*R*1.18,by=cy+Math.sin(a)*R*1.18;seal(ctx,bx,by,86,b,{fill:v===0?c(P.deep):dark?c(P.vivid):'#fff',text:v===0?'#fff':dark?onC(P.vivid):c(adj(P.vivid,0,0,-.15)),sh:'rgba(0,0,0,.2)'});}
  drawStack(inf.items,sTop);
}

/* ============ 14: shop card ============ */
function heart(ctx,x,y,s,col,lw){ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.moveTo(0,s*.38);ctx.bezierCurveTo(-s*.95,-s*.22,-s*.45,-s*.95,0,-s*.4);ctx.bezierCurveTo(s*.45,-s*.95,s*.95,-s*.22,0,s*.38);ctx.closePath();ctx.lineWidth=lw;ctx.strokeStyle=col;ctx.lineJoin='round';ctx.stroke();ctx.restore();}
function drawCard(ctx,d,P,prod,logo,v){
  const dark=v===1;E(ctx,'bg',q=>fillBg(q,dark?C(P.h,.15,.07):v===2?c(P.vivid):lin(q,0,0,0,H,[[0,c(P.soft)],[1,c(adj(P.soft,0,0,-.06))]])));
  if(!dark){E(ctx,'blob',q=>blob(q,120,240,500,v===2?[P.h,.9,.75]:P.vivid,.25),{dyn:true,anc:[120,240]});E(ctx,'blob',q=>blob(q,1000,1700,520,v===2?[P.h,.9,.3]:P.an1,.2),{dyn:true,anc:[1000,1700]});}
  noise(ctx,.04);
  const card=dark?C(P.h,.12,.14):'#fff',ink=dark?'#fff':c(P.deep),mut=dark?'rgba(255,255,255,.6)':C(P.h,.12,.45),bgInk=dark?'#fff':v===2?onC(P.vivid):c(P.deep);
  const any=topBar(ctx,d,logo,{ink:bgInk,chip:null,contact:false});
  const cx0=70,cw=940,cy0=any?300:250,cy1=d.contact?BOTTOM-64:BOTTOM,pad=36;
  E(ctx,'card',q=>{q.save();shadow(q,'rgba(0,0,0,.18)',60,0,26);rr(q,cx0,cy0,cw,cy1-cy0,56);q.fillStyle=card;q.fill();q.restore();});
  const inner=cw-pad*2-20,ti=layoutText(ctx,d.title,{w:900,max:62,min:42,maxW:inner,lines:2,lh:1.25}),ta=layoutText(ctx,d.tagline,{w:400,max:30,min:26,maxW:inner,lines:2,lh:1.55});
  const rowH=(d.price||d.cta)?(d.price&&d.old?150:110):0,txtH=(ti?ti.h:0)+(ta?ta.h+10:0)+(rowH?rowH+28:0)+60;
  const ix=cx0+pad,iy=cy0+pad,iw=cw-pad*2,ih=cy1-pad-txtH-iy;
  E(ctx,'photo',q=>{q.save();rr(q,ix,iy,iw,ih,38);q.clip();q.fillStyle=dark?C(P.h,.12,.2):lin(q,0,iy,0,iy+ih,[[0,c(P.light)],[1,c(adj(P.light,0,0,-.04))]]);q.fillRect(ix,iy,iw,ih);q.restore();});
  E(ctx,prod.cut?'product':'pic',q=>{q.save();rr(q,ix,iy,iw,ih,38);q.clip();
    if(prod.cut)prodBox(q,prod,{x:ix+60,y:iy+70,w:iw-120,h:ih-110},{sh:'rgba(0,0,0,.22)',sb:40,sy:22});else cover(q,prod.img,ix,iy,iw,ih);q.restore();});
  const b=badgeOf(d);
  if(b){const s=b.small?`${b.big} ${b.small}`:b.big,w=tw(ctx,s,'v',900,30)+48;E(ctx,'badge',q=>{rr(q,ix+iw-24-w,iy+24,w,62,31);q.fillStyle=d.discount?C(354,.78,.55):c(P.vivid);q.fill();T(q,s,ix+iw-24-w/2,iy+55,{w:900,size:30,color:d.discount?'#fff':onC(P.vivid)});});}
  E(ctx,'fav',q=>{q.beginPath();q.arc(ix+62,iy+62,38,0,7);q.fillStyle='rgba(255,255,255,.92)';q.fill();heart(q,ix+62,iy+64,30,c(P.deep),3.5);});
  let y=iy+ih+34;const xr=cx0+cw-pad-10;
  if(ti){const y0=y;E(ctx,'title',q=>drawLines(q,ti,xr,y0,{align:'right',color:ink}),{lines:true});y+=ti.h;}if(ta){y+=10;const y0=y;E(ctx,'tagline',q=>drawLines(q,ta,xr,y0,{align:'right',color:mut}),{lines:true});}
  if(rowH){const rb=cy1-pad-10;if(d.price){if(d.old)E(ctx,'oldprice',q=>struck(q,d.old,xr,rb-112,{w:400,size:32,color:mut,align:'right'}));E(ctx,'price',q=>drawPrice(q,d,xr,rb-46,{fam:'v',w:900,size:64,cs:28,color:ink,ccolor:mut,cdy:4}),{dyn:true});}
    if(d.cta)ctaBtn(ctx,d.cta,d.price?cx0+pad+10:W/2,rb-92,{h:92,align:d.price?'left':'center',fill:c(P.vivid),color:onC(P.vivid),r:28,minW:d.price?0:inner,fw:900});}
  if(d.contact)E(ctx,'contact',q=>T(q,d.contact,W/2,BOTTOM-10,{w:600,size:30,color:bgInk}));
}

/* ============ 15: organic ============ */
function drawOrganic(ctx,d,P,prod,logo,v){
  const bgT=v===1?[P.h,clamp(P.s*.3,.08,.25),.88]:v===2?[150,.22,.15]:[38,.35,.93],dark=v===2;
  E(ctx,'bg',q=>fillBg(q,lin(q,0,0,0,H,[[0,c(adj(bgT,0,0,.02))],[1,c(adj(bgT,0,0,-.03))]])));noise(ctx,.06);
  const ink=dark?C(40,.35,.92):c(P.deep),sub=dark?'rgba(255,255,255,.7)':C(P.h,.2,.38),green=dark?[120,.3,.55]:[112,.25,.4];
  topBar(ctx,d,logo,{ink,chip:dark?'rgba(255,255,255,.94)':null});
  let y=310;const ti=layoutText(ctx,d.title,{fam:'m',w:600,max:116,min:64,maxW:920,lines:2,lh:1.08});if(ti){const y0=y;E(ctx,'title',q=>drawLines(q,ti,W/2,y0,{color:ink}),{lines:true});y+=ti.h;}
  const ta=layoutText(ctx,d.tagline,{w:300,max:34,min:28,maxW:860,lines:2,lh:1.55});if(ta){y+=6;const y0=y;E(ctx,'tagline',q=>drawLines(q,ta,W/2,y0,{color:sub}),{lines:true});y+=ta.h;}
  const inf=info(ctx,d,{title:false,tag:false,price:{w:700,size:66,color:ink,ccolor:sub},cta:{style:'outline',stroke:ink,color:ink,fw:700},contact:{color:sub}});
  const sTop=BOTTOM-inf.h,regTop=y+50,regBot=sTop-50,cy=(regTop+regBot)/2,r=Math.max(220,Math.min(430,(regBot-regTop)/2*.95));
  const bf=v===2?c(P.mid,.85):v===1?c(adj(P.soft,0,0,-.06)):c(P.soft);
  E(ctx,'blob',q=>{blobPath(q,W/2,cy,r,3);q.fillStyle=bf;q.fill();},{anc:[W/2,cy]});
  E(ctx,'blobline',q=>{q.save();blobPath(q,W/2+18,cy+10,r*1.08,9,.12);q.strokeStyle=dark?'rgba(255,255,255,.35)':c(P.deep,.3);q.lineWidth=3;q.stroke();q.restore();},{anc:[W/2+18,cy+10]});
  [[205,.95,-2.4,1.0],[228,.98,-2.05,.8],[-18,.97,-.3,.9],[12,1.0,.15,.7]].forEach(([deg,k,rot,s],i)=>{const a=deg*Math.PI/180,lx=W/2+Math.cos(a)*r*k,ly=cy+Math.sin(a)*r*k;E(ctx,'leaf',q=>leaf(q,lx,ly,170*s,rot,c(adj(green,0,0,i%2?.08:0))),{anc:[lx,ly]});});
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,r*1.75,r*1.85);E(ctx,'pshadow',q=>contactShadow(q,W/2,cy+r*.78,w*.85,.25));E(ctx,'product',q=>drawCut(q,prod.img,W/2,cy+r*.8,w,h,{sh:'rgba(0,0,0,.25)',sb:40,sy:22}));}
  else E(ctx,'product',q=>prodBox(q,prod,{x:W/2-r,y:cy-r,w:r*2,h:r*2},{shape:()=>blobPath(q,W/2,cy,r*.96,3),psh:'rgba(0,0,0,.2)'}));
  const b=badgeOf(d);if(b)seal(ctx,W/2+r*.8,cy-r*.75,90,b,{fill:dark?C(40,.5,.75):c(P.deep),text:dark?c(bgT):'#fff'});
  drawStack(inf.items,sTop);
}

/* ============ 16: tech callouts ============ */
function drawTech(ctx,d,P,prod,logo,v){
  const light=v===1,bg=light?C(P.h,.06,.94):v===2?C(P.h,.55,.1):C(P.h,.1,.085),ink=light?'#0d0d10':'#fff',mut=light?'rgba(0,0,0,.5)':'rgba(255,255,255,.55)',accT=[P.h,.9,light?.46:.6],acc=c(accT);
  E(ctx,'bg',q=>fillBg(q,bg));E(ctx,'grid',q=>{q.save();q.strokeStyle=light?'rgba(0,0,0,.05)':'rgba(255,255,255,.05)';q.lineWidth=1.5;q.beginPath();for(let x=60+Math.floor((VX0-60)/60)*60;x<VX1;x+=60){q.moveTo(x,0);q.lineTo(x,H);}for(let y=0;y<H;y+=60){q.moveTo(VX0,y);q.lineTo(VX1,y);}q.stroke();q.restore();});
  if(!light)E(ctx,'glow',q=>blob(q,W/2,900,700,accT,.18));noise(ctx,.04);
  [[VX0+40,VY0+40,1,1],[VX1-40,VY0+40,-1,1],[VX0+40,VY1-40,1,-1],[VX1-40,VY1-40,-1,-1]].forEach(([x,y,sx,sy])=>E(ctx,'corner',q=>{q.save();q.strokeStyle=mut;q.lineWidth=3;q.beginPath();q.moveTo(x+sx*50,y);q.lineTo(x,y);q.lineTo(x,y+sy*50);q.stroke();q.restore();},{anc:[x,y]}));
  topBar(ctx,d,logo,{ink,chip:light?null:'rgba(255,255,255,.94)'});
  let y=320;const ti=layoutText(ctx,d.title,{w:900,max:100,min:56,maxW:940,lines:2,lh:1.12});if(ti){const y0=y;E(ctx,'title',q=>drawLines(q,ti,1010,y0,{align:'right',color:ink}),{lines:true});y+=ti.h;}
  {const y0=y;E(ctx,'accent',q=>{q.fillStyle=acc;q.fillRect(1010-90,y0+14,90,8);});}y+=30;
  const inf=info(ctx,d,{tag:false,title:false,price:{size:80,color:acc,ccolor:mut},cta:{fill:acc,color:onC(accT),r:14,arrow:true},contact:{color:mut}});
  const sTop=BOTTOM-inf.h,regTop=y+60,regBot=sTop-60,cy=(regTop+regBot)/2,R=Math.max(200,Math.min(370,(regBot-regTop)/2));
  E(ctx,'reticle',q=>{q.save();q.strokeStyle=acc;q.lineWidth=3;q.setLineDash([14,12]);q.lineDashOffset=-AV.scroll*26;q.beginPath();q.arc(W/2,cy,R,0,7);q.stroke();q.setLineDash([]);q.lineDashOffset=0;
    q.globalAlpha=.6;q.beginPath();[[W/2-R-60,cy,W/2-R+30,cy],[W/2+R-30,cy,W/2+R+60,cy],[W/2,cy-R-60,W/2,cy-R+30],[W/2,cy+R-30,W/2,cy+R+60]].forEach(l=>{q.moveTo(l[0],l[1]);q.lineTo(l[2],l[3]);});q.stroke();q.restore();},{dyn:true,anc:[W/2,cy]});
  const feats=(d.tagline||'').split(/[،,؛;|•\-–]+/).map(s=>s.trim()).filter(Boolean).slice(0,3),pwMax=feats.length?Math.min(R*1.9,480):R*1.9;
  let pr;if(prod.cut)pr=prodBox(ctx,prod,{x:W/2-pwMax/2,y:cy-R*.95,w:pwMax,h:R*1.9},{valign:'center',contact:false,sh:light?'rgba(0,0,0,.25)':'rgba(0,0,0,.6)',sb:50,sy:24,glow:light?null:c(accT,.35),gb:80});
  else pr=prodBox(ctx,prod,{x:W/2-R*.72,y:cy-R*.72,w:R*1.44,h:R*1.44},{r:10,border:acc,bw:4,psh:'rgba(0,0,0,.4)'});
  feats.forEach((f,i)=>{const right=i!==1,ay=pr.y+pr.h*[.28,.5,.76][i],ax=right?pr.x+pr.w*.82:pr.x+pr.w*.18,ex=right?1010:70,ky=ay-(i===2?-40:60),kx=right?ax+70:ax-70;
    E(ctx,right?'callout':'calloutL',q=>{q.save();q.strokeStyle=acc;q.lineWidth=2.5;q.beginPath();q.moveTo(ax,ay);q.lineTo(kx,ky);q.lineTo(ex,ky);q.stroke();q.beginPath();q.arc(ax,ay,9,0,7);q.fillStyle=acc;q.fill();q.beginPath();q.arc(ax,ay,18,0,7);q.stroke();q.restore();});
    const lay=layoutText(ctx,f,{w:700,max:30,min:24,maxW:Math.max(200,right?ex-Math.max(kx,pr.x+pr.w)-20:Math.min(kx,pr.x)-ex-20),lines:3,lh:1.35});E(ctx,'feat',q=>drawLines(q,lay,ex,ky-12-lay.h,{align:right?'right':'left',color:ink}),{lines:true});});
  const b=badgeOf(d);if(b){const bx=W/2-R*.92,by=cy-R*.92;E(ctx,'badge',q=>{hexP(q,bx,by,92);q.fillStyle=acc;q.fill();sealText(q,bx,by,86,b,{text:onC(accT)});});}
  drawStack(inf.items,sTop);
}

/* ============ 17: Persian arch ============ */
function girih(ctx,col,size){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=2;for(let y=0,r=0;y<H+size;y+=size*.5,r++)for(let x=(r%2)*size/2+Math.floor(VX0/size)*size;x<VX1+size;x+=size){star8(ctx,x,y,size*.3);ctx.stroke();}ctx.restore();}
function drawPersian(ctx,d,P,prod,logo,v){
  const base=v===1?[186,.62,.2]:v===2?[38,.42,.92]:[P.h,clamp(P.s*.6,.25,.6),.12],light=v===2,gold=light?C(30,.55,.4):C(42,.6,.66);
  E(ctx,'bg',q=>fillBg(q,lin(q,0,0,0,H,[[0,c(adj(base,0,0,.05))],[1,c(base)]])));
  E(ctx,'pattern',q=>girih(q,light?'rgba(120,80,30,.09)':'rgba(230,200,140,.08)',160));
  if(!light)E(ctx,'vignette',q=>{const g=q.createRadialGradient(W/2,H*.45,300,W/2,H*.45,1200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.45)');fillBg(q,g);});
  noise(ctx,.05);
  const tc=light?C(28,.5,.25):C(42,.65,.8),sub=light?C(30,.25,.35):'rgba(255,255,255,.72)';
  const inf=info(ctx,d,{title:{fam:'m',w:600,max:108,min:60,color:tc,lh:1.08},tag:{w:300,size:34,color:sub},price:{w:700,size:66,color:gold,ccolor:sub},cta:{style:'outline',stroke:gold,color:gold,fw:700},contact:{color:sub}});
  const sTop=BOTTOM-inf.h,any=topBar(ctx,d,logo,{ink:sub,chip:light?null:'rgba(255,255,255,.94)'});
  const ay=any?370:330,ab=sTop-70,aw=Math.min(740,(ab-ay)*.7),ax=W/2-aw/2;
  E(ctx,'archline',q=>{q.save();q.strokeStyle=gold;q.lineWidth=3;pArch(q,ax-34,ay-34,aw+68,ab-ay+34);q.stroke();q.lineWidth=1.5;q.globalAlpha=.6;pArch(q,ax-20,ay-20,aw+40,ab-ay+20);q.stroke();q.restore();});
  E(ctx,'star',q=>{star8(q,W/2,ay-62,22);q.fillStyle=gold;q.fill();},{anc:[W/2,ay-62]});
  E(ctx,'arch',q=>{pArch(q,ax,ay,aw,ab-ay);q.fillStyle=light?lin(q,0,ay,0,ab,[[0,c(P.soft)],[1,c(adj(P.soft,0,0,-.08))]]):lin(q,0,ay,0,ab,[[0,c(adj(base,0,.05,.14))],[1,c(adj(base,0,0,.02))]]);q.fill();});
  E(ctx,'archpattern',q=>{q.save();pArch(q,ax,ay,aw,ab-ay);q.clip();girih(q,light?'rgba(120,80,30,.07)':'rgba(230,200,140,.1)',110);q.restore();});
  E(ctx,prod.cut?'product':'pic',q=>{q.save();pArch(q,ax,ay,aw,ab-ay);q.clip();
    if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,aw*.86,(ab-ay)*.78);contactShadow(q,W/2,ab-34,w*.85,.35);drawCut(q,prod.img,W/2,ab-30,w,h,{sh:'rgba(0,0,0,.4)',sb:44,sy:22});}
    else cover(q,prod.img,ax,ay,aw,ab-ay);q.restore();});
  E(ctx,'archstroke',q=>{q.save();q.strokeStyle=gold;q.lineWidth=4;pArch(q,ax,ay,aw,ab-ay);q.stroke();q.restore();});
  const b=badgeOf(d);if(b){const bx=ax+aw+4,by=ay+aw*.5;E(ctx,'badge',q=>{star8(q,bx,by,104);q.fillStyle=gold;q.fill();sealText(q,bx,by,80,b,{text:light?'#fff':c(base)});},{anc:[bx,by]});}
  drawStack(inf.items,sTop);
}

/* ============ 18: paper layers ============ */
function drawPaper(ctx,d,P,prod,logo,v){
  const hh=v===1?P.h+180:v===2?P.h+30:P.h,s=clamp(Math.max(P.s,.45),0,.8);
  E(ctx,'bg',q=>fillBg(q,lin(q,0,0,0,H,[[0,C(hh,s*.4,.95)],[1,C(hh,s*.5,.86)]])));
  const inf=info(ctx,d,{title:false,tag:false,price:{size:76,color:'#fff',ccolor:'rgba(255,255,255,.8)'},cta:{fill:'#fff',color:C(hh,s,.25),fw:900},contact:{color:'rgba(255,255,255,.8)'}});
  const sTop=BOTTOM-inf.h,y5=Math.min(sTop-70,1500),gap=88,tops=[y5-gap*4,y5-gap*3,y5-gap*2,y5-gap,y5];
  topBar(ctx,d,logo,{ink:C(hh,s,.2),chip:null});
  let y=320;const head=layoutText(ctx,d.title,{fam:'l',w:400,max:150,min:84,maxW:920,lines:2,lh:1.08});
  if(head){const y0=y;E(ctx,'title',q=>drawLines(q,head,W/2,y0,{color:C(hh,s,.22),dy:.06,sh:{c:'rgba(0,0,0,.18)',b:16,y:8}}),{lines:true});y+=head.h;}
  const ta=layoutText(ctx,d.tagline,{w:700,max:34,min:28,maxW:880,lines:1,lh:1.5});if(ta){const y0=y;E(ctx,'tagline',q=>T(q,ta.lines[0],W/2,y0+30,{w:700,size:ta.size,color:C(hh,s,.3)}));y+=62;}
  const sunR=Math.min(240,(tops[2]-y)*.42);
  {const y0=y;E(ctx,'sun',q=>{q.save();shadow(q,'rgba(0,0,0,.18)',30,0,10);q.beginPath();q.arc(W*.7,y0+40+sunR,sunR,0,7);q.fillStyle=C(hh+30,s,.7);q.fill();q.restore();});}
  const wave=(q,yy,i)=>{q.beginPath();q.moveTo(VX0,H);q.lineTo(VX0,yy);for(let x=Math.floor(VX0/20)*20;x<=VX1+20;x+=20)q.lineTo(x,yy+Math.sin(x/W*Math.PI*2*(1.2+i*.15)+i*1.7)*26);q.lineTo(VX1+20,H);q.closePath();};
  const layer=i=>E(ctx,'wave',q=>{q.save();shadow(q,'rgba(0,0,0,.22)',30,0,-8);wave(q,tops[i],i);q.fillStyle=C(hh,s,.76-i*.13);q.fill();q.restore();});
  layer(0);layer(1);layer(2);
  const regTop=y+30,regBot=tops[3]+30;
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,780,regBot-regTop);E(ctx,'product',q=>drawCut(q,prod.img,W/2,regBot,w,h,{sh:'rgba(0,0,0,.3)',sb:40,sy:20}));}
  else{const bh=regBot-regTop-20,bw=Math.min(680,bh*.82);prodBox(ctx,prod,{x:W/2-bw/2,y:regTop,w:bw,h:bh},{r:30,border:'#fff',bw:16,rot:.03});}
  layer(3);layer(4);noise(ctx,.06);
  const b=badgeOf(d);if(b)seal(ctx,180,regTop+110,96,b,{fill:C(hh,s,.3),text:'#fff',sh:'rgba(0,0,0,.25)'});
  drawStack(inf.items,sTop);
}

/* ============ 19: classic full-bleed ============ */
function drawClassic(ctx,d,P,prod,logo,v){
  const lightCut=prod.cut&&v===1,photoLight=!prod.cut&&v===2,darkTxt=lightCut||photoLight;
  if(prod.cut)E(ctx,'bg',q=>fillBg(q,v===1?lin(q,0,0,0,H,[[0,c(P.light)],[1,c(P.soft)]]):v===2?lin(q,0,0,0,H,[[0,c(P.dark)],[1,c(P.deep)]]):lin(q,0,0,W,H,[[0,c(adj(P.vivid,0,0,.05))],[1,c(P.dark)]])));
  else E(ctx,'photo',q=>cover(q,prod.img,VX0,VY0,VX1-VX0,VY1-VY0,.5,.4));
  const ink=darkTxt?c(P.deep):'#fff',sub=darkTxt?C(P.h,.2,.35):'rgba(255,255,255,.85)';
  const inf=info(ctx,d,{x:1000,align:'right',title:{w:900,max:100,min:58,color:ink},tag:{size:36,color:sub},price:{size:76,color:ink,ccolor:sub},cta:{fill:darkTxt?c(P.deep):'#fff',color:darkTxt?'#fff':c(P.deep),fw:900,arrow:true},contact:{color:sub}});
  const sTop=BOTTOM-inf.h;
  if(prod.cut){const regTop=330,regBot=sTop-50;E(ctx,'light',q=>softLight(q,W/2,(regTop+regBot)/2,600,darkTxt?'rgba(255,255,255,.7)':'rgba(255,255,255,.18)'));prodBox(ctx,prod,{x:90,y:regTop,w:900,h:regBot-regTop},{sh:'rgba(0,0,0,.35)',sb:60,sy:30});}
  const gy=Math.max(700,sTop-300),ov=photoLight?'255,255,255':!prod.cut&&v===1?null:'0,0,0';
  if(ov&&!lightCut){E(ctx,'shade',q=>fillBg(q,lin(q,0,gy,0,H,[[0,`rgba(${ov},0)`],[.45,`rgba(${ov},.55)`],[1,`rgba(${ov},.85)`]])));}
  else if(!prod.cut&&v===1)E(ctx,'shade',q=>fillBg(q,lin(q,0,gy,0,H,[[0,c(P.deep,0)],[.5,c(P.deep,.7)],[1,c(P.deep,.95)]])));
  E(ctx,'topshade',q=>fillBg(q,lin(q,0,VY0,0,VY0+400,[[0,darkTxt?'rgba(255,255,255,.35)':'rgba(0,0,0,.35)'],[1,'rgba(0,0,0,0)']])));
  noise(ctx,.04);
  if(logo)E(ctx,'brand',q=>drawLogo(q,logo,1010-110,252,200,70,'rgba(255,255,255,.92)'));else if(d.brand){const w=tw(ctx,d.brand,'v',900,30)+56;E(ctx,'brand',q=>{glass(q,1010-w,222,w,60,30,darkTxt?'rgba(255,255,255,.5)':'rgba(255,255,255,.14)','rgba(255,255,255,.5)');T(q,d.brand,1010-w/2,253,{w:900,size:30,color:ink});});}
  const b=badgeOf(d);if(b){const s=b.small?`${b.big} ${b.small}`:b.big,w=tw(ctx,s,'v',900,30)+56;E(ctx,'badge',q=>{rr(q,70,222,w,62,31);q.fillStyle=c(P.vivid);q.fill();T(q,s,70+w/2,254,{w:900,size:30,color:onC(P.vivid)});});}
  drawStack(inf.items,sTop);
}

/* ============ 20: ticker bands ============ */
function drawTicker(ctx,d,P,prod,logo,v){
  const bgT=v===1?P.vivid:v===2?P.paper:P.deep,ink=onC(bgT),sub=lum(bgT)>.45?C(P.h,.2,.3):'rgba(255,255,255,.8)';
  E(ctx,'bg',q=>fillBg(q,c(bgT)));noise(ctx,.06);
  topBar(ctx,d,logo,{ink,chip:lum(bgT)>.45?null:'rgba(255,255,255,.94)'});
  const inf=info(ctx,d,{title:{w:900,max:78,min:50,color:ink},tag:{size:32,color:sub},price:{fam:'l',w:400,size:96,cw:900,color:ink,ccolor:sub},cta:{fill:v===1?c(P.deep):c(P.vivid),color:v===1?'#fff':onC(P.vivid),fw:900,minW:420},contact:{color:sub}});
  const sTop=BOTTOM-inf.h,regTop=320,regBot=sTop-50,cy=(regTop+regBot)/2;
  const t1=d.discount?`${toFa(d.discount)}٪ تخفیف`:(d.label||d.title||''),t2=d.title||d.brand||t1,t3=d.brand||d.label||t1;
  const fA=v===1?'#fff':c(P.vivid),iA=v===1?c(P.deep):onC(P.vivid),fB=v===1?c(P.deep):c(P.comp),iB=v===1?'#fff':onC([P.h+180,clamp(P.s,.5,.85),.56]),fC=v===2?c(P.deep):'#fff',iC=v===2?'#fff':c(P.deep);
  band(ctx,cy-(regBot-regTop)*.28,-.2,fA,iA,t1,100);band(ctx,cy+20,.13,fB,iB,t2,100);band(ctx,cy+(regBot-regTop)*.3,-.06,fC,iC,t3,92);
  if(prod.cut){const[w,h]=fitIn(prod.w,prod.h,780,regBot-regTop-40);E(ctx,'product',q=>{q.save();q.translate(W/2,cy);q.rotate(.03);shadow(q,'rgba(0,0,0,.35)',30,0,20);stickerDraw(q,prod.img,0,0,w,h,14,'#fff');q.restore();});}
  else{const bh=regBot-regTop-40,bw=Math.min(680,bh*.82);prodBox(ctx,prod,{x:W/2-bw/2,y:cy-bh/2,w:bw,h:bh},{r:24,rot:.04,border:'#fff',bw:16});}
  const b=badgeOf(d);if(b&&!d.discount)seal(ctx,W-190,regTop+60,90,b,{fill:fA,text:iA,sh:'rgba(0,0,0,.25)'});
  drawStack(inf.items,sTop);
}

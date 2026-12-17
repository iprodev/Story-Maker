'use strict';
/* ============ constants & utils ============ */
const W=1080,H=1920;let BOTTOM=1700,VX0=0,VY0=0,VX1=1080,VY1=1920; // design space is always 1080×1920; the view window selects story/post/square
let PX={dx:0,dy:0,s:1},PX_IMG=null,TXS=1; // editor offsets, text scale
let RS=1; // render scale: 1 = full 1080×1920, <1 = gallery thumbnail
const $=s=>document.querySelector(s);
const FA_RE=/[؀-ۿﭐ-﷿ﹰ-﻿]/;
const FAM={v:"Vazirmatn, Tahoma, sans-serif",l:"Lalezar, Vazirmatn, sans-serif",m:"'Markazi Text', Vazirmatn, serif"};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const frame=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,0)));
const FAD='۰۱۲۳۴۵۶۷۸۹';
const toFa=s=>String(s).replace(/\d/g,d=>FAD[d]);
const toEn=s=>String(s).replace(/[۰-۹]/g,d=>FAD.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const group=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'٬');
function parsePrice(raw){
  const s=toEn(raw||'').trim();
  if(!s)return{text:'',num:0};
  const t=s.replace(/[,٬،\s]/g,'');
  if(/^\d+(\.\d+)?$/.test(t)){
    const [i,f]=t.split('.');const n=parseFloat(t);
    return{text:toFa(group(parseInt(i,10)))+(f?'٫'+toFa(f):''),num:n};
  }
  return{text:toFa(s),num:0};
}
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}

/* ============ color ============ */
function hsl2rgb(h,s,l){h=((h%360)+360)%360/360;s=clamp(s,0,1);l=clamp(l,0,1);
  if(s===0){const v=l*255;return[v,v,v];}
  const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q;
  const f=t=>{t<0&&(t+=1);t>1&&(t-=1);return t<1/6?p+(q-p)*6*t:t<1/2?q:t<2/3?p+(q-p)*(2/3-t)*6:p;};
  return[f(h+1/3)*255,f(h)*255,f(h-1/3)*255];}
function rgb2hsl(r,g,b){r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0;const l=(mx+mn)/2;
  if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);
    h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}
  return{h,s,l};}
const C=(h,s,l,a=1)=>`hsla(${(((h%360)+360)%360).toFixed(1)},${(clamp(s,0,1)*100).toFixed(1)}%,${(clamp(l,0,1)*100).toFixed(1)}%,${a})`;
const c=(t,a=1)=>C(t[0],t[1],t[2],a);
const adj=(t,dh=0,ds=0,dl=0)=>[t[0]+dh,clamp(t[1]+ds,0,1),clamp(t[2]+dl,0,1)];
function lum(t){return hsl2rgb(t[0],t[1],t[2]).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4);}).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);}
const hueDist=(a,b)=>{const d=Math.abs(a-b)%360;return d>180?360-d:d;};
function makePalette(a){const h=a.h,s=a.s;return{h,s,
  vivid:[h,clamp(Math.max(s,.62),0,.9),(h>40&&h<80)?.55:.52],
  deep:[h,clamp(s*.55,.12,.45),.085],dark:[h,clamp(s*.6,.15,.5),.17],mid:[h,clamp(s*.55,.15,.55),.42],
  soft:[h,clamp(s*.4,.1,.36),.87],paper:[h,clamp(s*.22,.05,.16),.95],light:[h,clamp(s*.28,.06,.22),.975],
  comp:[h+180,clamp(s,.5,.85),.56],an1:[h+38,clamp(s,.55,.9),.56],an2:[h-42,clamp(s,.55,.9),.52]};}

/* ============ canvas helpers ============ */
function mk(w,h){const cv=document.createElement('canvas');cv.width=Math.max(1,Math.round(w));cv.height=Math.max(1,Math.round(h));return cv;}
const g2d=(cv,rf)=>cv.getContext('2d',rf?{willReadFrequently:true}:undefined);
function rr(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function archP(ctx,x,y,w,h,open){const r=w/2;ctx.beginPath();ctx.moveTo(x,y+h);ctx.lineTo(x,y+r);ctx.arc(x+r,y+r,r,Math.PI,0);ctx.lineTo(x+w,y+h);if(!open)ctx.closePath();}
function starP(ctx,x,y,r,n,inner){ctx.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,q=i%2?r*inner:r;ctx.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}ctx.closePath();}
function fitIn(w,h,mw,mh){const s=Math.min(mw/w,mh/h);return[w*s,h*s];}
function cover(ctx,img,x,y,w,h,fx=.5,fy=.45){
  if(img===PX_IMG&&(PX.s!==1||PX.dx||PX.dy)){const z=Math.max(w/img.width,h/img.height)*Math.max(1,PX.s),dw=img.width*z,dh=img.height*z;
    ctx.drawImage(img,clamp(x+(w-dw)*fx+PX.dx,x+w-dw,x),clamp(y+(h-dh)*fy+PX.dy,y+h-dh,y),dw,dh);return;}
  const s=Math.max(w/img.width,h/img.height),sw=w/s,sh=h/s;ctx.drawImage(img,(img.width-sw)*fx,(img.height-sh)*fy,sw,sh,x,y,w,h);}
function blob(ctx,x,y,r,col,a){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c(col,a));g.addColorStop(.5,c(col,a*.45));g.addColorStop(1,c(col,0));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
function softLight(ctx,x,y,r,rgba){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba);g.addColorStop(1,rgba.replace(/[\d.]+\)$/,'0)'));ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
let NOISE=null;
function noise(ctx,alpha=.05,mode='overlay'){
  if(ANIM&&!ctx.__nl){E(ctx,'noise',q=>{q.__nl=1;noise(q,alpha,'source-over');},{op:mode});return;}
  if(!NOISE){NOISE=mk(240,240);const x=g2d(NOISE),id=x.createImageData(240,240),R=rng(7);
    for(let i=0;i<id.data.length;i+=4){const v=R()*255|0;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255;}x.putImageData(id,0,0);}
  ctx.save();ctx.globalAlpha=alpha;ctx.globalCompositeOperation=mode;ctx.fillStyle=ctx.createPattern(NOISE,'repeat');ctx.fillRect(VX0,VY0,VX1-VX0,VY1-VY0);ctx.restore();}
function blurCanvas(src,f){
  const a=mk(src.width/f,src.height/f),ax=g2d(a);ax.imageSmoothingEnabled=true;ax.imageSmoothingQuality='high';ax.drawImage(src,0,0,a.width,a.height);
  const b=mk(src.width/(f/4),src.height/(f/4)),bx=g2d(b);bx.imageSmoothingQuality='high';bx.drawImage(a,0,0,b.width,b.height);
  const o=mk(src.width,src.height),ox=g2d(o);ox.imageSmoothingQuality='high';ox.drawImage(b,0,0,o.width,o.height);return o;}
function glass(ctx,x,y,w,h,r,tint,border){
  const m=ctx.getTransform(),cw=ctx.canvas.width,ch=ctx.canvas.height;let px=m.a*x+m.e,py=m.d*y+m.f,pw=w*m.a,ph=h*m.d;
  const sx=clamp(px,0,cw),sy=clamp(py,0,ch),sw=clamp(px+pw,0,cw)-sx,sh=clamp(py+ph,0,ch)-sy;
  const snap=mk(Math.max(1,pw),Math.max(1,ph));if(sw>1&&sh>1)g2d(snap).drawImage(ANIM&&ctx.__layer&&ANIM.comp?ANIM.comp:ctx.canvas,sx,sy,sw,sh,sx-px,sy-py,sw,sh);const bl=blurCanvas(snap,Math.max(4,20*RS));
  ctx.save();rr(ctx,x,y,w,h,r);ctx.clip();ctx.drawImage(bl,x,y,w,h);ctx.fillStyle=tint;ctx.fillRect(x,y,w,h);
  const g=ctx.createLinearGradient(x,y,x,y+h);g.addColorStop(0,'rgba(255,255,255,.12)');g.addColorStop(.45,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(x,y,w,h);ctx.restore();
  ctx.save();rr(ctx,x+1,y+1,w-2,h-2,r);const bg=ctx.createLinearGradient(x,y,x+w*.6,y+h);bg.addColorStop(0,border);bg.addColorStop(1,'rgba(255,255,255,.05)');ctx.strokeStyle=bg;ctx.lineWidth=2;ctx.stroke();ctx.restore();}

/* text */
function setF(ctx,fam,w,z){ctx.font=`${w} ${Math.round(z)}px ${FAM[fam]}`;}
function tw(ctx,s,fam,w,z){setF(ctx,fam,w,z);return ctx.measureText(s).width;}
function T(ctx,s,x,y,o){
  ctx.save();setF(ctx,o.fam||'v',o.w||400,o.size);ctx.fillStyle=o.color||'#000';ctx.textAlign=o.align||'center';ctx.textBaseline='middle';
  try{ctx.direction=FA_RE.test(s)?'rtl':'ltr';}catch(e){}
  if(o.alpha!=null)ctx.globalAlpha=o.alpha;
  if(o.sh){ctx.shadowColor=o.sh.c;ctx.shadowBlur=(o.sh.b||0)*RS;ctx.shadowOffsetX=(o.sh.x||0)*RS;ctx.shadowOffsetY=(o.sh.y||0)*RS;}
  ctx.fillText(s,x,y+(o.dy||0)*o.size);const m=ctx.measureText(s).width;ctx.restore();return m;}
function wrapG(ctx,s,fam,w,z,mw){setF(ctx,fam,w,z);const ws=s.split(/\s+/),L=[];let cur='';
  for(const x of ws){const t=cur?cur+' '+x:x;if(!cur||ctx.measureText(t).width<=mw)cur=t;else{L.push(cur);cur=x;}}if(cur)L.push(cur);return L;}
function split2(ctx,s,fam,w,z){setF(ctx,fam,w,z);const ws=s.split(/\s+/);if(ws.length<2)return[s];let best=null;
  for(let i=1;i<ws.length;i++){const a=ws.slice(0,i).join(' '),b=ws.slice(i).join(' ');const m=Math.max(ctx.measureText(a).width,ctx.measureText(b).width);if(!best||m<best.m)best={m,L:[a,b]};}return best.L;}
function layoutText(ctx,s,o){
  if(!s)return null;const{fam='v',w=400,maxW,lines=2,lh=1.2}=o,max=Math.round(o.max*TXS/2)*2,min=Math.max(16,Math.round(o.min*TXS/2)*2);
  let z1=0;for(let z=max;z>=min;z-=2){if(tw(ctx,s,fam,w,z)<=maxW){z1=z;break;}}
  let z2=0,L2=null;
  if(lines>1&&/\s/.test(s)){for(let z=max;z>=min;z-=2){const L=lines===2?split2(ctx,s,fam,w,z):wrapG(ctx,s,fam,w,z,maxW);
      if(L.length<=lines&&L.every(l=>tw(ctx,l,fam,w,z)<=maxW)){z2=z;L2=L;break;}}}
  const mk1=z=>({lines:[s],size:z,lh,h:z*lh,fam,w});
  if(z1&&(z1>=z2*.86||!L2))return mk1(z1);
  if(L2)return{lines:L2,size:z2,lh,h:L2.length*z2*lh,fam,w};
  let L=wrapG(ctx,s,fam,w,min,maxW);if(L.length>lines){L=L.slice(0,lines);let last=L[lines-1];setF(ctx,fam,w,min);while(last.length>1&&ctx.measureText(last+'…').width>maxW)last=last.slice(0,-1);L[lines-1]=last+'…';}
  return{lines:L,size:min,lh,h:L.length*min*lh,fam,w};}
function drawLines(ctx,lay,x,y,o){if(!lay)return;lay.lines.forEach((l,i)=>T(ctx,l,x,y+lay.size*lay.lh*(i+.5),{fam:lay.fam,w:lay.w,size:lay.size,...o}));}
function struck(ctx,s,x,y,o){const w=T(ctx,s,x,y,o);const x0=o.align==='right'?x-w:o.align==='left'?x:x-w/2;
  ctx.save();ctx.strokeStyle=o.color;ctx.globalAlpha=o.alpha??1;ctx.lineWidth=Math.max(2,o.size*.06);ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(x0-4,y+o.size*.12);ctx.lineTo(x0+w+4,y-o.size*.08);ctx.stroke();ctx.restore();return w;}
function priceW(ctx,d,o){if(!d.price)return 0;let w=tw(ctx,d.price,o.fam,o.w,o.size);if(d.priceNum&&d.currency)w+=o.size*.22+tw(ctx,d.currency,o.cfam||'v',o.cw||500,o.cs);return w;}
// the price as shown: while a video counts it up, a rounder number on the way to it
function priceTxt(d){if(!(AV.count<1&&d.priceNum>0))return d.price;const u=Math.pow(10,Math.max(0,String(Math.round(d.priceNum)).length-2));return toFa(group(Math.round(d.priceNum*AV.count/u)*u));}
function drawPrice(ctx,d,x,y,o){ // x = right edge; in a video the number can count up (AV.count), the currency stays put
  const ps=priceTxt(d);
  const wf=tw(ctx,d.price,o.fam,o.w,o.size);T(ctx,ps,x,y,{fam:o.fam,w:o.w,size:o.size,color:o.color,align:'right',sh:o.sh});const wn=wf;
  if(d.priceNum&&d.currency)T(ctx,d.currency,x-wn-o.size*.22,y+(o.cdy||0),{fam:o.cfam||'v',w:o.cw||500,size:o.cs,color:o.ccolor||o.color,align:'right',sh:o.sh});}
function stackH(items){let h=0;items.forEach((it,i)=>{h+=it.h+(i?it.mt||0:0);});return h;}
function drawStack(items,y){items.forEach((it,i)=>{if(i)y+=it.mt||0;it.draw(y);y+=it.h;});}
function arrow(ctx,x,y,len,col,lw){ctx.save();ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(x+len,y);ctx.lineTo(x,y);ctx.moveTo(x+lw*3.2,y-lw*3.2);ctx.lineTo(x,y);ctx.lineTo(x+lw*3.2,y+lw*3.2);ctx.stroke();ctx.restore();}

/* product drawing */
function contactShadow(ctx,cx,y,w,a){cx+=PX.dx;y+=PX.dy;w*=PX.s;const c2=ctx;c2.save();c2.translate(cx,y);c2.scale(1,.13);const g=c2.createRadialGradient(0,0,0,0,0,w/2);
  g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.55,`rgba(0,0,0,${a*.35})`);g.addColorStop(1,'rgba(0,0,0,0)');c2.fillStyle=g;c2.beginPath();c2.arc(0,0,w/2,0,Math.PI*2);c2.fill();c2.restore();}
function drawCut(ctx,img,cx,bottom,w,h,o={}){
  if(img===PX_IMG){cx+=PX.dx;bottom+=PX.dy;w*=PX.s;h*=PX.s;}
  const c2=ctx;c2.save();c2.translate(cx,bottom-h/2);if(o.rot)c2.rotate(o.rot);
  if(o.glow){c2.save();c2.shadowColor=o.glow;c2.shadowBlur=(o.gb||130)*RS;c2.shadowOffsetX=0;c2.shadowOffsetY=0;c2.drawImage(img,-w/2,-h/2,w,h);c2.restore();}
  if(o.sh){c2.shadowColor=o.sh;c2.shadowBlur=(o.sb??60)*RS;c2.shadowOffsetX=(o.sx||0)*RS;c2.shadowOffsetY=(o.sy??30)*RS;}
  c2.drawImage(img,-w/2,-h/2,w,h);c2.restore();}
function sticker(img,w,h,ol,col){const pad=ol+6,cv=mk(w+pad*2,h+pad*2),x=g2d(cv);
  const sil=mk(w,h),sx=g2d(sil);sx.drawImage(img,0,0,w,h);sx.globalCompositeOperation='source-in';sx.fillStyle=col;sx.fillRect(0,0,w,h);
  for(let i=0;i<36;i++){const a=i/36*Math.PI*2;x.drawImage(sil,pad+Math.cos(a)*ol,pad+Math.sin(a)*ol);}
  x.drawImage(sil,pad,pad);x.drawImage(img,pad,pad,w,h);return cv;}
function stickerDraw(ctx,img,cx,cy,w,h,ol,col){if(img===PX_IMG){cx+=PX.dx;cy+=PX.dy;w*=PX.s;h*=PX.s;}const c2=ctx,st=sticker(img,w*RS,h*RS,ol*RS,col),sw=st.width/RS,sh=st.height/RS;c2.drawImage(st,cx-sw/2,cy-sh/2,sw,sh);}
function drawLogo(ctx,logo,cx,cy,mw,mh,chip){const[w,h]=fitIn(logo.width,logo.height,mw,mh);
  if(chip){ctx.save();ctx.fillStyle=chip;rr(ctx,cx-w/2-24,cy-h/2-16,w+48,h+32,Math.min(28,(h+32)/2));ctx.fill();ctx.restore();}
  ctx.drawImage(logo,cx-w/2,cy-h/2,w,h);return w+(chip?48:0);}
function badgeOf(d){if(d.discount)return{big:toFa(d.discount)+'٪',small:'تخفیف'};if(d.label)return{big:d.label,small:''};return null;}
function seal(ctx,x,y,r,b,o){E(ctx,'badge',ctx=>{
  ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=o.fill;if(o.sh){ctx.shadowColor=o.sh;ctx.shadowBlur=(36)*RS;ctx.shadowOffsetY=(14)*RS;}ctx.fill();ctx.restore();
  if(o.ring){ctx.save();ctx.strokeStyle=o.ring;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,r+12,0,Math.PI*2);ctx.stroke();ctx.restore();}
  sealText(ctx,x,y,r,b,o);});}
function sealText(ctx,x,y,r,b,o){
  if(b.small){T(ctx,b.big,x,y-r*.13,{fam:o.fam||'v',w:o.fw||900,size:r*.6,color:o.text});T(ctx,b.small,x,y+r*.42,{w:700,size:r*.27,color:o.text});}
  else{let z=r*.46;while(z>r*.22&&tw(ctx,b.big,o.fam||'v',o.fw||900,z)>r*1.55)z-=2;T(ctx,b.big,x,y,{fam:o.fam||'v',w:o.fw||900,size:z,color:o.text});}}

/* ============ image processing ============ */
function toCanvas(img,max){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,s=Math.min(1,max/Math.max(iw,ih));const cv=mk(iw*s,ih*s);g2d(cv,true).drawImage(img,0,0,cv.width,cv.height);return cv;}
function borderStats(cv){
  const w=cv.width,h=cv.height,p=g2d(cv,true).getImageData(0,0,w,h).data,xs=[],st=Math.max(1,Math.round((w+h)/500));
  const push=(x,y)=>{const i=(y*w+x)*4;xs.push([p[i],p[i+1],p[i+2],p[i+3]]);};
  for(let x=0;x<w;x+=st){push(x,0);push(x,h-1);push(x,Math.min(2,h-1));push(x,Math.max(0,h-3));}
  for(let y=0;y<h;y+=st){push(0,y);push(w-1,y);push(Math.min(2,w-1),y);push(Math.max(0,w-3),y);}
  const med=k=>{const a=xs.map(v=>v[k]).sort((a,b)=>a-b);return a[a.length>>1];};const ref=[med(0),med(1),med(2)];
  let near=0,tr=0;const ds=[];for(const v of xs){const a=v[0]-ref[0],b=v[1]-ref[1],q=v[2]-ref[2],dd=a*a+b*b+q*q;ds.push(dd);if(dd<46*46)near++;if(v[3]<24)tr++;}
  ds.sort((a,b)=>a-b);const p75=Math.sqrt(ds[Math.floor(ds.length*.75)]||0);
  return{ref,uniform:near/xs.length,transparent:tr/xs.length,autoTol:Math.round(clamp(p75*2.4+12,16,70)),data:p};}
function classicMask(cv,tol,st){
  const w=cv.width,h=cv.height,N=w*h,p=st.data,ref=st.ref;
  const bg=new Uint8Array(N),q=new Int32Array(N);let qh=0,qt=0;
  const T2=tol*tol,Tf2=(tol*2.3)**2,Tg2=Math.min(150,tol*5)**2,Tn2=Math.max(36,(tol*.3)**2),refL=.299*ref[0]+.587*ref[1]+.114*ref[2]+4;
  const dref=i=>{const j=i*4,a=p[j]-ref[0],b=p[j+1]-ref[1],cc=p[j+2]-ref[2];return a*a+b*b+cc*cc;};
  const seed=i=>{if(!bg[i]&&dref(i)<T2){bg[i]=1;q[qt++]=i;}};
  for(let x=0;x<w;x++){seed(x);seed((h-1)*w+x);}for(let y=0;y<h;y++){seed(y*w);seed(y*w+w-1);}
  while(qh<qt){const i=q[qh++],x=i%w,j=i*4;
    const tn=n=>{if(bg[n])return;const dr=dref(n);if(dr<T2){bg[n]=1;q[qt++]=n;return;}
      if(dr<Tg2){const k=n*4,r=p[k],g=p[k+1],bb=p[k+2];if(.299*r+.587*g+.114*bb>refL)return;
        if(dr>=Tf2){const mx=Math.max(r,g,bb),mn=Math.min(r,g,bb);if(mx-mn>18)return;}
        const a=r-p[j],b=g-p[j+1],cc=bb-p[j+2];if(a*a+b*b+cc*cc<Tn2){bg[n]=1;q[qt++]=n;}}};
    if(x>0)tn(i-1);if(x<w-1)tn(i+1);if(i>=w)tn(i-w);if(i<N-w)tn(i+w);}
  // components: drop specks
  const lab=new Int32Array(N),sizes=[0];let nl=0,maxS=0;
  for(let i=0;i<N;i++){if(bg[i]||lab[i])continue;nl++;let sz=0;qh=qt=0;q[qt++]=i;lab[i]=nl;
    while(qh<qt){const k=q[qh++],x=k%w;sz++;
      if(x>0&&!bg[k-1]&&!lab[k-1]){lab[k-1]=nl;q[qt++]=k-1;}if(x<w-1&&!bg[k+1]&&!lab[k+1]){lab[k+1]=nl;q[qt++]=k+1;}
      if(k>=w&&!bg[k-w]&&!lab[k-w]){lab[k-w]=nl;q[qt++]=k-w;}if(k<N-w&&!bg[k+w]&&!lab[k+w]){lab[k+w]=nl;q[qt++]=k+w;}}
    sizes.push(sz);if(sz>maxS)maxS=sz;}
  const minKeep=Math.max(maxS*.025,N*.0004);
  const A=new Uint8ClampedArray(N);let fg=0;for(let i=0;i<N;i++)if(!bg[i]&&sizes[lab[i]]>=minKeep){A[i]=255;fg++;}
  const E=new Uint8ClampedArray(A);
  for(let i=0;i<N;i++){if(!A[i])continue;const x=i%w;if((x>0&&!A[i-1])||(x<w-1&&!A[i+1])||(i>=w&&!A[i-w])||(i<N-w&&!A[i+w]))E[i]=0;}
  blurA(E,w,h);blurA(E,w,h);
  return{A:E,ref,fgFrac:fg/N};}
function applyMask(cv,A,ref){const w=cv.width,h=cv.height,N=w*h,p=g2d(cv,true).getImageData(0,0,w,h).data,out=new ImageData(w,h),o=out.data;
  for(let i=0;i<N;i++){const a=A[i],j=i*4;if(!a)continue;
    if(ref&&a<255){const al=Math.max(a/255,.4);for(let k=0;k<3;k++)o[j+k]=(p[j+k]-ref[k]*(1-al))/al;}else{o[j]=p[j];o[j+1]=p[j+1];o[j+2]=p[j+2];}
    o[j+3]=a*p[j+3]/255;}
  const res=mk(w,h);g2d(res).putImageData(out,0,0);return cropAlpha(res);}
function removeBg(cv,tol,st){const m=classicMask(cv,tol,st);return{canvas:applyMask(cv,m.A,m.ref),fgFrac:m.fgFrac};}
function blurA(a,w,h){const t=new Uint8ClampedArray(a.length);
  for(let y=0;y<h;y++){const r=y*w;for(let x=0;x<w;x++){const i=r+x;t[i]=(a[x>0?i-1:i]+a[i]+a[x<w-1?i+1:i])/3;}}
  for(let y=0;y<h;y++){for(let x=0;x<w;x++){const i=y*w+x;a[i]=(t[y>0?i-w:i]+t[i]+t[y<h-1?i+w:i])/3;}}}
function cropAlpha(cv){const w=cv.width,h=cv.height,p=g2d(cv,true).getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(p[(y*w+x)*4+3]>10){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  if(x1<0)return cv;const pd=4;x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(w-1,x1+pd);y1=Math.min(h-1,y1+pd);
  const o=mk(x1-x0+1,y1-y0+1);g2d(o).drawImage(cv,x0,y0,o.width,o.height,0,0,o.width,o.height);return o;}
function extractColors(cv,cut){
  const s=Math.min(1,160/Math.max(cv.width,cv.height)),t=mk(cv.width*s,cv.height*s),x=g2d(t,true);x.drawImage(cv,0,0,t.width,t.height);
  const p=x.getImageData(0,0,t.width,t.height).data,tw_=t.width,th=t.height,bins=new Map();let total=0;
  for(let y=0;y<th;y++)for(let X=0;X<tw_;X++){const j=(y*tw_+X)*4;if(p[j+3]<200)continue;let wt=1;
    if(!cut){const dx=(X/tw_-.5)*2,dy=(y/th-.5)*2;wt=Math.max(.15,1-(dx*dx+dy*dy)*.6);}
    const k=(p[j]>>4)<<8|(p[j+1]>>4)<<4|(p[j+2]>>4);let b=bins.get(k);if(!b){b={r:0,g:0,b:0,n:0};bins.set(k,b);}
    b.r+=p[j]*wt;b.g+=p[j+1]*wt;b.b+=p[j+2]*wt;b.n+=wt;total+=wt;}
  const list=[...bins.values()].map(b=>({...rgb2hsl(b.r/b.n,b.g/b.n,b.b/b.n),n:b.n}));
  list.forEach(o=>o.score=o.n*(.12+o.s*o.s*1.6)*((o.l>.14&&o.l<.86)?1:.1));
  list.sort((a,b)=>b.score-a.score);
  const sw=[];for(const o of list){if(o.s<.2||o.l<.12||o.l>.9||o.n<total*.004)continue;if(sw.some(q=>hueDist(q.h,o.h)<24))continue;sw.push(o);if(sw.length>=5)break;}
  const neutral=sw.length===0;let acc=sw[0];if(!acc){list.sort((a,b)=>b.n-a.n);acc=list[0]||{h:30,s:.3,l:.5};}
  return{accent:{h:acc.h,s:acc.s,l:acc.l},neutral,swatches:sw.map(o=>({h:o.h,s:o.s,l:o.l}))};}

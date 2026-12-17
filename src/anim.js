/* ============ videos built from a design's own elements ============
   While ANIM is set, E() draws each element of a design into a layer of its own instead of onto the design, and the
   video moves every layer on its own timeline (MOTION[style id]). Without ANIM, E() just draws, so the still design
   is exactly as before. A few elements are drawn again for every frame (dyn): the price counting up, scrolling bands. */
let ANIM=null;
const AV={count:1,scroll:0};   // what a re-drawn element reads: how far the price has counted, how far a band has scrolled
function E(ctx,id,fn,o){
  if(!ANIM||ctx.__layer){fn(ctx);return;}   // inside another element: part of it
  const cv=mk(ctx.canvas.width,ctx.canvas.height),x=g2d(cv);x.setTransform(ctx.getTransform());
  for(const k of['globalAlpha','font','textAlign','textBaseline','direction','fillStyle','strokeStyle','lineWidth','lineCap','lineJoin'])try{x[k]=ctx[k];}catch(e){}
  x.__layer=1;fn(x);
  // the design so far, for glass panels that blur what is behind them
  if(!ANIM.comp)ANIM.comp=mk(cv.width,cv.height);{const cx=g2d(ANIM.comp);cx.globalCompositeOperation=(o&&o.op)||'source-over';cx.drawImage(cv,0,0);cx.globalCompositeOperation='source-over';}
  const n=(ANIM.count[id]||0);ANIM.count[id]=n+1;
  const m=ctx.getTransform(),ac=o&&o.anc?[m.a*o.anc[0]+m.c*o.anc[1]+m.e,m.b*o.anc[0]+m.d*o.anc[1]+m.f]:null;   // a point to turn or grow around
  ANIM.layers.push({id,n,cv,o:o||{},fn:o&&o.dyn?fn:null,m,ac});}

const EZ={lin:t=>t,out:t=>1-Math.pow(1-t,3),out5:t=>1-Math.pow(1-t,5),inout:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,
  back:(t,k=1.7)=>1+(k+1)*Math.pow(t-1,3)+k*Math.pow(t-1,2)};
const lerp=(a,b,t)=>a+(b-a)*t;
// a neon tube coming on: flickers, then holds
function flick(p){const S=[[.06,.85],[.12,.05],[.22,1],[.27,.15],[.36,1],[.41,.35],[.48,1]];for(const[e,v]of S)if(p<e)return v;return 1;}

/* the layers of design i, ready to move: each cut to the part with pixels, with its box (and line boxes for text) */
function captureLayers(i,d,fmt,edit){
  ANIM={layers:[],count:{}};let base;
  try{base=drawTo(i,1,d,{fmt,edit});}finally{var L=ANIM.layers;ANIM=null;}
  // each layer's box, found at full size (a quarter-size copy can miss thin faint lines and drop a whole layer)
  for(const l of L){
    const w=l.cv.width,h=l.cv.height,a=new Uint32Array(g2d(l.cv,true).getImageData(0,0,w,h).data.buffer),rows=new Uint32Array(h);
    let x0=w,y0=h,x1=-1,y1=-1;
    for(let y=0;y<h;y++){const r=y*w;let first=-1,last=-1;for(let x=0;x<w;x++)if(a[r+x]>>>24){if(first<0)first=x;last=x;rows[y]++;}
      if(first>=0){if(first<x0)x0=first;if(last>x1)x1=last;if(y<y0)y0=y;y1=y;}}
    if(x1<0){l.empty=true;l.cv=null;continue;}
    const bx=Math.max(0,x0-2),by=Math.max(0,y0-2);l.b={x:bx,y:by,w:Math.min(w,x1+3)-bx,h:Math.min(h,y1+3)-by};
    if(l.o.lines){const runs=[];let s0=-1,last=-99;   // text lines: runs of rows with ink, small gaps (accents, dots) joined
      for(let y=y0;y<=y1+1;y++){const on=y<=y1&&rows[y]>0;if(on&&s0<0){if(y-last<=12&&runs.length){s0=runs.pop()[0];}else s0=y;}if(!on&&s0>=0){runs.push([s0,y-1]);last=y-1;s0=-1;}}
      const big=runs.filter(r=>r[1]-r[0]>=12);l.lines=(big.length?big:runs).map(([p,q])=>({y:Math.max(0,p-4),h:q-p+9}));}
    if(!l.fn){const cc=mk(l.b.w,l.b.h);g2d(cc).drawImage(l.cv,l.b.x,l.b.y,l.b.w,l.b.h,0,0,l.b.w,l.b.h);l.img=cc;}
    l.cv=null;}
  return{layers:L.filter(l=>!l.empty),base};}

/* where a layer is at time t: alpha, move, scale, turn, and how much of it shows */
function layerState(l,m,t,dur){
  const S={a:1,dx:0,dy:0,sx:1,sy:1,r:0,clip:null,count:1,scroll:0,shine:-1},p0=clamp((t-m.at)/m.dur,0,1),ez=EZ[m.ez||'out'],p=ez(p0),fx=m.fx;
  if(t<m.at&&!m.pre){S.a=0;return S;}
  switch(fx){
    case'fade':S.a=p;break;
    case'zoom':S.a=m.fade===0?1:EZ.out(clamp((t-m.at)/(m.fade||m.dur),0,1));{const z=lerp(m.s0||1.08,1,EZ.out(clamp((t-m.at)/(m.zdur||m.dur),0,1)));S.sx=S.sy=z;}break;
    case'rise':S.a=clamp(p0*2.2,0,1);S.dy=(1-EZ.out5(p0))*(m.d||50);if(m.s0){const z=lerp(m.s0,1,EZ.out5(p0));S.sx=S.sy=z;}break;
    case'drop':S.a=clamp(p0*3,0,1);S.dy=-(1-EZ.back(p0,1.4))*(m.d||50);break;
    case'slideX':S.a=clamp(p0*3,0,1);S.dx=(1-EZ.out5(p0))*(m.d||300);break;
    case'pop':{S.a=clamp(p0*3,0,1);const z=lerp(m.s0??.4,1,EZ.back(p0,m.k||1.8));S.sx=S.sy=z;S.r=(1-EZ.out(p0))*(m.r||0)*Math.PI/180;}break;
    case'slam':{S.a=clamp(p0*4,0,1);const z=p0<.7?lerp(m.s0||2.4,.94,EZ.inout(p0/.7)):lerp(.94,1,EZ.out((p0-.7)/.3));S.sx=S.sy=z;S.r=(1-EZ.out(p0))*(m.r||0)*Math.PI/180;}break;
    case'grow':S.a=p;S.sx=lerp(m.s0||.3,1,p);break;
    case'wipe':S.a=clamp(p0*4,0,1);S.clip={dir:m.dir||'rtl',p};break;
    case'arc':S.clip={dir:'arc',p,a0:m.a0??-90};break;
    case'lines':S.lines={p0,stag:m.stag||.28,d:m.d||16};break;
    case'flicker':S.a=t<m.at?0:p0<1?flick(p0):1;if(m.s0){const z=lerp(m.s0,1,EZ.out(p0));S.sx=S.sy=z;}break;
    case'count':S.a=clamp(p0*3,0,1);S.dy=(1-EZ.out5(p0))*(m.d||14);S.count=EZ.out(p0);break;}
  if(m.fade2)S.a*=clamp((t-m.fade2[0])/m.fade2[1],0,1);   // a second, slower fade on top of the move (a photo developing)
  if(m.count){const q=clamp((t-(m.count[0]))/m.count[1],0,1);S.count=EZ.out(q);}
  // after it has come in: life while the video holds, faded out at the very end so the last frame is the design itself
  const end=m.at+m.dur,env=clamp((t-end)/.8,0,1)*clamp((dur-.15-t)/.7,0,1),tt=t-end;
  if(m.float&&env>0)S.dy+=Math.sin(tt*2*Math.PI/(m.float[1]||4))*m.float[0]*env;
  if(m.wobble&&env>0)S.r+=Math.sin(tt*2*Math.PI/(m.wobble[1]||2.6))*m.wobble[0]*Math.PI/180*env;
  if(m.pulse&&env>0)S.a*=1-m.pulse[0]*env*(.5+.5*Math.sin(tt*2*Math.PI/(m.pulse[1]||2.4)));
  if(m.beat&&t>m.beat[0]){const q=((t-m.beat[0])%m.beat[1])/m.beat[1],b=q<.12?Math.sin(q/.12*Math.PI)*m.beat[2]:0;S.sx*=1+b*env;S.sy*=1+b*env;}
  if(m.flicks)for(const ft of m.flicks)if(t>ft&&t<ft+.4)S.a*=flick(.06+(t-ft)/.4*.42);
  if(m.shine)for(const st of m.shine)if(t>st&&t<st+.8)S.shine=(t-st)/.8;
  if(m.scroll)S.scroll=(t/dur)*m.scroll;      // whole steps over the video: the last frame is the design itself
  return S;}

// parts every design can have, with the same move everywhere: the QR card comes in once the design is built
const DEF_EL={qr:{fx:'pop',at:2.9,dur:.6,s0:.3,k:1.6}};
const motionOf=i=>MOTION[STYLES[i].id]||MOTION._default;
/* the frames: every layer drawn with its own motion, over the design's own colours */
function animFrames(cap,i,F,dur){
  const MO=motionOf(i),W2=F.ow,H2=F.oh,fr=mk(W2,H2),fx=g2d(fr),scr=mk(W2,H2),sx=g2d(scr),tmp=mk(8,8),tx=g2d(tmp);
  const spec=l=>{const m=MO.el[l.id]||DEF_EL[l.id];if(!m)return MO.el._||{fx:'fade',at:0,dur:.5};return Array.isArray(m)?(m[l.n]||m[m.length-1]):m;};
  const shineImg=(l,p)=>{const w=l.img.width,h=l.img.height;if(tmp.width!==w||tmp.height!==h){tmp.width=w;tmp.height=h;}
    tx.globalCompositeOperation='source-over';tx.clearRect(0,0,w,h);tx.drawImage(l.img,0,0);tx.globalCompositeOperation='source-atop';
    const x=-w*.5+p*w*2,g=tx.createLinearGradient(x,0,x+w*.4,h*.4);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.6)');g.addColorStop(1,'rgba(255,255,255,0)');
    tx.fillStyle=g;tx.fillRect(0,0,w,h);tx.globalCompositeOperation='source-over';return tmp;};
  return function draw(t){
    fx.setTransform(1,0,0,1,0,0);fx.globalAlpha=1;fx.globalCompositeOperation='source-over';fx.fillStyle='#000';fx.fillRect(0,0,W2,H2);
    let cx=0,cy=0;const sh=MO.shake;
    if(sh&&t>sh[0]&&t<sh[0]+sh[1]){const q=1-(t-sh[0])/sh[1];cx=Math.sin(t*95)*sh[2]*q;cy=Math.cos(t*77)*sh[2]*q;}
    for(const l of cap.layers){
      const m=spec(l),S=layerState(l,m,t,dur);if(S.a<=.002)continue;
      const b=l.b,anc=l.ac?l.ac:m.anchor==='bottom'?[b.x+b.w/2,b.y+b.h]:m.anchor==='top'?[b.x+b.w/2,b.y]:[b.x+b.w/2,b.y+b.h/2];
      fx.save();fx.setTransform(1,0,0,1,cx,cy);if(cx||cy){fx.translate(W2/2,H2/2);fx.scale(1.03,1.03);fx.translate(-W2/2,-H2/2);}
      fx.globalAlpha=S.a;if(l.o.op)fx.globalCompositeOperation=l.o.op;
      fx.translate(anc[0]+S.dx,anc[1]+S.dy);fx.rotate(S.r);fx.scale(S.sx,S.sy);fx.translate(-anc[0],-anc[1]);
      let img,ox=b.x,oy=b.y;
      // a redrawn element is drawn already moved, so nothing of it is lost at the edges of the picture
      if(l.fn){sx.setTransform(1,0,0,1,0,0);sx.clearRect(0,0,W2,H2);sx.setTransform(fx.getTransform().multiply(l.m));AV.count=S.count;AV.scroll=S.scroll;
        try{l.fn(sx);}finally{AV.count=1;AV.scroll=0;}img=scr;ox=0;oy=0;}
      else img=S.shine>=0?shineImg(l,S.shine):l.img;
      const put=()=>{if(img===scr){fx.save();fx.setTransform(1,0,0,1,0,0);fx.drawImage(scr,0,0);fx.restore();}else fx.drawImage(img,ox,oy);};
      if(S.lines&&l.lines){const n=l.lines.length;l.lines.forEach((ln,j)=>{const q=clamp((S.lines.p0*(1+S.lines.stag*(n-1))-j*S.lines.stag),0,1),e=EZ.out(q);if(q<=0)return;
          fx.save();fx.globalAlpha=S.a*clamp(q*3,0,1);fx.translate(0,(1-e)*S.lines.d);fx.beginPath();fx.rect(b.x+b.w*(1-e),b.y+ln.y-b.y+0,b.w*e+2,ln.h);fx.clip();put();fx.restore();});}
      else{
        if(S.clip){const c0=S.clip,p=c0.p;fx.beginPath();
          if(c0.dir==='rtl')fx.rect(b.x+b.w*(1-p),b.y,b.w*p,b.h);
          else if(c0.dir==='ltr')fx.rect(b.x,b.y,b.w*p,b.h);
          else if(c0.dir==='up')fx.rect(b.x,b.y+b.h*(1-p),b.w,b.h*p);
          else if(c0.dir==='down')fx.rect(b.x,b.y,b.w,b.h*p);
          else if(c0.dir==='cx')fx.rect(b.x+b.w/2*(1-p),b.y,b.w*p,b.h);
          else if(c0.dir==='arc'){const ox2=b.x+b.w/2,oy2=b.y+b.h/2,a0=c0.a0*Math.PI/180;fx.moveTo(ox2,oy2);fx.arc(ox2,oy2,Math.hypot(b.w,b.h),a0,a0+Math.PI*2*p);fx.closePath();}
          fx.clip();}
        put();}
      fx.restore();}
    return fr;};}

/* the motion of each design: when each element comes in, how, and how it lives while the video holds (8 s) */
const MOTION={
  luxe:{dur:8,el:{
    bg:{fx:'zoom',at:0,dur:.9,s0:1.06,zdur:3.2,fade:0,pre:1},noise:{fx:'fade',at:0,dur:.9},
    brand:{fx:'rise',at:.55,dur:1,d:24},brandline:{fx:'wipe',dir:'cx',at:.85,dur:.9,ez:'inout'},
    archline:{fx:'wipe',dir:'up',at:.25,dur:1.5,ez:'inout'},diamond:{fx:'pop',at:1.6,dur:.55,s0:.2,r:45},
    arch:{fx:'rise',at:.35,dur:1.2,d:50},pshadow:{fx:'grow',at:1.15,dur:1},
    product:{fx:'rise',at:1,dur:1.3,d:90,s0:.94,anchor:'bottom',float:[6,4.2]},
    badge:{fx:'pop',at:2.05,dur:.7,s0:.3,r:-30},
    title:{fx:'lines',at:1.6,dur:1.1,stag:.3,d:18},tagline:{fx:'rise',at:2.15,dur:.9,d:20},
    price:{fx:'count',at:2.45,dur:1.1,d:16},oldprice:{fx:'fade',at:2.85,dur:.6},
    cta:{fx:'rise',at:2.95,dur:.8,d:30,shine:[4.7]},contact:{fx:'fade',at:3.25,dur:.7}}},
  sale:{dur:8,shake:[.62,.38,14],el:{
    bg:{fx:'zoom',at:0,dur:.45,s0:1.15},noise:{fx:'fade',at:0,dur:.45},
    top:{fx:'drop',at:.15,dur:.45,d:50},
    big:{fx:'slam',at:.2,dur:.5,s0:2.4,r:-6},bigsub:{fx:'pop',at:.55,dur:.45,s0:.3},
    title:{fx:'slideX',at:.6,dur:.5,d:-260},
    band1:{fx:'slideX',at:.7,dur:.55,d:1300,scroll:3},band2:{fx:'slideX',at:.85,dur:.55,d:-1300,scroll:-3},
    product:{fx:'pop',at:1.05,dur:.7,s0:.2,r:18,k:2.2,wobble:[1.6,2.6],float:[7,3.2]},
    oldprice:{fx:'fade',at:1.5,dur:.3},
    price:{fx:'pop',at:1.6,dur:.55,s0:.3,r:-10,count:[1.6,.9],beat:[3,2,.05]},
    cta:{fx:'rise',at:2,dur:.5,d:80,shine:[3.4,5.9]},contact:{fx:'fade',at:2.2,dur:.4}}},
  neon:{dur:8,el:{
    bg:{fx:'fade',at:0,dur:1},grid:{fx:'wipe',dir:'down',at:.2,dur:1.4,ez:'inout'},noise:{fx:'fade',at:0,dur:1},
    top:{fx:'fade',at:.5,dur:.8},
    title:{fx:'flicker',at:.7,dur:1.1,pulse:[.12,2.4],flicks:[5.4]},tagline:{fx:'rise',at:1.5,dur:.7,d:14},
    ring:{fx:'arc',at:.9,dur:1.2,ez:'inout',a0:-90,pulse:[.1,3]},
    product:{fx:'rise',at:1.4,dur:1,d:40,s0:.9,float:[7,3.6]},
    badge:{fx:'flicker',at:2.1,dur:.8,s0:.7},
    oldprice:{fx:'fade',at:2.2,dur:.5},pricebox:{fx:'wipe',dir:'cx',at:2.3,dur:.7,ez:'inout',pulse:[.1,3]},
    price:{fx:'count',at:2.45,dur:1,d:10},
    cta:{fx:'flicker',at:2.9,dur:.9,pulse:[.12,2.4],flicks:[6.3]},contact:{fx:'fade',at:3.2,dur:.6}}}};

/* the other designs: each with moves that fit its look. Shared defaults first; a list gives the 1st, 2nd… element of that kind its own move */
{
const CM={bg:{fx:'zoom',at:0,dur:.6,s0:1.04,zdur:3,fade:0,pre:1},noise:{fx:'fade',at:0,dur:.8},
  brand:{fx:'rise',at:.35,dur:.7,d:20},tcontact:{fx:'rise',at:.45,dur:.7,d:20},label:{fx:'fade',at:.45,dur:.7},contact:{fx:'fade',at:3,dur:.6},
  pic:{fx:'fade',at:.8,dur:1.2},pshadow:{fx:'grow',at:1.1,dur:1}};
const mo=(el,x)=>({dur:8,...(x||{}),el:{...CM,...el}});
// a design without motion of its own (a future one): its elements come in one after another
MOTION._default=mo({product:{fx:'rise',at:.6,dur:1.1,d:70,anchor:'bottom',float:[6,4.2]},title:{fx:'lines',at:1,dur:1,stag:.3,d:18},tagline:{fx:'rise',at:1.4,dur:.7,d:14},
  badge:{fx:'pop',at:1.8,dur:.6,s0:.2},price:{fx:'count',at:2,dur:1,d:12},oldprice:{fx:'fade',at:2.2,dur:.5},cta:{fx:'rise',at:2.4,dur:.6,d:24,shine:[4.4]},_:{fx:'fade',at:.3,dur:.8}});
const stag=(n,at,step,m)=>Array.from({length:n},(_,i)=>({...m,at:at+i*step}));
Object.assign(MOTION,{
  aurora:mo({
    blob:stag(4,0,.15,{fx:'zoom',dur:1.5,s0:.55,float:[22,6]}),grid:{fx:'fade',at:.3,dur:1.2},
    halo:{fx:'zoom',at:.6,dur:1.3,s0:.5,pulse:[.18,3.2]},ring:{fx:'zoom',at:.8,dur:1.1,s0:.75},
    product:{fx:'rise',at:.9,dur:1.2,d:80,s0:.92,anchor:'bottom',float:[8,4]},pshadow:{fx:'grow',at:1,dur:1},
    card:{fx:'rise',at:1.35,dur:.9,d:140},
    title:{fx:'lines',at:1.75,dur:1,stag:.3,d:18},tagline:{fx:'rise',at:2.15,dur:.8,d:16},
    badge:{fx:'pop',at:2.3,dur:.6,s0:.3,r:-40},
    price:{fx:'count',at:2.45,dur:1,d:14},oldprice:{fx:'fade',at:2.8,dur:.5},
    cta:{fx:'rise',at:2.9,dur:.7,d:30,shine:[4.8]},contact:{fx:'fade',at:.6,dur:.7}}),
  editorial:mo({
    block:{fx:'wipe',dir:'down',at:0,dur:.9,ez:'inout'},rule:{fx:'wipe',dir:'rtl',at:.7,dur:.8,ez:'inout'},
    brand:{fx:'rise',at:.6,dur:.6,d:16},label:{fx:'fade',at:.7,dur:.6},
    title:{fx:'lines',at:.85,dur:1.1,stag:.25,d:34},
    frame:{fx:'fade',at:1.4,dur:.7},product:{fx:'rise',at:1.2,dur:1.2,d:120,anchor:'bottom',float:[5,4.5]},pshadow:{fx:'grow',at:1.35,dur:1},
    tagline:{fx:'lines',at:1.9,dur:.9,stag:.25,d:16},
    price:{fx:'count',at:2.25,dur:1,d:16},currency:{fx:'fade',at:2.45,dur:.5},oldprice:{fx:'fade',at:2.6,dur:.5},
    badge:{fx:'slam',at:2.6,dur:.5,s0:2,r:-12},
    rule2:{fx:'wipe',dir:'rtl',at:2.8,dur:.7,ez:'inout'},contact:{fx:'fade',at:3,dur:.6},cta:{fx:'slideX',at:3,dur:.6,d:-60}}),
  pop:mo({
    pattern:{fx:'zoom',at:0,dur:.8,s0:1.3,scroll:1},light:{fx:'fade',at:.2,dur:.8},
    brand:{fx:'drop',at:.3,dur:.5,d:40},contact:{fx:'drop',at:.35,dur:.5,d:40},
    title:{fx:'slam',at:.4,dur:.55,s0:1.9,r:-4},tagline:{fx:'pop',at:.9,dur:.5,s0:.5},
    product:{fx:'pop',at:1,dur:.7,s0:.2,r:20,k:2.2,wobble:[1.4,2.8],float:[6,3.4]},
    badge:{fx:'pop',at:1.5,dur:.6,s0:.1,r:-90,beat:[3.6,2.2,.06]},
    oldprice:{fx:'fade',at:1.8,dur:.3},price:{fx:'pop',at:1.9,dur:.55,s0:.3,r:-8,count:[1.9,.9],beat:[3.2,2.2,.05]},
    cta:{fx:'rise',at:2.3,dur:.5,d:80,shine:[3.8,6]}},{shake:[.55,.3,10]}),
  bento:mo({
    tile:[{fx:'pop',at:.15,dur:.6,s0:.88,k:1.4},{fx:'pop',at:.35,dur:.6,s0:.85,k:1.4},{fx:'pop',at:.55,dur:.6,s0:.85,k:1.4}],
    plight:{fx:'fade',at:.5,dur:1},product:{fx:'rise',at:.65,dur:1,d:30,float:[4,4.2]},pic:{fx:'fade',at:.5,dur:1},
    title:{fx:'lines',at:.8,dur:.9,stag:.25,d:14},tagline:{fx:'rise',at:1.15,dur:.7,d:12},
    badge:{fx:'pop',at:.75,dur:.6,s0:.6,k:1.6},
    oldprice:{fx:'fade',at:1.2,dur:.5},price:{fx:'count',at:1.1,dur:1,d:12},
    cta:{fx:'pop',at:.95,dur:.6,s0:.85,k:1.4,shine:[3.4,5.6]},brand:{fx:'rise',at:.1,dur:.6,d:16},tcontact:{fx:'rise',at:.15,dur:.6,d:16}}),
  persian:mo({
    pattern:{fx:'fade',at:0,dur:1.6},vignette:{fx:'fade',at:0,dur:.5},
    archline:{fx:'wipe',dir:'up',at:.3,dur:1.4,ez:'inout'},archstroke:{fx:'wipe',dir:'up',at:.5,dur:1.3,ez:'inout'},
    arch:{fx:'fade',at:.5,dur:1},archpattern:{fx:'fade',at:.9,dur:1.1},star:{fx:'pop',at:1.5,dur:.7,s0:0,r:180,k:1.4},
    product:{fx:'pop',at:1.1,dur:1,s0:.85,k:1.2,anchor:'bottom',float:[4,4.4]},pic:{fx:'fade',at:1,dur:1.2},
    badge:{fx:'pop',at:2,dur:.7,s0:.2,r:90},
    title:{fx:'lines',at:1.8,dur:1,stag:.3,d:18},tagline:{fx:'rise',at:2.2,dur:.8,d:14},
    price:{fx:'count',at:2.5,dur:1,d:12},oldprice:{fx:'fade',at:2.7,dur:.5},cta:{fx:'rise',at:2.9,dur:.7,d:24,shine:[4.8]},contact:{fx:'fade',at:3.1,dur:.6},
    brand:{fx:'fade',at:.4,dur:.8},tcontact:{fx:'fade',at:.5,dur:.8}}),
  halo:mo({
    disc:{fx:'pop',at:.2,dur:.8,s0:.3,k:1.3},
    ring:[{fx:'zoom',at:.35,dur:1,s0:.7,scroll:1},{fx:'zoom',at:.5,dur:1,s0:.7,scroll:-1},{fx:'zoom',at:.65,dur:1,s0:.7,scroll:1}],
    product:{fx:'rise',at:.9,dur:1.1,d:60,s0:.9,anchor:'bottom',float:[6,4]},
    badge:{fx:'pop',at:1.8,dur:.6,s0:.2,r:-60},
    title:{fx:'lines',at:1.5,dur:1,stag:.3,d:16},tagline:{fx:'rise',at:1.9,dur:.7,d:14},
    price:{fx:'count',at:2.2,dur:1,d:12},oldprice:{fx:'fade',at:2.4,dur:.5},cta:{fx:'rise',at:2.6,dur:.7,d:30,shine:[4.6]},contact:{fx:'fade',at:2.9,dur:.6}}),
  polaroid:mo({
    dots:{fx:'fade',at:.1,dur:1},
    frame:{fx:'drop',at:.3,dur:.9,d:260},photo:{fx:'drop',at:.3,dur:.9,d:260},
    product:{fx:'drop',at:.3,dur:.9,d:260,fade2:[1,1.6]},pic:{fx:'drop',at:.3,dur:.9,d:260,fade2:[1,1.6]},
    caption:{fx:'wipe',dir:'rtl',at:1.6,dur:.9,ez:'inout'},
    tape:[{fx:'slam',at:1.25,dur:.35,s0:1.5},{fx:'slam',at:1.4,dur:.35,s0:1.5}],
    badge:{fx:'pop',at:1.9,dur:.6,s0:.2,r:-30},
    tagline:{fx:'wipe',dir:'rtl',at:2,dur:.9,ez:'inout'},
    price:{fx:'count',at:2.3,dur:1,d:12},underline:{fx:'wipe',dir:'rtl',at:2.9,dur:.5,ez:'inout'},oldprice:{fx:'fade',at:2.5,dur:.5},
    arrow:{fx:'wipe',dir:'down',at:2.7,dur:.6,ez:'inout'},cta:{fx:'rise',at:3,dur:.6,d:30,shine:[5]},contact:{fx:'fade',at:3.2,dur:.6},
    brand:{fx:'fade',at:.2,dur:.7},tcontact:{fx:'fade',at:.25,dur:.7}}),
  swiss:mo({
    rule:{fx:'wipe',dir:'rtl',at:.2,dur:.7,ez:'inout'},accent:{fx:'wipe',dir:'rtl',at:.6,dur:.4,ez:'inout'},
    brand:{fx:'fade',at:.3,dur:.6},label:{fx:'fade',at:.35,dur:.6},
    title:{fx:'lines',at:.7,dur:.9,stag:.2,d:8},tagline:{fx:'lines',at:1.3,dur:.8,stag:.2,d:8},
    disc:{fx:'pop',at:.9,dur:.8,s0:0,k:1.3},product:{fx:'rise',at:1.2,dur:1,d:50,float:[5,4.5]},pshadow:{fx:'grow',at:1.3,dur:.9},
    badge:{fx:'pop',at:1.9,dur:.6,s0:0,k:1.6},
    price:{fx:'count',at:2,dur:1.1,d:20},currency:{fx:'fade',at:2.4,dur:.5},oldprice:{fx:'fade',at:2.3,dur:.5},
    rule2:{fx:'wipe',dir:'rtl',at:2.4,dur:.7,ez:'inout'},contact:{fx:'fade',at:2.6,dur:.6},cta:{fx:'slideX',at:2.7,dur:.6,d:-40}}),
  holo:mo({
    blob:stag(4,0,.15,{fx:'zoom',dur:1.5,s0:.5,float:[24,6]}),
    sphere:[{fx:'pop',at:.5,dur:.7,s0:0,k:2,float:[14,3.5]},{fx:'pop',at:.7,dur:.7,s0:0,k:2,float:[12,4.1]},{fx:'pop',at:.9,dur:.7,s0:0,k:2,float:[10,3.2]}],
    sparkle:stag(4,1,.15,{fx:'pop',dur:.6,s0:0,r:90,pulse:[.55,1.7]}),
    title:{fx:'lines',at:.6,dur:1,stag:.3,d:30},light:{fx:'fade',at:.8,dur:1},
    product:{fx:'rise',at:.9,dur:1.1,d:70,s0:.9,anchor:'bottom',float:[8,3.8]},pshadow:{fx:'grow',at:1,dur:1},
    badge:{fx:'pop',at:1.7,dur:.6,s0:.2,r:-60,wobble:[3,2.4]},
    tagline:{fx:'rise',at:1.8,dur:.7,d:14},pricebox:{fx:'pop',at:2,dur:.5,s0:.6},price:{fx:'count',at:2.1,dur:1,d:10},oldprice:{fx:'fade',at:2.3,dur:.5},
    cta:{fx:'rise',at:2.5,dur:.6,d:30,shine:[4.2,6.2]},contact:{fx:'fade',at:2.8,dur:.6}}),
  spot:mo({
    lamp:{fx:'flicker',at:.2,dur:.8},beam:{fx:'flicker',at:.25,dur:.9},floor:{fx:'fade',at:.9,dur:.8},
    dust:{fx:'fade',at:1,dur:1.2,float:[8,5]},
    pedestal:{fx:'rise',at:.6,dur:.9,d:120,anchor:'bottom'},
    product:{fx:'drop',at:1.2,dur:.9,d:140},pshadow:{fx:'grow',at:1.45,dur:.6},
    badge:{fx:'pop',at:2,dur:.6,s0:.2,r:-40},brand:{fx:'fade',at:.9,dur:.7},tcontact:{fx:'fade',at:.95,dur:.7},
    title:{fx:'lines',at:1.9,dur:1,stag:.3,d:16},tagline:{fx:'rise',at:2.3,dur:.7,d:14},
    price:{fx:'count',at:2.5,dur:1,d:12},oldprice:{fx:'fade',at:2.7,dur:.5},cta:{fx:'wipe',dir:'cx',at:2.9,dur:.6,ez:'inout'},contact:{fx:'fade',at:3.2,dur:.6}}),
  card:mo({
    blob:stag(2,0,.2,{fx:'zoom',dur:1.4,s0:.6,float:[16,6]}),
    card:{fx:'rise',at:.2,dur:.8,d:160},photo:{fx:'fade',at:.5,dur:.6},
    product:{fx:'pop',at:.7,dur:.8,s0:.9,k:1.4,anchor:'bottom'},pic:{fx:'fade',at:.55,dur:.8},
    badge:{fx:'pop',at:1.3,dur:.5,s0:.2,k:2},fav:{fx:'pop',at:1.4,dur:.6,s0:0,k:2.4,beat:[3.5,2.4,.12]},
    brand:{fx:'fade',at:.3,dur:.6},
    title:{fx:'lines',at:1.2,dur:.9,stag:.25,d:14},tagline:{fx:'rise',at:1.5,dur:.7,d:12},
    oldprice:{fx:'fade',at:1.8,dur:.5},price:{fx:'count',at:1.8,dur:1,d:12},
    cta:{fx:'pop',at:2.1,dur:.6,s0:.7,shine:[3.6,5.8]},contact:{fx:'fade',at:2.4,dur:.6}}),
  diag:mo({
    glow:{fx:'fade',at:.1,dur:1},slab:{fx:'rise',at:.1,dur:.9,d:300},line:{fx:'wipe',dir:'ltr',at:.7,dur:.8,ez:'inout'},
    dots:{fx:'pop',at:.6,dur:.6,s0:.4},
    title:{fx:'lines',at:.5,dur:1,stag:.25,d:22},tagline:{fx:'rise',at:.95,dur:.7,d:14},brand:{fx:'rise',at:.3,dur:.6,d:16},tcontact:{fx:'rise',at:.35,dur:.6,d:16},
    product:{fx:'slideX',at:.8,dur:.9,d:420,float:[6,4.2]},pshadow:{fx:'grow',at:1.1,dur:.8},
    badge:{fx:'pop',at:1.6,dur:.6,s0:.2,r:-90},
    price:{fx:'count',at:1.9,dur:1,d:14},oldprice:{fx:'fade',at:2.1,dur:.5},cta:{fx:'rise',at:2.3,dur:.6,d:30,shine:[4]},contact:{fx:'fade',at:2.6,dur:.6}}),
  organic:mo({
    blob:{fx:'pop',at:.2,dur:1.1,s0:.3,k:1.2,float:[6,5]},blobline:{fx:'zoom',at:.5,dur:1.2,s0:.8,wobble:[2,5]},
    leaf:[{fx:'pop',at:1,dur:.8,s0:0,r:-25,k:1.6,wobble:[3,3]},{fx:'pop',at:1.15,dur:.8,s0:0,r:-25,k:1.6,wobble:[3,3.4]},{fx:'pop',at:1.3,dur:.8,s0:0,r:25,k:1.6,wobble:[3,3.2]},{fx:'pop',at:1.45,dur:.8,s0:0,r:25,k:1.6,wobble:[3,3.7]}],
    product:{fx:'rise',at:.9,dur:1.1,d:60,s0:.92,anchor:'bottom',float:[6,4.4]},pshadow:{fx:'grow',at:1,dur:1},
    title:{fx:'lines',at:.4,dur:1,stag:.3,d:20},tagline:{fx:'rise',at:.9,dur:.7,d:14},
    badge:{fx:'pop',at:1.8,dur:.6,s0:.2,r:-40},
    price:{fx:'count',at:2.1,dur:1,d:12},oldprice:{fx:'fade',at:2.3,dur:.5},cta:{fx:'rise',at:2.5,dur:.6,d:24},contact:{fx:'fade',at:2.8,dur:.6}}),
  tech:mo({
    grid:{fx:'wipe',dir:'down',at:.1,dur:1,ez:'inout'},glow:{fx:'fade',at:.3,dur:1},
    corner:stag(4,.2,.08,{fx:'pop',dur:.5,s0:.3,k:1.2}),
    title:{fx:'lines',at:.5,dur:.9,stag:.25,d:10},accent:{fx:'wipe',dir:'rtl',at:.9,dur:.4,ez:'inout'},
    reticle:{fx:'zoom',at:.7,dur:.8,s0:1.4,scroll:1,pulse:[.12,2]},
    product:{fx:'rise',at:.9,dur:1,d:40,s0:.94,float:[6,4]},
    callout:[{fx:'wipe',dir:'ltr',at:1.5,dur:.6,ez:'inout'},{fx:'wipe',dir:'ltr',at:2,dur:.6,ez:'inout'}],calloutL:{fx:'wipe',dir:'rtl',at:1.75,dur:.6,ez:'inout'},
    feat:stag(3,1.9,.25,{fx:'rise',dur:.6,d:10}),
    badge:{fx:'pop',at:2.4,dur:.6,s0:0,r:60},
    price:{fx:'count',at:2.6,dur:1,d:12},oldprice:{fx:'fade',at:2.8,dur:.5},cta:{fx:'rise',at:3,dur:.6,d:24,shine:[4.8]},contact:{fx:'fade',at:3.2,dur:.6},
    brand:{fx:'fade',at:.3,dur:.6},tcontact:{fx:'fade',at:.35,dur:.6}}),
  paper:mo({
    sun:{fx:'rise',at:.3,dur:1.4,d:260,float:[4,5]},
    wave:[{fx:'rise',at:.2,dur:1,d:200},{fx:'rise',at:.35,dur:1,d:200},{fx:'rise',at:.5,dur:1,d:200},{fx:'rise',at:.65,dur:1,d:200},{fx:'rise',at:.8,dur:1,d:200}],
    product:{fx:'rise',at:.9,dur:1.2,d:160,anchor:'bottom',float:[5,4.5]},
    title:{fx:'lines',at:.5,dur:1,stag:.3,d:30},tagline:{fx:'rise',at:.9,dur:.7,d:14},
    badge:{fx:'pop',at:1.7,dur:.6,s0:.2,r:-40},
    price:{fx:'count',at:2,dur:1,d:12},oldprice:{fx:'fade',at:2.2,dur:.5},cta:{fx:'rise',at:2.4,dur:.6,d:30,shine:[4.2]},contact:{fx:'fade',at:2.7,dur:.6}}),
  classic:mo({
    photo:{fx:'zoom',at:0,dur:1,s0:1.14,zdur:7.5,fade:0,pre:1},
    light:{fx:'fade',at:.2,dur:1},product:{fx:'rise',at:.4,dur:1.2,d:80,s0:.94,anchor:'bottom',float:[6,4.5]},pshadow:{fx:'grow',at:.5,dur:1},
    shade:{fx:'fade',at:.2,dur:1},topshade:{fx:'fade',at:0,dur:.6},
    brand:{fx:'rise',at:.4,dur:.6,d:20},badge:{fx:'pop',at:.6,dur:.5,s0:.4},
    title:{fx:'lines',at:1,dur:1,stag:.3,d:30},tagline:{fx:'rise',at:1.5,dur:.7,d:14},
    price:{fx:'count',at:1.8,dur:1,d:14},oldprice:{fx:'fade',at:2,dur:.5},cta:{fx:'rise',at:2.2,dur:.6,d:30,shine:[4]},contact:{fx:'fade',at:2.5,dur:.6}}),
  ticker:mo({
    band:[{fx:'slideX',at:.2,dur:.6,d:1400,scroll:2},{fx:'slideX',at:.35,dur:.6,d:-1400,scroll:-2},{fx:'slideX',at:.5,dur:.6,d:1400,scroll:2}],
    brand:{fx:'drop',at:.2,dur:.5,d:30},tcontact:{fx:'drop',at:.25,dur:.5,d:30},
    product:{fx:'pop',at:.9,dur:.7,s0:.2,r:-15,k:2,wobble:[1.4,2.8],float:[6,3.4]},badge:{fx:'pop',at:1.4,dur:.6,s0:.2,r:-60},
    title:{fx:'lines',at:1.3,dur:.9,stag:.25,d:16},tagline:{fx:'rise',at:1.6,dur:.6,d:12},
    price:{fx:'count',at:1.8,dur:1,d:14},oldprice:{fx:'fade',at:2,dur:.5},cta:{fx:'pop',at:2.2,dur:.6,s0:.6,shine:[3.8,5.8]},contact:{fx:'fade',at:2.5,dur:.6}})
});
/* the second set: occasions, trades and new looks */
const TXT=(at,o={})=>({title:{fx:'lines',at,dur:1,stag:.3,d:18},tagline:{fx:'rise',at:at+.45,dur:.7,d:14},price:{fx:'count',at:at+.7,dur:1,d:14},
  oldprice:{fx:'fade',at:at+.95,dur:.5},cta:{fx:'rise',at:at+1.15,dur:.6,d:26,shine:[at+2.9]},contact:{fx:'fade',at:at+1.45,dur:.6},top:{fx:'rise',at:at-.3,dur:.7,d:16},...o});
Object.assign(MOTION,{
  yalda:mo({seeds:{fx:'fade',at:.1,dur:1.4},stars:{fx:'fade',at:.5,dur:1,pulse:[.45,1.9]},moon:{fx:'rise',at:.3,dur:1.2,d:40,float:[4,5]},
    disc:{fx:'pop',at:.15,dur:1,s0:.6,k:1.2},ring:{fx:'arc',at:.45,dur:1.4,ez:'inout'},fruit:[{fx:'pop',at:1.2,dur:.6,s0:.3,r:-20},{fx:'pop',at:1.35,dur:.6,s0:.3,r:20}],
    product:{fx:'rise',at:.75,dur:1.2,d:80,anchor:'bottom',float:[6,4.2]},badge:{fx:'pop',at:2,dur:.6,s0:.2,r:-30},...TXT(1.8)}),
  nowruz:mo({sunglow:{fx:'fade',at:0,dur:1},branch:[{fx:'wipe',dir:'rtl',at:.3,dur:1.2,ez:'inout',wobble:[1,3.6]},{fx:'wipe',dir:'ltr',at:.45,dur:1.2,ez:'inout',wobble:[1,4]}],
    petals:{fx:'fade',at:1,dur:1,float:[10,4.5]},tray:{fx:'grow',at:.4,dur:.8},sabzeh:{fx:'rise',at:.7,dur:.9,d:40,s0:.85,anchor:'bottom'},eggs:{fx:'pop',at:1.1,dur:.6,s0:.3,r:15},
    product:{fx:'rise',at:.8,dur:1.1,d:70,anchor:'bottom',float:[6,4.2]},badge:{fx:'pop',at:1.9,dur:.6,s0:.2,r:-30},...TXT(1.8)}),
  ramadan:mo({garland:{fx:'wipe',dir:'rtl',at:.2,dur:1.2,ez:'inout'},lantern:[{fx:'drop',at:.55,dur:.9,d:70,wobble:[3,3]},{fx:'drop',at:.7,dur:.9,d:70,wobble:[3,3.5]}],
    arch:{fx:'rise',at:.3,dur:1,d:50},sky:{fx:'fade',at:.6,dur:1.2,pulse:[.12,3]},product:{fx:'rise',at:.9,dur:1.2,d:70,anchor:'bottom',float:[6,4.4]},
    badge:{fx:'pop',at:1.9,dur:.6,s0:.2,r:-30},...TXT(1.9)}),
  gift:mo({confetti:{fx:'fade',at:0,dur:1,float:[8,5]},ribbon:[{fx:'wipe',dir:'ltr',at:.2,dur:.8,ez:'inout'},{fx:'wipe',dir:'down',at:.4,dur:.8,ez:'inout'}],
    product:{fx:'rise',at:.6,dur:1.1,d:70,anchor:'bottom',float:[6,4.2]},bow:{fx:'pop',at:1,dur:.7,s0:.2,r:-20,k:2,wobble:[2,3]},label:{fx:'drop',at:1.35,dur:.7,d:40,wobble:[3,3.2]},
    badge:{fx:'pop',at:1.7,dur:.6,s0:.2,r:-30},...TXT(1.7)}),
  blackfriday:mo({glow:{fx:'fade',at:.3,dur:1,pulse:[.25,2]},big:{fx:'slam',at:.2,dur:.55,s0:2.2,r:-4},bigsub:{fx:'fade',at:.7,dur:.5},
    product:{fx:'pop',at:.9,dur:.7,s0:.3,r:10,k:2,float:[6,3.4]},band:{fx:'slideX',at:.5,dur:.6,d:1300,scroll:2},badge:{fx:'pop',at:1.3,dur:.6,s0:.2,r:-30,wobble:[3,2.6]},
    ...TXT(1.4,{title:{fx:'slideX',at:1.4,dur:.5,d:-260},price:{fx:'pop',at:2,dur:.55,s0:.3,r:-8,count:[2,.9],beat:[3.2,2,.05]}})},{shake:[.42,.35,10]}),
  menu:mo({bg:{fx:'fade',at:0,dur:.6},frame:{fx:'fade',at:.1,dur:1},doodle:{fx:'fade',at:.9,dur:.8},steam:{fx:'fade',at:1.3,dur:1,float:[6,3]},
    product:{fx:'rise',at:.6,dur:1.1,d:60,anchor:'bottom',float:[5,4.4]},leader:{fx:'wipe',dir:'rtl',at:1.45,dur:.6},badge:{fx:'pop',at:1.8,dur:.6,s0:.3,r:-20},...TXT(1.1,{top:{fx:'rise',at:.4,dur:.7,d:16}})}),
  beauty:mo({silk:{fx:'fade',at:.1,dur:1.5,float:[8,6]},arch:{fx:'rise',at:.3,dur:1,d:60},stand:{fx:'grow',at:.5,dur:.8},
    product:{fx:'rise',at:.8,dur:1.2,d:80,anchor:'bottom',float:[6,4.6]},drops:{fx:'pop',at:1.2,dur:.8,s0:.5,float:[8,5]},petals:{fx:'fade',at:1.3,dur:.8,float:[5,5]},
    badge:{fx:'pop',at:2,dur:.6,s0:.2,r:-30},...TXT(1.7)}),
  fashion:mo({photo:{fx:'zoom',at:0,dur:1,s0:1.12,zdur:7.5,fade:0,pre:1},shade:{fx:'fade',at:0,dur:.8},caption:{fx:'fade',at:.3,dur:.8},
    big:{fx:'rise',at:.2,dur:1,d:60,s0:1.08},brand:{fx:'rise',at:.2,dur:1,d:60},product:{fx:'rise',at:.6,dur:1.2,d:120,s0:.96,anchor:'bottom',float:[5,4.6]},
    barcode:{fx:'fade',at:2.2,dur:.6},badge:{fx:'pop',at:1.8,dur:.6,s0:.2,r:-30},...TXT(1.3)}),
  gadget:mo({beam:{fx:'fade',at:0,dur:1},floor:{fx:'wipe',dir:'down',at:.3,dur:1,ez:'inout'},glow:{fx:'fade',at:.5,dur:1,pulse:[.3,2.4]},
    product:{fx:'rise',at:.6,dur:1.2,d:90,s0:.92,anchor:'bottom',float:[6,4.2]},reflect:{fx:'fade',at:1.2,dur:.8},feat:stag(4,1.75,.15,{fx:'pop',dur:.5,s0:.6}),
    badge:{fx:'pop',at:1.5,dur:.6,s0:.3},...TXT(1.3,{price:{fx:'count',at:2.3,dur:1,d:14},oldprice:{fx:'fade',at:2.5,dur:.5},cta:{fx:'rise',at:2.7,dur:.6,d:26,shine:[4.4]},contact:{fx:'fade',at:3,dur:.6}})}),
  jewel:mo({frame:{fx:'fade',at:.1,dur:1.2},beam:{fx:'fade',at:.4,dur:1.2},pedestal:{fx:'rise',at:.5,dur:.9,d:40},
    product:{fx:'rise',at:.8,dur:1.2,d:70,anchor:'bottom',float:[5,4.6]},sparkle:{fx:'pop',at:1.4,dur:.6,s0:.2,pulse:[.6,1.6]},badge:{fx:'pop',at:2,dur:.6,s0:.2,r:-30},
    ...TXT(1.7,{top:{fx:'fade',at:1.4,dur:.7}})}),
  retro:mo({rainbow:{fx:'wipe',dir:'up',at:.2,dur:1,ez:'inout'},sun:{fx:'rise',at:.4,dur:1.1,d:120},wave:{fx:'wipe',dir:'ltr',at:.3,dur:.9},
    product:{fx:'pop',at:.8,dur:.8,s0:.6,k:1.6,anchor:'bottom',float:[6,3.8]},star:{fx:'pop',at:1.2,dur:.6,s0:.2,r:90,wobble:[6,3]},badge:{fx:'pop',at:1.6,dur:.6,s0:.2,r:40,wobble:[4,2.8]},...TXT(1.5)}),
  brutal:mo({dots:{fx:'fade',at:0,dur:.6},card:{fx:'drop',at:.2,dur:.6,d:80},product:{fx:'pop',at:.6,dur:.6,s0:.7,k:1.6},badge:{fx:'pop',at:1.1,dur:.6,s0:.2,r:30},
    deco:{fx:'pop',at:1.3,dur:.5,s0:.2},pricebox:{fx:'drop',at:1.6,dur:.5,d:50},...TXT(1,{title:{fx:'slideX',at:1,dur:.5,d:-220},price:{fx:'count',at:1.7,dur:1,d:10}})}),
  podium:mo({arch:{fx:'rise',at:.2,dur:1,d:60},podium:{fx:'rise',at:.3,dur:1,d:80,anchor:'bottom'},product:{fx:'drop',at:.8,dur:.9,d:140,anchor:'bottom',float:[5,4.4]},
    sphere:stag(3,1.1,.15,{fx:'pop',dur:.6,s0:.2,float:[10,4]}),badge:{fx:'pop',at:1.8,dur:.6,s0:.2,r:-30},...TXT(1.6)}),
  hand:mo({ruled:{fx:'fade',at:0,dur:.6},product:{fx:'pop',at:.4,dur:.7,s0:.8,r:-6,k:1.6,float:[5,4.4]},pic:{fx:'pop',at:.4,dur:.7,s0:.8,r:-6,k:1.6},
    tape:{fx:'pop',at:.9,dur:.4,s0:1.3},note:{fx:'wipe',dir:'rtl',at:1.2,dur:.7},arrow:{fx:'wipe',dir:'ltr',at:1.6,dur:.6},doodle:{fx:'pop',at:1.8,dur:.5,s0:.3,wobble:[4,2.8]},
    marker:{fx:'wipe',dir:'rtl',at:2.1,dur:.5,ez:'inout'},circle:{fx:'arc',at:2.6,dur:.6,a0:-150},...TXT(1.5,{cta:{fx:'rise',at:2.8,dur:.6,d:26},contact:{fx:'fade',at:3.1,dur:.6}})}),
  riso:mo({halftone:{fx:'fade',at:.2,dur:1},shape:{fx:'pop',at:.1,dur:.8,s0:.5},ghost:{fx:'slideX',at:.6,dur:.9,d:60},product:{fx:'rise',at:.5,dur:1,d:60,anchor:'bottom',float:[5,4.2]},
    marks:{fx:'fade',at:.8,dur:.6},badge:{fx:'pop',at:1.4,dur:.6,s0:.2,r:-30},...TXT(1.2)}),
  typo:mo({type:Array.from({length:12},(_,k)=>({fx:'slideX',at:.05+k*.06,dur:.7,d:k%2?-500:500,scroll:1})),panel:{fx:'fade',at:0,dur:.3},
    product:{fx:'pop',at:.6,dur:.7,s0:.5,r:-8,k:1.8,wobble:[1.2,3],float:[5,3.6]},badge:{fx:'pop',at:1.2,dur:.6,s0:.2,r:-30},...TXT(1.1)}),
  chrome:mo({aura:{fx:'fade',at:0,dur:1.5,pulse:[.2,3]},ring:{fx:'pop',at:.3,dur:.8,s0:.4,k:1.4,shine:[2.4,5]},cstar:stag(4,.6,.15,{fx:'pop',dur:.6,s0:.1,r:90,wobble:[6,3.4],shine:[3.6]}),
    product:{fx:'rise',at:.7,dur:1.1,d:70,anchor:'bottom',float:[6,4]},badge:{fx:'pop',at:1.6,dur:.6,s0:.2,r:-30},...TXT(1.3,{title:{fx:'lines',at:1.3,dur:1,stag:.3,d:18,shine:[3.4]}})}),
  cinema:mo({photo:{fx:'zoom',at:0,dur:1.4,s0:1.12,zdur:8,fade:1.4},shade:{fx:'fade',at:0,dur:.8},bg:{fx:'fade',at:0,dur:.8},bars:{fx:'fade',at:0,dur:.3},
    beam:{fx:'fade',at:.4,dur:1.4,flicks:[.5,1.1]},dust:{fx:'fade',at:1,dur:1.2,float:[6,6]},product:{fx:'zoom',at:.6,dur:1.6,s0:1.08,zdur:7},
    brand:{fx:'fade',at:1.5,dur:.8},rating:{fx:'fade',at:1.9,dur:.6},title:{fx:'fade',at:2.1,dur:1.2},tagline:{fx:'fade',at:2.7,dur:.8},price:{fx:'count',at:3,dur:1,d:10},
    oldprice:{fx:'fade',at:3.2,dur:.5},cta:{fx:'fade',at:3.4,dur:.7,shine:[5]},contact:{fx:'fade',at:3.6,dur:.6},badge:{fx:'pop',at:3.6,dur:.6,s0:.3}}),
  today:mo({rays:{fx:'fade',at:0,dur:.6,scroll:1},dial:{fx:'pop',at:.2,dur:.7,s0:.6,k:1.4},progress:{fx:'arc',at:.5,dur:2.4,ez:'lin',a0:-90},
    product:{fx:'pop',at:.7,dur:.7,s0:.4,k:1.8,float:[5,3.6]},badge:{fx:'pop',at:1.2,dur:.6,s0:.2,r:-30,beat:[3,1.6,.06]},
    ...TXT(1.4,{top:{fx:'slam',at:.9,dur:.5,s0:2,r:-4},price:{fx:'pop',at:2,dur:.55,s0:.3,r:-8,count:[2,.9]}})},{shake:[.95,.3,8]}),
  coupon:mo({pattern:{fx:'fade',at:0,dur:1,float:[6,5]},card:{fx:'rise',at:.2,dur:.9,d:120},cut:{fx:'wipe',dir:'rtl',at:.9,dur:.6},
    product:{fx:'pop',at:.6,dur:.7,s0:.5,k:1.6,float:[5,4.2]},badge:{fx:'pop',at:1.1,dur:.6,s0:.3,r:-10},...TXT(1.3)})
});
}

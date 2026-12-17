/* ============ QR code on the designs ============
   The code goes on a small white card in the emptiest corner of each design (or where the user puts it in the editor).
   Library: qrcode-generator (MIT, Kazuhiko Arase), in vendor.js. */

// what the code opens: a link, a phone number, an Instagram page for @name, or the text as written
function qrPayload(s){s=(s||'').trim();if(!s)return'';
  s=s.replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
  if(/^(https?:\/\/|tel:|mailto:|sms:|geo:|wifi:)/i.test(s))return s;
  if(/^\+?[\d\s\-()]{6,}$/.test(s))return'tel:'+s.replace(/[\s\-()]/g,'');
  if(/^@[\w.]{2,}$/.test(s))return'https://instagram.com/'+s.slice(1);
  if(/^[\w-]+(\.[\w-]+)+(\/\S*)?$/i.test(s))return'https://'+s;
  return s;}
const QRM={};
function qrMatrix(text){if(QRM[text])return QRM[text];if(typeof qrcode!=='function')return null;
  try{qrcode.stringToBytes=qrcode.stringToBytesFuncs['UTF-8'];const q=qrcode(0,'M');q.addData(text,'Byte');q.make();
    const n=q.getModuleCount(),m=[];for(let r=0;r<n;r++){m.push([]);for(let c=0;c<n;c++)m[r].push(q.isDark(r,c));}
    return QRM[text]={n,m};}catch(e){console.error(e);return null;}}

const QR_W=214,QR_LH=40;   // the card: width, and the line under the code
// the card with its top-left corner at x,y (design units)
function drawQRCard(ctx,x,y,text,w=QR_W){const M=qrMatrix(text);if(!M)return;const h=w+QR_LH-10,p=16,cell=(w-2*p)/M.n;
  ctx.save();rr(ctx,x,y,w,h,24);ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.22)';ctx.shadowBlur=24*RS;ctx.shadowOffsetY=8*RS;ctx.fill();ctx.restore();
  ctx.save();ctx.fillStyle='#111';ctx.beginPath();
  for(let r=0;r<M.n;r++)for(let c=0;c<M.n;c++)if(M.m[r][c])ctx.rect(x+p+c*cell-.2,y+p+r*cell-.2,cell+.4,cell+.4);ctx.fill();ctx.restore();
  T(ctx,'اسکن کنید',x+w/2,y+w-p/2+QR_LH/2-6,{w:700,size:24,color:'#333'});}

/* where the card goes: one of a few spots near the edges, the one with the least going on under it
   (judged on a small copy of the design without the card), unless the editor says where */
const QR_SPOTS={tr:['r','t'],tl:['l','t'],br:['r','b'],bl:['l','b'],mr:['r','m'],ml:['l','m']};
function qrBox(k,fmt){const F=FORMATS[fmt],m=48,story=fmt==='story',h=QR_W+QR_LH-10,[sx,sy]=QR_SPOTS[k];
  const top=F.vy0+(story?262:m),bot=Math.min(F.bottom+40,F.vy1-(story?262:m))-h;
  return{x:sx==='l'?F.vx0+m:F.vx1-m-QR_W,y:sy==='t'?top:sy==='b'?bot:(top+bot)/2,w:QR_W,h};}
const QRSPOT={};
// what a part is, for covering it: words and prices, the product, panels; the background does not count
const QR_TEXT=new Set(['title','tagline','price','oldprice','currency','cta','contact','tcontact','brand','label','caption','feat','big','bigsub','top','badge','pricebox','underline','arrow','band','band1','band2','fav','note']);
const QR_BACK=new Set(['bg','noise','blob','grid','pattern','glow','light','plight','shade','topshade','vignette','dots','beam','lamp','floor','dust','halo','sun','seeds','stars','confetti','petals','silk','aura','rays','ruled','halftone','marks','type','doodle','deco']);
function qrClass(id){return QR_TEXT.has(id)?3:QR_BACK.has(id)?0:(id==='product'||id==='pic'||id==='photo')?2:1;}
function drawQR(ctx,spot,text){E(ctx,'qr',q=>drawQRCard(q,spot.x,spot.y,text,spot.w),{anc:[spot.x+spot.w/2,spot.y+spot.w/2]});}
function qrSpot(i,d,fmt,E){
  const pos=E.qr&&E.qr!=='auto'&&QR_SPOTS[E.qr]?E.qr:null;if(pos)return qrBox(pos,fmt);
  const key=JSON.stringify([i,S.variants[i],fmt,E,{...d,qr:''},S.ver,S.acc,!!S.logo,S.prod&&[S.prod.cut,S.prod.w,S.prod.h]]);if(QRSPOT[key])return QRSPOT[key];
  // the design's parts on a small copy (the same parts the videos move), so we know what a spot would cover
  const keep=ANIM,ts=.25;ANIM={layers:[],count:{}};let parts;try{drawTo(i,ts,{...d,qr:''},{fmt,edit:E});}finally{parts=ANIM.layers;ANIM=keep;}
  const F=FORMATS[fmt],k=F.ow*ts/(F.vx1-F.vx0),W=Math.round(F.ow*ts),H=Math.round(F.oh*ts),cls=new Uint8Array(W*H);   // 0 free, 1 panel, 2 product, 3 words
  for(const l of parts){const w=qrClass(l.id);if(!w)continue;const a=g2d(l.cv,true).getImageData(0,0,W,H).data;
    for(let j=0;j<W*H;j++)if(a[j*4+3]>40&&cls[j]<w)cls[j]=w;}
  // spots down both sides, every 60 units, in two sizes; each judged with a margin around it
  const story=fmt==='story',top=F.vy0+(story?262:48),pad=20;let best=null;
  for(const qw of[QR_W,176]){const h=qw+QR_LH-10,bot=Math.min(F.bottom+40,F.vy1-(story?262:48))-h;
    for(const side of['l','r'])for(let y=bot;y>=top-1;y-=60){const bx=side==='l'?F.vx0+48:F.vx1-48-qw;
      const px=Math.max(0,Math.round((bx-pad-F.vx0)*k)),py=Math.max(0,Math.round((y-pad-F.vy0)*k)),pw=Math.min(W-px,Math.round((qw+2*pad)*k)),ph=Math.min(H-py,Math.round((h+2*pad)*k));
      const n=[0,0,0,0];for(let yy=py;yy<py+ph;yy++)for(let xx=px;xx<px+pw;xx++)n[cls[yy*W+xx]]++;const A=pw*ph,words=n[3]/A;
      // covering any words is worst, then the product, then panels; after that low spots, the left, the full size
      const sc=words*40+(words>.002?6:0)+n[2]/A*4+n[1]/A*1.2+(bot-y)/(bot-top||1)*.6+(side==='r'?.15:0)+(qw<QR_W?1.5:0);
      if(!best||sc<best.sc)best={x:bx,y,w:qw,h,sc,s:side+Math.round(y)+(qw<QR_W?'s':'')};}}
  return QRSPOT[key]=best;}

/* ============ catalogue ============ */
const STYLES=[
  {id:'luxe',name:'لوکس مینیمال',cats:['مینیمال','لوکس'],draw:drawLuxe,n:{h:34,s:.42,l:.55}},
  {id:'aurora',name:'آئورا شیشه‌ای',cats:['مدرن'],draw:drawAurora,n:{h:262,s:.72,l:.6}},
  {id:'editorial',name:'مجله‌ای',cats:['مدرن','لوکس'],draw:drawEditorial,n:{h:16,s:.6,l:.46}},
  {id:'pop',name:'پاپ پرانرژی',cats:['پرانرژی','حراج'],draw:drawPop,n:{h:6,s:.86,l:.57}},
  {id:'bento',name:'بنتو',cats:['مدرن'],draw:drawBento,n:{h:220,s:.5,l:.5}},
  {id:'neon',name:'نئون شب',cats:['پرانرژی'],draw:drawNeon,n:{h:300,s:.9,l:.6}},
  {id:'persian',name:'طاق ایرانی',cats:['لوکس'],draw:drawPersian,n:{h:200,s:.5,l:.4}},
  {id:'sale',name:'حراج',cats:['حراج','پرانرژی'],draw:drawSale,n:{h:0,s:.85,l:.5}},
  {id:'halo',name:'هاله',cats:['مینیمال','مدرن'],draw:drawHalo,n:{h:28,s:.6,l:.6}},
  {id:'polaroid',name:'پولاروید',cats:['خلاقانه'],draw:drawPolaroid,n:{h:200,s:.4,l:.6}},
  {id:'swiss',name:'سوئیسی',cats:['مینیمال'],draw:drawSwiss,n:{h:4,s:.85,l:.5}},
  {id:'holo',name:'هولوگرام',cats:['خلاقانه','پرانرژی'],draw:drawHolo,n:{h:280,s:.6,l:.7}},
  {id:'spot',name:'ویترین',cats:['لوکس'],draw:drawSpot,n:{h:40,s:.5,l:.5}},
  {id:'card',name:'کارت فروشگاهی',cats:['حراج','مینیمال'],draw:drawCard,n:{h:150,s:.5,l:.45}},
  {id:'diag',name:'دوتکهٔ مورب',cats:['مدرن'],draw:drawDiag,n:{h:250,s:.6,l:.5}},
  {id:'organic',name:'طبیعی',cats:['خلاقانه','مینیمال'],draw:drawOrganic,n:{h:90,s:.3,l:.5}},
  {id:'tech',name:'تکنو',cats:['مدرن'],draw:drawTech,n:{h:190,s:.8,l:.5}},
  {id:'paper',name:'کاغذی',cats:['خلاقانه'],draw:drawPaper,n:{h:20,s:.6,l:.55}},
  {id:'classic',name:'کلاسیک',cats:['مینیمال'],draw:drawClassic,n:{h:220,s:.4,l:.4}},
  {id:'ticker',name:'نوارها',cats:['پرانرژی','حراج'],draw:drawTicker,n:{h:340,s:.8,l:.55}},
  {id:'yalda',name:'شب یلدا',cats:['مناسبتی','لوکس'],draw:drawYalda,n:{h:350,s:.7,l:.4}},
  {id:'nowruz',name:'نوروز',cats:['مناسبتی','خلاقانه'],draw:drawNowruz,n:{h:120,s:.45,l:.45}},
  {id:'ramadan',name:'رمضان',cats:['مناسبتی','لوکس'],draw:drawRamadan,n:{h:222,s:.55,l:.3}},
  {id:'gift',name:'هدیه',cats:['مناسبتی','خلاقانه'],draw:drawGift,n:{h:350,s:.7,l:.55}},
  {id:'blackfriday',name:'بلک فرایدی',cats:['مناسبتی','حراج','پرانرژی'],draw:drawBlackFriday,n:{h:48,s:.95,l:.5}},
  {id:'menu',name:'منوی کافه',cats:['صنفی','خلاقانه'],draw:drawMenu,n:{h:30,s:.5,l:.45}},
  {id:'beauty',name:'بیوتی',cats:['صنفی','مینیمال'],draw:drawBeauty,n:{h:350,s:.5,l:.65}},
  {id:'fashion',name:'جلد مجله',cats:['صنفی','مدرن'],draw:drawFashion,n:{h:10,s:.7,l:.5}},
  {id:'gadget',name:'دیجیتال',cats:['صنفی','مدرن'],draw:drawGadget,n:{h:200,s:.85,l:.55}},
  {id:'jewel',name:'جواهر',cats:['صنفی','لوکس'],draw:drawJewel,n:{h:40,s:.6,l:.5}},
  {id:'retro',name:'رترو',cats:['خلاقانه','پرانرژی'],draw:drawRetro,n:{h:18,s:.75,l:.55}},
  {id:'brutal',name:'نئوبروتال',cats:['مدرن','پرانرژی'],draw:drawBrutal,n:{h:52,s:.9,l:.6}},
  {id:'podium',name:'سکو',cats:['مدرن','مینیمال'],draw:drawPodium,n:{h:200,s:.4,l:.6}},
  {id:'hand',name:'دست‌نویس',cats:['خلاقانه'],draw:drawHand,n:{h:0,s:.75,l:.55}},
  {id:'riso',name:'چاپ ریزو',cats:['خلاقانه','مدرن'],draw:drawRiso,n:{h:330,s:.9,l:.6}},
  {id:'typo',name:'تایپوگرافی',cats:['مدرن','پرانرژی'],draw:drawTypo,n:{h:250,s:.8,l:.55}},
  {id:'chrome',name:'کروم',cats:['خلاقانه','پرانرژی'],draw:drawChrome,n:{h:270,s:.85,l:.6}},
  {id:'cinema',name:'سینمایی',cats:['لوکس','مدرن'],draw:drawCinema,n:{h:30,s:.7,l:.55}},
  {id:'today',name:'فقط امروز',cats:['حراج','پرانرژی'],draw:drawToday,n:{h:355,s:.85,l:.5}},
  {id:'coupon',name:'کوپن',cats:['حراج','مینیمال'],draw:drawCoupon,n:{h:160,s:.6,l:.42}},
];
const N=STYLES.length,CATS=['همه','مناسبتی','صنفی','مینیمال','لوکس','مدرن','پرانرژی','حراج','خلاقانه'];
const PRESETS=[{h:38,s:.6,l:.55},{h:224,s:.6,l:.35},{h:160,s:.6,l:.36},{h:338,s:.72,l:.62},{h:265,s:.65,l:.55},{h:12,s:.8,l:.55},{h:190,s:.7,l:.45},{h:220,s:.08,l:.25}];
const FORMATS={story:{name:'استوری',sub:'۹:۱۶',ow:1080,oh:1920,bottom:1700,ar:'9/16'},post:{name:'پست',sub:'۴:۵',ow:1080,oh:1350,bottom:1600,ar:'4/5'},square:{name:'مربع',sub:'۱:۱',ow:1080,oh:1080,bottom:1420,ar:'1/1'}};
for(const k in FORMATS){const F=FORMATS[k];if(k==='story'){Object.assign(F,{vx0:0,vy0:0,vx1:1080,vy1:1920});continue;}
  const y0=200,y1=F.bottom+45,ww=(y1-y0)*F.ow/F.oh;Object.assign(F,{vx0:540-ww/2,vx1:540+ww/2,vy0:y0,vy1:y1});}
const HIDES=[['title','عنوان'],['tagline','توضیح'],['price','قیمت'],['cta','دکمه'],['contact','آیدی'],['badge','برچسب'],['brand','برند'],['qr','کد QR']];
const clone=o=>JSON.parse(JSON.stringify(o)),EDIT0={dx:0,dy:0,s:1,ts:1,hide:{},qr:'auto'};
const S={base:null,src:null,mask:null,prod:null,logo:null,mode:AI.avail?'ai':'auto',enh:true,tol:44,tolAuto:true,colors:null,acc:null,
  variants:Array(N).fill(0),edit:Array.from({length:N},()=>clone(EDIT0)),ev:Array(N).fill(0),ver:0,fmt:'story',thumbs:[],full:[],cat:'همه',sel:false,picked:new Set(),view:-1};
const FIELDS=['title','tagline','price','currency','oldPrice','label','brand','contact','cta','qr'];
const DEFAULTS={title:'محصول جدید',tagline:'کیفیت عالی، ارسال سریع به سراسر کشور',cta:'سفارش در دایرکت',currency:'تومان'};
const KEY='storymaker.v1',TH=.45;
const FONTS=(async()=>{try{await Promise.all(['300','400','700','900'].map(w=>document.fonts.load(`${w} 40px Vazirmatn`,'سلام ۱۲۳ abc')).concat([document.fonts.load('40px Lalezar','سلام ۱۲۳ abc'),document.fonts.load("600 40px 'Markazi Text'",'سلام ۱۲۳')]));await document.fonts.ready;}catch(e){}})();
const ICON_VAR='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4z"/><path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg>';

/* ============ data ============ */
function toFaMixed(s){return FA_RE.test(s)?toFa(s):s;}
function contactFmt(s){if(!s)return'';const en=toEn(s);if(/^[+\d\s\-()]{6,}$/.test(en))return toFa(en.replace(/\s+/g,' '));return s;}
function getData(){const v=id=>$('#'+id).value.trim();const pr=parsePrice(v('price')),old=parsePrice(v('oldPrice'));
  let discount=0;if(pr.num&&old.num&&old.num>pr.num)discount=Math.round((old.num-pr.num)/old.num*100);
  return{title:toFaMixed(v('title')),tagline:toFaMixed(v('tagline')),price:pr.text,priceNum:pr.num,old:old.text,discount,currency:$('#currency').value,
    label:toFaMixed(v('label')),brand:v('brand'),contact:contactFmt(v('contact')),cta:toFaMixed(v('cta')),qr:qrPayload(v('qr'))};}
function applyHide(d,h){d={...d};if(h.title)d.title='';if(h.tagline)d.tagline='';if(h.price){d.price='';d.old='';d.priceNum=0;}if(h.cta)d.cta='';if(h.contact)d.contact='';if(h.badge){d.discount=0;d.label='';}if(h.brand)d.brand='';if(h.qr)d.qr='';return d;}
function save(){try{const o={};FIELDS.forEach(f=>o[f]=$('#'+f).value);o._fmt=S.fmt;o._enh=S.enh;localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}
function load(){let o=null;try{o=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){}
  FIELDS.forEach(f=>{const el=$('#'+f),val=o&&o[f]!=null?o[f]:DEFAULTS[f];if(val!=null)el.value=val;});
  if(o&&FORMATS[o._fmt])S.fmt=o._fmt;if(o&&o._enh===false)S.enh=false;$('#enh').checked=S.enh;
  try{const lg=localStorage.getItem(KEY+'.logo');if(lg){const im=new Image();im.onload=()=>{S.logo=toCanvas(im,600);showLogo();};im.src=lg;}}catch(e){}}
function accentFor(i){if(S.acc)return S.acc;if(!S.colors||S.colors.neutral)return STYLES[i].n;return S.colors.accent;}
function busy(on,t){$('#busy').classList.toggle('show',on);if(t)$('#busyT').textContent=t;}
let toastT;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),2800);}

/* ============ rendering ============ */
function setView(fmt){const F=FORMATS[fmt];BOTTOM=F.bottom;VX0=F.vx0;VY0=F.vy0;VX1=F.vx1;VY1=F.vy1;return F;}
function drawTo(i,ts,d,opt={}){
  const E=opt.edit||S.edit[i],hide=opt.hide||E.hide,dd=applyHide(d,hide),qs=dd.qr?qrSpot(i,dd,opt.fmt||S.fmt,E):null;   // the QR card's spot is found first, on a small copy
  const F=setView(opt.fmt||S.fmt),sc=F.ow/(F.vx1-F.vx0)*ts;
  const cv=mk(F.ow*ts,F.oh*ts),ctx=g2d(cv);ctx.setTransform(sc,0,0,sc,-F.vx0*sc,-F.vy0*sc);
  RS=sc;PX={dx:E.dx,dy:E.dy,s:E.s};PX_IMG=S.prod.img;TXS=E.ts;
  try{STYLES[i].draw(ctx,dd,makePalette(accentFor(i)),S.prod,hide.brand?null:S.logo,S.variants[i]);if(qs)drawQR(ctx,qs,dd.qr);}catch(e){console.error(STYLES[i].id,e);}
  RS=1;PX={dx:0,dy:0,s:1};PX_IMG=null;TXS=1;setView('story');
  return cv;}
const toBlob=(cv,t,q)=>new Promise(r=>cv.toBlob(r,t,q));
const tileEl=i=>document.querySelector(`.tile[data-i="${i}"]`);
const inCat=i=>S.cat==='همه'||STYLES[i].cats.includes(S.cat);
let runTok=0,renderT;
function scheduleRender(ms=550){clearTimeout(renderT);renderT=setTimeout(renderAll,ms);}
async function renderAll(){if(!S.prod)return;S.ver++;const tok=++runTok;await FONTS;const d=getData();
  // the tiles on screen first, then the rest of the category, then the others
  const all=[...Array(N).keys()],seen=i=>{const t=tileEl(i);if(!t)return 1;const r=t.getBoundingClientRect();return r.bottom>-200&&r.top<innerHeight+200?0:1;};
  const order=all.filter(inCat).sort((a,b)=>seen(a)-seen(b)).concat(all.filter(i=>!inCat(i)));
  for(const i of order){if(tok!==runTok)return;await renderThumb(i,d);await frame();}
  if(S.view>=0&&!ED.on)updateViewer();}
async function renderThumb(i,d){const tile=tileEl(i);if(!tile||!S.prod)return;const ver=S.ver,v=S.variants[i],e=S.ev[i];await frame();
  const cv=drawTo(i,TH,d||getData()),b=await toBlob(cv,'image/jpeg',.86);cv.width=cv.height=1;
  if(ver!==S.ver||v!==S.variants[i]||e!==S.ev[i]||!b)return;
  if(S.thumbs[i])URL.revokeObjectURL(S.thumbs[i]);S.thumbs[i]=URL.createObjectURL(b);tile.querySelector('img').src=S.thumbs[i];tile.classList.add('ok');}
const fullOk=i=>{const f=S.full[i];return!!(f&&f.ver===S.ver&&f.v===S.variants[i]&&f.e===S.ev[i]);};
const pend={};
function ensureFull(i){if(fullOk(i))return Promise.resolve(S.full[i]);const k=`${i}:${S.ver}:${S.variants[i]}:${S.ev[i]}`;if(pend[k])return pend[k];
  pend[k]=(async()=>{await FONTS;await frame();const ver=S.ver,v=S.variants[i],e=S.ev[i],fmt=S.fmt,cv=drawTo(i,1,getData()),b=await toBlob(cv,'image/png');cv.width=cv.height=1;
    const f={ver,v,e,fmt,blob:b,url:URL.createObjectURL(b)};if(ver===S.ver&&v===S.variants[i]&&e===S.ev[i]){if(S.full[i])URL.revokeObjectURL(S.full[i].url);S.full[i]=f;}delete pend[k];return f;})();
  return pend[k];}
function variant(i){S.variants[i]=(S.variants[i]+1)%3;renderThumb(i);if(S.view===i&&!ED.on)updateViewer();}
const fname=(i,ext,extra='')=>`story-${String(i+1).padStart(2,'0')}-${STYLES[i].id}-${S.fmt}${extra}-${Date.now().toString(36)}.${ext}`;

/* ============ gallery ============ */
function buildGallery(){const g=$('#grid');g.innerHTML='';
  STYLES.forEach((s,i)=>{const t=document.createElement('div');t.className='tile';t.dataset.i=i;
    t.innerHTML=`<img alt=""><span class="nm">${s.name}</span><button class="vb" aria-label="تنوع">${ICON_VAR}</button><i class="ck"></i>`;g.appendChild(t);});
  g.onclick=e=>{const t=e.target.closest('.tile');if(!t)return;const i=+t.dataset.i;if(e.target.closest('.vb')){variant(i);return;}if(S.sel){pick(i);return;}openViewer(i);};
  const ch=$('#chips');ch.innerHTML='';CATS.forEach(cn=>{const b=document.createElement('button');b.className='chip'+(cn===S.cat?' on':'');b.textContent=cn;
    b.onclick=()=>{S.cat=cn;ch.querySelectorAll('.chip').forEach(x=>x.classList.toggle('on',x===b));applyCat();};ch.appendChild(b);});
  buildFmt();applyCat();}
function buildFmt(){const box=$('#fmtSeg');box.innerHTML='';
  for(const k in FORMATS){const F=FORMATS[k],b=document.createElement('button');b.className=k===S.fmt?'on':'';b.innerHTML=`<i class="fi fi-${k}"></i>${F.name}<small>${F.sub}</small>`;
    b.onclick=()=>{if(S.fmt===k)return;S.fmt=k;save();buildFmt();document.querySelectorAll('.tile').forEach(t=>t.classList.remove('ok'));renderAll();};box.appendChild(b);}
  $('#grid').style.setProperty('--ar',FORMATS[S.fmt].ar);}
function applyCat(){STYLES.forEach((s,i)=>{const t=tileEl(i);if(t)t.classList.toggle('hide',!inCat(i));});$('#sub').textContent=`${toFa(STYLES.filter((s,i)=>inCat(i)).length)} طرح · ${FORMATS[S.fmt].name}${S.cat==='همه'?'':' · '+S.cat}`;}
function buildSwatches(){const box=$('#swatches');box.innerHTML='';
  const add=(acc,cls)=>{const b=document.createElement('button');b.className='sw '+(cls||'');if(acc)b.style.background=C(acc.h,acc.s,clamp(acc.l,.3,.7));
    if(acc?(S.acc&&S.acc.h===acc.h&&S.acc.s===acc.s):!S.acc)b.classList.add('on');b.setAttribute('aria-label',acc?'رنگ':'خودکار');
    b.onclick=()=>{S.acc=acc;buildSwatches();renderAll();};box.appendChild(b);};
  add(null,'auto');(S.colors?S.colors.swatches:[]).forEach(a=>add(a));PRESETS.forEach(a=>add(a));}

/* ============ hooks for the site-only part (pwa.js): stats, offers; never the user's text or photos ============ */
const hook=(n,p)=>{try{window.SM_HOOK&&window.SM_HOOK(n,p);}catch(e){}};

/* ============ saving & sharing ============ */
const isTouch=()=>matchMedia('(pointer:coarse)').matches;
async function deliverFiles(files){
  if(isTouch()&&navigator.canShare&&navigator.canShare({files})){try{await navigator.share({files});hook('delivered');return;}catch(e){if(e&&e.name==='AbortError')return;}}
  for(const f of files){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6000);await sleep(350);}
  toast(files.length>1?`${toFa(files.length)} فایل ذخیره شد`:'فایل ذخیره شد');hook('delivered');}
function sheet(t,p,go,goLabel){const md=$('#shMedia');md.querySelectorAll('video').forEach(v=>{v.pause();if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src);});md.innerHTML='';$('#shT').textContent=t;$('#shP').textContent=p;$('#shGo').textContent=goLabel||'ذخیره در گالری';$('#sheet').classList.add('show');$('#shGo').onclick=()=>{$('#sheet').classList.remove('show');go();};}
$('#shNo').onclick=()=>$('#sheet').classList.remove('show');
// a yes/no sheet: resolves true for the button, false for «بعداً»
function ask(t,p,label){return new Promise(res=>{sheet(t,p,()=>res(true),label);$('#shNo').onclick=()=>{$('#sheet').classList.remove('show');$('#shNo').onclick=()=>$('#sheet').classList.remove('show');res(false);};});}
const pngFiles=idx=>idx.map(i=>new File([S.full[i].blob],fname(i,'png'),{type:'image/png'}));
async function saveIdx(idx){if(!S.prod||!idx.length)return;const go=()=>{hook('save',{count:idx.length,style:idx.length===1?STYLES[idx[0]].id:'multi',format:S.fmt});deliverFiles(pngFiles(idx));};
  if(idx.every(fullOk)){go();return;}
  for(let k=0;k<idx.length;k++){busy(true,idx.length>1?`آماده‌سازی ${toFa(k+1)} از ${toFa(idx.length)}…`:'آماده‌سازی با کیفیت کامل…');await ensureFull(idx[k]);}
  busy(false);if(!idx.every(fullOk))return saveIdx(idx);const F=FORMATS[S.fmt];
  sheet(idx.length>1?`${toFa(idx.length)} طرح آماده است`:'طرح آماده است',`${F.name} ${F.sub} — ${toFa(F.ow)}×${toFa(F.oh)}`,go);}
function setSel(on){S.sel=on;S.picked.clear();$('#grid').classList.toggle('sel',on);document.querySelectorAll('.tile').forEach(t=>t.classList.remove('picked'));
  $('#selBtn').textContent=on?'لغو':'انتخاب';$('#selBtn').classList.toggle('on',on);$('#selbar').classList.toggle('show',on);updSel();}
function pick(i){S.picked.has(i)?S.picked.delete(i):S.picked.add(i);tileEl(i).classList.toggle('picked',S.picked.has(i));updSel();}
function updSel(){const n=S.picked.size;$('#selSave').textContent=n?`ذخیرهٔ ${toFa(n)} طرح`:'طرح‌ها را انتخاب کنید';}
$('#selBtn').onclick=()=>setSel(!S.sel);
$('#selAll').onclick=()=>{const vis=[...Array(N).keys()].filter(inCat);const all=vis.every(i=>S.picked.has(i));vis.forEach(i=>{all?S.picked.delete(i):S.picked.add(i);tileEl(i).classList.toggle('picked',!all);});updSel();};
$('#selSave').onclick=()=>{if(!S.picked.size){toast('اول چند طرح را انتخاب کنید');return;}saveIdx([...S.picked].sort((a,b)=>a-b));};
async function seriesFlow(i){hook('series',{style:STYLES[i].id,format:S.fmt});const d=getData(),E=S.edit[i],steps=[{tagline:1,price:1,cta:1,badge:1},{price:1,cta:1},{}],files=[];
  for(let k=0;k<3;k++){busy(true,`ساخت اسلاید ${toFa(k+1)} از ۳…`);await FONTS;await frame();const cv=drawTo(i,1,d,{hide:{...E.hide,...steps[k]}}),b=await toBlob(cv,'image/png');cv.width=cv.height=1;
    files.push(new File([b],fname(i,'png',`-slide${k+1}`),{type:'image/png'}));}
  busy(false);sheet('سری ۳تایی آماده است','اسلاید ۱ معرفی، اسلاید ۲ توضیح، اسلاید ۳ قیمت و دکمه — به همین ترتیب در استوری بگذارید.',()=>deliverFiles(files));}
/* ---------- video: length and music chosen first ---------- */
const DURS=[6,8,12,15];
const vidPref=()=>{try{const o=JSON.parse(localStorage.getItem('storymaker.vid')||'{}');return{dur:DURS.includes(o.dur)?o.dur:8,mood:MOODS.some(m=>m[0]===o.mood)?o.mood:'auto'};}catch(e){return{dur:8,mood:'auto'};}};
let VP=null,preview=null;const PA=new Audio();PA.preload='auto';
// the music as a WAV file, for listening before a video is made
function wavBlob(m){const n=m.L.length,b=new ArrayBuffer(44+n*4),v=new DataView(b),w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
  w(0,'RIFF');v.setUint32(4,36+n*4,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,2,true);v.setUint32(24,m.sr,true);v.setUint32(28,m.sr*4,true);v.setUint16(32,4,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*4,true);
  for(let i=0,o=44;i<n;i++,o+=4){v.setInt16(o,Math.max(-1,Math.min(1,m.L[i]))*32767,true);v.setInt16(o+2,Math.max(-1,Math.min(1,m.R[i]))*32767,true);}return new Blob([b],{type:'audio/wav'});}
function stopPreview(){try{PA.pause();if(PA.getAttribute('src')){PA.removeAttribute('src');PA.load();}}catch(e){}if(preview){if(preview.own)URL.revokeObjectURL(preview.url);preview=null;}document.querySelectorAll('#vMus .chip').forEach(c=>c.classList.remove('play','wait'));}
// the pieces already fetched, ready to play at once
const MUS_URL=new Map();
function musicUrlFor(mood,dur){const k=mood+'-'+dur;if(MUS_URL.has(k))return MUS_URL.get(k);
  const p=musicBytes(mood,dur).then(b=>URL.createObjectURL(new Blob([b],{type:'audio/mpeg'})));MUS_URL.set(k,p);p.catch(()=>MUS_URL.delete(k));return p;}
const SILENT=URL.createObjectURL(wavBlob({sr:8000,L:new Float32Array(400),R:new Float32Array(400)}));
// however a sheet is closed (a button, the viewer closing, the app going to the background), what it plays stops
function stopSheetMedia(){$('#shMedia').querySelectorAll('video').forEach(v=>{try{v.pause();}catch(e){}});}
{const mo=new MutationObserver(()=>{if(!$('#vidSheet').classList.contains('show'))stopPreview();if(!$('#sheet').classList.contains('show'))stopSheetMedia();});
  for(const s of['#vidSheet','#sheet'])mo.observe($(s),{attributes:true,attributeFilter:['class']});}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopPreview();stopSheetMedia();}});
// a plain audio element: on iPhone it plays even in silent mode, which the Web Audio engine does not
// the piece at the chosen length is played; the audio element is started during the tap with a moment of silence,
// because an iPhone lets an element play later only once a tap has started it
function playPreview(mood,chip,dur){stopPreview();if(mood==='none')return;
  try{if(navigator.audioSession)try{navigator.audioSession.type='playback';}catch(e){}
    const me={url:SILENT};preview=me;chip.classList.add('play','wait');PA.onended=null;PA.src=SILENT;const p0=PA.play();if(p0&&p0.catch)p0.catch(()=>{});
    const go=(url,own)=>{if(preview!==me)return;me.url=url;me.own=own;chip.classList.remove('wait');PA.src=url;PA.onended=()=>{if(preview===me)stopPreview();};
      const pr=PA.play();if(pr&&pr.catch)pr.catch(e=>{console.error(e);if(preview===me)stopPreview();toast('پخش موسیقی ممکن نشد');});};
    musicUrlFor(mood,dur).then(u=>go(u,false),()=>go(URL.createObjectURL(wavBlob(makeMusic(SYNTH_OF[mood]||'calm',Math.min(dur,8)))),true));}
  catch(e){console.error(e);}}
function openVid(i){VP=vidPref();const moodOf=m=>m==='auto'?(MOOD_OF[STYLES[i].id]||'calm'):m;
  const draw=()=>{const d=$('#vDur');d.innerHTML='';DURS.forEach(x=>{const b=document.createElement('button');b.textContent=toFa(x)+' ثانیه';b.className=x===VP.dur?'on':'';b.onclick=()=>{VP.dur=x;draw();};d.appendChild(b);});
    const c=$('#vMus');c.innerHTML='';MOODS.forEach(([k,l])=>{const b=document.createElement('button');b.className='chip'+(k===VP.mood?' on':'');b.textContent=k==='auto'?`${l} (${MOODS.find(m=>m[0]===moodOf('auto'))[1]})`:l;
      b.onclick=()=>{const was=VP.mood===k&&preview;VP.mood=k;draw();if(was)stopPreview();else playPreview(moodOf(k),$('#vMus').children[MOODS.findIndex(m=>m[0]===k)],VP.dur);};c.appendChild(b);});};   // a second tap on the playing chip stops it
  draw();$('#vidSheet').classList.add('show');
  if(VP.mood!=='none')musicUrlFor(moodOf(VP.mood),VP.dur).catch(()=>{});   // fetched while the choice is being made
  $('#vNo').onclick=()=>{stopPreview();$('#vidSheet').classList.remove('show');};
  $('#vGo').onclick=()=>{stopPreview();$('#vidSheet').classList.remove('show');
    // an audio engine started during this tap, for browsers that record the video in real time (iPhone allows sound only from a tap)
    if(VP.mood!=='none')try{const AC=window.AudioContext||window.webkitAudioContext;if(AC&&!window.SM_AC)window.SM_AC=new AC({sampleRate:44100});window.SM_AC&&window.SM_AC.resume();}catch(e){}try{localStorage.setItem('storymaker.vid',JSON.stringify(VP));}catch(e){}videoFlow(i,{dur:VP.dur,mood:moodOf(VP.mood)});};}
async function videoFlow(i,o={}){const F=FORMATS[S.fmt],dur=o.dur||motionOf(i).dur,fps=30,mood=o.mood||'none';try{busy(true,'ساخت ویدیو…');await FONTS;await frame();
    const draw=animFrames(captureLayers(i,getData(),S.fmt,S.edit[i]),i,F,dur);   // every element of the design moves on its own
    const music=mood!=='none'?await loadMusic(mood,dur):null;
    const blob=await encodeVideo(draw,F,dur,fps,p=>busy(true,`ساخت ویدیو ${toFa(Math.round(p*100))}٪`),music);busy(false);
    const ext=blob.type.includes('mp4')?'mp4':'webm',file=new File([blob],fname(i,ext,'-video'),{type:blob.type});
    hook('video',{style:STYLES[i].id,format:S.fmt,type:ext,dur,mood:music?(blob.withMusic?mood:'unsupported'):'none',audio:blob.audioWhy||''});
    const mus=!music?'':blob.withMusic?'، با موسیقی':'. این مرورگر نمی‌تواند موسیقی را به ویدیو اضافه کند؛ ویدیو بی‌صدا ساخته شد.';
    sheet('ویدیو آماده است',`${toFa(dur)} ثانیه، ${F.name} ${F.sub}${blob.withMusic?mus:''} — ${toFa((blob.size/1048576).toFixed(1))} مگابایت${music&&!blob.withMusic?mus:''}`,()=>deliverFiles([file]),'ذخیرهٔ ویدیو');
    const pv=document.createElement('video');pv.src=URL.createObjectURL(blob);pv.controls=true;pv.playsInline=true;pv.setAttribute('playsinline','');pv.preload='metadata';$('#shMedia').appendChild(pv);}
  catch(e){console.error(e);busy(false);toast('ساخت ویدیو روی این دستگاه پشتیبانی نمی‌شود.');}}

/* ---------- Instagram safe-area guide over the design (story format) ---------- */
let SAFE=(()=>{try{return localStorage.getItem('storymaker.safe')==='1';}catch(e){return false;}})();
function placeSafe(){const g=$('#safe'),img=$('#vImg'),btn=$('#vSafe'),story=S.fmt==='story';btn.hidden=!story;btn.classList.toggle('on',SAFE);
  if(!story||!SAFE||!img.naturalWidth){g.hidden=true;return;}
  const st=$('#stage').getBoundingClientRect(),r=img.getBoundingClientRect();
  Object.assign(g.style,{left:(r.left-st.left)+'px',top:(r.top-st.top)+'px',width:r.width+'px',height:r.height+'px'});g.hidden=false;}
$('#vSafe').onclick=()=>{SAFE=!SAFE;try{localStorage.setItem('storymaker.safe',SAFE?'1':'0');}catch(e){}placeSafe();if(SAFE)toast('بخش‌های رنگی در استوری و ریلز زیر دکمه‌ها و نوشته‌های اینستاگرام می‌روند');};
$('#vImg').addEventListener('load',placeSafe);window.addEventListener('resize',placeSafe);

/* ============ viewer ============ */
const visList=()=>[...Array(N).keys()].filter(inCat);
function spin(on){$('#vSpin').style.display=on?'':'none';}
async function updateViewer(){const i=S.view;if(i<0)return;const L=visList();$('#vTitle').textContent=STYLES[i].name;$('#vCount').textContent=`${toFa(L.indexOf(i)+1)} از ${toFa(L.length)} · ${FORMATS[S.fmt].name}`;
  const img=$('#vImg');if(fullOk(i)){img.src=S.full[i].url;spin(false);}else{if(S.thumbs[i])img.src=S.thumbs[i];spin(true);const f=await ensureFull(i);if(S.view===i&&fullOk(i)){img.src=f.url;spin(false);}}
  const k=L.indexOf(i);[L[(k+1)%L.length],L[(k-1+L.length)%L.length]].forEach(j=>setTimeout(()=>{if(S.view>=0&&!ED.on)ensureFull(j);},300));}
function openViewer(i){S.view=i;$('#vImg').style.transform='';updateViewer();requestAnimationFrame(placeSafe);$('#viewer').classList.add('show');try{history.pushState({viewer:1},'');}catch(e){}hook('viewer');}
function hideViewer(){if(ED.on)closeEditor(false);S.view=-1;$('#viewer').classList.remove('show');$('#vidSheet').classList.remove('show');}
$('#vClose').onclick=()=>{if(ED.on){closeEditor(false);return;}if(history.state&&history.state.viewer)history.back();else hideViewer();};
window.addEventListener('popstate',()=>{if(S.view>=0)hideViewer();});
function stepView(dir){const L=visList(),k=L.indexOf(S.view);S.view=L[(k+dir+L.length)%L.length];updateViewer();}
$('#vVar').onclick=()=>variant(S.view);
$('#vSave').onclick=()=>saveIdx([S.view]);
$('#vEdit').onclick=()=>openEditor();
$('#vVideo').onclick=()=>openVid(S.view);
$('#vSeries').onclick=()=>seriesFlow(S.view);
(()=>{const st=$('#stage'),img=$('#vImg');let x0=null,y0=0,dx=0;
  st.addEventListener('pointerdown',e=>{if(ED.on)return;x0=e.clientX;y0=e.clientY;dx=0;img.style.transition='none';});
  st.addEventListener('pointermove',e=>{if(x0==null||ED.on)return;dx=e.clientX-x0;if(Math.abs(dx)>Math.abs(e.clientY-y0))img.style.transform=`translateX(${dx}px)`;});
  const end=()=>{if(x0==null||ED.on)return;x0=null;img.style.transition='';if(Math.abs(dx)>70){const dir=dx>0?1:-1;img.style.transform=`translateX(${dx>0?120:-120}%)`;img.style.opacity='0';
      setTimeout(()=>{stepView(dir);img.style.transition='none';img.style.transform=`translateX(${dx>0?-40:40}%)`;requestAnimationFrame(()=>{img.style.transition='';img.style.transform='';img.style.opacity='1';});},180);}
    else img.style.transform='';};
  st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);})();
document.addEventListener('keydown',e=>{if(S.view<0||ED.on)return;if(e.key==='Escape')$('#vClose').click();if(e.key==='ArrowLeft')stepView(1);if(e.key==='ArrowRight')stepView(-1);});

/* ============ design editor ============ */
const ED={on:false,i:-1,e:null,raf:0,fast:false,ptrs:new Map(),g:null};
function edRange(){return S.prod.cut?[40,180]:[100,300];}
function openEditor(){const i=S.view;ED.on=true;ED.i=i;ED.e=clone(S.edit[i]);$('#viewer').classList.add('editing');
  const[a,b]=edRange();$('#edS').min=a;$('#edS').max=b;$('#edS').value=ED.e.s*100;$('#edT').value=ED.e.ts*100;$('#edSl').textContent=S.prod.cut?'اندازهٔ محصول':'بزرگ‌نمایی عکس';
  buildEdChips();edRender();}
function closeEditor(apply){if(apply){S.edit[ED.i]=ED.e;S.ev[ED.i]++;renderThumb(ED.i);}ED.on=false;$('#viewer').classList.remove('editing');if(apply||S.view>=0)updateViewer();}
const QRPOS=[['auto','خودکار'],['tr','بالا راست'],['tl','بالا چپ'],['mr','وسط راست'],['ml','وسط چپ'],['br','پایین راست'],['bl','پایین چپ']];
function buildEdQr(){const has=!!getData().qr&&!ED.e.hide.qr;$('#edQrRow').hidden=!has;if(!has)return;const box=$('#edQr');box.innerHTML='';
  QRPOS.forEach(([k,l])=>{const b=document.createElement('button');b.className='chip'+((ED.e.qr||'auto')===k?' on':'');b.textContent=l;b.onclick=()=>{ED.e.qr=k;buildEdQr();edRender();};box.appendChild(b);});}
function buildEdChips(){buildEdQr();const box=$('#edChips');box.innerHTML='';HIDES.forEach(([k,l])=>{const b=document.createElement('button');b.className='chip'+(ED.e.hide[k]?'':' on');b.textContent=l;
  b.onclick=()=>{ED.e.hide[k]=!ED.e.hide[k];b.classList.toggle('on',!ED.e.hide[k]);buildEdQr();edRender();};box.appendChild(b);});}
function edRender(){if(ED.raf)return;ED.raf=requestAnimationFrame(()=>{ED.raf=0;if(!ED.on)return;const cv=drawTo(ED.i,ED.fast?.3:.5,getData(),{edit:ED.e}),t=$('#edCv');
  if(t.width!==cv.width||t.height!==cv.height){t.width=cv.width;t.height=cv.height;}g2d(t).drawImage(cv,0,0);cv.width=cv.height=1;});}
$('#edS').oninput=e=>{ED.e.s=+e.target.value/100;ED.fast=true;edRender();};$('#edS').onchange=()=>{ED.fast=false;edRender();};
$('#edT').oninput=e=>{ED.e.ts=+e.target.value/100;ED.fast=true;edRender();};$('#edT').onchange=()=>{ED.fast=false;edRender();};
$('#edReset').onclick=()=>{ED.e=clone(EDIT0);$('#edS').value=100;$('#edT').value=100;buildEdChips();edRender();};
$('#edDone').onclick=()=>closeEditor(true);
(()=>{const c=$('#edCv');const pts=()=>[...ED.ptrs.values()];
  c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);ED.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const p=pts();
    ED.g=p.length===2?{d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),s:ED.e.s}:{x:e.clientX,y:e.clientY,dx:ED.e.dx,dy:ED.e.dy};ED.fast=true;});
  c.addEventListener('pointermove',e=>{if(!ED.ptrs.has(e.pointerId))return;ED.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const p=pts(),r=c.getBoundingClientRect(),F=FORMATS[S.fmt],u=(F.vx1-F.vx0)/r.width;
    if(p.length===2&&ED.g&&ED.g.d){const[a,b]=edRange();ED.e.s=clamp(ED.g.s*Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)/ED.g.d,a/100,b/100);$('#edS').value=ED.e.s*100;}
    else if(p.length===1&&ED.g&&ED.g.x!=null){ED.e.dx=ED.g.dx+(e.clientX-ED.g.x)*u;ED.e.dy=ED.g.dy+(e.clientY-ED.g.y)*u;}edRender();});
  const up=e=>{ED.ptrs.delete(e.pointerId);const p=pts();ED.g=p.length===1?{x:p[0].x,y:p[0].y,dx:ED.e.dx,dy:ED.e.dy}:null;if(!p.length){ED.fast=false;edRender();}};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);})();

/* ============ tabs ============ */
const TITLES={designs:['استوری‌ساز',null],text:['متن‌ها','نام، قیمت و دکمه'],brand:['برند','نام فروشگاه، آیدی و لوگو'],photo:['عکس محصول','پس‌زمینه، بهبود و اصلاح']};
function tab(t){document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('on',b.dataset.t===t));document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id==='s-'+t));
  $('#ttl').textContent=TITLES[t][0];if(TITLES[t][1])$('#sub').textContent=TITLES[t][1];else applyCat();
  $('#selBtn').hidden=!(t==='designs'&&S.prod);if(t!=='designs'&&S.sel)setSel(false);document.activeElement&&document.activeElement.blur&&document.activeElement.blur();if(t==='photo')aiNote();hook('tab',t);}
document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>tab(b.dataset.t));
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>$('#file').click());

/* ============ product pipeline ============ */
const MODES=AI.avail?[['ai','هوشمند'],['pro','دقیق'],['simple','ساده'],['keep','عکس کامل']]:[['auto','خودکار'],['remove','حذف پس‌زمینه'],['keep','عکس کامل']];
function buildModes(){const box=$('#bgSeg');box.innerHTML='';MODES.forEach(([m,l])=>{const b=document.createElement('button');b.textContent=l;b.className=m===S.mode?'on':'';
  b.onclick=async()=>{if(S.mode===m)return;
    // the precise model is a big download: ask once, before the first time
    if(m==='pro'&&!await aiCached('pro')&&!await ask('حذف دقیق پس‌زمینه','لبه‌ها، مو و جزئیات ظریف را دقیق‌تر جدا می‌کند. بار اول حدود ۵۰ مگابایت دریافت می‌شود و بعد بدون اینترنت کار می‌کند. روی گوشی‌های قدیمی ممکن است چند ثانیه طول بکشد.','دریافت و حذف دقیق'))return;
    S.mode=m;buildModes();processProduct();};box.appendChild(b);});}
async function processProduct(){
  if(!S.base)return;busy(true,'در حال آماده‌سازی عکس…');await frame();
  const st0=borderStats(S.base);S.src=S.enh&&st0.transparent<.5?enhance(S.base):S.base;
  const src=S.src,st=st0.transparent<.5&&S.enh?borderStats(src):st0;let mask=null,msg='';
  if(S.tolAuto){S.tol=st.autoTol;$('#tol').value=S.tol;$('#tolV').textContent=toFa(S.tol);}
  const classic=force=>{if(!force&&st.uniform<.7){msg='پس‌زمینه شلوغ است؛ از <b>عکس کامل</b> استفاده شد.';return;}
    const r=classicMask(src,S.tol,st);if(r.fgFrac>.015&&r.fgFrac<.97){mask={A:r.A,ref:r.ref};msg='<b>پس‌زمینه حذف شد.</b> اگر لبه‌ها خوب نیست «شدت حذف» را تغییر دهید یا «اصلاح دستی» را بزنید.';}
    else msg='حذف پس‌زمینه برای این عکس جواب نداد؛ از <b>عکس کامل</b> استفاده شد.';};
  if(st.transparent>.5){mask={A:alphaMask(src),ref:null};msg='<b>پس‌زمینهٔ شفاف</b> — محصول آماده است.';}
  else if(S.mode==='keep')msg='از <b>عکس کامل</b> در طرح‌ها استفاده می‌شود.';
  else if(S.mode==='ai'||S.mode==='pro'){const pro=S.mode==='pro';try{busy(true,pro?'آماده‌سازی حذف دقیق…':AI.ready?'حذف هوشمند پس‌زمینه…':'آماده‌سازی هوش مصنوعی…');await frame();
      const r=await aiMask(src,g=>busy(true,`${pro?'دریافت مدل دقیق':'دریافت هوش مصنوعی'} (فقط بار اول) — ${toFa(Math.min(99,Math.round(g/(pro?AI_PRO.bytes:19423713)*100)))}٪`),S.mode,
        ()=>busy(true,pro?'حذف دقیق پس‌زمینه… چند ثانیه صبر کنید':'حذف هوشمند پس‌زمینه…'));
      if(r.fgFrac>.008&&r.fgFrac<.985){mask={A:r.A,ref:null};msg=pro?'<b>پس‌زمینه با دقت بالا حذف شد.</b> برای اصلاح لبه‌ها «اصلاح دستی» را بزنید.':'<b>پس‌زمینه با هوش مصنوعی حذف شد.</b> اگر لبه‌ها خوب نیست «دقیق» را امتحان کنید یا «اصلاح دستی» را بزنید.';}
      else msg='سوژه‌ای پیدا نشد؛ از <b>عکس کامل</b> استفاده شد.';}
    catch(e){console.error(e);classic(false);msg=(pro?'حذف دقیق روی این گوشی انجام نشد (بار اول اینترنت لازم است)؛ روش ساده استفاده شد. ':'حذف هوشمند در دسترس نبود (بار اول اینترنت لازم است)؛ روش ساده استفاده شد. ')+msg;}}
  else classic(S.mode!=='auto');
  S.mask=mask?{A:mask.A,ref:mask.ref}:null;$('#bgStatus').innerHTML=msg;
  $('#tolRow').style.display=(S.mode==='simple'||S.mode==='remove'||(S.mode==='auto'&&mask))&&st.transparent<.5?'flex':'none';
  busy(false);await buildProd();}
async function buildProd(){const img=S.mask?applyMask(S.src,S.mask.A,S.mask.ref):S.src;
  S.prod={img,w:img.width,h:img.height,cut:!!S.mask};S.colors=extractColors(img,!!S.mask);S.full=[];
  document.querySelectorAll('.tile').forEach(t=>t.classList.remove('ok'));
  const th=mk(360*img.width/Math.max(img.width,img.height),360*img.height/Math.max(img.width,img.height));g2d(th).drawImage(img,0,0,th.width,th.height);
  $('#prodBox').innerHTML=`<img alt="" src="${th.toDataURL()}">`;$('#brushBtn').hidden=!S.mask;
  $('#hero').hidden=true;$('#gallery').hidden=false;$('#selBtn').hidden=!$('#s-designs').classList.contains('on');if(!$('#grid').children.length)buildGallery();buildSwatches();
  await renderAll();hook('designs');}
async function readImage(file){const url=URL.createObjectURL(file);try{const im=new Image();im.src=url;await im.decode();return im;}finally{setTimeout(()=>URL.revokeObjectURL(url),1000);}}
$('#file').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{busy(true,'در حال خواندن عکس…');const im=await readImage(f);S.base=toCanvas(im,1400);S.acc=null;S.tolAuto=true;S.variants=Array(N).fill(0);S.edit=Array.from({length:N},()=>clone(EDIT0));S.ev=S.ev.map(x=>x+1);
    tab('designs');$('#s-designs').scrollTop=0;await processProduct();hook('photo',{bg:S.mask?S.mode:'none'});}
  catch(err){console.error(err);busy(false);toast('این فایل خوانده نشد. یک عکس JPG یا PNG انتخاب کنید.');}};
let tolT;$('#tol').oninput=e=>{S.tol=+e.target.value;S.tolAuto=false;$('#tolV').textContent=toFa(S.tol);clearTimeout(tolT);tolT=setTimeout(processProduct,450);};
$('#enh').onchange=async e=>{S.enh=e.target.checked;save();if(!S.base)return;
  if(S.mask){busy(true,'بهبود عکس…');await frame();S.src=S.enh?enhance(S.base):S.base;busy(false);await buildProd();}else processProduct();};
async function aiNote(){const el=$('#aiNote');if(!AI.avail){el.textContent='حذف هوشمند پس‌زمینه در نسخهٔ اپ (storysaz.pages.dev) فعال است؛ این فایل از روش ساده استفاده می‌کند.';return;}
  el.textContent=AI.ready||await aiCached()?'✓ حذف هوشمند برای استفادهٔ بدون اینترنت آماده است.':'حذف هوشمند بار اول حدود ۸ مگابایت دریافت می‌کند و بعد بدون اینترنت کار می‌کند.';}
async function prefetchAI(){if(!AI.avail||!navigator.onLine||await aiCached())return;
  if('serviceWorker' in navigator){try{await Promise.race([navigator.serviceWorker.ready,sleep(8000)]);if(!navigator.serviceWorker.controller)await Promise.race([new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true})),sleep(8000)]);}catch(e){}}
  for(const f of AI_FILES)await fetch(AI_BASE+f).catch(()=>{});aiNote();}

/* ============ manual mask brush ============ */
const ME={A:null,w:0,h:0,src:null,ctx:null,disp:null,tool:'erase',undo:[],z:1,tx:0,ty:0,ptrs:new Map(),pinch:null,last:null,drawing:false};
function openMaskEd(){if(!S.mask)return;const w=S.src.width,h=S.src.height,cv=$('#mCv');Object.assign(ME,{w,h,A:new Uint8ClampedArray(S.mask.A),undo:[],z:1,tx:0,ty:0});
  cv.width=w;cv.height=h;ME.ctx=g2d(cv,true);ME.src=g2d(S.src,true).getImageData(0,0,w,h).data;ME.disp=ME.ctx.createImageData(w,h);
  $('#maskEd').classList.add('show');requestAnimationFrame(()=>{fitMask();paintDisp(0,0,w,h);});}
function fitMask(){const st=$('#mStage').getBoundingClientRect(),s=Math.min((st.width-24)/ME.w,(st.height-24)/ME.h),cv=$('#mCv');cv.style.width=ME.w*s+'px';cv.style.height=ME.h*s+'px';applyZ();}
function applyZ(){$('#mWrap').style.transform=`translate(${ME.tx}px,${ME.ty}px) scale(${ME.z})`;}
function paintDisp(x0,y0,x1,y1){const d=ME.disp.data,s=ME.src,A=ME.A,w=ME.w;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const i=y*w+x,j=i*4,a=A[i]/255,t=1-a;d[j]=s[j]*(1-t*.35)+255*t*.35;d[j+1]=s[j+1]*(1-t*.5);d[j+2]=s[j+2]*(1-t*.5);d[j+3]=70+a*185;}
  ME.ctx.putImageData(ME.disp,0,0,x0,y0,x1-x0,y1-y0);}
function mPos(e){const r=$('#mCv').getBoundingClientRect();return{x:(e.clientX-r.left)/r.width*ME.w,y:(e.clientY-r.top)/r.height*ME.h,k:ME.w/r.width};}
function stamp(p){const r=Math.max(2,+$('#mSize').value*p.k),w=ME.w,A=ME.A,er=ME.tool==='erase',hard=.55,x0=Math.max(0,Math.floor(p.x-r)),x1=Math.min(w,Math.ceil(p.x+r)),y0=Math.max(0,Math.floor(p.y-r)),y1=Math.min(ME.h,Math.ceil(p.y+r));
  if(x1<=x0||y1<=y0)return;for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const dd=Math.hypot(x-p.x,y-p.y)/r;if(dd>=1)continue;const f=dd<hard?1:(1-dd)/(1-hard),i=y*w+x;A[i]=er?A[i]*(1-f):A[i]+(255-A[i])*f;}
  paintDisp(x0,y0,x1,y1);}
(()=>{const st=$('#mStage'),pts=()=>[...ME.ptrs.values()];
  st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);ME.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const p=pts();
    if(p.length===1){ME.undo.push(new Uint8ClampedArray(ME.A));if(ME.undo.length>12)ME.undo.shift();ME.last=mPos(e);stamp(ME.last);ME.drawing=true;}
    else if(p.length===2){if(ME.drawing&&ME.undo.length){ME.A=ME.undo.pop();paintDisp(0,0,ME.w,ME.h);}ME.drawing=false;
      ME.pinch={d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),z:ME.z,mx:(p[0].x+p[1].x)/2,my:(p[0].y+p[1].y)/2,tx:ME.tx,ty:ME.ty};}});
  st.addEventListener('pointermove',e=>{if(!ME.ptrs.has(e.pointerId))return;ME.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});const p=pts();
    if(p.length===2&&ME.pinch){ME.z=clamp(ME.pinch.z*Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)/ME.pinch.d,1,6);ME.tx=ME.pinch.tx+(p[0].x+p[1].x)/2-ME.pinch.mx;ME.ty=ME.pinch.ty+(p[0].y+p[1].y)/2-ME.pinch.my;applyZ();}
    else if(ME.drawing){const q=mPos(e),dist=Math.hypot(q.x-ME.last.x,q.y-ME.last.y),step=Math.max(1,+$('#mSize').value*q.k*.3),n=Math.ceil(dist/step);
      for(let k=1;k<=n;k++)stamp({x:ME.last.x+(q.x-ME.last.x)*k/n,y:ME.last.y+(q.y-ME.last.y)*k/n,k:q.k});ME.last=q;}});
  const up=e=>{ME.ptrs.delete(e.pointerId);if(ME.ptrs.size<2)ME.pinch=null;if(!ME.ptrs.size)ME.drawing=false;};
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);})();
$('#mTool').onclick=e=>{const b=e.target.closest('button');if(!b)return;ME.tool=b.dataset.t;$('#mTool').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));};
$('#mUndo').onclick=()=>{if(!ME.undo.length)return;ME.A=ME.undo.pop();paintDisp(0,0,ME.w,ME.h);};
$('#mFit').onclick=()=>{ME.z=1;ME.tx=0;ME.ty=0;applyZ();};
$('#mCancel').onclick=()=>$('#maskEd').classList.remove('show');
$('#mDone').onclick=async()=>{$('#maskEd').classList.remove('show');S.mask.A=ME.A;busy(true,'اعمال تغییرات…');await frame();busy(false);await buildProd();};
$('#brushBtn').onclick=openMaskEd;

/* ============ logo ============ */
function showLogo(){const p=$('#logoPrev');if(S.logo){p.innerHTML='';const im=new Image();im.src=S.logo.toDataURL();p.appendChild(im);}
  else p.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6f6c79" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M8 12h8M12 8v8"/></svg>';
  $('#logoDel').hidden=!S.logo;$('#logoAdd').textContent=S.logo?'تغییر':'انتخاب';}
$('#logoAdd').onclick=()=>$('#logoFile').click();
$('#logoFile').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
  try{const im=await readImage(f);let cv=toCanvas(im,600);const st=borderStats(cv);
    if(st.transparent>.5)cv=cropAlpha(cv);else if(st.uniform>.8){const r=removeBg(cv,40,st);if(r.fgFrac>.02&&r.fgFrac<.97)cv=r.canvas;}
    S.logo=cv;showLogo();try{localStorage.setItem(KEY+'.logo',cv.toDataURL('image/png'));}catch(x){}renderAll();}catch(err){toast('لوگو خوانده نشد.');}};
$('#logoDel').onclick=()=>{S.logo=null;showLogo();try{localStorage.removeItem(KEY+'.logo');}catch(x){}renderAll();};

/* ============ app feel: no zoom, no bounce ============ */
['gesturestart','gesturechange','gestureend'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault();},{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
document.addEventListener('contextmenu',e=>{if(!e.target.closest('#vImg'))e.preventDefault();});
document.querySelectorAll('input:not([type=range]):not([type=checkbox])').forEach(el=>el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur();}}));
addEventListener('resize',()=>{if($('#maskEd').classList.contains('show'))fitMask();});

/* ============ start ============ */
FIELDS.forEach(f=>$('#'+f).addEventListener('input',()=>{save();scheduleRender();}));
load();buildModes();buildSwatches();spin(false);aiNote();setTimeout(prefetchAI,4000);

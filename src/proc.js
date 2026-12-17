/* ============ auto enhance ============ */
function enhance(src){
  const w=src.width,h=src.height,n=w*h,id=g2d(src,true).getImageData(0,0,w,h),p=id.data;
  const hist=new Uint32Array(256),step=Math.max(1,Math.floor(n/80000));let cnt=0;
  for(let i=0;i<n;i+=step){const j=i*4;if(p[j+3]<128)continue;hist[(.299*p[j]+.587*p[j+1]+.114*p[j+2])|0]++;cnt++;}
  if(!cnt)return src;
  const pct=q=>{let a=0,t=q*cnt;for(let v=0;v<256;v++){a+=hist[v];if(a>=t)return v;}return 255;};
  const lo=Math.min(pct(.004),22),hi=Math.max(pct(.996),lo+120),wpt=pct(.97);
  // white balance from the brightest, near-neutral pixels
  let sr=0,sg=0,sb=0,k=0;
  for(let i=0;i<n;i+=step){const j=i*4,r=p[j],g=p[j+1],b=p[j+2],L=.299*r+.587*g+.114*b;if(L<wpt||Math.max(r,g,b)-Math.min(r,g,b)>48)continue;sr+=r;sg+=g;sb+=b;k++;}
  let gr=1,gg=1,gb=1;
  if(k>cnt*.005){const ar=sr/k,ag=sg/k,ab=sb/k,av=(ar+ag+ab)/3,st=.65;gr=clamp(1+(av/ar-1)*st,.88,1.14);gg=clamp(1+(av/ag-1)*st,.88,1.14);gb=clamp(1+(av/ab-1)*st,.88,1.14);}
  const scale=Math.min(1.3,255/(hi-lo));
  let mean=0;for(let v=0;v<256;v++)mean+=hist[v]*clamp((v-lo)*scale/255,0,1);mean/=cnt;
  const gam=mean<.46?clamp(Math.log(.5)/Math.log(Math.max(mean,.05)),.72,1):1;
  // levels + white balance per channel (linear, keeps hue); tone curve on luminance only
  const lin=[gr,gg,gb].map(gn=>{const t=new Float32Array(256);for(let v=0;v<256;v++)t[v]=clamp((v*gn-lo)*scale,0,255);return t;});
  const tone=new Float32Array(256);for(let v=0;v<256;v++){let x=Math.pow(v/255,gam);x=x+(x*x*(3-2*x)-x)*.16;tone[v]=x*255;}
  const o=new Uint8ClampedArray(p.length);
  for(let i=0;i<n;i++){const j=i*4;let r=lin[0][p[j]],g=lin[1][p[j+1]],b=lin[2][p[j+2]];
    const L=.299*r+.587*g+.114*b,k=L>.5?tone[L|0]/L:1;r*=k;g*=k;b*=k;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),av=(r+g+b)/3,sa=clamp((mx-mn)/255,0,1),kk=1+.5*sa*(1-sa)*.5;
    o[j]=av+(r-av)*kk;o[j+1]=av+(g-av)*kk;o[j+2]=av+(b-av)*kk;o[j+3]=p[j+3];}
  // light unsharp mask
  const bl=new Uint8ClampedArray(o.length);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=(y*w+x)*4,xl=x>0?j-4:j,xr=x<w-1?j+4:j,yu=y>0?j-w*4:j,yd=y<h-1?j+w*4:j;
    for(let c=0;c<3;c++)bl[j+c]=(o[j+c]*4+o[xl+c]+o[xr+c]+o[yu+c]+o[yd+c])/8;}
  for(let i=0;i<o.length;i+=4)for(let c=0;c<3;c++)o[i+c]=o[i+c]+(o[i+c]-bl[i+c])*.45;
  const out=mk(w,h);g2d(out).putImageData(new ImageData(o,w,h),0,0);return out;}

/* ============ masks ============ */
function cleanMask(A,w,h){const N=w*h,lab=new Int32Array(N),q=new Int32Array(N),sizes=[0];let nl=0,maxS=0;
  for(let i=0;i<N;i++){if(A[i]<128||lab[i])continue;nl++;let sz=0,qh=0,qt=0;q[qt++]=i;lab[i]=nl;
    while(qh<qt){const k=q[qh++],x=k%w;sz++;const nb=[x>0?k-1:-1,x<w-1?k+1:-1,k>=w?k-w:-1,k<N-w?k+w:-1];
      for(const m of nb)if(m>=0&&A[m]>=128&&!lab[m]){lab[m]=nl;q[qt++]=m;}}
    sizes.push(sz);if(sz>maxS)maxS=sz;}
  const keep=Math.max(maxS*.03,N*.0004);let fg=0;
  for(let i=0;i<N;i++){if(A[i]>=128){if(sizes[lab[i]]<keep)A[i]=0;else fg++;}}
  // soft fringe pixels that touch no kept core are dropped too
  for(let i=0;i<N;i++){if(A[i]>0&&A[i]<128){const x=i%w;let ok=false;for(let dy=-3;dy<=3&&!ok;dy++)for(let dx=-3;dx<=3;dx++){const xx=x+dx,k=i+dy*w+dx;if(xx>=0&&xx<w&&k>=0&&k<N&&A[k]>=128&&lab[k]&&sizes[lab[k]]>=keep){ok=true;break;}}if(!ok)A[i]=0;}}
  return{A,fgFrac:fg/N};}
function boxMean(src,w,h,r){const t=new Float32Array(w*h),out=new Float32Array(w*h),d=2*r+1;
  for(let y=0;y<h;y++){const o=y*w;let s=0;for(let x=-r;x<=r;x++)s+=src[o+clamp(x,0,w-1)];for(let x=0;x<w;x++){t[o+x]=s/d;s+=src[o+Math.min(w-1,x+r+1)]-src[o+Math.max(0,x-r)];}}
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<=r;y++)s+=t[clamp(y,0,h-1)*w+x];for(let y=0;y<h;y++){out[y*w+x]=s/d;s+=t[Math.min(h-1,y+r+1)*w+x]-t[Math.max(0,y-r)*w+x];}}
  return out;}
function guided(I,P,w,h,r,eps){const n=w*h,mI=boxMean(I,w,h,r),mP=boxMean(P,w,h,r),II=new Float32Array(n),IP=new Float32Array(n);
  for(let i=0;i<n;i++){II[i]=I[i]*I[i];IP[i]=I[i]*P[i];}
  const mII=boxMean(II,w,h,r),mIP=boxMean(IP,w,h,r),a=new Float32Array(n),b=new Float32Array(n);
  for(let i=0;i<n;i++){const v=mII[i]-mI[i]*mI[i],cv=mIP[i]-mI[i]*mP[i];a[i]=cv/(v+eps);b[i]=mP[i]-a[i]*mI[i];}
  const ma=boxMean(a,w,h,r),mb=boxMean(b,w,h,r),q=new Float32Array(n);for(let i=0;i<n;i++)q[i]=ma[i]*I[i]+mb[i];return q;}
function alphaMask(cv){const w=cv.width,h=cv.height,p=g2d(cv,true).getImageData(0,0,w,h).data,A=new Uint8ClampedArray(w*h);for(let i=0;i<w*h;i++)A[i]=p[i*4+3];return A;}

/* ============ AI background removal, on the device: fast (U²-Netp) and precise (ISNet) ============ */
const AI={avail:/^https?:$/.test(location.protocol),ready:false,sess:null};
const AI_BASE='/ai/v1/',AI_FILES=['ort.wasm.min.js','ort-wasm-simd-threaded.mjs','ort-wasm-simd-threaded.wasm','u2netp.onnx'];
async function fetchProg(url,onp){const r=await fetch(url);if(!r.ok)throw new Error('http '+r.status);
  if(!r.body||!r.body.getReader)return new Uint8Array(await r.arrayBuffer());
  const rd=r.body.getReader(),parts=[];let got=0;for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;onp&&onp(got);}
  const out=new Uint8Array(got);let o=0;for(const c of parts){out.set(c,o);o+=c.length;}return out;}
function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('script'));document.head.appendChild(s);});}
let aiP=null;
function loadAI(onp){if(aiP)return aiP;
  aiP=(async()=>{if(!window.ort)await loadScript(AI_BASE+'ort.wasm.min.js');
    const got=[0,0],rep=()=>onp&&onp(got[0]+got[1]);
    const[wasm,model]=await Promise.all([fetchProg(AI_BASE+'ort-wasm-simd-threaded.wasm',g=>{got[0]=g;rep();}),fetchProg(AI_BASE+'u2netp.onnx',g=>{got[1]=g;rep();})]);
    ort.env.wasm.wasmPaths=AI_BASE;ort.env.wasm.wasmBinary=wasm;ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
    AI.sess=await ort.InferenceSession.create(model,{executionProviders:['wasm'],graphOptimizationLevel:'all'});AI.ready=true;return AI.sess;})()
    .catch(e=>{aiP=null;throw e;});
  return aiP;}
async function aiCached(kind){try{if(!('caches' in window))return false;for(const f of ['ort-wasm-simd-threaded.wasm',...(kind==='pro'?AI_PRO.parts:['u2netp.onnx'])])if(!await caches.match(AI_BASE+f))return false;return true;}catch(e){return false;}}
// the photo as the model wants it: Z×Z, channels apart, normalised its way
function aiInput(src,Z,kind){const n=Z*Z,t=mk(Z,Z),tx=g2d(t,true);tx.drawImage(src,0,0,Z,Z);
  const p=tx.getImageData(0,0,Z,Z).data,inp=new Float32Array(3*n);
  if(kind==='pro'){for(let i=0;i<n;i++)for(let c=0;c<3;c++)inp[c*n+i]=p[i*4+c]/255-.5;return inp;}
  const mean=[.485,.456,.406],std=[.229,.224,.225];let mx=1;
  for(let i=0;i<n*4;i+=4)mx=Math.max(mx,p[i],p[i+1],p[i+2]);
  for(let i=0;i<n;i++)for(let c=0;c<3;c++)inp[c*n+i]=(p[i*4+c]/mx-mean[c])/std[c];return inp;}
/* precise: ISNet in a worker of its own (closed afterwards, so its memory comes back) */
const AI_PRO={parts:['isnet-w8-1.bin','isnet-w8-2.bin'],size:1024,bytes:46732665+14848852};
function proRun(inp,onp,onrun){return new Promise((res,rej)=>{let w;
  try{w=new Worker(AI_BASE+'pro-worker.js');}catch(e){rej(e);return;}
  const end=f=>v=>{w.terminate();f(v);};
  w.onmessage=e=>{const m=e.data;if(m.type==='progress')onp&&onp(m.got);else if(m.type==='running')onrun&&onrun();
    else if(m.type==='done')end(res)(m.out);else if(m.type==='error')end(rej)(new Error(m.message));};
  w.onerror=e=>{e.preventDefault&&e.preventDefault();end(rej)(new Error(e.message||'worker'));};
  w.postMessage({base:new URL(AI_BASE,location.href).href,parts:AI_PRO.parts,size:AI_PRO.size,input:inp},[inp.buffer]);});}
async function aiMask(src,onp,kind,onrun){
  const Z=kind==='pro'?AI_PRO.size:320,n=Z*Z,inp=aiInput(src,Z,kind);let o;
  if(kind==='pro')o=await proRun(inp,onp,onrun);
  else{const sess=await loadAI(onp);onrun&&onrun();const out=await sess.run({[sess.inputNames[0]]:new ort.Tensor('float32',inp,[1,3,Z,Z])});o=out[sess.outputNames[0]].data;}
  let lo=Infinity,hi=-Infinity;for(let i=0;i<n;i++){if(o[i]<lo)lo=o[i];if(o[i]>hi)hi=o[i];}const rg=hi-lo||1;
  const m=mk(Z,Z),mc=g2d(m,true),md=mc.createImageData(Z,Z);for(let i=0;i<n;i++){const v=(o[i]-lo)/rg*255;md.data[i*4]=md.data[i*4+1]=md.data[i*4+2]=v;md.data[i*4+3]=255;}mc.putImageData(md,0,0);
  const w=src.width,h=src.height,up=mk(w,h),uc=g2d(up,true);uc.imageSmoothingEnabled=true;uc.imageSmoothingQuality='high';uc.drawImage(m,0,0,w,h);
  const ud=uc.getImageData(0,0,w,h).data,sd=g2d(src,true).getImageData(0,0,w,h).data,N=w*h,P=new Float32Array(N),I=new Float32Array(N);
  for(let i=0;i<N;i++){P[i]=ud[i*4]/255;I[i]=(.299*sd[i*4]+.587*sd[i*4+1]+.114*sd[i*4+2])/255;}
  const q=guided(I,P,w,h,Math.max(2,Math.round(Math.max(w,h)/240)),1.5e-3),A=new Uint8ClampedArray(N);
  for(let i=0;i<N;i++){let v=(q[i]-.14)/.72;v=v<0?0:v>1?1:v;A[i]=v*v*(3-2*v)*255;}
  return cleanMask(A,w,h);}

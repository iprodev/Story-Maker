/* ============ music for videos ============
   Recorded pieces (tools/music: written in code and played with the FluidR3 GM sound font, MIT), one file
   for each video length, so every piece ends on its own last chord. They come from the site the first time
   and are kept for offline use. Where a file cannot be had (offline, or the single-file version), the music
   is made on the device instead: makeMusic(mood, seconds) → {sr, L, R}. */
const MOODS=[['auto','مناسب طرح'],['calm','آرام'],['luxe','لوکس'],['happy','شاد'],['energy','پرانرژی'],['persian','ایرانی'],['bandari','بندری'],
  ['nowruz','نوروز'],['yalda','یلدا'],['ramadan','رمضان'],['love','عاشقانه'],['sale','حراج'],['cafe','کافه'],['cinema','سینمایی'],['retro','رترو'],['none','بدون موسیقی']];
// the mood that suits each design, for «مناسب طرح»
const MOOD_OF={luxe:'luxe',aurora:'calm',editorial:'luxe',pop:'happy',bento:'happy',neon:'energy',persian:'persian',sale:'sale',halo:'calm',polaroid:'calm',
  swiss:'luxe',holo:'happy',spot:'luxe',card:'happy',diag:'energy',organic:'calm',tech:'energy',paper:'cafe',classic:'luxe',ticker:'sale',
  yalda:'yalda',nowruz:'nowruz',ramadan:'ramadan',gift:'love',blackfriday:'sale',menu:'cafe',beauty:'calm',fashion:'luxe',gadget:'energy',jewel:'luxe',
  retro:'retro',brutal:'energy',podium:'calm',hand:'happy',riso:'happy',typo:'energy',chrome:'energy',cinema:'cinema',today:'sale',coupon:'happy'};
// the music made on the device stands in for a piece that cannot be had
const SYNTH_OF={calm:'calm',luxe:'luxe',happy:'happy',energy:'energy',persian:'persian',bandari:'persian',nowruz:'persian',yalda:'persian',ramadan:'calm',
  love:'happy',sale:'energy',cafe:'calm',cinema:'luxe',retro:'happy'};
const MUSIC_DIR='music/v1/';
const musicUrl=(mood,dur)=>`${MUSIC_DIR}${mood}-${dur}.mp3`;
const musicFiles=()=>location.protocol.startsWith('http');   // the single-file version has none
// the piece's file as bytes (kept by the offline cache after the first time)
async function musicBytes(mood,dur){if(!musicFiles()||!SYNTH_OF[mood])throw new Error('no file');const r=await fetch(musicUrl(mood,dur));if(!r.ok)throw new Error('http '+r.status);return r.arrayBuffer();}
function decodeAudio(buf){const AC=window.OfflineAudioContext||window.webkitOfflineAudioContext;const ac=new AC(2,44100,44100);
  return new Promise((ok,no)=>{const p=ac.decodeAudioData(buf,ok,no);if(p&&p.then)p.then(ok,no);});}
// the music for a video: the piece's file, or else music made here
async function loadMusic(mood,dur){
  try{const ab=await decodeAudio(await musicBytes(mood,dur)),sr=ab.sampleRate,n=Math.round(dur*sr),L=new Float32Array(n),R=new Float32Array(n),
      a=ab.getChannelData(0),b=ab.numberOfChannels>1?ab.getChannelData(1):a;L.set(a.subarray(0,n));R.set(b.subarray(0,n));return{sr,L,R,file:true};}
  catch(e){return makeMusic(SYNTH_OF[mood]||'calm',dur);}}
function makeMusic(mood,dur,sr=44100){
  const N=Math.ceil(dur*sr),L=new Float32Array(N),R=new Float32Array(N),WL=new Float32Array(N),WR=new Float32Array(N);  // dry and reverb send
  let seed=1234567;const rnd=()=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)/4294967296;};
  const mtof=m=>440*Math.pow(2,(m-69)/12),TAU=Math.PI*2;
  // put a mono sound at time t (seconds): gain, pan -1..1, how much goes to the reverb
  const put=(t,x,g,pan=0,wet=.25)=>{const s0=Math.round(t*sr),gl=g*Math.cos((pan+1)*Math.PI/4),gr=g*Math.sin((pan+1)*Math.PI/4);
    for(let i=0;i<x.length;i++){const k=s0+i;if(k<0)continue;if(k>=N)break;const v=x[i];L[k]+=v*gl;R[k]+=v*gr;WL[k]+=v*gl*wet;WR[k]+=v*gr*wet;}};
  const buf=s=>new Float32Array(Math.max(1,Math.round(s*sr)));
  /* instruments */
  const ep=(m,len=1.6)=>{const f=mtof(m),x=buf(len);for(let i=0;i<x.length;i++){const t=i/sr,e=Math.min(1,t/.004)*Math.exp(-t/.9);
    x[i]=e*(Math.sin(TAU*f*t)+.22*Math.sin(TAU*2*f*t)+.06*Math.sin(TAU*3*f*t))*(1+.12*Math.sin(TAU*4.5*t))+.12*Math.sin(TAU*14*f*t)*Math.exp(-t/.012);}return x;};
  const bell=(m,len=2.2,idx=2.2)=>{const f=mtof(m),x=buf(len);for(let i=0;i<x.length;i++){const t=i/sr,e=Math.min(1,t/.002)*Math.exp(-t/.7);
    x[i]=e*Math.sin(TAU*f*t+idx*Math.exp(-t/.25)*Math.sin(TAU*3.5*f*t));}return x;};
  const pluck=(m,len=1.4,bright=.5,decay=.996)=>{const f=mtof(m),D=sr/f,P=Math.max(2,Math.floor(D-.5)),fr=D-.5-P,c=(1-fr)/(1+fr),x=buf(len),y=new Float32Array(x.length+P+2);
    let lp=0;for(let i=0;i<P+1;i++){lp=lp+bright*((rnd()*2-1)-lp);y[i]=lp;}let ap=0,u1=0;
    for(let n=P+1;n<y.length;n++){const u=decay*.5*(y[n-P]+y[n-P-1]);const v=c*u+u1-c*ap;u1=u;ap=v;y[n]=v;}
    for(let i=0;i<x.length;i++)x[i]=y[i+P+1]*Math.min(1,i/(sr*.002));return x;};
  const pad=(ms,len)=>{const x=buf(len+.8),lp=[0,0];let ph=ms.flatMap(m=>[-7,0,7].map(c=>[mtof(m)*Math.pow(2,c/1200),rnd()]));
    for(let i=0;i<x.length;i++){const t=i/sr;let v=0;for(const o of ph){o[1]+=o[0]/sr;o[1]-=Math.floor(o[1]);v+=o[1]*2-1;}
      const e=Math.min(1,t/.45)*(t>len?Math.exp(-(t-len)/.25):1);lp[0]+=.11*(v-lp[0]);lp[1]+=.11*(lp[0]-lp[1]);x[i]=lp[1]*e/ph.length*2.2;}return x;};
  const bass=(m,len,saw=false)=>{const f=mtof(m),x=buf(len);let ph=0,lp=0;for(let i=0;i<x.length;i++){const t=i/sr;ph+=f/sr;ph-=Math.floor(ph);
    const e=Math.min(1,t/.005)*Math.exp(-t/(saw?.22:.6))*(i>x.length-200?(x.length-i)/200:1);
    if(saw){lp+=(.08+.25*Math.exp(-t/.06))*((ph*2-1)-lp);x[i]=lp*e*1.6;}else x[i]=(Math.sin(TAU*ph)+.15*Math.sin(TAU*2*ph))*e;}return x;};
  const kick=(g=1)=>{const x=buf(.4);let ph=0;for(let i=0;i<x.length;i++){const t=i/sr,f=45+75*Math.exp(-t/.035);ph+=f/sr;x[i]=g*(Math.sin(TAU*ph)*Math.exp(-t/.28)+.3*(rnd()*2-1)*Math.exp(-t/.003));}return x;};
  const noise=(len,tau,hp=.6,att=.001)=>{const x=buf(len);let lp=0;for(let i=0;i<x.length;i++){const t=i/sr,n=rnd()*2-1;lp+=hp*(n-lp);x[i]=(n-lp)*Math.min(1,t/att)*Math.exp(-t/tau);}return x;};
  const clap=()=>{const x=buf(.3);for(const d of[0,.011,.022]){const b=noise(.25,d<.02?.008:.09,.35);const o=Math.round(d*sr);for(let i=0;i<b.length&&o+i<x.length;i++)x[o+i]+=b[i]*.7;}return x;};
  const dum=()=>{const x=buf(.5);for(let i=0;i<x.length;i++){const t=i/sr;x[i]=Math.sin(TAU*(70+30*Math.exp(-t/.02))*t)*Math.exp(-t/.22)+.25*(rnd()*2-1)*Math.exp(-t/.01);}return x;};
  const jingle=g=>{const x=noise(.22,.06,.92,.003);for(let k=1;k<4;k++){const o=Math.round(k*.018*sr),b=noise(.12,.03,.92);for(let i=0;i<b.length&&o+i<x.length;i++)x[o+i]+=b[i]*.6/k;}return x.map(v=>v*g);};
  const crackle=()=>{for(let k=0;k<dur*9;k++){const t=rnd()*dur,x=noise(.004,.0015,.9);put(t,x,.05*rnd(),rnd()*2-1,0);}};
  /* songs: tempo, chords (as note lists) and the parts, bar by bar */
  const song={
    calm:{bpm:78,ch:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],rev:.32,bar:(b,t0,c,q)=>{
      const sw=k=>k*q+(k%2?q*.16:0);
      c.forEach((m,j)=>put(t0+j*.012,ep(m,2.4),.16,(j-1.5)*.25,.35));
      c.slice(1).forEach((m,j)=>put(t0+sw(5)+j*.01,ep(m,.9),.08,(j-1)*.3,.35));
      put(t0,bass(c[0]-24,q*3.5),.5,0,0);put(t0+q*4,bass(c[0]-17,q*3),.38,0,0);
      put(t0,kick(.8),.6,0,0);put(t0+sw(3),kick(.6),.45,0,0);put(t0+q*2,noise(.25,.07,.35),.16,.1,.3);put(t0+q*6,noise(.25,.07,.35),.16,.1,.3);
      for(let k=0;k<8;k++)put(t0+sw(k),noise(.06,.018,.85),k%2?.05:.08,.4,.1);}},
    luxe:{bpm:72,ch:[[50,57,61,64,66],[47,54,57,61,62],[43,50,54,57,59],[45,52,54,59,61]],rev:.45,bar:(b,t0,c,q)=>{
      put(t0,pad(c.slice(1).map(m=>m),q*8),.2,0,.6);put(t0,bass(c[0]-12,q*7.5),.42,0,0);
      const ar=[...c.slice(1),c[1]+12,c[2]+12,c[3]+12];for(let k=0;k<8;k++)put(t0+k*q,bell(ar[(k+b)%ar.length]+12,1.8,1.6),.07*(k%2?.75:1),Math.sin(k)*.5,.55);
      for(const k of[2,6])put(t0+k*q,noise(.12,.02,.7,.002),.09,-.2,.5);}},
    happy:{bpm:112,ch:[[60,64,67,72],[55,59,62,67],[57,60,64,69],[53,57,60,65]],rev:.22,bar:(b,t0,c,q)=>{
      const hits=[[0,1],[1,1],[1.5,-1],[2.5,-1],[3,1],[3.5,-1]];
      for(const[h,dir]of hits){const ns=dir>0?c:[...c].reverse();ns.forEach((m,j)=>put(t0+h*q*2+j*.014,pluck(m,1.1,.55,.995),.15*(dir>0?1:.75),(j-1.5)*.3,.2));}
      put(t0,bass(c[0]-24,q*1.8),.5,0,0);put(t0+q*2,bass(c[0]-17,q*1.6),.42,0,0);put(t0+q*4,bass(c[0]-24,q*1.8),.5,0,0);put(t0+q*6,bass(c[0]-12-12+7,q*1.6),.4,0,0);
      put(t0,kick(.9),.55,0,0);put(t0+q*4,kick(.9),.55,0,0);put(t0+q*2,clap(),.28,0,.25);put(t0+q*6,clap(),.28,0,.25);
      for(let k=0;k<8;k++)put(t0+k*q,noise(.08,.03,.9,.02),.04,.5,.1);
      const mel=[[76,79,81,79],[74,76,79,76],[72,76,77,76],[72,74,72,69]][b%4];mel.forEach((m,k)=>put(t0+k*q*2+q,bell(m,1,1.2),.05,-.3,.35));}},
    energy:{bpm:124,ch:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],rev:.18,pump:true,bar:(b,t0,c,q)=>{
      for(let k=0;k<4;k++){put(t0+k*q*2,kick(1),.7,0,0);KICKS.push(t0+k*q*2);}
      put(t0+q*2,clap(),.32,0,.2);put(t0+q*6,clap(),.32,0,.2);
      for(let k=0;k<16;k++)put(t0+k*q/2,noise(.04,.012,.9),.035,.35,0);for(let k=0;k<4;k++)put(t0+k*q*2+q,noise(.25,.08,.9),.06,-.3,.1);
      for(let k=0;k<4;k++)put(t0+k*q*2+q,bass(c[0]-24,q*.9,true),.42,0,0);
      for(let k=0;k<4;k++){const t=t0+k*q*2+q;c.forEach((m,j)=>put(t,pad([m+12],q*.5),.12,(j-1)*.5,.3));}}},
    persian:{bpm:100,ch:[[62,66,69],[60,63,67],[62,66,69],[55,58,62]],rev:.34,bar:(b,t0,c,q)=>{
      const pat='DT.TDT.T';for(let k=0;k<8;k++){const ch=pat[k];if(ch==='D')put(t0+k*q,dum(),.55,0,.15);else if(ch==='T')put(t0+k*q,jingle(1),.14,.3,.25);}
      put(t0,pad([c[0]-24,c[0]-17],q*8),.22,0,.3);
      // a santur line in D Hijaz (D Eb F# G A Bb C), long notes trembled the way a santur does
      const mel=[[69,67,66,63],[62,63,66,67],[69,70,69,67],[66,63,62,62]][b%4];
      mel.forEach((m,k)=>{const t=t0+k*q*2;put(t,pluck(m,1.6,.9,.997),.2,.15,.35);put(t+q,pluck(m+(k%2?-1:0),1.2,.85,.996),.12,.15,.35);
        if(k===3)for(let r=1;r<5;r++)put(t+q+r*q/4,pluck(m,.5,.85,.994),.07,.15,.35);});
      put(t0,pluck(c[0]-12,2.2,.8,.998),.18,-.2,.3);}}};
  const KICKS=[];
  const S=song[mood]||song.calm,q=60/S.bpm/2,bar=q*8;   // q: one eighth note
  if(mood==='calm')crackle();
  for(let b=0;b*bar<dur;b++)S.bar(b,b*bar,S.ch[b%S.ch.length],q);
  /* reverb (Freeverb-like) on the send */
  const comb=[1116,1188,1277,1356,1422,1491,1557,1617],all=[556,441,341,225];
  const rev=(inp,sp)=>{const out=new Float32Array(N);for(const d0 of comb){const d=Math.round((d0+sp)*sr/44100),bf=new Float32Array(d);let ix=0,st=0;
      for(let i=0;i<N;i++){const y=bf[ix];st=y*.8+st*.2;bf[ix]=inp[i]+st*.84;ix=ix+1===d?0:ix+1;out[i]+=y;}}
    for(const d0 of all){const d=Math.round((d0+sp)*sr/44100),bf=new Float32Array(d);let ix=0;for(let i=0;i<N;i++){const b=bf[ix],x=out[i];out[i]=-x+b;bf[ix]=x+b*.5;ix=ix+1===d?0:ix+1;}}
    return out;};
  const rl=rev(WL,0),rr=rev(WR,23);
  let pump=null;if(S.pump){pump=new Float32Array(N).fill(1);for(const k of KICKS){const s0=Math.round(k*sr);for(let i=0;i<sr*.3&&s0+i<N;i++)pump[s0+i]=Math.min(pump[s0+i],1-.55*Math.exp(-i/sr/.09));}}
  for(let i=0;i<N;i++){L[i]+=rl[i]*S.rev*.12;R[i]+=rr[i]*S.rev*.12;}
  if(pump){for(let i=0;i<N;i++){L[i]*=.55+.45*pump[i];R[i]*=.55+.45*pump[i];}}
  /* level: about -16 dB, peaks rounded off; fade in and out */
  let e=0;for(let i=0;i<N;i++)e+=L[i]*L[i]+R[i]*R[i];const rms=Math.sqrt(e/(2*N))||1,g=.16/rms,k=1.15,th=Math.tanh(k);
  const fo=Math.min(1.2,dur*.2);
  {let xl=0,yl=0,xr=0,yr=0;for(let i=0;i<N;i++){yl=L[i]-xl+.9995*yl;xl=L[i];L[i]=yl;yr=R[i]-xr+.9995*yr;xr=R[i];R[i]=yr;}}   // no offset (DC)
  for(let i=0;i<N;i++){const t=i/sr,f=Math.min(1,t/.03)*(t>dur-fo?.5+.5*Math.cos(Math.PI*(t-(dur-fo))/fo):1);
    L[i]=Math.tanh(k*L[i]*g)/th*.92*f;R[i]=Math.tanh(k*R[i]*g)/th*.92*f;}
  return{sr,L,R};}

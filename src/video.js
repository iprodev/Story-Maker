/* ============ animated video (MP4) ============ */
/* draw(t) gives the frame at t seconds; music {sr,L,R} is added as AAC when this browser can (blob.withMusic tells) */
async function encodeVideo(draw,F,dur,fps,onp,music){
  let aCfg=null;
  if(music&&'AudioEncoder' in window){const c={codec:'mp4a.40.2',sampleRate:music.sr,numberOfChannels:2,bitrate:128000};try{if((await AudioEncoder.isConfigSupported(c)).supported)aCfg=c;}catch(e){}}
  const mrAudio=['video/mp4;codecs=avc1,mp4a.40.2','video/mp4;codecs=avc1.42E01E,mp4a.40.2'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
  if('VideoEncoder' in window&&window.Mp4Muxer&&!(music&&!aCfg&&mrAudio)){
    const base={width:F.ow,height:F.oh,bitrate:8e6,framerate:fps,avc:{format:'avc'}};let cfg=null;
    for(const codec of['avc1.640028','avc1.4d0028','avc1.42e028','avc1.420028']){try{const r=await VideoEncoder.isConfigSupported({...base,codec});if(r.supported){cfg={...base,codec};break;}}catch(e){}}
    if(cfg){const muxer=new Mp4Muxer.Muxer({target:new Mp4Muxer.ArrayBufferTarget(),video:{codec:'avc',width:F.ow,height:F.oh},
        audio:aCfg?{codec:'aac',numberOfChannels:2,sampleRate:music.sr}:undefined,fastStart:'in-memory',firstTimestampBehavior:'offset'});let err=null;
      if(aCfg){const ae=new AudioEncoder({output:(ch,meta)=>muxer.addAudioChunk(ch,meta),error:e=>{err=e;}});ae.configure(aCfg);const N=music.L.length,B=4096;
        for(let i=0;i<N;i+=B){const n=Math.min(B,N-i),d=new Float32Array(n*2);d.set(music.L.subarray(i,i+n),0);d.set(music.R.subarray(i,i+n),n);
          const ad=new AudioData({format:'f32-planar',sampleRate:music.sr,numberOfFrames:n,numberOfChannels:2,timestamp:Math.round(i*1e6/music.sr),data:d});ae.encode(ad);ad.close();}
        await ae.flush();ae.close();if(err)throw err;}
      const enc=new VideoEncoder({output:(ch,meta)=>muxer.addVideoChunk(ch,meta),error:e=>{err=e;}});enc.configure(cfg);const n=Math.round(dur*fps);
      for(let k=0;k<n;k++){if(err)throw err;const fr=draw(k/fps),vf=new VideoFrame(fr,{timestamp:Math.round(k*1e6/fps),duration:Math.round(1e6/fps)});enc.encode(vf,{keyFrame:k%(fps*2)===0});vf.close();
        while(enc.encodeQueueSize>6)await sleep(4);if(k%3===0){onp&&onp(k/n);await sleep(0);}}
      await enc.flush();enc.close();if(err)throw err;muxer.finalize();const b=new Blob([muxer.target.buffer],{type:'video/mp4'});b.withMusic=!!aCfg;return b;}}
  // fallback: record in real time (with the music, when the recorder can put it in an MP4)
  const mime=(music&&mrAudio)||['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported(m));
  if(!mime)throw new Error('no-video');
  const first=draw(0),stream=first.captureStream(fps);let ac=null,src=null;
  if(music&&mime===mrAudio){try{const AC=window.AudioContext||window.webkitAudioContext;ac=new AC({sampleRate:music.sr});await ac.resume();const ab=ac.createBuffer(2,music.L.length,music.sr);ab.copyToChannel(music.L,0);ab.copyToChannel(music.R,1);
    src=ac.createBufferSource();src.buffer=ab;const dst=ac.createMediaStreamDestination();src.connect(dst);stream.addTrack(dst.stream.getAudioTracks()[0]);}catch(e){ac=null;src=null;}}
  const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:8e6}),parts=[];
  rec.ondataavailable=e=>e.data.size&&parts.push(e.data);const done=new Promise(r=>rec.onstop=r);rec.start();if(src)src.start();const t0=performance.now();
  await new Promise(res=>{const tick=()=>{const t=(performance.now()-t0)/1000;draw(Math.min(t,dur));onp&&onp(t/dur);if(t<dur)requestAnimationFrame(tick);else res();};requestAnimationFrame(tick);});
  rec.stop();await done;if(ac)try{ac.close();}catch(e){}const b=new Blob(parts,{type:mime.split(';')[0]});b.withMusic=!!src;return b;}

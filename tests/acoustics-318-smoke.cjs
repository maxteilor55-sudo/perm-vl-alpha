const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();
  await p.waitForFunction(()=>garageScene4?.ready&&garageCanvas4&&!garageCanvas4.hidden);
  await p.waitForFunction(()=>ac?.state==='running'&&garageCrewLines318.every(l=>recordedBuffers4[l.key]));
  const out=await p.evaluate(async()=>{
    function rms(data,sr,start,end){
     const x=data.subarray(Math.floor(sr*start),Math.floor(sr*end));return Math.sqrt(x.reduce((n,v)=>n+v*v,0)/x.length)
    }
    const sr=24000;
    async function render(type){
      const ctx=new OfflineAudioContext(2,sr*6,sr),input=ctx.createGain(),out=ctx.createGain(),shot=ctx.createBufferSource();
      out.connect(ctx.destination);
      const old={hall:[1.55,.19,2.7],platform:[.92,.135,3.8],halt:[.54,.085,5.6]};
      if(type==='shed'){connectGarageRoom317(ctx,input,out,{variant:2})}
      else{
       const spec=stationIR316(ctx,type),conv=ctx.createConvolver(),wet=ctx.createGain();
       conv.normalize=false;conv.buffer=spec.buf;wet.gain.value=spec.wet;input.connect(conv);conv.connect(wet);wet.connect(out);
      }
      const buf=ctx.createBuffer(1,Math.floor(sr*.22),sr);
      const x=buf.getChannelData(0);for(let i=0;i<x.length;i++){const t=i/sr;x[i]=Math.sin(t*380*6.28)*.2*Math.min(1,t/.01)*Math.min(1,(.22-t)/.03)}
      shot.buffer=buf;shot.connect(input);shot.start();
      const rendered=await ctx.startRendering(),f=rendered.getChannelData(0);
      return {first:f.findIndex(v=>Math.abs(v)>1e-4)/sr,early:rms(f,sr,.08,.56),tail:rms(f,sr,1.3,1.8),late:rms(f,sr,2.0,2.55),peak:f.reduce((a,v)=>Math.max(a,Math.abs(v)),0),oldLength:old[type]?.[0]};
    }
    const rooms={};for(const type of ['hall','platform','halt','shed'])rooms[type]=await render(type);
    const lines=garageCrewLines318.map(line=>{
      const shot={start:5,line},[d,a]=line.roles;
      return garageActorVoice318(0,shot,5+(d[0]+d[1])/2)&&!garageActorVoice318(1,shot,5+(d[0]+d[1])/2)&&!garageActorVoice318(0,shot,5+(d[1]+a[0])/2)&&!garageActorVoice318(1,shot,5+(d[1]+a[0])/2)&&garageActorVoice318(1,shot,5+(a[0]+a[1])/2)&&recordedBuffers4[line.key].duration>=a[1];
    });
    const slider=audioVolume155('station'),before=audioVolumeBus155('station').gain.value;
    setAudioVolume155('station',0);const muted=!voiceChannelEnabled302('stationPA');setAudioVolume155('station',slider*100);
    return {rooms,lines,muted,before};
  });
  assert.equal(out.lines.length,6);assert(out.lines.every(Boolean),JSON.stringify(out.lines));
  assert(out.muted&&out.before>0);
  for(const [style,r] of Object.entries(out.rooms)){
    assert(r.first>=.02&&r.first<.11&&r.early>.013&&r.peak<.5,JSON.stringify({style,r}));
    assert(r.tail>.000045,JSON.stringify({style,r}));
  }
  assert(out.rooms.hall.late>out.rooms.platform.late&&out.rooms.hall.late>.00001&&out.rooms.shed.late>.00001,JSON.stringify(out.rooms));
  assert.deepEqual(errors,[]);
  console.log('PASS six timed depot conversations, browser audio unlock via normal entry, wet station/garage reflection strength with clean peaks',JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

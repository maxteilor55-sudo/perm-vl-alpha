const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.joint&&recordedBuffers4.vlHorn&&recordedBuffers4.roll&&recordedBuffers4.brake);
 const data=await p.evaluate(async()=>{
  const shape={};
  for(const [loco,diesel] of [['ВЛ10',false],['2ЭС10',false],['2ТЭ116',true]]){
   const ctx=new OfflineAudioContext(1,8*48000,48000),g=createTractionAudio047(ctx,ctx.destination);
   for(let i=0;i<200;i++){
    const t=i*.04,live=t<6.9,speed=Math.max(0,Math.min(83,(t-1)*15)),notch=Math.min(8,Math.floor(t*2)),air=t>5&&t<5.4?55:0;
    updateTractionAudio047(g,t,live,diesel,speed,notch,air,air?0:notch*76,620,loco);
   }
   const x=(await ctx.startRendering()).getChannelData(0),win=(a,b)=>{
    const from=Math.round(a*48000),to=Math.round(b*48000);let sum=0;
    for(let i=from;i<to;i++)sum+=x[i]*x[i];return Math.sqrt(sum/(to-from));
   };
   let jump=0,peak=0;for(let i=1;i<x.length;i++){jump=Math.max(jump,Math.abs(x[i]-x[i-1]));peak=Math.max(peak,Math.abs(x[i]))}
   const minimum=Math.min(...Array.from({length:34},(_,i)=>win((15+i)/10,(16+i)/10)));
   const a=tractionTargets047(21,8,0,510,620,diesel,loco);
   if(a.whine[0]!==a.rotor[0]*3||a.dieselUpper[0]!==3*a.diesel[0])throw Error('beats reintroduced');
   shape[loco]={jump,peak,minimum,silent:win(7.7,7.99),rotor:a.rotor[0],diesel:a.dieselMode};
  }
  const clips={};
  for(const key of ['vl10','vl11']){
   const raw=await ac.decodeAudioData(await (await fetch('./assets/audio/'+key+'-pass-bed.mp3')).arrayBuffer());
   const clean=seamlessTractionBed156(ac,raw),x=raw.getChannelData(0),y=clean.getChannelData(0),k=raw.length-clean.length;
   if(y[0]!==x[k]||y.at(-1)!==x[k-1])throw Error('seam not continuous through exact consecutive source samples');
   clips[key]={seconds:clean.duration,rawWrap:Math.abs(x[0]-x.at(-1)),cleanWrap:Math.abs(y[0]-y.at(-1))};
  }
  S.mode='running';S.audio=true;S.loco='ВЛ10';S.speed=26;S.throttle=4;S.air=0;S.tractionForce=290;
  for(let i=0;i<80&&!vlRecordedBeds049.get('vl10')?.buffer;i++){
    recordedVlTraction049(true,S.loco,S.speed,S.tractionForce,specs[S.loco].force);
    await new Promise(r=>setTimeout(r,25))
  }
  recordedVlTraction049(true,S.loco,S.speed,S.tractionForce,specs[S.loco].force);
  const lowpass=vlPlayingBed049?.filter.type;
  return {shape,clips,lowpass,wheelFiles:['joint','roll','vlHorn','brake'].map(k=>!!recordedBuffers4[k])};
 });
 for(const q of Object.values(data.shape))assert.ok(q.jump<.022&&q.peak<.24&&q.minimum>.006&&q.silent<.00002,JSON.stringify(q));
 for(const v of Object.values(data.clips))assert.ok(v.cleanWrap<v.rawWrap*.5);
 assert.notEqual(data.shape['ВЛ10'].rotor,data.shape['2ЭС10'].rotor);
 assert.equal(data.shape['2ТЭ116'].diesel,true);assert.equal(data.lowpass,'lowpass');assert.ok(data.wheelFiles.every(Boolean));
 assert.deepEqual(errors,[]);console.log('PASS mobile web audio test, PCM ramp, coupled harmonics, clean recorded wraps, lowpass bed and original bank',data);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{executablePath:process.env.CHROMIUM_PATH,args:['--enable-unsafe-swiftshader','--no-sandbox']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[],network=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',req=>network.push(req.url()));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!!recordedShots4.stationPA&&stationRooms316.has('hall'),null,{timeout:35000});
  assert.ok(network.some(r=>r.endsWith('assets/audio/stations/perm-ii.mp3')));
  const out=await p.evaluate(async()=>{
    function rms(f,sr,a,b){let sum=0;for(let i=Math.floor(a*sr);i<Math.floor(b*sr);i++)sum+=f[i]**2;return Math.sqrt(sum/Math.floor((b-a)*sr))}
    const sr=24000;
    async function testRoom(style){
      const ctx=new OfflineAudioContext(1,sr*1.1,sr),input=ctx.createGain(),shot=ctx.createBufferSource(),room=connectStationRoom319(ctx,style,ctx.destination);
      room.returnGain.gain.value=room.wet;input.connect(room.send);
      const buf=ctx.createBuffer(1,Math.floor(sr*.10),sr),a=buf.getChannelData(0);
      for(let i=0;i<a.length;i++){const t=i/sr;a[i]=.25*Math.sin(t*380*2*Math.PI)*Math.min(1,t/.01,(.1-t)/.03)}
      shot.buffer=buf;shot.connect(input);shot.start();
      const f=(await ctx.startRendering()).getChannelData(0);
      return {first:f.findIndex(v=>Math.abs(v)>1e-4)/sr,early:rms(f,sr,.085,.31),tail:rms(f,sr,.48,.79),after:rms(f,sr,.85,1.05),length:room.length,taps:room.taps.length,peak:f.reduce((a,v)=>Math.max(a,Math.abs(v)),0)};
    }
    const rooms={};for(const style of ['hall','platform','halt'])rooms[style]=await testRoom(style);
    const female=await loadStationPA032('pa-platform-6');
    async function renderVoice(old){
      const ctx=new OfflineAudioContext(1,Math.ceil(sr*(female.duration+1)),sr),
        shot=ctx.createBufferSource(),input=ctx.createGain(),hp=ctx.createBiquadFilter(),clarity=ctx.createBiquadFilter(),stationBus=ctx.createGain();
      shot.buffer=female;input.gain.value=stationPAVolume032(0);stationBus.gain.value=audioTrim316.station;
      hp.type='highpass';hp.frequency.value=125;hp.Q.value=.45;
      clarity.type='peaking';clarity.frequency.value=2150;clarity.Q.value=.83;clarity.gain.value=old?1.45:1;
      shot.connect(input);input.connect(hp);hp.connect(clarity);stationBus.connect(ctx.destination);
      if(old){
        const spec=reflectiveIR318(ctx,{length:3.64,wet:.90,decay:1.55,scatter:.040,low:2550,delays:[.056,.113,.184,.302,.459,.698],taps:[.71,.59,.47,.38,.26,.15]}),
          conv=ctx.createConvolver(),wet=ctx.createGain(),low=ctx.createBiquadFilter();
        conv.normalize=false;conv.buffer=spec.buf;low.type='lowpass';low.frequency.value=spec.low;low.Q.value=.31;
        wet.gain.value=spec.wet;clarity.connect(stationBus);clarity.connect(conv);conv.connect(low);low.connect(wet);wet.connect(stationBus);
      }else{
        const room=connectStationRoom319(ctx,'hall',stationBus),voice=connectStationVoice319(ctx,clarity,stationBus);
        room.returnGain.gain.setTargetAtTime(room.wet,0,.035);voice.connect(room.send);
      }
      shot.start();const f=(await ctx.startRendering()).getChannelData(0);
      return {peak:f.reduce((a,v)=>Math.max(a,Math.abs(v)),0),rms:rms(f,sr,.08,female.duration)};
    }
    const femaleBefore=await renderVoice(true),femaleAfter=await renderVoice(false);
    const station=stationRooms316.get('hall');
    const convolver=ac.createConvolver.bind(ac);let created=0;
    ac.createConvolver=()=>{created++;return convolver()};
    const existingRoom=stationRoom316(24)===station;
    const newRoom=stationRoom316(5);
    stopRecordedShot4('stationPA');stopRecordedShot4('radio034');
    const started=playRecorded4('stationPA',stationPAVolume032(0),1,female,null,24);
    const q=recordedShots4.stationPA;
    const current=!!q&&q.source.buffer===female;
    ac.createConvolver=convolver;
    return {rooms,existingRoom,created,current,started,platformTaps:newRoom.taps.length,female:female.duration,femaleBefore,femaleAfter};
  });
  assert.equal(out.created,0);assert(out.started&&out.current&&out.existingRoom&&out.female>3);
  assert.equal(out.platformTaps,5);
  assert(out.femaleAfter.peak<out.femaleBefore.peak*.66&&out.femaleAfter.peak<.95&&out.femaleAfter.rms>.15,JSON.stringify(out));
  for(const [style,r] of Object.entries(out.rooms)){
    assert(r.first>=.025&&r.first<.078&&r.early>.003&&r.peak<.13&&r.after<1e-6,JSON.stringify({style,r}));
    assert(r.taps<=6);
  }
  assert(out.rooms.hall.tail>out.rooms.platform.tail&&out.rooms.hall.tail>.002&&out.rooms.halt.tail<1e-6,JSON.stringify(out.rooms));
  assert.deepEqual(errors,[]);
  console.log('PASS mobile entry with original route PA, real female announcement decoded/played, no station convolution, distinct rooms, bounded peak/tail:',JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

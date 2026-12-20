const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.roll&&recordedBuffers4.brake&&recordedBuffers4.joint);
  const out=await p.evaluate(async()=>{
    loop=()=>{};
    const contexts=['traction','wheel','horn','environment','station','onboard','dispatch'];
    const measure=arr=>{const x=arr.subarray(24000,72000);let peak=0,sum=0;for(const v of x){peak=Math.max(peak,Math.abs(v));sum+=v*v}return {peak,rms:Math.sqrt(sum/x.length)}};
    async function render(amp,trim,current=true){
      const ctx=new OfflineAudioContext(1,96000,48000), input=ctx.createGain(),o=ctx.createOscillator(),level=ctx.createGain();
      level.gain.value=amp*trim;input.gain.value=current?.73:.65;o.connect(level);level.connect(input);
      if(current)audioMaster316(ctx,input);else input.connect(ctx.destination);
      o.start(); return measure((await ctx.startRendering()).getChannelData(0));
    }
    const gains={};
    for(const k of contexts){const old=await render(.07,1,false),current=await render(.07,audioTrim316[k]);gains[k]=20*Math.log10(current.rms/old.rms)}
    const peaks=await render(3,1),rooms={};
    for(const id of [0,5,4]){const style=stationRoomProfile316(id),spec=stationIR316(ac,style);
     const ir=spec.buf.getChannelData(0);rooms[style]={length:spec.length,wet:spec.wet,earlyNonZero:ir.findIndex(v=>Math.abs(v)>.2)/ac.sampleRate,late:Math.max(...Array.from(ir.subarray(Math.floor(ac.sampleRate*.28),Math.floor(ac.sampleRate*.38))).map(Math.abs))};}
    const radio={volume:0,muted:false};cabBroadcast.player=radio;cabBroadcast.volume=43;cabBroadcast.muted=false;stopRecordedShot4('radio034');stopRecordedShot4('stationPA');
    cabBroadcastPriority();const before=[radio.volume,radio.muted];
    const v=await loadStationPA032('pa-platform-6');
    const start=playRecorded4('stationPA',stationPAVolume032(.18),1,v,null,24);
    cabBroadcastPriority();const during=[radio.volume,radio.muted];
    stopRecordedShot4('stationPA');cabBroadcastPriority();const after=[radio.volume,radio.muted];cabBroadcast.player=null;
    const set=setAudioVolume155('dispatch',0),muted=!voiceChannelEnabled302('radio034');setAudioVolume155('dispatch',100);
    const variations={};
    for(const name of ['ВЛ10','ВЛ11','ВЛ8','ВЛ23','2ЭС6','2ЭС10','2ТЭ10В','2ТЭ116','ЭД4М']){
     const force=specs[name]?.force||440,diesel=isDiesel4(name),initial=tractionTargets047(0,0,0,0,force,diesel,name),active=tractionTargets047(42,8,0,force,force,diesel,name);
     variations[name]=[initial.hz,active.hz,motorFieldKey316(name,active.profile),active.profile];
    }
    const decodedVoices=await Promise.all(['pa-platform-6','pa-platform-7','radio-botarrive-3','radio-botarrive-4','radio-botdepart-3','radio-botdepart-4','radio-red-dmitri-3','radio-hold-dmitri-4','radio-route-dmitri-4'].map(x=>loadStationPA032(x).then(b=>b?.duration||0)));
    return {gains,peaks,rooms,before,during,after,start,set,muted,variations,decodedVoices,fieldNames:Object.keys(motorFieldFiles316)};
  });
  assert.equal(out.start,true);assert.deepEqual(out.before,[.43,false]);assert.deepEqual(out.during,[.43,true]);assert.deepEqual(out.after,[.43,false]);
  assert.ok(out.set&&out.muted);for(const [k,g] of Object.entries(out.gains))assert.ok(g>(k==='horn'?3.4:7),JSON.stringify(out.gains));
  assert.ok(out.peaks.peak<.94&&out.peaks.peak>.65,JSON.stringify(out.peaks));
  assert.ok(out.rooms.hall.length>out.rooms.platform.length&&out.rooms.hall.earlyNonZero>.02&&out.rooms.hall.late>0,JSON.stringify(out.rooms));
  assert.ok(out.decodedVoices.every(x=>x>2));assert.equal(new Set(Object.values(out.variations).map(x=>x[1])).size,9);
  assert.deepEqual(errors,[]);console.log('PASS production entry, calibrated mix, peak protection, station room, intact radio ducking/settings, voices, nine stock profiles:',JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

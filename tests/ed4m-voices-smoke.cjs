const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const mode=process.argv[2]||'fixed',port={old:8601,baseline:8602,fixed:8603}[mode];
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[],network=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',req=>network.push(req.url()));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:'+port+'/',{waitUntil:'domcontentloaded'});
  const identity=await p.evaluate(()=>[PERM_VL_ALPHA_BUILD,typeof playerLocalVoiceEvent302==='function']);
  assert.deepEqual(identity,{old:['beta-2.0.8',false],baseline:['beta-3.0.1',false],fixed:['beta-3.0.2',true]}[mode]);
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>ac?.state==='running'&&!prepShift144&&S.mode==='running'&&localPax044(S.job),null,{timeout:35000});
  const origin=await p.evaluate(async()=>{
   window.voiceLog302=[];const played=playRecorded4,boarded=playOnboardClip067;
   playRecorded4=(key,...args)=>{const r=played(key,...args);if(r&&(key==='stationPA'||key==='radio034'))voiceLog302.push({key,position:S.pos,at:ac.currentTime});return r};
   playOnboardClip067=(clip,...args)=>{const r=boarded(clip,...args);if(r)voiceLog302.push({key:'onboard',clip:clip.start,position:S.pos,at:ac.currentTime});return r};
   loop=()=>{};S.paused=false;S.music=false;S.ambientSound=true;S.audio=true;
   const wait=async(f,seconds=4.5)=>{const until=performance.now()+seconds*1000;while(performance.now()<until){if(f())return true;await new Promise(r=>setTimeout(r,40))}return !!f()};
   const initial=recordedShots4.stationPA?'already playing':'wait';await wait(()=>{stationPAUpdate032(true);return recordedShots4.stationPA||speech034.lastStation===S.job.from},4);
   const pa=!!recordedShots4.stationPA||speech034.lastStation===S.job.from;stopRecordedShot4('stationPA');
   return {engine:playerMotorLoco157(),first:stops[nextPassengerStop038().id].name,pa,initial,flags:[S.audio,S.ambientSound],mix:[audioVolume155('onboard'),audioVolume155('station'),audioVolume155('dispatch')],
    paDebug:{last:speech034.lastStation,next:speech034.paNext,now:ac.currentTime,onboard:!!recordedShots4.onboard067,recorded:!!recordedShots4.stationPA,modal:modalKind,frozen:isFrozen(),near:nearestPA034()?.name,pos:S.pos,busy:speech034.busy,door:onboard067.door}};
  });
  assert.equal(origin.engine,'ЭД4М');console.error('origin',JSON.stringify(origin));assert.deepEqual(origin.flags,[true,true]);
  const stop=await p.evaluate(async()=>{
   const first=nextPassengerStop038().id,j=S.job;S.auto=true;const original=S.pos;
   // Drive the real physics and the actual timetable until doors open.
   for(let i=0;i<13000&&!(S.passengerAlight>0&&S.passengerStopId===first);i++)update(.05);
   const e=localPlayerEvents044().find(e=>e.kind==='arrival'&&e.stationId===first);
   if(!e)throw Error('missing genuine first arrival '+JSON.stringify([S.pos,S.speed,S.mode,nextSignal4()]));
   speech034.radioNext=ac.currentTime+30;stopRecordedShot4('radio034');
   const until=performance.now()+5200,start=voiceLog302.length;
   while(performance.now()<until){
    stationPAUpdate032(true);onboardUpdate067(true);
    if(voiceLog302.slice(start).some(x=>x.key==='stationPA')&&voiceLog302.slice(start).some(x=>x.key==='onboard'))break;
    await new Promise(r=>setTimeout(r,45));
   }
   const newLog=voiceLog302.slice(start),c=$('railRadio034');
   return {event:e.kind,station:stops[first].name,id:first,op:stops[first].op,origin:original,position:S.pos,still:S.speed,
    pa:newLog.some(x=>x.key==='stationPA'),clip:newLog.some(x=>x.key==='onboard'),caption:c.textContent,log:newLog};
  });
  assert.equal(stop.event,'arrival');assert(stop.op&&stop.still<.15,JSON.stringify(stop));
  assert.equal(stop.clip,true,'onboard ED4M door recording should still be audible');
  if(mode==='fixed'){
   assert.equal(stop.pa,true,JSON.stringify(stop));
   assert.match(stop.caption,/1436 км.*Прибыл/);
   assert(network.some(x=>x.endsWith('/pa-commuter-3.mp3')));
  }else assert.equal(stop.pa,false,JSON.stringify(stop));
  const controls=await p.evaluate(()=>{
   stopRecordedShot4('stationPA');stopRecordedShot4('radio034');stopRecordedShot4('onboard067');
   setAudioVolume155('station',0);setAudioVolume155('onboard',0);setAudioVolume155('dispatch',0);
   stationPAUpdate032(true);onboardUpdate067(true);
   const audioFrozen=[!!recordedShots4.stationPA,!!recordedShots4.radio034,!!recordedShots4.onboard067],
    gates=typeof voiceChannelEnabled302!=='function'?null:[queueSpeech034('stationPA','pa-commuter-3',()=>true,()=>.46),queueSpeech034('radio034','radio-route-1',()=>true,()=>.46),announcePassengerDoors067('open')];
   setAudioVolume155('station',100);setAudioVolume155('onboard',100);setAudioVolume155('dispatch',100);
   return {audioFrozen,gates};
  });
  assert.deepEqual(controls.audioFrozen,[false,false,false]);
  if(mode==='fixed')assert.deepEqual(controls.gates,[false,false,false]);
  const radio=mode!=='fixed'?null:await p.evaluate(async()=>{
   S.auto=true;botSignalAudio101.radioAt=Infinity;
   const firstFull=stops.find(st=>st.name==='Бахаревка');let departed=null;
   const advance=()=>{
    const a=S.job?.boarding061;if(a?.manualHold067&&!Number.isFinite(a.closeDoorAt067))unload();
    update(.06);
   };
   const wait=async(f,ms=6700)=>{const end=performance.now()+ms;while(performance.now()<end){if(f())return true;stationPAUpdate032(true);await new Promise(r=>setTimeout(r,55))}return f()};
   for(let i=0;i<18000&&!departed&&S.job;i++){
    advance();departed=localPlayerEvents044().find(e=>e.kind==='departure'&&e.stationId===firstFull.id);
   }
   if(!departed||!playerLocalVoiceEvent302('departure'))throw Error('missing real full-station departure '+JSON.stringify([S.pos,S.speed,S.mode,nextSignal4()]));
   speech034.radioNext=0;speech034.localDepartAt302=0;speech034.paNext=ac.currentTime+30;stopRecordedShot4('stationPA');stopRecordedShot4('radio034');
   const signal=nextSignal4(),red=signal.aspect==='red'&&signal.distance<285&&signal.distance>5;
   let dispatcher=null;
   if(red){
    const c=$('railRadio034');
    if(!await wait(()=>c.dataset.radioRole==='dispatcher'&&!!recordedShots4.radio034))throw Error('genuine red did not produce dispatcher speech');
    dispatcher={role:c.dataset.radioRole,caption:c.textContent,signal:signal.aspect};
    // Keep letting the train and traffic move through the real signal logic.
    // Wait for either a clearance during this departure or a subsequent full
    // station departure; do not mock away the actual red signal.
    stopRecordedShot4('radio034');
    const eligible=()=>{
     const e=playerLocalVoiceEvent302('departure'),x=nextSignal4();
     const restrictive=x.aspect==='red'&&x.distance<285&&x.distance>5;
     const assignment=x.kind==='entry'&&x.aspect==='green'&&x.distance<370&&dispatcher12.stationId===x.stationId;
     return e&&!restrictive&&!assignment?e:null;
    };
    departed=null;
    for(let i=0;i<35000&&!departed&&S.job;i++){advance();departed=eligible();}
    if(!departed)throw Error('no real cleared departure found '+JSON.stringify([S.pos,S.speed,S.mode,nextSignal4()]));
   }
   speech034.radioNext=0;speech034.localDepartAt302=0;speech034.paNext=ac.currentTime+30;
   stopRecordedShot4('stationPA');stopRecordedShot4('radio034');
   const key='actual-local:'+departed.serial;
   const played=await wait(()=>speech034.heard.has(key));
   const c=$('railRadio034'),role=c.dataset.radioRole,caption=c.textContent,next=nextSignal4();
   const afterCount=voiceLog302.filter(x=>x.key==='radio034').length;
   stopRecordedShot4('radio034');speech034.radioNext=0;speech034.localDepartAt302=0;
   stationPAUpdate032(true);await new Promise(r=>setTimeout(r,170));
   return {played,role,caption,station:stops[departed.stationId].name,departed:departed.kind,peerSignal:next.aspect,dispatcher,didNotRepeat:afterCount===voiceLog302.filter(x=>x.key==='radio034').length};
  });
  if(radio){
   assert(radio.played&&radio.didNotRepeat&&radio.role==='driver',JSON.stringify(radio));
   assert.match(radio.caption,/Состав отправился/);
  }
  assert.deepEqual(errors,[]);
  console.log(mode,JSON.stringify({origin,stop,controls,radio,network:network.filter(x=>/stations\/.*\.mp3$|onboard\/.+\.mp3$/.test(x))}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

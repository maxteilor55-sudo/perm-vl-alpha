const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8502/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();const regular=process.argv.includes('--regular');await p.locator('#cargoSelect').selectOption(regular?String(await p.evaluate(()=>passengerCargoId033)):'local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&(typeof prepShift144==='undefined'||!prepShift144),undefined,{timeout:35000});
 const data=await p.evaluate(async regular=>{
  S.mode='running';S.audio=false;S.music=false;S.ambientSound=true;S.paused=false;
  stopRecordedShot4('stationPA');stopRecordedShot4('radio034');speech034.busy=false;speech034.epoch++;speech034.paNext=ac.currentTime+200;
  traffic4.bots=[];speech034.job=S.job;
  const j=S.job,st=stops[nextPassengerStop038().id],goal=localGoal044(st);S.speed=0;S.throttle=0;S.reverse=1;
  let aligned=false;for(let i=-16;i<=16;i++){S.pos=goal+i*.004;if(passengerHere036()?.id===st.id){aligned=true;break}}
  if(!aligned)throw Error('No actual platform door alignment on fixture: '+st.name);
  unload();if(S.passengerStopId!==st.id||!j.boarding061)throw Error('Boarding did not start');
  S.passengerAlight=paxDwell038(j,st.id);advancePaxVisit061(j,S.passengerAlight);unload();
  for(let i=0;i<30&&S.passengerAlight>0;i++)update(.05);
  const pos=S.pos;localDepartureTick044();if(playerDepartureCandidate154())throw Error('Premier while standing');
  S.reverse=-1;S.speed=3;S.pos=pos-.015*j.dir;localDepartureTick044();if(playerDepartureCandidate154())throw Error('Wrong-way departure announcement');
  S.reverse=1;S.pos=pos+.018*j.dir;localDepartureTick044();
  const evt=playerDepartureCandidate154();if(evt?.stationId!==st.id||j.localDeparture044||j.playerDeparture154)throw Error('No proper departure event');
  const buf=await loadStationPA032(regular?'pa-passenger-depart-154':'pa-depart-2');if(!buf||buf.duration<3)throw Error('Original PA failed decode');
  stationPAUpdate032(true);for(let i=0;i<6;i++)await Promise.resolve();
  const caption=$('railRadio034').textContent;
  if(recordedShots4.stationPA?.source.buffer!==buf||!caption.includes('поезд № '+evt.serviceNo)||!caption.includes(st.name))throw Error('Departure did not use original source and caption: '+caption);
  if(radioGateNodes154.length||playerDepartureCandidate154())throw Error('Squelch on PA or event not deduplicated');
  stopRecordedShot4('stationPA');S.paused=true;S.ambientSound=false;S.audio=true;
  const rb=await loadStationPA032('radio-route-1');
  if(!playRecorded4('radio034',.46,1,rb)||radioGateNodes154.length!==2)throw Error('No squelch');
  const gates=radioGateNodes154.slice(),delta=gates[1].when-gates[0].when;
  if(Math.abs(delta-(rb.duration+.075))>.001||gates.some(a=>a.gain.gain.value>.16))throw Error('Bad squelch sequencing');
  stopRecordedShot4('radio034');if(radioGateNodes154.length)throw Error('Radio mute leaves gate noise');
  return {st:st.name,caption,clipSeconds:buf.duration,squelchMs:Math.round(radioGateBuffer154.duration*1000),delta};
 },regular);
 assert.ok(requests.some(r=>r.endsWith(regular?'pa-passenger-depart-154.mp3':'pa-depart-2.mp3')));assert.ok(!requests.some(r=>r.includes('/pa-female/')));
 assert.deepEqual(errors,[]);console.log('PASS actual platform stop/departure, original audio and radio squelch separation',data);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

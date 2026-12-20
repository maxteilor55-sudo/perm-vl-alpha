const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible()){await p.locator('#startStation4').selectOption('0');if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>ac?.state==='running'&&S.job&&!prepShift144);
  const result=await p.evaluate(async()=>{
    loop=()=>{};S.mode='running';S.paused=false;
    const st=stops[0],lane=stationOffsetsFor4(0)[2],row={id:501,serviceNo:'7312',serviceKey040:'live-test',serviceOrigin:24,count:8,
     cargo:passengerCargoId033,dir:-1,z:600,speed:14,serviceStart040:0,arriveStation:0,arriveLane:lane,to:0,servicePlan040:[{id:0,arrive:160}],serviceIndex040:0};
    function eligible(){speech034.paNext=ac.currentTime+60;speech034.terminalNext321=0;speech034.busy=false;for(const k of ['stationPA','radio034','onboard067'])stopRecordedShot4(k)}
    traffic4.bots=[row];
    eligible();const planned=terminalArrivalVoice321(st,ac.currentTime);
    row.z=220;const physical=stationBoardRows321(st)[0];terminalArrivalVoice321(st,ac.currentTime);await terminalVoiceLoad321;
    eligible();const played=terminalArrivalVoice321(st,ac.currentTime),text=$('railRadio034').textContent,duration=recordedShots4.stationPA?.source.buffer.duration;
    eligible();const resumed=restore(JSON.parse(localStorage.getItem('permvl-3d-v1')));continueFromMenu4();S.paused=false;
    traffic4.bots=[row];eligible();const saved=S.job?.terminalPa321?.includes(physical.key),replay=terminalArrivalVoice321(st,ac.currentTime);
    row.id=502;row.arriveLane=9999;eligible();const badTrack=terminalArrivalVoice321(st,ac.currentTime);
    row.arriveLane=lane;speech034.busy=true;const busy=terminalArrivalVoice321(st,ac.currentTime);
    return {planned,played,text,duration,resumed,saved,replay,badTrack,busy,physical};
  });
  assert.equal(result.planned,false);assert.equal(result.played,true);assert.match(result.text,/7312.*Кунгур.*путь 3/);
  assert(result.duration>2&&result.duration<13);assert.equal(result.resumed,true);assert.equal(result.saved,true);assert.equal(result.physical.track,3);assert.equal(result.physical.approach,true);assert.equal(result.replay,false);assert.equal(result.busy,false);assert.equal(result.badTrack,false);
  console.log('PASS terminal PA via mobile entry, archive retained for planned only, actual exact voiced ID/origin/track, persisted dedupe, rejected invalid track',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

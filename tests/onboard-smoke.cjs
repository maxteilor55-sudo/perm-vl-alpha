const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8510/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running');
 const data=await p.evaluate(async()=>{
  S.mode='running';S.audio=true;S.music=false;S.ambientSound=false;S.paused=false;
  const j=S.job,slot=nextPassengerStop038(j);
  speech034.job=j;speech034.radioNext=ac.currentTime+200;
  const q=onboardJob067();
  const wait=async f=>{for(let i=0;i<80;i++){if(f())return;await new Promise(r=>setTimeout(r,25))}throw Error('audio not ready')};
  const all=await Promise.all(Object.keys(onboardClipIndex067).map(loadOnboard067));
  if(all.length!==71||all.some(x=>!x||x.duration<1||x.duration>7))throw Error('broken index');
  const next=await loadOnboard067('next-'+String(slot.id).padStart(2,'0')),op=await loadOnboard067('door-open'),cl=await loadOnboard067('door-close');
  if(op.buffer!==cl.buffer||Math.abs(cl.start-op.start-op.duration-.18)>.001)throw Error('no gap between door lines');
  S.speed=18;q.nextAt=ac.currentTime-1;onboardUpdate067(true);
  await wait(()=>!!recordedShots4.onboard067);
  const a=recordedShots4.onboard067;
  if(a.clip.start!==next.start||!q.heard.has(slot.id))throw Error('not the actual next stop');
  S.speed=0;
  if(!announcePassengerDoors067('open')||announcePassengerDoors067('open'))throw Error('door dedup');
  onboardUpdate067(true);await wait(()=>recordedShots4.onboard067?.clip.start===op.start);
  if(!queueSpeech034('radio034','radio-route-1',()=>true,()=>.46))throw Error('could not queue priority radio');
  await wait(()=>!!recordedShots4.radio034);
  if(recordedShots4.onboard067)throw Error('onboard overlapped radio');
  announcePassengerDoors067('close');onboardUpdate067(true);
  if(recordedShots4.onboard067)throw Error('door warning overrides dispatch');
  stopRecordedShot4('radio034');onboardUpdate067(true);
  await wait(()=>recordedShots4.onboard067?.clip.start===cl.start);
  onboardUpdate067(false);if(recordedShots4.onboard067)throw Error('pause ignored');
  return {clips:all.length,nextStation:stops[slot.id].name,open:{at:op.start,len:op.duration},close:{at:cl.start,len:cl.duration}};
 });
 assert.deepEqual(errors,[]);const a=requests.filter(r=>r.includes('/assets/audio/onboard/'));assert.equal(a.length,4);assert.ok(a.every(r=>/(doors|west|east|central)\.mp3$/.test(r)));
 console.log('PASS mobile Android Telegram mock, 71 good whole-line clips in four files, actual scheduled next point, door dedup, radio priority and mute',data);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

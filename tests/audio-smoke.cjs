const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const lambda=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch(lambda?{executablePath:await lambda.executablePath(),args:[...lambda.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 for(const offline of [false,true]){
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
 if(offline)await p.route('**/assets/audio/*.mp3',r=>r.fulfill({status:404}));
 const errs=[];p.on('pageerror', e=>errs.push(e.message));
 const req=[];p.on('request',r=>{if(r.url().includes('/assets/audio/')&&!r.url().includes('/assets/audio/stations/'))req.push(r.url())});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8415/',{waitUntil:'domcontentloaded'});
 assert.equal(req.length,0,'assets lazy-load after a gesture');
 await p.locator('#menuNew').click({timeout:15000});
 await p.locator('#beginNewGame4').click();
 await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>ac?.state==='running',{timeout:15000});
 if(!offline)await p.waitForFunction(()=>Object.keys(recordedBuffers4).length===6,undefined,{timeout:15000});
 await p.waitForFunction(()=>S.mode==='running',undefined,{timeout:30000});
 const state=await p.evaluate((offline)=>{
  // Drive the real mixer deterministically so wheel, brake and ambient gates are exercised.
  S.audio=true;S.railSound=true;S.ambientSound=true;S.music=false;S.speed=26;S.auto=false;S.time=500;S.season=1;S.weatherMode='clear';S.brake=0;
  horn();const hornFirst=recordedShots4.horn?.source;horn();
  birdWait4=0;railClock=10;audioUpdate(.04,false);S.brake=30;audioUpdate(.04,false);
  const x={files:Object.keys(recordedBuffers4).sort(),authenticHorn:recordedShots4.horn?.source.buffer===recordedBuffers4.vlHorn,horn:!!hornFirst,sameHorn:hornFirst===recordedShots4.horn?.source,roll:!!rollingSource4,joint:!!recordedShots4.joint,birds:!!recordedShots4.birds,brake:!!recordedShots4.brake,brakeFallback:!!brakeNoise4};
  mainMenu4();
  x.stopped=['joint','birds','brake','horn'].every(k=>!recordedShots4[k]);
  return x;
 },offline);
 assert.equal(req.length,6,'fetch each sample once');
 assert.equal(state.files.length,offline?0:6);
 assert.equal(state.horn,!offline);if(!offline)assert.equal(state.authenticHorn,true);assert.equal(state.sameHorn,true);
 assert.equal(state.roll,!offline);assert.equal(state.joint,!offline);assert.equal(state.birds,!offline);
 assert.equal(state.brake,true);assert.equal(state.brakeFallback,offline);assert.equal(state.stopped,true);
 assert.deepEqual(errs,[]);
 console.log(offline?'HTTP 404 fallback':'official MP3 recordings',state);
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

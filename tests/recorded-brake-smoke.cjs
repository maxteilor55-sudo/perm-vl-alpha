const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await page.goto(process.env.PERM_URL||'http://127.0.0.1:8495/');
 await page.locator('#menuNew').tap();await page.locator('#beginNewGame4').tap();await page.locator('#acceptBtn').tap();
 await page.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.brakeFriction&&recordedBuffers4.brake&&recordedBuffers4.vlHorn&&recordedBuffers4.roll);
 const state=await page.evaluate(async()=>{
  S.mode='running';S.audio=true;S.paused=true;S.speed=8;S.air=30;updateBrakeSqueal047(true);
  if(brakeField107||brakeSqueal047?.running)throw Error('mild braking audible');
  S.air=80;updateBrakeSqueal047(true);
  const a=brakeField107;
  if(!a||a.source.buffer!==recordedBuffers4.brakeFriction||!a.source.loop||brakeSqueal047?.running)throw Error('wrong audio source');
  playBrake4(.5);
  if(recordedShots4.brake?.source.buffer!==recordedBuffers4.brake)throw Error('hiss not separate');
  S.air=55;updateBrakeSqueal047(true);
  if(brakeField107!==a)throw Error('hysteresis restarted');
  const duration=a.source.buffer.duration,ended=new Promise(resolve=>a.source.addEventListener('ended',resolve,{once:true})),start=ac.currentTime;
  const stop=a.source.stop.bind(a.source);let plannedStop; a.source.stop=t=>{plannedStop=t;return stop(t)};
  S.speed=0;updateBrakeSqueal047(true);
  if(brakeField107)throw Error('stationary contact persists');
  await Promise.race([ended,new Promise((_,reject)=>setTimeout(()=>reject(Error('field release hung')),8000))]);
  const elapsed=(plannedStop-start)*1000;
  if(elapsed<120||elapsed>650)throw Error('field fade outside safe timing: '+elapsed);
  S.speed=5;S.air=85;delete recordedBuffers4.brakeFriction;updateBrakeSqueal047(true);
  if(!brakeSqueal047?.running)throw Error('original fallback unavailable');
  updateBrakeSqueal047(false);
  if(brakeSqueal047.running)throw Error('paused fallback still audible');
  return {duration,fadeMs:elapsed,otherBank:['brake','vlHorn','roll'].every(k=>!!recordedBuffers4[k])};
 });
 assert.ok(state.duration>3.5&&state.duration<4);assert.ok(state.otherBank);assert.deepEqual(errors,[]);
 console.log('PASS mobile decode/playback, separate air recording, no mild/stationary onset, stable threshold, fade + fallback',state);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

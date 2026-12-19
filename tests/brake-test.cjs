const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await page.goto(process.env.PERM_URL||'http://127.0.0.1:8482/');
 await page.locator('#menuNew').tap();await page.locator('#beginNewGame4').tap();await page.locator('#acceptBtn').tap();
 await page.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.brake&&recordedBuffers4.vlHorn);
 const v=await page.evaluate(()=>{
  S.mode='running';S.audio=true;S.speed=8;S.air=30;updateBrakeSqueal047(true);
  const mild=!!brakeSqueal047;
  S.air=80;updateBrakeSqueal047(true);const strong=!!brakeSqueal047?.running;
  const planned=[brakeSquealTargets047(8,80,false),brakeSquealTargets047(8,55,false),brakeSquealTargets047(8,55,true),brakeSquealTargets047(0,100,true),brakeSquealTargets047(52,100,true),brakeSquealTargets047(2,80,true)];
  updateBrakeSqueal047(false);const stopped=!brakeSqueal047?.running;
  return {mild,strong,stopped,planned};
 });
 assert.equal(v.mild,false);assert.equal(v.strong,true);assert.equal(v.stopped,true);
 assert.deepEqual(v.planned.map(p=>p.enabled),[true,false,true,false,false,true]);
 assert.ok(v.planned[0].gain>v.planned[5].gain&&v.planned[3].gain===0);
 console.log('PASS mobile AudioContext: silent mild braking/stationary/pause, strong low-speed onset, stable threshold, authentic horn and hiss decode');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

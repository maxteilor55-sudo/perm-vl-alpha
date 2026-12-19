const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[],req=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().includes('/assets/audio/stations/'))req.push(r.url())});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8436/');
  assert.equal(req.length,0);
  await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>!!recordedShots4.stationPA&&speech034.station===0);
  assert.ok(req[0].endsWith('perm-ii.mp3'));
  await p.evaluate(()=>{S.audio=false;S.ambientSound=false;stationPAUpdate032(true);});
  assert.equal(await p.evaluate(()=>!!recordedShots4.stationPA),false);
  await p.evaluate(()=>{S.ambientSound=true;speech034.paNext=0;S.pos=stops[24].km-5.2;stationPAUpdate032(true)});
  // Other stations may legitimately be within 5 km; verify the target is not played outside its radius.
  assert.ok(!req.some(x=>x.endsWith('kungur.mp3')));
  await p.evaluate(()=>{S.pos=stops[24].km-4.9;stationPAUpdate032(false);speech034.paNext=0;stationPAUpdate032(true)});
  await p.waitForFunction(()=>!!recordedShots4.stationPA&&speech034.station===24);
  assert.ok(req.some(x=>x.endsWith('kungur.mp3')));
  await p.evaluate(()=>{S.ambientSound=false;stationPAUpdate032(true);S.ambientSound=true;S.pos=stops[24].km-4.85;speech034.paNext=0;stationPAUpdate032(true)});
  await p.waitForFunction(()=>!!recordedShots4.stationPA&&speech034.station===24);
  assert.ok(req.some(x=>/pa-platform-[1-5]\.mp3$/.test(x)));
  await p.evaluate(()=>{S.ambientSound=false;stationPAUpdate032(true);S.ambientSound=true;speech034.paNext=0;const old=traffic4.bots;traffic4.bots=[{...old[0],id:7771,done:false,cargo:passengerCargoId033,routeState:'passenger_stop',from:24,wait:18}];stationPAUpdate032(true);traffic4.bots=old;});
  await p.waitForFunction(()=>!!recordedShots4.stationPA&&speech034.seenStops.has('7771:24'));
  assert.ok(req.some(x=>/pa-commuter-[1-3]\.mp3$/.test(x)));assert.deepEqual(errors,[]);
  console.log('PASS mobile first-gesture audio, station radius, muting, recurrence, station commuter event');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

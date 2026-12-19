const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=process.env.PERM_URL||'http://127.0.0.1:8421/';
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[],req=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().includes('/assets/audio/stations/'))req.push(r.url())});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.goto(url);
 assert.equal(req.length,0);
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>!!recordedShots4.stationPA&&stationPASeen032.has(0));
 assert.ok(req[0].endsWith('perm-ii.mp3'));
 const nearGain=await p.evaluate(()=>stationPAVolume032(0));
 const farGain=await p.evaluate(()=>stationPAVolume032(4.9));assert.ok(farGain<nearGain);
 await p.evaluate(()=>{S.ambientSound=false;stationPAUpdate032(true);});
 assert.equal(await p.evaluate(()=>!!recordedShots4.stationPA),false);
 await p.evaluate(()=>{S.ambientSound=true;stationPANext032=0;S.pos=stops[24].km-5.2;stationPAUpdate032(true)});
 assert.equal(req.length,1);
 await p.evaluate(()=>{S.pos=stops[24].km-4.9;stationPAUpdate032(true)});
 await p.waitForFunction(()=>!!recordedShots4.stationPA&&stationPASeen032.has(24));
 assert.ok(req[1].endsWith('kungur.mp3'));
 await p.evaluate(()=>{S.pos=stops[24].km+5.25;stationPAUpdate032(true);});
 assert.equal(await p.evaluate(()=>!!recordedShots4.stationPA),false);
 await p.evaluate(()=>{stationPANext032=0;S.pos=stops[24].km-4.9;stationPAUpdate032(true);});
 assert.equal(req.length,2,'do not replay the same station');
 await p.evaluate(()=>{traffic4.bots=[{...traffic4.bots[0],id:7771,done:false,cargo:passengerCargoId033,routeState:'passenger_stop',to:24,wait:18}];stationPAUpdate032(true);traffic4.bots=[];});
 await p.waitForFunction(()=>!!recordedShots4.stationPA&&stationPAServiceSeen033.has('7771:24'));
 assert.ok(req[2].endsWith('commuter-arrived.mp3'));

 const figure=await p.evaluate(()=>{
  let boxes=0,cyls=0,onPlatform=true;
  const mesh={box(x,y,z,w,h,d){boxes++;if(Math.abs(x)+w/2>1.125||Math.abs(z)+d/2>125||y-h/2<.59)onPlatform=false},cylinder(x,y,z,r,h){cyls++;if(Math.abs(x)+r>1.125||Math.abs(z)+r>125||y-h/2<.59)onPlatform=false}};
  stationPlatformPeople032(mesh,0,1,2.25,250,.60,'low',true);
  const old=boxes;
  stationPlatformPeople032(mesh,17,1,2.25,250,.60,'low',true);
  const worker=sceneryWorkerSource4();
  new Function(worker);
  return {boxes,cyls,onPlatform,unchanged:old===boxes,worker:worker.includes('function stationPlatformPeople032(')};
 });
 assert.ok(figure.boxes>=14&&figure.cyls>=4&&figure.onPlatform&&figure.unchanged&&figure.worker);
 assert.deepEqual(errors,[]);
 console.log('PASS mobile first-gesture audio, entry/exit of 5km zone, ambient mute, one-shot, stable in-slab pedestrians, scenery worker parses',figure);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

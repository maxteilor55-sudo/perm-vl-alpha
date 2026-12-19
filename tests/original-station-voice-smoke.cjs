const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8532/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>!!recordedShots4.stationPA,undefined,{timeout:16000});
 assert.ok(requests.some(r=>r.endsWith('assets/audio/stations/perm-ii.mp3')));
 assert.ok(requests.every(r=>!r.includes('assets/audio/pa-female/')));assert.deepEqual(errors,[]);
 console.log('PASS original station recording only, procedural numbered voice did not request any bytes');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

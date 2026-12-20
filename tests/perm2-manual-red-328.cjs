const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 p.setDefaultTimeout(90000);p.setDefaultNavigationTimeout(90000);
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.addInitScript(seed=>{let i=seed>>>0;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}},+(process.env.PERM_SEED||247209304));
 await p.goto(process.env.PERM_URL,{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
 await p.locator('#startStation4').selectOption('0');await p.locator('#startSeason4').selectOption('3');
 await p.evaluate(()=>document.getElementById('startTime4').add(new Option('14:40','880')));await p.locator('#startTime4').selectOption('880');
 if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap();
 if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();
 await p.locator('#destSelect').selectOption('5');await p.locator('#cargoSelect').selectOption({label:'Щебень'});await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job&&!!GL,null,{timeout:85000});
 const waited=await p.evaluate(()=>{
  loop=()=>{};S.audio=false;S.music=false;S.auto=false;setControls(0,100);S.air=100;S.speed=0;S.paused=false;
  S.time=880;S.dayNumber=1;traffic4.commuterClockAnchor154={visual:S.visualTime,time:1440+880};
  for(let i=0;i<90*120;i++)update(1/120);
  const first=nextSignal4(),t0=S.visualTime;
  for(let i=0;i<150*120;i++){
   const green=nextSignal4();
   if(green.aspect==='green'&&green.z===first.z)return {first,green,at:S.visualTime-t0,km:S.pos,brake:S.brake,speed:S.speed,auto:S.auto};
   update(1/120);
  }
  throw Error('Stopped driver never got green: '+JSON.stringify(nextSignal4()));
 });
 assert.equal(waited.first.aspect,'red');assert.equal(waited.green.aspect,'green');
 assert.equal(waited.km,0);assert.equal(waited.brake,100);assert.equal(waited.speed,0);assert(!waited.auto);
 // Only after the unchanged signal goes green, use the actual on-screen controls.
 for(let i=0;i<5;i++)await p.locator('#brakeMinus').tap();
 for(let i=0;i<7;i++)await p.locator('#powerPlus').tap();
 const crossed=await p.evaluate(exit=>{
  if(S.auto||S.brake!==0||S.throttle!==7)throw Error('wrong manual controls');
  let unsafe=null,cross=null,reblocked=false;
  for(let i=0;i<130*120;i++){
   const z=playerFront4(),sig=nextSignal4();
   if(sig.z===exit&&sig.aspect==='red')reblocked=true;
   update(1/120);
   if(sig.aspect==='red'&&z<sig.z&&playerFront4()>=sig.z)unsafe=sig;
   if(z<exit&&playerFront4()>=exit){cross={km:S.pos,speed:S.speed,aspect:sig.aspect,signal:sig.z,auto:S.auto};break;}
   if(S.mode!=='running')break;
  }
  return {unsafe,cross,reblocked,mode:S.mode};
 },waited.green.z);
 assert.equal(crossed.mode,'running');assert.equal(crossed.unsafe,null);assert(!crossed.reblocked);assert(crossed.cross&&!crossed.cross.auto&&crossed.cross.aspect==='green');
 assert.deepEqual(errors,[]); console.log(JSON.stringify({waited,crossed,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

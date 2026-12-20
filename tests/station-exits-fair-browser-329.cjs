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

 const fs=require('fs'),path=require('path');
 const fixture=fs.readFileSync(path.join(__dirname,'station-exits-fair-329.cjs'),'utf8').split('const fixture=`')[1].split('`;')[0];
 const rows=await p.evaluate(f=>{loop=()=>{};S.paused=true;return eval(f);},fixture);
 assert.equal(rows.length,108);assert(rows.every(r=>r.activeGreen&&r.idleReleased));
 assert.deepEqual(errors,[]);console.log(JSON.stringify({scenarios:rows.length,entry:'mobile New Game → job → running',allGreen:true}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

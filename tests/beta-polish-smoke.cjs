const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8462/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuSettings').tap();await p.locator('#betaReport').tap();
 const report=await p.locator('#betaReportText').inputValue();assert.match(report,/Beta 1/);assert.match(report,/Пермь II/);assert.doesNotMatch(report,/5000|account|localStorage|money/i);
 await p.locator('#betaReportBack').tap();assert.equal(await p.locator('#closeSettings').isVisible(),true);await p.locator('#closeSettings').tap();
 await p.evaluate(()=>{
  restore({...S,job:{from:0,to:24,count:4,cargo:0,pay:3500},mode:'running',pos:6.25,speed:30,money:3210});closeModal();S.paused=false;
  crashGame14({id:58,serviceNo:58,count:4,cargo:0});
 });
 await p.locator('#crashMenu14').tap();
 assert.equal(await p.evaluate(()=>!S.job&&S.pos===stops[S.station].km&&S.speed===0&&S.money===3210&&S.throttle===0&&!collisionGameOver14),true);
 await p.locator('#menuContinue').tap();
 assert.equal(await p.evaluate(()=>modalKind==='depot'&&S.pos===stops[S.station].km),true);
 assert.deepEqual(errors,[]);console.log('PASS wording and local-only report, crash recovery to actual departure track, career not reset');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

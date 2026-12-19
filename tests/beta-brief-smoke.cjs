const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8461/',{waitUntil:'domcontentloaded'});
 await p.locator('#betaBriefHome').tap();
 assert.match(await p.locator('#modal h2').textContent(),/Ферма/);
 assert.equal(await p.locator('.beta-route-profile svg').isVisible(),true);
 assert.equal(await p.evaluate(()=>!S.job&&S.money===5000&&S.station===0),true);
 await p.locator('#betaBriefTake').tap();
 assert.equal(await p.evaluate(()=>stops[+document.getElementById('destSelect').value].name==='Ферма'),true);
 await p.evaluate(()=>{document.getElementById('countSelect').value='8';contractPreview()});
 await p.locator('#betaBriefDepot').tap();
 await p.locator('#betaBriefDepotBack').tap();
 assert.equal(await p.evaluate(()=>document.getElementById('countSelect').value),'8');
 await p.locator('#acceptBtn').tap();
 assert.equal(await p.evaluate(()=>stops[S.job.to].name==='Ферма'&&S.job.count===8),true);
 await p.evaluate(()=>{S.mode='running';S.pos=2.2;S.speed=26;save();mainMenu4()});
 await p.locator('#betaBriefHome').tap();await p.locator('#betaBriefRun').tap();
 assert.equal(await p.evaluate(()=>!!S.job&&S.pos>=2.2&&S.speed>25&&!S.paused&&!modalKind),true);
 assert.deepEqual(errors,[]);console.log('PASS Beta 1 mobile menu, duty brief and profile, contract option roundtrip, active resume');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

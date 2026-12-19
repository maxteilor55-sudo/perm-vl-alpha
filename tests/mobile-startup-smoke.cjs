const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:2}), errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  const client=await p.context().newCDPSession(p);
  await client.send('Emulation.setCPUThrottlingRate',{rate:5});
  const sdk="window.Telegram={WebApp:{platform:'android',onEvent(){},ready(){window.sdkReady=true}}}";
  await p.route('https://telegram.org/js/telegram-web-app.js*',async r=>{await new Promise(x=>setTimeout(x,1750));await r.fulfill({contentType:'text/javascript',body:sdk})});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8544/perm-vl-mobile-perf/site/',{waitUntil:'commit'});
  await p.locator('#menuNew').waitFor();
  const result=await p.evaluate(()=>{
   const calls={draw:0,worker:0,save:0}; const d=draw,w=startSceneryWorker4,s=save;
   draw=(...a)=>{calls.draw++;return d(...a)};startSceneryWorker4=(...a)=>{calls.worker++;return w(...a)};save=(...a)=>{calls.save++;return s(...a)};
   window.perf065=calls;const t=performance.now();document.getElementById('menuNew').click();
   return{clickMs:performance.now()-t,worker:!!sceneryWorker4,gl:!!GL,setup:modalKind==='newgame_setup',world:getComputedStyle(document.querySelector('.world')).display};
  });
  assert(result.clickMs<300&&result.setup&&!result.worker&&!result.gl&&result.world==='none',JSON.stringify(result));
  await p.waitForFunction(()=>window.sdkReady);
  await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').waitFor();
  const depot=await p.evaluate(()=>({mode:modalKind,draw:perf065.draw,worker:perf065.worker,gameReady:!!GL,safe:getComputedStyle(document.documentElement).getPropertyValue('--perm-tg-top')}));
  assert.equal(depot.mode,'depot');assert.equal(depot.draw,0);assert.equal(depot.worker,0);assert.equal(depot.gameReady,false);assert.equal(depot.safe,'78px');
  await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!!GL&&!!sceneryWorker4&&S.mode==='running',undefined,{timeout:60000});
  const running=await p.evaluate(()=>({rendered:!!GL,worker:!!sceneryWorker4,canvas:[c.width,c.height],j:S.job.cargo,errors:eaSelfTestErrors4}));
  assert(running.canvas[0]*running.canvas[1]<=270501);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({result,depot,running,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

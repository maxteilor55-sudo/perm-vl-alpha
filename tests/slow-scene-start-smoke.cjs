const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:873,height:393},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(()=>{
  const Worker0=window.Worker;
  window.Worker=class extends Worker0{
   postMessage(data,...args){if(data.packed){this.scene=true;this.started??=performance.now()}return super.postMessage(data,...args)}
   set onmessage(handler){super.onmessage=e=>{
    if(!this.scene||this.delayedOnce){handler(e);return}
    this.delayedOnce=true;
    const wait=Math.max(0,10400-(performance.now()-this.started));setTimeout(()=>handler(e),wait)
   }}
  };
 });
 await p.goto(process.env.PERM_URL);
 await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,null,{timeout:35000});
 await p.evaluate(()=>{window.timing201={};const f=finishPrepShift144;finishPrepShift144=function(a,why){if(a)Object.assign(timing201,{why,last:performance.now(),busy:sceneryBusy4,pending:!!sceneryPending4,fault:sceneryWorkerFailed4});return f(a,why)}});
 await p.locator('#menuNew').click();await p.locator('#garageMenu').click();await p.locator('#menuNew').click();await p.locator('#startStation4').selectOption('68');await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();await p.locator('#garageContract').click();await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#destSelect').selectOption('0');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>sceneryBusy4&&prepShift144);
 const result=await p.evaluate(async()=>{
  const early=await new Promise(r=>setTimeout(()=>r({preparing:!!prepShift144,full:!!sceneryActive4,dir:S.job.dir,fault:sceneryWorkerFailed4,busy:sceneryBusy4,timing:timing201}),9250));
  return early
 });
 assert(result.preparing&&result.dir===-1&&!result.fault,JSON.stringify(result));
 await p.waitForFunction(()=>!prepShift144&&S.mode==='running'&&!!sceneryActive4?.sections?.length,null,{timeout:34000});
 assert.equal(await p.evaluate(()=>timing201.why),'ready');assert.deepEqual(errors,[]);console.log('PASS slow reverse departure remains staged instead of exposing an incomplete first scene',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

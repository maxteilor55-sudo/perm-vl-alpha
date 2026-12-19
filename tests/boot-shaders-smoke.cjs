const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  async function open(noGL=false){
   const p=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
   p.on('pageerror',e=>errors.push(String(e)));
   await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",version:"10.0",initData:"query_id=test",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
   await p.addInitScript(noGL=>{
    if(noGL){const orig=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){return t.startsWith('webgl')?null:orig.call(this,t,...a)}}
    const counts={links:0,draws:[],workerStarts:0,stages:[],firstMenu:null};
    const proto=WebGLRenderingContext.prototype,link=proto.linkProgram,draw=proto.drawArrays;
    proto.linkProgram=function(...a){counts.links++;return link.call(this,...a)};
    proto.drawArrays=function(...a){if(!counts.firstMenu)counts.draws.push([a[2],Array.from(this.getParameter(this.VIEWPORT))]);return draw.call(this,...a)};
    const create=window.Worker;window.Worker=function(...a){counts.workerStarts++;return new create(...a)};
    // Record the actual painted boot stages and the first opening of the menu.
    new MutationObserver(()=>{
     const pane=document.getElementById('programBoot146'),meter=document.getElementById('programBootMeter146');
     if(pane&&!pane.hidden&&meter&&!counts.stages.includes(meter.value))counts.stages.push(meter.value);
     if(!counts.firstMenu&&document.getElementById('menuContinue'))counts.firstMenu={links:counts.links,draws:counts.draws.slice(),workers:counts.workerStarts};
    }).observe(document,{subtree:true,attributes:true,childList:true});
    window.bootCounts=counts;
   },noGL);
   await p.goto(process.env.PERM_URL||'http://127.0.0.1:8556/',{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').waitFor({state:'visible',timeout:15000});
   return {p,errors};
  }
  const {p,errors}=await open();
  const result=await p.evaluate(()=>({boot:bootCounts,hidden:$('programBoot146').hidden,filters:[GL.getError(),garageScene4.gl.getError()],depotAssets:modelCache3D.size,depotGeo:garageScene4.counts[0]}));
  assert.deepEqual(result.boot.stages,[0,1,2,3,4],JSON.stringify(result));assert(result.hidden);
  assert.deepEqual(result.boot.firstMenu,{links:3,draws:[[3,[0,0,2,2]],[3,[0,0,2,2]],[3,[0,0,2,2]]],workers:0});
  assert.deepEqual(result.filters,[0,0]);assert.equal(result.depotGeo,0);assert(result.depotAssets>=11);
  await p.waitForTimeout(100);
  assert.equal(await p.evaluate(()=>bootCounts.workerStarts),0);
  await p.evaluate(()=>{window.programRefs=[GL,program3D,livingSky334.program,garageScene4.program];});
  await p.locator('#menuSettings').tap();if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  async function newGame(p){
   await p.locator('#menuNew').tap();if(await p.locator('#confirmReset4').count())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  }
  await newGame(p);await p.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:15000});
  const run=await p.evaluate(()=>({links:bootCounts.links,reused:[GL,program3D,livingSky334.program,garageScene4.program].every((v,i)=>v===window.programRefs[i]),quality:S.quality,stream:sceneryActive4?.quality,workers:bootCounts.workerStarts}));
  assert.deepEqual(run,{links:3,reused:true,quality:'high',stream:'high',workers:1}); assert.deepEqual(errors,[]);
  const fallback=await open(true);
  assert.deepEqual((await fallback.p.evaluate(()=>bootCounts.firstMenu)),{links:0,draws:[],workers:0});
  await newGame(fallback.p);
  await fallback.p.waitForFunction(()=>!prepShift144&&!!S.job&&contextBroken&&!$('fallbackScene').hidden);
  assert.deepEqual(fallback.errors,[]);
  console.log('PASS mobile Telegram-shaped entry, exactly three real tiny warm draws before menu; no scene worker or depot geometry in menu; same three programs reused during High scene load; no-WebGL menu/run fallback.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

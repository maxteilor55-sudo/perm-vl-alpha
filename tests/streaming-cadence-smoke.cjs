const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 async function replay(url) {
  const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
  try {
   const page=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:2,isMobile:true,hasTouch:true});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
   await page.addInitScript(()=>{
    window.chunks=[];const Original=Worker;window.Worker=class extends Original{
     postMessage(data,...args){if(data?.packed)chunks.push(data.front);return super.postMessage(data,...args)}
    };
   });
   await page.goto(url);
   await page.locator('#menuSettings').tap();if(await page.locator('#settings151-image').count())await page.locator('#settings151-image').tap();await page.locator('#qualitySelect4').selectOption('high');await page.locator('#closeSettings').tap();
   await page.locator('#menuNew').tap();await page.locator('#beginNewGame4').tap();await page.locator('#acceptBtn').tap();
   await page.waitForFunction(()=>!prepShift144&&sceneryActive4?.quality==='high',null,{timeout:20000});
   const result=await page.evaluate(async()=>{
    loop=()=>{};S.paused=true;const start=chunks.length,dir=S.job.dir,raf=()=>new Promise(requestAnimationFrame);
    const visits=[];
    for(const z of [190,350,380,550,710,740,550,390,350]){
     S.pos=z/WORLD_PER_KM;S.visualTime+=.02;draw();
     const limit=performance.now()+8000;
     while((sceneryBusy4||sceneryPending4)&&performance.now()<limit){
      await raf();drainScenery4(z*dir,dir);
     }
     visits.push({z,cell:sceneryActive4.cell,quality:sceneryActive4.quality,visible:sceneryChunkClose4(sceneryActive4,z*dir,dir)});
    }
    const before=chunks.slice(start);
    S.quality='low';draw();const limit=performance.now()+8000;
    while((sceneryBusy4||sceneryPending4)&&performance.now()<limit){await raf();drainScenery4(playerFront4(),dir);}
    return {before,visits,low:sceneryActive4.quality,gl:GL.getError()};
   });
   assert.deepEqual(errors,[]);return result;
  }finally{await browser.close()}
  }
  const old=await replay(process.env.PERM_BEFORE_URL),updated=await replay(process.env.PERM_URL);
  console.log(JSON.stringify({old,updated}));
  assert(updated.visits.every(t=>t.visible&&t.quality==='high'));
  assert.equal(updated.gl,0);assert.equal(updated.low,'low');
  assert(updated.before.length<=Math.floor(old.before.length*.65),'avoid excessive worker jobs while reusing full render quality');
})().catch(err=>{console.error(err);process.exit(1)});

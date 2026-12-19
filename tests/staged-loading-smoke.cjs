const {chromium}=require('playwright'), strict=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  async function fresh(noGL=false){
   const page=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:1,isMobile:true,hasTouch:true});
   const errors=[];
   page.on('pageerror',e=>errors.push(String(e)));
   await page.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
   await page.addInitScript(noGL=>{
    if(noGL){const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,...a){if(t.startsWith('webgl'))return null;return g.call(this,t,...a)}}
    requestAnimationFrame(function tick(){
     if(window.LoadTest)window.LoadTest();
     requestAnimationFrame(tick);
    });
   },noGL);
   await page.goto(process.env.PERM_URL||'http://127.0.0.1:8518/');
   return {page,errors};
  }
  async function begin(page,pax=false){
   await page.locator('#menuNew').tap();if(await page.locator('#confirmReset4').count())await page.locator('#confirmReset4').check();await page.locator('#beginNewGame4').tap();
   if(pax)await page.locator('#cargoSelect').selectOption(String(await page.evaluate(()=>passengerCargoId033)));
   await page.locator('#acceptBtn').tap();
  }
  async function install(page){
   await page.evaluate(()=>{
    let samples=window.samples144=[];
    window.LoadTest=()=>{if(prepShift144){
     const n=$('shiftPreparationMeter144');
     samples.push({stage:n.value,position:S.pos,elapsed:S.elapsed,mode:S.mode,frozen:isFrozen(),quality:S.quality});
    }};
   });
  }
  const {page,errors}=await fresh();
  await page.locator('#programBoot146').waitFor({state:'hidden'});
  strict(await page.evaluate(()=>!!GL&&!sceneryWorker4&&!sceneryActive4),'main menu warms WebGL without a terrain worker');
  await page.locator('#menuSettings').tap();if(await page.locator('#settings151-image').count())await page.locator('#settings151-image').tap();await page.locator('#qualitySelect4').selectOption('high');await page.locator('#closeSettings').tap();await install(page);await begin(page,true);
  await page.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:12000});
  const data=await page.evaluate(()=>({samples:window.samples144,sky:!!livingSky334,active:sceneryActive4?.quality,doors:!!boardingBuffer061,gl:GL?.getError(),quality:S.quality}));
  strict.deepEqual([...new Set(data.samples.map(s=>s.stage))],[0,1,2,3,4],JSON.stringify(data));
  strict(data.samples.every(s=>s.frozen&&s.position===data.samples[0].position&&s.elapsed===data.samples[0].elapsed),'simulation frozen');
  strict.equal(data.quality,'high');strict(data.doors);strict.equal(data.active,'high');strict.equal(data.gl,0);strict(data.sky);
  await page.evaluate(()=>{S.pos=9.6;S.speed=0;S.auto=false;save()});
  await page.reload();await install(page);
  await page.locator('#programBoot146').waitFor({state:'hidden'});
  strict(await page.evaluate(()=>!!GL&&!sceneryWorker4&&!sceneryActive4),'reloaded main menu warms WebGL without a terrain worker');
  await page.locator('#menuContinue').tap();
  await page.locator('#shiftPreparation144').waitFor({state:'visible',timeout:3000});
  await page.locator('#shiftPreparationSkip144').tap();
  await page.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:2000});
  strict(await page.evaluate(()=>Math.abs(S.pos-9.6)<.001&&!!S.job&&S.quality==='high'&&!prepShift144));
  strict.deepEqual(errors,[]);
  const fallback=await fresh(true);
  await install(fallback.page);await begin(fallback.page);
  await fallback.page.waitForFunction(()=>!prepShift144&&!!S.job&&contextBroken&&!$('fallbackScene').hidden);
  strict.deepEqual(fallback.errors,[]);
  console.log('PASS mobile touch, all five observed stages + frozen high-quality load, warm sky, active high chunk and GL checks, resume skip, pre-menu GL without terrain, no-WebGL fallback');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

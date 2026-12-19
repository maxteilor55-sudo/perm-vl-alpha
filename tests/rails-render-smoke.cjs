const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await page.addInitScript(()=>Object.defineProperty(navigator,'hardwareConcurrency',{get:()=>4}));
  await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.PERM_URL||'http://127.0.0.1:8421/');
  await page.locator('#menuNew').click();await page.locator('#beginNewGame4').click();await page.locator('#acceptBtn').click();
  await page.waitForFunction(()=>S.mode==='running',undefined,{timeout:30000});
  for(const time of [390,720])for(let mode=0;mode<4;mode++){
    const result=await page.evaluate(([time,mode])=>{
      S.paused=true;S.time=time;S.weatherMode='clear';S.quality='low';camera3D.mode=mode;lastRenderSignature='';draw();
      const bounds=c.getBoundingClientRect();
      return {railScale:c.width/bounds.width,faults:renderFaultCount4,contextBroken,glError:GL?.getError(),matrix:cameraView3D(S.pos*WORLD_PER_KM*S.job.dir,renderAspect).matrix.every(Number.isFinite),
        largeLowBudget:scenePixelRatio031(900,1300,2,'low',true)**2*900*1300,highDesktop:scenePixelRatio031(1440,900,2,'high',false)};
    },[time,mode]);
    assert.ok(result.railScale>=.85&&result.railScale<=.88);
    assert.ok(result.largeLowBudget<=420001);
    assert.equal(result.highDesktop,2);
    assert.equal(result.glError,0);
    assert.equal(result.matrix,true);
    assert.equal(result.faults,0);
    assert.equal(result.contextBroken,false);
    if(process.env.PERM_RAIL_SHOTS&&mode===2)await page.screenshot({path:process.env.PERM_RAIL_SHOTS+time+'.png'});
  }
  assert.deepEqual(errors,[]);
  console.log('PASS phone: tighter 3D depth, higher low-quality rail detail, pixel budget, four cameras at dawn and midday; no WebGL errors');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

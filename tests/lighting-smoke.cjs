const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
  await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.PERM_URL||'http://127.0.0.1:8425/');
  await page.locator('#menuNew').click();await page.locator('#beginNewGame4').click();await page.locator('#acceptBtn').click();
  await page.waitForFunction(()=>S.mode==='running',undefined,{timeout:35000});
  const result=await page.evaluate(()=>{
   const results=[];S.paused=true;let prev;
   for(const km of [0,103.1,380.3])for(let season=0;season<4;season++){
    for(let n=0;n<1440;n+=2){
     const x=railSolar032(n,season,km,1),y=railSolar032(n,season,km,-1);
     if(![x.day,x.twilight,x.elevation,...x.vector].every(Number.isFinite)||x.day<0||x.day>1||x.twilight<0||x.twilight>1)throw Error('Invalid daylight');
     if(Math.abs(x.vector[0]+y.vector[0])+Math.abs(x.vector[2]+y.vector[2])>.000001)throw Error('Return orientation wrong');
     if(n&&Math.abs(prev-x.day)>.08)throw Error('Lighting jumps between ticks');
     prev=x.day;
    }
    const dawn=railSolar032(390,season,km),midday=railSolar032(780,season,km),night=railSolar032(0,season,km);
    if(!(midday.day>dawn.day&&midday.day>night.day&&night.day<.01))throw Error('Invalid diurnal sequence');
    if(Math.abs(railSolar032(visualTimePreset032(380,season,km),season,km).elevation+2)>.6||Math.abs(railSolar032(visualTimePreset032(1110,season,km),season,km).elevation-1)>.6)throw Error('Preset outside dawn/dusk');results.push([km,season,dawn.elevation,midday.elevation]);
   }
   for(const season of [1,3])for(const w of ['clear','fog','rain','snow']){
    S.season=season;S.weatherMode=w;S.weather=true;S.time=w==='fog'?390:735;lastRenderSignature='';draw();
    if(!GL||!loc3D.uTwilight||GL.getError()||contextBroken||renderFaultCount4)throw Error('Render failed at '+w);
   }
   return {results,minuteSamples:3*4*720};
  });
  assert.equal(result.results.length,12);assert.deepEqual(errors,[]);
  console.log('PASS daylight/weather',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

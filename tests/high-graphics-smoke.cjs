const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const results=[];
 for(const test of ['before','after']){
  const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
  try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:3});
  await p.addInitScript(()=>{Object.defineProperty(navigator,'hardwareConcurrency',{value:4});Object.defineProperty(navigator,'deviceMemory',{value:4})});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8454/'+test+'/index.html',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
  const all={};
  for(const name of ['low','high','auto']){
   await p.locator('#settingsBtn').click();if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();
   await p.locator('#qualitySelect4').selectOption(name);await p.locator('#weatherSelect4').selectOption('clear');
   await p.locator('#closeSettings').click();
   await p.waitForFunction(name=>S.quality===name&&sceneryActive4?.quality===name&&sceneryActive4?.platforms?.length,name,{timeout:60000});
   const q=await p.evaluate(()=>{
     const r=c.getBoundingClientRect();return {size:[c.width,c.height],css:[r.width,r.height],dpr:devicePixelRatio,pixels:c.width*c.height,weather:weather4(),distance:weatherFog(),failed:sceneryWorkerFailed4,gl:!!GL&& !GL.isContextLost(),quality:sceneryActive4.quality,lowEnd:LOW_END_4,
        simulated:[scenePixelRatio031(393,873,3,'high',false),scenePixelRatio031(880,1100,3,'high',false),scenePixelRatio031(393,873,1,'high',false)]}
   });
   assert(q.gl&&!q.failed&&q.lowEnd&&q.weather==='clear'&&q.dpr===3&&q.quality===name);
   all[name]=q;
   if(name!=='auto')await p.screenshot({path:'/tmp/perm-vl-144-'+test+'-'+name+'.png'});
  }
  assert.deepEqual(errors,[]);results.push(all);console.log(test,JSON.stringify(all));
  }finally{await b.close()}
 }
 assert.deepEqual(results[0].low.size,results[1].low.size);
 assert.deepEqual(results[0].auto.size,results[1].auto.size);
 assert(results[1].high.pixels>results[0].high.pixels*2);
 assert(results[1].high.pixels<=904000);
 assert(results[1].high.simulated[0]>1.8);
 assert(results[1].high.simulated[1]<1.13&&results[1].high.simulated[2]===1);
 assert(results[1].high.distance>results[0].high.distance);
 console.log(JSON.stringify(results));
})().catch(e=>{console.error(e);process.exit(1)});

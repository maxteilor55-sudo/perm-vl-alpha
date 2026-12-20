const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  for(const [w,h,from,to,season,hour] of [[393,873,0,24,1,780],[411,914,68,24,3,1380]]){
   const p=await b.newPage({viewport:{width:w,height:h},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   let errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/\[PERM-VL render\]/.test(m.text()))errors.push(m.text())});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
   await p.goto(process.env.PERM_URL,{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
   if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption(String(from));await p.locator('#startSeason4').selectOption(String(season));await p.locator('#startTime4').selectOption(String(hour));if(await p.locator('#confirmReset4').isVisible()) await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}
   if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap({timeout:15000});
   await p.locator('#destSelect').selectOption(String(to));await p.locator('#acceptBtn').tap();
   await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   const state=()=>p.evaluate(()=>({build:PERM_VL_ALPHA_BUILD,job:[S.job?.from,S.job?.to],pos:S.pos,season:S.season,gl:GL.getError(),renderFaultCount4,contextBroken,sky:!!livingSky334?.program,worker:!sceneryWorkerFailed4,platforms:sceneryActive4?.platforms?.length,mode:camera3D.mode,az:camera3D.azimuth}));
   const a=await state(),cdp=await p.context().newCDPSession(p);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:190,y:400}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:280,y:428}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const after=await state();
   await p.reload({waitUntil:'domcontentloaded'});await p.locator('#menuContinue').tap();
   await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   const resumed=await state();
   console.log(JSON.stringify({w,h,a,after,resumed,errors}));
   assert.deepEqual(errors,[]);assert.deepEqual(a.job,[from,to]);assert.deepEqual(resumed.job,a.job);assert(Math.abs(resumed.pos-a.pos)<.02);
   for(const st of [a,after,resumed]){assert.equal(st.gl,0);assert.equal(st.renderFaultCount4,0);assert(!st.contextBroken);assert(st.sky);assert(st.worker)}
   assert.notEqual(after.az,a.az);
   await p.close();
  }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

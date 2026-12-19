const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}' }));
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/\[PERM-VL render\]/.test(m.text()))errors.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8465/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,undefined,{timeout:60000});
  await p.locator('#menuNew').tap();await p.waitForFunction(()=>modalKind==='garage'&&!garageHome162&&garageScene4?.ready);
  await p.locator('#garageOrders162 summary').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
  const cdp=await p.context().newCDPSession(p);
  const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  async function swipe(x,y,dx,dy,id){
   await touch('touchStart',[{x,y,id}]);await touch('touchMove',[{x:x+dx,y:y+dy,id}]);await touch('touchEnd',[])
  }
  const state=()=>p.evaluate(()=>({mode:camera3D.mode,az:camera3D.azimuth,el:camera3D.elevation,zoom:camera3D.zoom,yaw:driverYaw148,pitch:driverPitch148,frame:!!lastMatrix3D,paused:S.paused,hudHit:document.elementFromPoint(200,475)?.id}));
  const orbit0=await state();
  await swipe(200,400,44,-34,1);
  const orbit1=await state();
  assert(orbit1.az<orbit0.az-.15&&orbit1.el>orbit0.el+.09&&orbit1.frame,JSON.stringify({orbit0,orbit1}));
  await p.locator('#cameraBtn').tap();await p.locator('#cameraBtn').tap();
  await p.waitForFunction(()=>camera3D.mode===2&&!!driverCabVBO148);
  const cab0=await state();await swipe(200,400,-40,-35,2);const cab1=await state();
  assert(cab1.yaw>cab0.yaw+.19&&cab1.pitch>cab0.pitch+.18,JSON.stringify({cab0,cab1}));
  await p.evaluate(()=>{window.cabTouches165=[];c.closest('.world').addEventListener('pointerdown',e=>cabTouches165.push(e.pointerId),{once:false})});
  await touch('touchStart',[{x:155,y:370,id:20},{x:235,y:370,id:21}]);
  await touch('touchMove',[{x:124,y:371,id:20},{x:266,y:371,id:21}]);
  const pinched=await state();assert(pinched.zoom<cab1.zoom-.12,JSON.stringify({pinched,cab1}));
  // CDP touchEnd clears all active fingers; model OS partial-release pointer once,
  // then move the genuine remaining touch point through the browser.
  await p.evaluate(()=>c.closest('.world').dispatchEvent(new PointerEvent('pointerup',{pointerId:cabTouches165[1],pointerType:'touch',bubbles:true})));
  await touch('touchMove',[{x:155,y:371,id:20}]);
  await touch('touchEnd',[]);
  const justOne=await state();
  assert(justOne.yaw<pinched.yaw-.09,JSON.stringify({pinched,justOne}));
  // A cancelled gesture must not leave the next one waiting on a stale pointer.
  await touch('touchStart',[{x:155,y:370,id:30},{x:230,y:370,id:31}]);await touch('touchCancel',[]);
  const cancel=await state();await swipe(210,390,34,41,32);const after=await state();
  assert(after.yaw<cancel.yaw-.17&&after.pitch<cancel.pitch-.19,JSON.stringify({cancel,after}));
  await p.evaluate(()=>{S.paused=true;updateUI();$('pauseBadge').hidden=false;setCameraVertical164(true);lastRenderSignature='';draw()});
  const tag=await p.locator('#pauseBadge').boundingBox();
  const inv0=await state();await swipe(tag.x+tag.width*.5,tag.y+tag.height*.5,-35,-35,33);const inv1=await state();
  assert(inv1.yaw>inv0.yaw+.20&&inv1.pitch<inv0.pitch-.17&&inv1.paused,JSON.stringify({inv0,inv1,tag}));
  const p0=await state();await p.locator('#pauseBtn').tap();const p1=await state();assert.notEqual(p0.paused,p1.paused);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({orbit0,orbit1,cab0,cab1,pinched,justOne,cancel,after,inv0,inv1,p0,p1}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

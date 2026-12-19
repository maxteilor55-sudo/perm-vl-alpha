const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL);await p.locator('#menuFullRoute').tap();
  await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!GL,null,{timeout:20000});
  const session=await p.context().newCDPSession(p);
  const swipe=async(dx,dy)=>{
   await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:146,y:305,id:1}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:146+dx,y:305+dy,id:1}]});
   await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  };
  const cur=()=>p.evaluate(()=>({mode:camera3D.mode,yaw:driverYaw148,cabPitch:driverPitch148,pan:coachPan074,coachPitch:coachPitch074}));
  await p.locator('#cameraBtn').tap();await p.locator('#cameraBtn').tap();
  const cab=await cur();assert.equal(cab.mode,2);
  await swipe(45,28);const d=await cur();assert(d.yaw<cab.yaw-.22&&d.cabPitch<cab.cabPitch-.14);
  await swipe(-45,-28);const up=await cur();assert(up.yaw>d.yaw+.22&&up.cabPitch>d.cabPitch+.14);
  await p.locator('#cameraBtn').tap();await p.waitForFunction(()=>camera3D.mode===3);
  await p.locator('#cameraBtn').tap();await p.waitForFunction(()=>camera3D.mode===4);
  const coach=await cur();assert.equal(coach.mode,4);
  await swipe(45,28);const pd=await cur();assert(pd.pan<coach.pan-.22&&pd.coachPitch>coach.coachPitch+.08);
  await swipe(-45,-28);const pu=await cur();assert(pu.pan>pd.pan+.22&&pu.coachPitch<pd.coachPitch-.08);
  console.log('PASS both swipe axes, passenger and driver, physical touch',d,pd);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/\[PERM-VL (garage|render)\]/.test(m.text()))errors.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8463/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,undefined,{timeout:60000});
  console.log('garage ready');const cdp=await p.context().newCDPSession(p);
  const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  const ref=async(where,reset=false)=>p.evaluate(({where,reset})=>{
   const game=where==='driver',asp=393/873,front=playerFront4();
   const pose=game?driverCabCamera148(front,asp):garageCameraPose161(asp);
   if(reset)window.controlReference164=pose.eye.map((x,i)=>x+(pose.target[i]-x)*8);
   const v=project(controlReference164,game?pose.matrix:multiply(perspective(pose.fov,asp,.075,100),lookAt(pose.eye,pose.target)));
   return {x:v.x,y:v.y,yaw:game?driverYaw148:garageLook161.yaw,pitch:game?driverPitch148:garageLook161.pitch,
      held:garageStick163.nodes?.map(a=>a.id!==null&&a.node.hasPointerCapture(a.id))};
  },{where,reset});
  const select=async(name)=>{await p.locator('[data-garage-view161='+name+']').click();if(name==='walk')await p.locator('.garage-stick163').first().waitFor({state:'visible',timeout:12000}).catch(async e=>{console.error(await p.evaluate(()=>({mode:garageLook161.mode,modal:modalKind,ready:garageScene4?.ready,canvas:garageCanvas4?.hidden,frame:garageFrame4,sticks:$('garageSticks163')?.hidden,visibility:document.visibilityState})),errors);throw e})};
  async function swipe(sel,dx,dy,id){
   const b=await p.locator(sel).boundingBox(),a={x:b.x+b.width*.5,y:b.y+b.height*.36,id};
   await touch('touchStart',[a]);await touch('touchMove',[{...a,x:a.x+dx,y:a.y+dy}]);await touch('touchEnd',[]);
  }
  async function selectImage(){if(!await p.locator('#invertVertical164').isVisible())await p.locator('#settings151-image').click();}
  async function stickBoxes(){return Promise.all([0,1].map(async id=>{
   const a=await p.locator('.garage-stick163').nth(id).boundingBox();
   return{x:a.x+a.width/2,y:a.y+a.height/2,id:id+10}
  }))}
  await select('walk');const l0=await ref('garage',true);let [left,right]=await stickBoxes();
  await touch('touchStart',[left]);await touch('touchMove',[{...left,x:left.x-24}]);
  await p.waitForFunction(()=>Math.abs(garageStick163.x)>1.0,undefined,{timeout:5000});
  await new Promise(r=>setTimeout(r,140));const l1=await ref('garage');
  await touch('touchEnd',[]);
  console.log('left',l0,l1);assert(l1.x>l0.x+.02,JSON.stringify({l0,l1}));
  await select('walk');const both0=await ref('garage',true);[left,right]=await stickBoxes();
  await touch('touchStart',[left,right]);await touch('touchMove',[{...left,y:left.y-21},{...right,x:right.x+20,y:right.y-15}]);
  await p.waitForFunction(()=>garageLook161.yaw<-2.80&&garageLook161.pitch>.07,undefined,{timeout:5000});
  const both1=await ref('garage');assert(both1.held.every(Boolean));await touch('touchEnd',[]);
  console.log('two touches',both0,both1);assert(both1.x<both0.x-.4&&both1.y<both0.y-.04,JSON.stringify({both0,both1}));
  await select('cab');const c0=await ref('garage',true);await swipe('canvas.garage-canvas',-36,-33,21);const c1=await ref('garage');
  console.log('cab',c0,c1);assert(c1.x>c0.x+.35&&c1.y<c0.y-.15,JSON.stringify({c0,c1}));
  await p.locator('#menuSettings').click();await p.locator('#settings151-image').click();
  console.log('settings modal');await p.locator('#invertVertical164').selectOption('1');console.log('saved');await p.locator('#closeSettings').click();
  await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready);
  await select('cab');const ci0=await ref('garage',true);await swipe('canvas.garage-canvas',-36,-33,22);const ci1=await ref('garage');
  console.log('inverted cab',ci0,ci1);assert(ci1.x>ci0.x+.35&&ci1.y>ci0.y+.15,JSON.stringify({ci0,ci1}));
  await select('walk');const wi0=await ref('garage',true);[left,right]=await stickBoxes();
  await touch('touchStart',[right]);await touch('touchMove',[{...right,x:right.x+17,y:right.y-18}]);
  await p.waitForFunction(()=>garageLook161.yaw<-2.7&&garageLook161.pitch<-.09,undefined,{timeout:5000});
  const wi1=await ref('garage');await touch('touchEnd',[]);
  assert(wi1.x<wi0.x-.25&&wi1.y>wi0.y+.04,JSON.stringify({wi0,wi1}));
  console.log('walk inverted');await p.reload({waitUntil:'domcontentloaded'});await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready);
  assert(await p.evaluate(()=>cameraVerticalInverted164&&localStorage.getItem('permvl-look-vertical-invert')==='1'));
  await p.locator('#menuNew').click();
  await p.waitForFunction(()=>modalKind==='garage'&&!garageHome162&&garageScene4?.ready);
  if(await p.locator('#garageOrders162').count())await p.locator('#garageOrders162 summary').click();
  await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
  await p.locator('#cameraBtn').click();await p.locator('#cameraBtn').click();
  await p.waitForFunction(()=>camera3D.mode===2&&!!driverCabVBO148);
  const di0=await ref('driver',true);await swipe('#world',-40,-35,31);const di1=await ref('driver');
  assert(di1.x>di0.x+.45&&di1.y>di0.y+.18,JSON.stringify({di0,di1}));
  await p.locator('#settingsBtn').click();await selectImage();await p.locator('#invertVertical164').selectOption('0');await p.locator('#closeSettings').click();
  const d0=await ref('driver',true);await swipe('#world',-37,-34,32);const d1=await ref('driver');
  assert(d1.x>d0.x+.40&&d1.y<d0.y-.18,JSON.stringify({d0,d1}));
  assert.deepEqual(errors,[]);console.log(JSON.stringify({l0,l1,both0,both1,c0,c1,ci0,ci1,wi0,wi1,di0,di1,d0,d1}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

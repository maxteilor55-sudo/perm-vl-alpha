const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))errors.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8462/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,undefined,{timeout:60000});
  assert.equal(await p.locator('#garageSticks163').isVisible(),false);
  await p.locator('[data-garage-view161=walk]').tap();
  const sticks=p.locator('.garage-stick163');await sticks.first().waitFor();
  assert.equal(await sticks.count(),1);
  assert.match(await sticks.first().textContent(),/Движение/);
  const a=await sticks.first().boundingBox(),canvas=p.locator('canvas.garage-canvas');
  const scene=await canvas.boundingBox();
  const walk={x:a.x+a.width*.5,y:a.y+a.height*.5,id:10};
  const look={x:scene.x+scene.width*.63,y:scene.y+scene.height*.42,id:16};
  const cdp=await p.context().newCDPSession(p);
  const touch=async(type,points)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:points});
  const get=()=>p.evaluate(()=>({x:garageLook161.walkX,z:garageLook161.walkZ,yaw:garageLook161.yaw,pitch:garageLook161.pitch,held:garageStick163.nodes.map(a=>[a.id,a.id!==null&&a.node.hasPointerCapture(a.id)])}));
  const before=await get();
  await touch('touchStart',[walk]);
  const forward={...walk,y:walk.y-25};
  await touch('touchMove',[forward]);
  await p.waitForFunction(start=>Math.hypot(garageLook161.walkX-start.x,garageLook161.walkZ-start.z)>.65,before,{timeout:6000});
  const walking=await get();
  assert.equal(walking.yaw,before.yaw);
  assert.equal(walking.pitch,before.pitch);
  // A second finger can look around on the canvas without steering the character.
  await touch('touchStart',[forward,look]);
  await touch('touchMove',[forward,{...look,x:look.x+45,y:look.y+22}]);
  await p.waitForFunction(y=>garageLook161.yaw<y-.30,walking.yaw,{timeout:5000});
  const moving=await get();
  assert(moving.held.every(([x,c])=>x!==null&&c),JSON.stringify(moving));
  assert(Math.abs(moving.pitch-walking.pitch)>.10,JSON.stringify({walking,moving}));
  await touch('touchEnd',[]);
  await p.waitForFunction(()=>!garageStick163.x&&!garageStick163.z,undefined,{timeout:6000});
  const stopped=await get();assert(stopped.held.every(([x])=>x===null));
  // The old right-stick area is now an ordinary camera-drag surface.
  const right={x:scene.x+scene.width*.79,y:Math.min(scene.y+scene.height*.7,walk.y),id:17};
  await touch('touchStart',[right]);
  await touch('touchMove',[{...right,x:right.x-39}]);
  await touch('touchEnd',[]);
  assert((await get()).yaw>stopped.yaw+.20);
  // Keyboard held state, then automatic stop.
  await p.locator('canvas.garage-canvas').focus();await p.keyboard.down('KeyD');
  await p.waitForFunction(()=>garageStick163.x>.7,undefined,{timeout:3000});
  await p.keyboard.up('KeyD');
  await p.waitForFunction(()=>garageStick163.x===0,undefined,{timeout:3000});
  const resistance=await p.evaluate(()=>{
   const v=garageLook161,r=garageWalkObstacles163(),first=r[1];v.yaw=0;v.walkX=first.x1+1.50;v.walkZ=(first.z0+first.z1)*.5;
   moveGarageWalk163(0,12);const blockX=v.walkX;
   moveGarageWalk163(3,-.25);const slideZ=v.walkZ;
   v.walkX=8;v.walkZ=22;moveGarageWalk163(60,60);
   const p1=[v.walkX,v.walkZ];
   const center=garageStickInput163(2,1,25),diagonal=garageStickInput163(55,-55,25);
   return {first,blockX,slideZ,p1,center,diagonal,modelBounds:garageScene4.walkBounds163}
  });
  assert(resistance.blockX>=resistance.first.x1-1e-5&&resistance.blockX<resistance.first.x1+.19);
  assert(resistance.slideZ>(resistance.first.z0+resistance.first.z1)*.5+2.7);
  assert.deepEqual(resistance.p1,[-9.41,23.5]);assert.equal(resistance.center.x,0);assert(Math.abs(Math.hypot(resistance.diagonal.x,resistance.diagonal.y)-1)<1e-9);
  await p.locator('[data-garage-view161=walk]').tap();await p.screenshot({path:'/tmp/perm-garage-sticks163.png'});
  await p.locator('[data-garage-view161=cab]').tap();
  assert.equal(await p.evaluate(()=>garageLook161.mode),'cab');
  assert.equal(await p.locator('#garageSticks163').isVisible(),false);
  await p.locator('[data-garage-view161=orbit]').tap();assert.equal(await p.locator('#garageSticks163').isVisible(),false);
  await p.locator('#menuSettings').tap();assert.equal(await p.locator('#garageSticks163').count(),0);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({before,moving,stopped,resistance}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

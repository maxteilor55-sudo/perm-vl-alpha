const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error'&&/render|shader|validate/i.test(e.text()))errors.push(e.text())});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8325/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!GL,undefined,{timeout:60000});
  const physical=await p.evaluate(()=>{
   const backup={...S},route={...playerRoute11};let checked=0,halts=0,bad=[];
   for(const dir of [1,-1])for(const st of stops){
    S.pos=st.km;S.job={...backup.job,dir};playerRoute11.stationId=-1;
    const w=stationWalkPlan325(st);if(!w||!stationWalkPointSafe325(w,w.x,w.z)){bad.push([st.id,dir]);continue}
    const ox=w.x,oz=w.z;for(let i=0;i<80;i++)moveStationWalk325(w,.18,.16);
    if(!stationWalkPointSafe325(w,w.x,w.z))bad.push([st.id,dir,'walk']);
    if(Math.hypot(w.x-ox,w.z-oz)<.20)bad.push([st.id,dir,'immobile']);
    checked++;if(st.op)halts++;
   }
   Object.assign(S,backup);Object.assign(playerRoute11,route);S.auto=false;setControls(0,100);updateUI();
   return{checked,halts,bad};
  });
  assert.equal(physical.checked,138,JSON.stringify(physical));assert.deepEqual(physical.bad,[]);
  await p.locator('#stationWalkExit325').tap();
  await p.waitForFunction(()=>stationWalkActive325()&&camera3D.mode===5);
  if(process.env.PERM_WALK_SHOT)await p.screenshot({path:process.env.PERM_WALK_SHOT,timeout:30000});
  const from=await p.evaluate(()=>{
   const w=stationWalk325,key=stationWalkRenderKey325();
   return {x:w.x,z:w.z,key,place:S.pos,clock:S.visualTime,
    full:model3D('front').mesh.locoCab071.crews.length,away:model3D('front',0,false,true).mesh.locoCab071.crews.length,
    fullEmu:emuModel040('head',true).mesh.locoCab071.crews.length,awayEmu:emuModel040('head',true,true).mesh.locoCab071.crews.length};
  });
  assert.deepEqual([from.full,from.away,from.fullEmu,from.awayEmu],[2,1,2,1]);
  await p.keyboard.down('w');
  await p.waitForFunction(a=>Math.hypot(stationWalk325.x-a.x,stationWalk325.z-a.z)>.19,from,{timeout:10000});
  await p.keyboard.up('w');
  const moved=await p.evaluate(()=>({x:stationWalk325.x,z:stationWalk325.z,place:S.pos,speed:S.speed,brake:S.brake,clock:S.visualTime}));
  assert(Math.hypot(moved.x-from.x,moved.z-from.z)>.15,JSON.stringify({from,moved}));
  assert.equal(moved.place,from.place);assert.equal(moved.speed,0);assert.equal(moved.brake,100);assert(moved.clock>from.clock);
  // A real touchscreen pointer changes head angle on the world rather than the train controls.
  const cdp=await p.context().newCDPSession(p);
  const yaw=await p.evaluate(()=>stationWalk325.yaw);
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:210,y:480}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:249,y:488}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  assert.notEqual(await p.evaluate(()=>stationWalk325.yaw),yaw);
  const stick=await p.locator('#stationWalkSticks325 .garage-stick163').boundingBox();
  assert(stick&&stick.y>=0&&stick.y+stick.height<=914);
  const beforeStick=await p.evaluate(()=>({x:stationWalk325.x,z:stationWalk325.z}));
  // Move along the corridor from the joystick centre, before turning with the camera drag.
  await p.evaluate(()=>{stationWalk325.yaw=0});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:stick.x+stick.width/2,y:stick.y+stick.height/2}]});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:stick.x+stick.width/2,y:stick.y+stick.height/2-29}]});
  await p.waitForFunction(a=>Math.hypot(stationWalk325.x-a.x,stationWalk325.z-a.z)>.17,beforeStick,{timeout:10000});
  await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
  const onStick=await p.evaluate(()=>({x:stationWalk325.x,z:stationWalk325.z}));
  assert(Math.hypot(onStick.x-beforeStick.x,onStick.z-beforeStick.z)>.12,JSON.stringify({beforeStick,onStick}));
  await p.locator('#stationWalkReturn325').tap();
  await p.waitForFunction(()=>!stationWalkActive325()&&camera3D.mode===2);
  assert(await p.locator('#stationWalkUI325').isHidden());
  const final=await p.evaluate(()=>({place:S.pos,throttle:S.throttle,brake:S.brake,auto:S.auto,crew:model3D('front').mesh.locoCab071.crews.length}));
  assert.deepEqual(final,{place:from.place,throttle:0,brake:100,auto:false,crew:2});
  const lock=await p.evaluate(()=>{
   const oldSpeed=S.speed;S.speed=4;const fast=stationWalkStop325();S.speed=oldSpeed;
   const oldPos=S.pos;const widest=stops.slice(1).map((st,i)=>[st.km-stops[i].km,(st.km+stops[i].km)/2]).sort((a,b)=>b[0]-a[0])[0];S.pos=widest[1];const openLine=stationWalkStop325();S.pos=oldPos;return !fast&&!openLine;
  });
  assert(lock);
  const halt=await p.evaluate(()=>{
   const st=stops.find(q=>q.op);S.pos=st.km;S.speed=0;S.auto=false;setControls(0,100);restorePlayerRoute036();updateUI();
   return {id:st.id,name:st.name,pos:st.km};
  });
  await p.locator('#stationWalkExit325').tap();
  await p.waitForFunction(id=>stationWalkActive325()?.st.id===id,halt.id);
  assert.match(await p.locator('#stationWalkStatus325').innerText(),/ПЕШКОМ/);
  await p.locator('#stationWalkReturn325').tap();await p.waitForFunction(()=>camera3D.mode===2&&!stationWalkActive325());
  assert.equal(await p.evaluate(()=>S.pos),halt.pos);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({physical,from,moved,onStick,final,halt,errors}));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>{errors.push(String(e));console.error('PAGE',e)}); p.setDefaultTimeout(12000);
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8553/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuSettings').tap();await p.locator('#settings151-image').tap();await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  await p.locator('#menuNew').tap();await p.locator('#workshopLoco032').selectOption('2ЭС10');
  await p.waitForFunction(()=>garageScene4?.ready&&$('garageFallback').hidden);
  const review=await p.evaluate(()=>{
   const initial=S.loco,out=[],paxLocal=Object.keys(specs).length;
   for(const loco of Object.keys(specs)){
    S.loco=loco;refreshGarageScene161(garageScene4);
    const slots=garageStockSlots164(),bounds=garageWalkObstacles163(),half=locoCouplerHalf070(loco),
     gap=slots.length===2?slots[0][1]-slots[1][1]-2*half:null;
    out.push({loco,slots,gap,bounds:bounds.length,draws:garageScene4.counts[2],liveGap:loco==='ВЛ23'?null:16-2*half});
   }
   S.loco=initial;refreshGarageScene161(garageScene4);
   const frozen=conventionalCouplerSlots070('2ЭС10',6,25),ready=conventionalCouplerSlots070('2ЭС10',6,0),
         boxes=trainPose037(240,1,'2ЭС10',6).map(v=>v.z);
   return {out,paxLocal,frozen,ready,boxes,frontZ:garageCameraPose161(.80).frontZ,gl:garageScene4.gl.getError()};
  });
  assert.equal(review.out.length,8);
  assert(review.out.every(x=>x.loco==='ВЛ23'?x.slots.length===1&&x.draws===0:x.slots[0][1]===9.2&&x.draws>0&&x.bounds===3&&Math.abs(x.gap-.91)<1e-8&&x.liveGap>=.29&&x.liveGap<=1.11),JSON.stringify(review));
  assert.deepEqual(review.boxes.slice(0,3),[232,216,201]);
  assert(review.frozen[1].unit164&&review.frozen[2].detached&&review.frozen[2].dist-review.ready[2].dist===25);
  assert.equal(review.gl,0);
  await p.locator('[data-garage-view161=walk]').tap();
  await p.evaluate(()=>{garageLook161.walkX=3.25;garageLook161.walkZ=1.10;garageLook161.pitch=.035;garageLook161.yaw=-Math.PI*.50});
  await p.waitForFunction(()=>Math.abs(garageScene4.view.eye[2]-1.10)<.01);
  if(process.env.SHOTS)await p.locator('#garagePreview').screenshot({path:process.env.SHOTS+'/granit-walk-joint.png'});
  await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:14500});
  const result=await p.evaluate(()=>{
   const old=trainView065,oldZ=S.pos,oldMode=S.mode,vals=[];
   trainView065=null;
   for(const loco of Object.keys(specs))for(const km of [0.4,6,42,112.3,207.5,310.5,374.4]){
    S.loco=loco;S.pos=km;
    const front=playerFront4(),slots=conventionalCouplerSlots070(loco,8,0),b=new Mesh3D(18000);
    vals.push({loco,km,connected:appendCouplers070(b,front,1,slots),finite:[...b.data.subarray(0,b.count)].every(Number.isFinite)});
   }
   trainView065=old;S.pos=oldZ;S.loco='2ЭС10';S.mode=oldMode;
   return {vals,gl:GL.getError(),quality:S.quality};
  });
  assert(result.vals.every(v=>v.finite&&v.connected>=7),JSON.stringify(result));assert.equal(result.gl,0);assert.equal(result.quality,'high');assert.deepEqual(errors,[]);
  console.log('PASS depot gap/camera/walking for eight locomotives, pinned live collision poses and staged slide, live curve connectors at 56 locations.',JSON.stringify(review.out));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

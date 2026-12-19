const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[],warnings=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))warnings.push(m.text())});
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuNew').tap();await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#beginNewGame4').tap();await p.locator('#workshopBtn').tap();
  await p.waitForFunction(()=>garageScene4?.ready&&!$('garageFallback').hidden===false,{},{timeout:13000});
  await p.locator('#garagePreview').screenshot({path:'/tmp/perm-garage161-orbit.png'});
  const before=await p.evaluate(()=>({mode:modalKind,loco:S.loco,yaw:garageLook161.yaw,eye:garageScene4.view.eye,crew:garageCrewTick161,counts:[...garageScene4.counts]}));
  await p.evaluate(()=>{
   const c=garageCanvas4,r=c.getBoundingClientRect(),at=(type,x)=>c.dispatchEvent(new PointerEvent(type,{bubbles:true,pointerId:22,clientX:r.left+x,clientY:r.top+100,pointerType:'touch'}));
   at('pointerdown',32);at('pointermove',300);at('pointerup',300);
  });
  await p.waitForFunction(y=>Math.abs(garageLook161.yaw-y)>1&&garageScene4.view.eye[0]<-3,before.yaw);
  await p.locator('#garageZoomIn161').tap();
  assert((await p.evaluate(()=>garageLook161.zoom))<1);
  await p.locator('[data-garage-view161=cab]').tap();
  await p.waitForFunction(()=>garageScene4?.counts[4]>0&&garageScene4.view.eye[0]===.64);
  await p.locator('#garagePreview').screenshot({path:'/tmp/perm-garage161-cab.png'});
  await p.locator('[data-garage-view161=walk]').tap();const z=await p.evaluate(()=>garageLook161.walkZ);
  await p.locator('#garageForward161').tap();assert.notEqual(await p.evaluate(()=>garageLook161.walkZ),z);
  await p.locator('[data-garage-view161=orbit]').tap();
  await p.locator('#workshopPaint032').selectOption('ice');
  await p.waitForFunction(()=>garageScene4.locoKey.includes(':ice:'));
  assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('permvl-3d-v1')).liveries['2ЭС10']),'ice');
  await p.evaluate(()=>{S.money=100000;S.vl11=true;garageUpdatePanel161()});
  await p.locator('[data-garage-buy161=motor]').tap();
  await p.waitForFunction(()=>garageScene4.locoKey.includes(':ice:1:0:'));
  assert.equal(await p.evaluate(()=>modalKind),'garage');
  const paintOnRender=await p.evaluate(async()=>{
   const out=[];for(const loco of Object.keys(specs)){
    const select=$('workshopLoco032');select.value=loco;select.dispatchEvent(new Event('change'));
    refreshGarageScene161(garageScene4);
    out.push({loco,key:garageScene4.locoKey,front:garageScene4.counts[1],rear:garageScene4.counts[2],station:garageScene4.info.name});
   }
   const variants=new Set(),counts=new Set();
   for(const st of stops.filter(st=>!st.op)){
    S.station=st.id;refreshGarageScene161(garageScene4);const info=garageScene4.info;
    variants.add([info.variant,info.lightShift,info.crane,info.toolSide].join(':'));counts.add(info.id);
   }
   S.station=24;stationGarage4();return {out,layouts:variants.size,count:counts.size};
  });
  await p.waitForFunction(()=>garageScene4?.info.id===24&&garageScene4?.ready&&$('garageFallback').hidden);
  await p.locator('#garagePreview').screenshot({path:'/tmp/perm-garage161-kungur.png'});
  await p.locator('#garageHorn161').tap();await p.waitForFunction(()=>ac?.state==='running'&&Number.isFinite(garageHornLast161));
  const after=await p.evaluate(()=>({crew:garageCrewTick161,error:garageScene4.gl.getError(),station:garageScene4.info.id,mode:modalKind,ready:garageScene4.ready}));
  assert.equal(before.mode,'garage');assert.equal(before.loco,'2ЭС10');assert(before.counts[0]>3000&&before.counts[3]>200);
  assert(after.crew!==before.crew&&after.error===0&&after.station===24&&after.mode==='garage'&&after.ready);
  assert.equal(paintOnRender.layouts,paintOnRender.count);assert.equal(paintOnRender.out.length,8);
  assert(paintOnRender.out.every(q=>q.key.startsWith(q.loco+':')&&q.front>1000&&((q.loco==='ВЛ23')===(q.rear===0))),JSON.stringify(paintOnRender));
  await p.locator('#garageContract').tap();assert.equal(await p.evaluate(()=>modalKind),'depot');assert.equal(await p.evaluate(()=>garageFrame4),0);
  assert.deepEqual(errors,[]);assert.deepEqual(warnings,[]);
  console.log('PASS real mobile 3D garage: orbit/cab/walk, painting and upgrades in place, eight locomotives, varied station bays, working horn, clean exit',before,after,paintOnRender);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

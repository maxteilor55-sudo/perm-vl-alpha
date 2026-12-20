const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))errors.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();
  if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption('0');if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}
  await p.waitForFunction(()=>garageScene4?.ready&&$('garageFallback').hidden&&garageScene4.counts[9]>0,null,{timeout:35000});
  await p.waitForFunction(()=>[0,1,2,3].every(i=>recordedBuffers4['garageCall321'+i]?.length>0),null,{timeout:20000});
  const proof=await p.evaluate(()=>{
   const scenes=[],saved=garagePlace164,info=garageScene4.info;
   for(const st of stops.filter(st=>!st.op)){
    const info=garageLayout161(st),plan=garageWorkPlan321(info),mesh=new Mesh3D(145000),scene={assistantReady319:true},z=garageVisualAnchors317(info).talk[2];
    garageLook161.mode='orbit';const orbit=buildGarageCrew161(info,.42,mesh,{eye:[7,1.69,z]},scene).count;
    const a=mesh.data.slice(0,orbit),b=buildGarageCrew161(info,.65,mesh,{eye:[7,1.69,z]},scene).data;
    garageLook161.mode='walk';
    const walk=buildGarageCrew161(info,.65,mesh,{eye:[7,1.69,z]},scene).count;
    scenes.push({id:st.id,plan:plan.map(x=>[x.kind,x.x,x.z]),orbit,walk,steps:a.some((x,i)=>Math.abs(x-b[i])>.015),cache:plan===garageWorkPlan321(info)});
   }
   garageLook161.mode='orbit';
   const q=garageSound164,station=stops[saved],camera={eye:[6,1.6,15],target:[6,1.6,20]};
   if(q){quietGarageCrew319(q,ac.currentTime);stopRecordedShot4('garagePA164');q.paBusy=false;q.bayCallAt321=0;garageBackgroundCall321(q,camera,station,ac.currentTime)}
   return {scenes,start:!!q?.bayCall321,context:ac?.state,err:garageScene4.gl.getError(),assets:[0,1,2,3].map(i=>recordedBuffers4['garageCall321'+i]?.duration),mainParts:garageScene4.counts[0],driver:!!garageScene4.assistantHead319};
  });
  assert.equal(proof.scenes.length,28);assert.deepEqual(new Set(proof.scenes.map(s=>s.plan.length)),new Set([2,3,4,5,6,7]));
  assert(proof.scenes.every(s=>s.orbit>s.walk&&s.cache&&s.steps&&s.plan.every(q=>Math.abs(q[1])>=5.2&&q[2]<24)));
  assert(proof.assets.every(d=>d>1.5&&d<5.6)&&proof.mainParts>0&&proof.driver&&!proof.err&&proof.start,JSON.stringify(proof));
  if(process.env.DEPOT321_SHOT){
   const shot=await p.evaluate(()=>{
    garageLook161.mode='orbit';garageLook161.yaw=.88;garageLook161.pitch=.28;garageLook161.zoom=.82;
    garageLast161=-Infinity;drawGarageCanvas4(performance.now());
    return garageCanvas4.toDataURL('image/png').split(',')[1]
   });
   require('node:fs').writeFileSync(process.env.DEPOT321_SHOT,Buffer.from(shot,'base64'));
  }
  await p.locator('[data-garage-view161=walk]').tap();
  await p.waitForFunction(()=>garageLook161.mode==='walk'&&!$('garageSticks163').hidden);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({depots:proof.scenes.length,crewSizes:[...new Set(proof.scenes.map(s=>6+s.plan.length))].sort((a,b)=>a-b),mouthAnchor:proof.driver,spatialCall:proof.start,decodedCallSeconds:proof.assets,err:proof.err}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

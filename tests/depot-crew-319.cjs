const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||await portable?.executablePath(),args:[...(portable?.args??[]),'--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))errors.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();
  if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption('0');if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}
  await p.waitForFunction(()=>garageScene4?.ready&&garageScene4.counts[9]>0&&garageScene4.assistantHead319&&$('garageFallback').hidden,null,{timeout:20000});
  const proof=await p.evaluate(()=>{
   const scenes=[];
   for(const st of stops.filter(st=>!st.op)){
    garagePlace164=st.id;refreshGarageScene161(garageScene4);
    const info=garageScene4.info,mesh=new Mesh3D(48000),scene={assistantReady319:true},z=garageVisualAnchors317(info).talk[2];
    garageLook161.mode='orbit';const orbit=buildGarageCrew161(info,1,mesh,{eye:[7,1.69,z]},scene).count;
    garageLook161.mode='walk';
    const a=buildGarageCrew161(info,1,mesh,{eye:[5,1.69,z+4]},scene).count,lookA=scene.assistantHead319.rot;
    const b=buildGarageCrew161(info,1,mesh,{eye:[7,1.69,z-3]},scene).count,lookB=scene.assistantHead319.rot;
    const s={line:garageCrewLines318[0],start:0};
    scenes.push({id:st.id,variant:info.variant,orbit,a,b,lookA,lookB,walkingTalk:garageActorVoice318(0,s,1),walkAssistantTalk:garageActorVoice318(1,s,5)});
   }
   garageLook161.mode='orbit';
   const events=[],param={cancelScheduledValues:t=>events.push(['cancel',t]),setTargetAtTime:(...v)=>events.push(['fade',...v])};
   const q={talk:{gain:{gain:param},source:{stop:t=>events.push(['stop',t])}}};
   quietGarageCrew319(q,42);
   const movingCab=buildDriverCab148(driverCabModel164()).count,depotCab=buildDriverCab148(driverCabModel164(),false).count;
   return {scenes,events,talk:q.talk,movingCab,depotCab,tex:garageScene4.assistantReady319,verts:garageScene4.counts[9],gl:garageScene4.gl.getError()};
  });
  assert.equal(proof.scenes.length,28);assert.equal(new Set(proof.scenes.map(x=>x.variant)).size,5);
  for(const a of proof.scenes){assert(a.orbit>a.a&&a.a===a.b&&!a.walkingTalk&&!a.walkAssistantTalk);assert(Math.hypot(a.lookA[0]-a.lookB[0],a.lookA[1]-a.lookB[1])>.5);}
  assert.deepEqual(proof.events,[['cancel',42],['fade',0,42,.014],['stop',42.065]]);assert.equal(proof.talk,null);
  assert(proof.movingCab>proof.depotCab&&proof.tex&&proof.verts>0&&!proof.gl);
  await p.locator('[data-garage-view161=walk]').tap();
  await p.waitForFunction(()=>garageLook161.mode==='walk'&&!$('garageSticks163').hidden);
  if(process.env.CREW_SCREENSHOT){
   await p.evaluate(()=>{const z=garageScene4.assistantHead319.at[2];garageLook161.walkX=4.60;garageLook161.walkZ=z+1.80;garageLook161.yaw=Math.atan2(-1.88,-1.80);garageLook161.pitch=-.035;garageLook161.zoom=.66;});
   await p.waitForTimeout(500);await p.locator('#garagePreview').screenshot({path:process.env.CREW_SCREENSHOT});
  }
  await p.locator('[data-garage-view161=cab]').tap();
  await p.waitForFunction(()=>garageLook161.mode==='cab'&&garageScene4.counts[8]>0);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({depots:proof.scenes.length,layouts:new Set(proof.scenes.map(x=>x.variant)).size,verts:proof.verts,dialogueStopMs:65,noCabDouble:true,gl:proof.gl,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

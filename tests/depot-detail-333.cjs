const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))errors.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8519/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();
  if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption('0');if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}
  await p.waitForFunction(()=>garageScene4?.ready&&$('garageFallback').hidden,null,{timeout:35000});
  await p.locator('[data-garage-view161=walk]').tap();
  await p.waitForFunction(()=>garageLook161.mode==='walk'&&!$('garageSticks163').hidden);
  const proof=await p.evaluate(()=>{
   const layouts=[],getCount=buildGarageDetail333,c=garageScene4.info;
   for(const st of stops.filter(st=>!st.op)){
    const info=garageLayout161(st),plan=garageDetailPlan333(info);
    const withNew=buildGarageShell4(info).count;
    let before;try{buildGarageDetail333=()=>{};before=buildGarageShell4(info).count}finally{buildGarageDetail333=getCount}
    layouts.push({id:st.id,kind:plan[0].kind,ratio:(withNew-before)/before,
     clear:plan.every(b=>b.x0>6.9||b.x1<-6.9),cached:plan===garageDetailPlan333(info)});
   }
   const q=garageDetailPlan333(c)[0],s=Math.sign(q.x),v=garageLook161,obstacles=garageWalkObstacles163();
   v.walkX=s*6.4;v.walkZ=q.z;v.yaw=s*Math.PI/2;
   moveGarageWalk163(4,0);const blocked=Math.abs(v.walkX)<Math.abs(q.x)&&Math.abs(v.walkX)>6.4;
   v.walkX=s*4.4;v.walkZ=-34;v.yaw=0;
   moveGarageWalk163(53,0);const aisle=v.walkZ>18.8;
   return {layouts,blocked,aisle,registered:obstacles.includes(q),glError:garageScene4.gl.getError()};
  });
  assert.equal(proof.layouts.length,28);
  assert.equal(new Set(proof.layouts.map(q=>q.kind)).size,5);
  assert(proof.layouts.every(q=>q.ratio>0&&q.ratio<.22&&q.cached&&q.clear),JSON.stringify(proof.layouts));
  assert(proof.blocked&&proof.aisle&&proof.registered&&!proof.glError,JSON.stringify(proof));assert.deepEqual(errors,[]);
  console.log(JSON.stringify({depots:proof.layouts.length,layoutKinds:5,maxStaticVertexOverhead:Math.max(...proof.layouts.map(q=>q.ratio)),blocked:proof.blocked,aisle:proof.aisle,glError:proof.glError}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

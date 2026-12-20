const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(()=>{let s=54108;Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8552/');
 if(process.env.PERM_EXPECT_BUILD)assert.equal(await p.evaluate(()=>PERM_VL_ALPHA_BUILD),process.env.PERM_EXPECT_BUILD);
 await p.locator('#menuNew').click();
 if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').click()}
 const dir=process.env.PERM_EAST==='1'?1:-1,from=dir>0?0:68,to=process.env.PERM_SHORT==='1'?57:dir>0?68:0;
 await p.locator('#startStation4').selectOption(String(from));
 await p.locator('#confirmReset4').check();
 await p.locator('#beginNewGame4').click();
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').click();
 const cargo=await p.evaluate(()=>String(passengerCargoId033));
 await p.locator('#destSelect').selectOption('2');
 await p.locator('#cargoSelect').selectOption(cargo);
 const opt=n=>p.locator('#countSelect option[value="'+n+'"]');
 assert.equal(await opt(16).isDisabled(),true);
 await p.locator('#destSelect').selectOption(String(to));
 assert.equal(await opt(16).isEnabled(),true);
 assert.equal(await opt(32).isDisabled(),true);
 await p.locator('#cargoSelect').selectOption('local044');assert.equal(await opt(16).isDisabled(),true);
 await p.locator('#cargoSelect').selectOption(cargo);
 await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').click();
 const skip=p.locator('#shiftPreparationSkip144');if(await skip.isVisible())await skip.tap();
 await p.evaluate(()=>{if(prepShift144)finishPrepShift144(prepShift144,'skip');for(let i=0;i<320&&S.mode==='coupling';i++)update(.05);});
 await p.waitForFunction(()=>!!S.job&&!prepShift144&&S.mode==='running',undefined,{timeout:35000});
 const mesh=await p.evaluate(()=>{
  S.paused=true;S.audio=false;lastRenderSignature='';draw();
  const result={count:S.job.count,doors:new Set(playerBoardingDoors061(stops[S.job.from]).map(d=>d.slot)).size,near:[],far:[],interior:[],panes:[]};
  const sig=m=>Array.from(m.data.subarray(0,m.count)).reduce((acc,v,i)=>((acc+Math.round(v*1000)*(1+i%1129))|0),0);
  for(let i=0;i<3;i++){
   const m=model3D('wagon',i).mesh;
   result.near.push(sig(m));result.far.push(sig(wagonFarModel147(i,false).mesh));result.interior.push(sig(coachMesh074(false,paxDesign333(i),false)));result.panes.push(m.coachPanes074?.count??0);
  }
  return result;
 });
 assert.equal(mesh.count,16);assert.equal(mesh.doors,16);
 for(const key of ['near','far','interior'])assert.equal(new Set(mesh[key]).size,3);
 assert.deepEqual(mesh.panes,[864,864,864]);
 for(let i=0;i<3;i++)await p.locator('#cameraBtn').tap();
 assert.match(await p.locator('#coachChange333').textContent(),/Сидячий/);
 await p.locator('#coachChange333').tap();assert.match(await p.locator('#coachChange333').textContent(),/Купе/);
 await p.locator('#coachChange333').tap();assert.match(await p.locator('#coachChange333').textContent(),/Плацкарт/);
 assert.equal(await p.evaluate(()=>camera3D.mode),4);
 assert.deepEqual(errors,[]);console.log(JSON.stringify(mesh));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

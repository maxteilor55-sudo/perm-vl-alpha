const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[],warnings=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))warnings.push(m.text())});
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8653/');
  await p.locator('#menuNew').tap();
  if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption('0');if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}
  await p.waitForFunction(()=>garageScene4?.ready&&$('garageFallback').hidden&&$('workshopLoco032'),null,{timeout:20000});
  await p.evaluate(()=>{S.vl11=true;garageUpdatePanel161();});
  const names=await p.evaluate(()=>Object.keys(specs)),fleet=[];
  for(const name of names){
   await p.locator('#workshopLoco032').selectOption(name);
   await p.waitForFunction(n=>garageScene4.locoKey.startsWith(n+':')&&garageScene4.counts[6]>0,name);
   const report=await p.evaluate(()=>{
    const s=garageScene4,g=s.gl;
    return {name:S.loco,front:s.counts[6],back:s.counts[7],valid:s.stockCab317.slice(1).every(q=>q.mask.every(Number.isFinite)&&q.face.every(Number.isFinite)&&q.side.every(Number.isFinite)),
     hasUniforms:!!s.loc.mask317&&!!s.loc.face317&&!!s.loc.side317&&!!s.loc.layer317,ready:s.ready,error:g.getError()};
   });
   assert.equal(report.name,name);
   assert.equal(report.front,name==='ВЛ23'?48:24);
   assert.equal(report.back,name==='ВЛ23'?0:24);
   assert(report.valid&&report.hasUniforms&&report.ready&&report.error===0,JSON.stringify(report));fleet.push(report);
  }
  await p.locator('#workshopLoco032').selectOption('2ЭС10');
  await p.waitForFunction(()=>garageScene4.locoKey.startsWith('2ЭС10:'));
  await p.locator('[data-garage-view161=cab]').tap();
  await p.waitForFunction(()=>garageScene4?.counts[8]===24&&garageLook161.mode==='cab');
  await p.locator('#garagePreview').screenshot({path:'/tmp/perm317-depot-cab.png'});
  await p.locator('[data-garage-view161=walk]').tap();
  await p.waitForFunction(()=>garageLook161.mode==='walk'&&!$('garageSticks163').hidden);
  await p.locator('[data-garage-view161=orbit]').tap();
  await p.waitForFunction(()=>garageLook161.mode==='orbit');
  await p.locator('#garagePreview').screenshot({path:'/tmp/perm317-depot-orbit.png'});
  await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption('local044');
  await p.waitForFunction(()=>garageScene4.locoKey.startsWith('ЭД4М:')&&garageScene4.counts[6]===24&&garageScene4.counts[7]===0);
  const proof=await p.evaluate(()=>{
   const s=garageScene4,g=s.gl;S.audio=false;S.music=false;
   const pixels=(clear)=>{
    const old=g.uniform1f,pass=s.loc.layer317;
    if(!clear)g.uniform1f=function(loc,x){return old.call(this,loc===pass&&x>0?pass:loc,loc===pass&&x>0?0:x)};
    try{
     if(garageFrame4)cancelAnimationFrame(garageFrame4);garageLast161=-Infinity;
     drawGarageCanvas4(5000);
     const w=garageCanvas4.width,h=garageCanvas4.height,d=new Uint8Array(w*h*4);
     g.readPixels(0,0,w,h,g.RGBA,g.UNSIGNED_BYTE,d);
     return {w,h,d}
    }finally{g.uniform1f=old}
   };
   const a=pixels(true),b=pixels(false);
   let different=0;
   for(let i=0;i<a.d.length;i+=4)if(Math.abs(a.d[i]-b.d[i])+Math.abs(a.d[i+1]-b.d[i+1])+Math.abs(a.d[i+2]-b.d[i+2])>12)different++;
   const area=a.w*a.h,layouts=new Set(),halls=new Map(),fixture={modes:[],anchor:null};let stationTests=0;
   for(const st of stops.filter(st=>!st.op)){
    garagePlace164=st.id;refreshGarageScene161(s);
    const anchor=garageVisualAnchors317(s.info);
    if(anchor.work.length!==3||!anchor.talk.every(Number.isFinite)||anchor.work.some(x=>x[1]<=0))throw Error('Missing matching sound anchors '+st.id);
    layouts.add(s.info.variant);halls.set(st.id,s.info.name);stationTests++;
   }
   for(const mode of ['orbit','walk','cab']){
    garageLook161.mode=mode;const m=buildGarageCrew161(s.info,3.54,new Mesh3D(48000));
    fixture.modes.push({mode,verts:m.count/9});
   }
   if(s.stockCab317[1].mask[1]!==1||!s.counts[6]||s.counts[7])throw Error('ЭД4М glazing differs from scheme');
   const depth=g.getParameter(g.DEPTH_WRITEMASK),blend=g.isEnabled(g.BLEND),error=g.getError();
   return {different,area,stationTests,layouts:[...layouts],modes:fixture.modes,depth,blend,error};
  });
  assert(proof.different>125&&proof.different<proof.area*.25,JSON.stringify(proof));
  assert.equal(proof.stationTests,28);
  assert.equal(proof.layouts.length,5);
  assert(proof.modes[1].verts===proof.modes[2].verts&&proof.modes[1].verts<proof.modes[0].verts,JSON.stringify(proof.modes));
  assert(proof.depth&&!proof.blend&&!proof.error);
  assert.deepEqual(errors,[]);assert.deepEqual(warnings,[]);
  console.log(JSON.stringify({fleet,proof,errors,warnings}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

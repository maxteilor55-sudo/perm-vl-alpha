const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch({executablePath:portable?await portable.executablePath():process.env.CHROMIUM_BIN||'/usr/bin/chromium',
  args:[...(portable?.args??['--no-sandbox']),'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',err=>errors.push(String(err)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8658/');
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
  if(await p.locator('#beginNewGame4').isVisible()){
   await p.locator('#startStation4').selectOption('0');await p.locator('#startLoco4').selectOption('ВЛ10');await p.locator('#startSeason4').selectOption('0');
   if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
   await p.locator('#beginNewGame4').tap();
  }
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('68');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:70000});
  const out=[];
  for(const name of ['Perm','Halt','Ekb']){
   const state=await p.evaluate(name=>{
    const km=name==='Perm'?2.62:name==='Ekb'?stops.at(-1).km-2.1:stops[16].km+.49;
    S.auto=false;S.music=false;S.audio=false;setControls(0,100);S.speed=0;S.time=name==='Ekb'?1135:790;S.season=name==='Ekb'?3:1;
    S.weatherMode='clear';S.pos=km;S.paused=true;S.quality='low';
    camera3D.mode=0;camera3D.azimuth=.76;camera3D.elevation=.75;camera3D.zoom=2.16;
    lastRenderSignature='';envCell=null;draw();
    const front=playerFront4(),dir=S.job.dir,cell=Math.floor(front/180)*180;
    const lots=settlementLots320(cell,dir,1050,1450,crossings11.map(k=>k*WORLD_PER_KM*dir));
    if(!lots.length)throw Error('Missing local scenery '+km);
    const drawn=new Mesh3D(),fn=(new Function(sceneryWorkerSource4()+'\nreturn {drawSettlement320,settlementBlueprint320,init:(state)=>S=state};'))();
    fn.init({...S});fn.drawSettlement320(drawn,lots[0],dir);
    if(!(drawn.count>=9*36&&fn.settlementBlueprint320().length>180))throw Error('Worker scenery unavailable');
    return {name,front,lots:lots.length,near:lots[0].town,kind:lots[0].type,vertices:drawn.count/9};
   },name);
   await p.waitForFunction(({front})=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-front)<330)},state,{timeout:75000});
   assert.equal(await p.evaluate(()=>GL.getError()),0);
   if(process.env.PERM_LAND_SHOTS)await p.screenshot({path:process.env.PERM_LAND_SHOTS+'-'+name+'.png'});
   out.push(state);
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

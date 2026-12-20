const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch({executablePath:portable?await portable.executablePath():process.env.CHROMIUM_BIN||'/usr/bin/chromium',
  args:[...(portable?.args??['--no-sandbox']),'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',err=>errors.push(String(err)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8657/');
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
  for(const name of ['tower','watch','mill','marker']){
   const state=await p.evaluate(name=>{
    const routeDir=S.job.dir;
    const site=lineLandmarks321().find(l=>l.type===name&&(name==='tower'?l.km<65:name==='watch'?l.km>100:l.km>265));
    const marker=name==='marker'?routeMarkerPlan321((nearCrossingRoad122?12.4:10)*WORLD_PER_KM*routeDir,routeDir).find(m=>m.type==='chainage'&&m.km>12):null;
    if(!site&&!marker)throw Error('Missing local scenery '+name);
    S.auto=false;S.music=false;S.audio=false;setControls(0,100);S.speed=0;S.time=742;S.season=name==='mill'?3:1;
    S.weatherMode='clear';S.pos=marker?marker.km-14/WORLD_PER_KM:site.km;S.paused=false;S.quality='low';
    camera3D.mode=marker?2:0;camera3D.azimuth=site?.side>0?Math.PI+.09:.09;camera3D.elevation=.23;camera3D.zoom=marker?1:1.75;
    lastRenderSignature='';envCell=null;draw();
    const front=playerFront4(),dir=S.job.dir,cell=Math.floor(front/180)*180;
    const drawn=new Mesh3D(),fn=(new Function(sceneryWorkerSource4()+'\nreturn {lineLandmarks321,drawLineLandmark321,drawTrackMarker034,routeMarkerPlan321,init:(state)=>S=state};'))();
    fn.init({...S});
    if(marker)fn.drawTrackMarker034(drawn,marker.z,marker.lane,marker.label,marker.type);
    else fn.drawLineLandmark321(drawn,site,dir);
    if(!(drawn.count>=9*36&&fn.lineLandmarks321().length>55))throw Error('Worker scenery unavailable');
    return {name,front,vertices:drawn.count/9,km:S.pos,label:marker?.label,settlement:site?.type};
   },name);
   await p.waitForFunction(({front})=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-front)<330)},state,{timeout:85000});
   assert.equal(await p.evaluate(()=>GL.getError()),0);
   if(process.env.PERM_LAND_SHOTS)await p.screenshot({path:process.env.PERM_LAND_SHOTS+'-'+name+'.png'});
   out.push(state);
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

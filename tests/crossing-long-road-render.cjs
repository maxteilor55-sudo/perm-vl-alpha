const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8653/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.locator('#menuNew').tap();
  if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
  await p.locator('#startStation4').selectOption('68');await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#startSeason4').selectOption('3');
  if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
  await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Цемент'});await p.locator('#destSelect').selectOption('0');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  const result=[];
  // Starter crossing by Mulyanka, a mountain crossing, and the western view;
  // camera modes cover the long orbit, chase, and driving cab.
  for(const [idx,time,weather,mode,quality] of [[2,780,'clear',0,'high'],[10,1380,'snow',0,'low'],[9,1380,'fog',1,'auto'],[0,780,'clear',2,'auto']]){
   const info=await p.evaluate(({idx,time,weather,mode,quality})=>{
    S.audio=false;S.music=false;S.season=3;S.quality=quality;S.time=time;S.weatherMode=weather;S.weather=true;S.speed=0;S.auto=false;S.paused=false;
    setControls(0,100);traffic4.bots=[];S.pos=crossings11[idx]+.07;
    camera3D.mode=mode;camera3D.azimuth=.32;camera3D.elevation=.65;camera3D.zoom=mode===0?2.16:1.04;
    const front=playerFront4();
    envCell=null;lastRenderSignature='';draw();
    return {front,idx,time,weather,mode,quality};
   },{idx,time,weather,mode,quality});
   await p.waitForFunction(({front,quality})=>!!sceneryActive4&&sceneryActive4.quality===quality&&Math.abs(sceneryActive4.cell*180-front)<315&&
    sceneryChunkClose4(sceneryActive4,front,S.job.dir),info,{timeout:30000});
   const evidence=await p.evaluate(info=>{
    const mesh=new Mesh3D(26500);crossing11(mesh,crossings11[info.idx],info.front,S.job.dir,info.idx);
    const long=mesh.data.some((x,i)=>i<mesh.count&&i%9===0&&Math.abs(x)>2410);
    return {...info,long,vertices:mesh.count/9,fog:weatherFog(),webgl:!contextBroken,errors:GL.getError(),renderFaultCount4};
   },info);
   assert(evidence.long&&evidence.webgl&&evidence.errors===0&&evidence.renderFaultCount4===0,JSON.stringify(evidence));
   await p.screenshot({path:'/tmp/perm318-road-'+idx+'-'+mode+'.png'});
   result.push(evidence);
  }
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify(result));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch({executablePath:portable?await portable.executablePath():process.env.CHROMIUM_BIN||'/usr/bin/chromium',
  args:[...(portable?.args??['--no-sandbox']),'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',err=>errors.push(String(err)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8656/');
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
  for(const name of (process.env.PERM_CITY_SCENES||'Perm,Ekb,Rural').split(',')){
   const state=await p.evaluate(name=>{
    const km=name==='Perm'?3.74:name==='Ekb'?stops.at(-1).km-1.72:stops.find(st=>st.name==='1478 км').km;
    // Snapshot repositioning isn't a normal train move; don't keep trains
    // from another part of the route running through this isolated fixture.
    loop=()=>{};traffic4.bots=[];traffic4.interlocks={};
    S.auto=false;S.music=false;S.audio=false;setControls(0,100);S.speed=0;S.time=745;S.season=1;
    S.weatherMode='clear';S.pos=km;S.paused=false;S.quality='low';
    playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
    dispatcher12={stationId:-1,lane:null,trackNo:0,reason:'',issuedAt:-1,serial:dispatcher12.serial};updateUI();
    camera3D.mode=0;camera3D.azimuth=.12;camera3D.elevation=.34;camera3D.zoom=2.03;
    lastRenderSignature='';envCell=null;draw();
    const front=playerFront4(),dir=S.job.dir,cell=Math.floor(front/180)*180,roads=crossings11.map(k=>k*WORLD_PER_KM*dir);
    const lots=cityDistrictLots322(cell,dir,1050,1450,roads),near=lots.filter(l=>Math.abs(l.z-front)<180),
     around=settlementLots320(cell,dir,1050,1450,roads).filter(l=>Math.abs(l.z-front)<200);
    if(name==='Rural'?near.length||around.length>1:near.length<18)throw Error('Incorrect settlement density '+JSON.stringify([name,lots.length,near.length,around.length]));
    const drawn=new Mesh3D(),fn=(new Function(sceneryWorkerSource4()+'\nreturn {drawCityDistrict322,cityDistrictPlan322,init:(state)=>S=state};'))();
    fn.init({...S});if(near.length)fn.drawCityDistrict322(drawn,near[0],dir);
    if(near.length&&(!(drawn.count>=9*36)||fn.cityDistrictPlan322().length<400))throw Error('Worker city scenery unavailable');
    return {name,front,lots:lots.length,near:near.length,smallHomes:around.length,mesh:drawn.count/9};
   },name);
   await p.waitForFunction(({front})=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-front)<330)},state,{timeout:85000});
   assert.deepEqual(await p.evaluate(()=>[GL.getError(),S.mode]),[0,'running']);
   if(process.env.PERM_CITY_SHOTS)await p.screenshot({path:process.env.PERM_CITY_SHOTS+'-'+name+'.png',timeout:85000});
   out.push(state);
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

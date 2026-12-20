const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch({executablePath:portable?await portable.executablePath():process.env.CHROMIUM_BIN||'/usr/bin/chromium',
  args:[...(portable?.args??['--no-sandbox']),'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',err=>errors.push(String(err)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8659/');
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
  if(await p.locator('#beginNewGame4').isVisible()){
   await p.locator('#startStation4').selectOption('0');
   await p.locator('#startLoco4').selectOption('ВЛ10');
   if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
   await p.locator('#beginNewGame4').tap()
  }
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('68');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:70000});
  const report=await p.evaluate(()=>{
   const st=stops.find(st=>st.name==='Ферма'),center=st.km*WORLD_PER_KM;
   S.auto=false;S.audio=false;S.music=false;setControls(0,100);S.speed=0;S.time=1259;S.season=0;S.pos=st.km;S.paused=true;S.quality='low';
   playerRoute11={stationId:st.id,lane:PLAYER_LANE4,trackNo:2,assigned:true,reason:'главный путь'};
   const b={id:2,serviceNo:6733,from:2,to:st.id,count:8,loco:'ВЛ10',dir:1,z:center-64,speed:0,wait:60,cargo:2,done:false,committedPath036:true};
   configureBotRoute4(b);traffic4.bots=[b];traffic4.interlocks={};
   if(!botConsistOnPhysicalRail1212(b))throw Error('Ферма: operator reserved an invisible road '+b.arriveLane);
   const renderer=new Function('dynamicState','head','dir',sceneryWorkerSource4()+'\nS=dynamicState;buildEnvironment3D(head,dir);return environment3D;');
   const geometry=renderer({...S},center,1),headRGB=rgb('#a7aeab'),rail=[];
   for(let i=0;i<geometry.count;i+=9)if(Math.abs(geometry.data[i+2]-b.z)<240&&
    headRGB.every((c,k)=>Math.abs(c-geometry.data[i+6+k])<.001))rail.push([geometry.data[i],geometry.data[i+2]]);
   const probes=20;
   for(let i=0;i<probes;i++){
    const z=b.z-i*5,x=trackX(z)+laneAt4(b,z);
    for(const gauge of [-.76,.76]){
     if(!rail.some(([vx,vz])=>Math.abs(vz-z)<2.2&&Math.abs(vx-(x+gauge))<.32))throw Error('No actual rail mesh under '+JSON.stringify([z,x,gauge]));
    }
   }
   camera3D.mode=0;camera3D.azimuth=.12;camera3D.elevation=.48;camera3D.zoom=1.3;
   lastRenderSignature='';envCell=null;draw();
   return {road:b.arriveLane,playerRoad:playerRouteLane11(center),probes:probes*2,physical:true};
  });
  assert.equal(report.road,-10);assert.notEqual(report.road,report.playerRoad);
  await p.waitForFunction(()=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-playerFront4())<340)},null,{timeout:75000});
  if(process.env.PERM_RAIL_SHOT)await p.screenshot({path:process.env.PERM_RAIL_SHOT});
  assert.deepEqual(errors,[]);console.log(JSON.stringify(report));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

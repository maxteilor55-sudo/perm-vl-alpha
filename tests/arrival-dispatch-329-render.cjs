const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',err=>errors.push(String(err)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8665/');
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
  if(await p.locator('#beginNewGame4').isVisible()){
   await p.locator('#startStation4').selectOption('24');await p.locator('#startLoco4').selectOption('ВЛ10');await p.locator('#startSeason4').selectOption('3');
   if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
   await p.locator('#beginNewGame4').tap();
  }
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('68');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!!S.job,undefined,{timeout:40000});
  if(await p.locator('#shiftPreparationSkip144').isVisible())await p.locator('#shiftPreparationSkip144').tap();
  const ready=await p.evaluate(()=>{
   loop=()=>{};
   for(let i=0;i<6500&&S.mode==='coupling'&&!prepShift144;i++)update(1/120);
   return [S.mode,!!prepShift144,!!GL];
  });
  assert.deepEqual(ready,['running',false,true]);
  const attempt=await p.evaluate(()=>{
   const st=stops[24],center=st.km*WORLD_PER_KM,half=stationYardLength4(st.id);
   loop=()=>{};traffic4.bots=[];traffic4.interlocks={};traffic4.commuterThroats040={};
   S.pos=st.km+.14;S.speed=0;S.auto=false;S.music=false;S.audio=false;S.paused=false;
   S.time=745;S.season=3;S.quality='low';S.weatherMode='clear';setControls(0,100);
   const b={id:923,z:center-half-130,dir:1,count:8,loco:'ВЛ10',speed:14,wait:0,cargo:passengerCargoId033,done:false};
   const plan=expressService318(b,b.z/WORLD_PER_KM);if(plan.route[plan.upcoming].id!==24)throw Error('Missing express');
   configureCommuter040(b,plan);
   const old=b.arriveLane;
   playerRoute11={stationId:st.id,lane:old,trackNo:routeTrackNumber11(st,old),reason:'Действующий путь',assigned:true};
   dispatcher12={stationId:st.id,lane:old,trackNo:playerRoute11.trackNo,reason:'Действующий путь',issuedAt:S.pos,serial:dispatcher12.serial};updateUI();
   traffic4.bots=[b];traffic4.key=S.job.from+':'+S.job.to+':'+S.completed;
   traffic4.nextPortal037=traffic4.nextCommuter040=Infinity;
   traffic4.nextPassing204=0;offerIncomingPassing204();
   const selected=b.arriveLane,front=playerFront4();
   if(selected===old)throw Error('Express not rerouted');
   let arrived=false,elapsed=0;
   for(let i=0;i<18000;i++){
    S.visualTime=i/120;const before=b.z,read=assignedArrivalSignal329(b);updateTraffic(1/120);elapsed=S.visualTime;
    if(read&&before<read.z&&b.z>=read.z&&read.aspect==='red')throw Error('Passed actual red');
    if(!traffic4.bots.includes(b)||botConflictsPlayer14(b,0))throw Error('Lost/overlapping express');
    if(b.serviceStop040===st.id){arrived=true;break;}
   }
   if(!arrived)throw Error('Express never arrived '+JSON.stringify([b.routeState,b.speed,b.z-center,selected]));
   Object.assign(camera3D,{mode:0,azimuth:.44,elevation:.42,zoom:.83});lastRenderSignature='';envCell=null;draw();
   const doors=b.expressDoors318?.doors||[],all=[-1,1].some(side=>new Set(doors.filter(q=>q.physicalSide===side).map(q=>q.slot)).size===b.count);
   return {old,selected,elapsed,front,arrived,doors:doors.length,all,playerFixed:playerFront4()===front};
  });
  assert(attempt.arrived&&attempt.playerFixed&&attempt.all,JSON.stringify(attempt));
  await p.waitForFunction(({front})=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-front)<330)},attempt,{timeout:85000});
  assert.deepEqual(await p.evaluate(()=>[GL.getError(),S.mode]),[0,'running']);
  if(process.env.PERM_ARRIVAL_SHOT)await p.screenshot({path:process.env.PERM_ARRIVAL_SHOT,timeout:85000});
  assert.deepEqual(errors,[]);console.log(JSON.stringify(attempt));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

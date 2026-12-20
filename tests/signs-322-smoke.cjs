const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error'&&/VALIDATE|shader|WebGL:/.test(e.text()))errors.push(e.text())});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8321/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#garageContract').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&stationSigns321.shader&&stationSigns321.textures.size,undefined,{timeout:70000});
 const stats=await p.evaluate(()=>{
  S.paused=true;const bad=[];let signs=0,led=0,actual=0,delay=0,attached=0,minNormal=1;
  for(const dir of [-1,1])for(const st of stops){
   S.job.dir=dir;
   const places=stationSignPlaces321(st,dir),names=places.filter(x=>!x.led),boards=places.filter(x=>x.led);
   if(names.length!==2||!st.name||names.some(p=>p.w>10||p.h>1.3))bad.push(['name',st.id,dir]);
   if(boards.length!==(st.id===0?2:st.id===68?1:0))bad.push(['terminalBoard',st.id,dir]);
   for(const a of places){
    if(a.attached)attached++;
    if(![a.x,a.y,a.z,a.w,a.h,a.ax,a.az].every(Number.isFinite))bad.push(['finite',st.id,dir,a]);
    for(let i=0;i<=12;i++){
     const x=a.x+a.w*(i/12-.5)*a.ax,z=a.z+a.w*(i/12-.5)*a.az;
     if(clearanceRanges034(z,dir,.16,st).some(([p,q])=>x+.16>p&&x-.16<q))bad.push(['clearance',st.id,dir,i,x,z]);
    }
   }
   if(boards.length){
    const boxes=terminalBoardStructures323(st,dir);
    for(const f of boards){
     if(!terminalBoardSolid323(f,boxes,dir,st))bad.push(['structureOrRailOverlap',st.id,dir,f]);
     const nearRail=Math.min(...clearanceRails034(f.z,dir,st).map(x=>Math.abs(f.x-x)));
     if(nearRail>8||nearRail<2.1)bad.push(['farFromPlatform',nearRail]);
     const yaw=trackYaw(f.z);minNormal=Math.min(minNormal,f.az*Math.cos(yaw)+f.ax*Math.sin(yaw));
    }
   }
   signs+=names.length;led+=boards.length;
   if(!boards.length)continue;
   const center=st.km*WORLD_PER_KM*dir,lanes=stationOffsetsFor4(st.id);
   S.visualTime=200;
   const train={id:201,serviceNo:'7302',serviceKey040:'express',serviceOrigin:24,count:8,cargo:passengerCargoId033,dir:1,z:center-220,speed:14,serviceStart040:0,arriveStation:st.id,arriveLane:lanes[0],to:st.id,servicePlan040:[{id:st.id,arrive:160}],serviceIndex040:0};
   traffic4.bots=[train,{...train,id:202,done:true},{...train,id:203,serviceIndex040:1}];
   let r=stationBoardRows321(st);
   if(r.length!==1||!r[0].approach||r[0].track!==1||r[0].originId!==24||r[0].serviceNo!=='7302')bad.push(['identity',r]);else actual++;
   if(r[0]?.delaySeconds>30)delay++;
   train.arriveLane=lanes[1];r=stationBoardRows321(st);
   if(r[0]?.track!==2||!r[0]?.changed)bad.push(['change',r]);
   train.speed=0;r=stationBoardRows321(st);if(r[0]?.approach||r[0]?.etaSeconds!==null)bad.push(['hold',r]);
   const destination=st.id===0?68:0;
   traffic4.bots.push({...train,id:204,serviceNo:'6812',done:false,serviceStop040:st.id,terminal040:false,serviceDestination:destination,
      departLane:lanes[1],readyVisual040:220,routeState:'passenger_stop'});
   const departure=terminalBoardDepartures323(st);
   if(departure.length!==1||departure[0].destination!==stops[destination].name||departure[0].track!==2||departure[0].seconds!==20)
    bad.push(['departures',departure]);
   traffic4.bots.at(-1).serviceOrigin=st.id;
   if(stationBoardRows321(st).some(row=>row.serviceNo==='6812'))bad.push(['ownStationArrival',st.id]);
   if(terminalBoardDepartures323(st).length!==1)bad.push(['originMustStillDepart',st.id]);
   traffic4.bots.at(-1).terminal040=true;if(terminalBoardDepartures323(st).length)bad.push(['terminalCanNotDepart',st.id]);
   traffic4.bots=[];if(stationBoardRows321(st).length||terminalBoardDepartures323(st).length)bad.push(['phantom',st.id]);
  }
  return {signs,led,actual,delay,attached,minNormal,bad};
 });
 assert.deepEqual(errors,[]);assert.deepEqual(stats.bad,[],JSON.stringify(stats));assert.equal(stats.signs,276);assert.equal(stats.led,6);assert.equal(stats.actual,4);assert.equal(stats.delay,4);assert(stats.attached>0);assert(stats.minNormal>.999999);console.log(JSON.stringify(stats));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8554/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#workshopLoco032').selectOption('2ЭС10');
  await p.locator('#garageContract').tap();await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});
  await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
  await p.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:14500});
  const route=await p.evaluate(()=>{
   const modes=[1,-1],fail=[],coverage=[],roster=Object.keys(specs),local='ЭД4М';
   S.paused=true;S.mode='running';S.quality='high';S.speed=0;S.auto=false;const base=S.job,oldBot=traffic4;
   if(base.count!==8||S.loco!=='2ЭС10')throw Error('Missing real mobile 8-coach start');
   if(typeof curvedJointReach200==='function'){
    const [a,b]=conventionalCouplerSlots070('2ЭС10',8);
    if(curvedJointReach200(0,1,a,{...b,detached:true},null,1)||
       curvedJointReach200(0,1,a,b,null,4.2)||
       curvedJointReach200(0,1,a,{...b,dist:b.dist+18},null,3))throw Error('Unsupported or genuinely detached joint accepted');
    const before=laneAt4;try{
      laneAt4=(_b,z)=>z>-17?0:5; // abrupt jump to a neighboring route between adjacent vehicle centres
      if(curvedJointReach200(0,1,a,b,{loco:'2ЭС10'},3))throw Error('Differing rail paths improperly coupled');
    }finally{laneAt4=before}
   }
   let samples=0,joints=0,min=Infinity,max=0,junctions=0,yard=0,staged=0,through=0;const variant=new Set(),lengths=new Set(),spawnPlaces=[];
   function verifyJoint(front,dir,slots,bot){
    for(let i=1;i<slots.length;i++){
     const a=couplerAnchor070(front,dir,slots[i-1],false,bot),b=couplerAnchor070(front,dir,slots[i],true,bot),d=Math.hypot(...a.map((v,k)=>v-b[k]));
     joints++;min=Math.min(d,min);max=Math.max(d,max);
     if(!(typeof curvedJointReach200==='function'?curvedJointReach200(front,dir,slots[i-1],slots[i],bot,d):Number.isFinite(d)&&d>=.065&&d<=2.18))fail.push(['coupler',S.job.dir,S.pos,S.loco,dir,i,d]);
    }
   }
   for(const routeDir of modes){
    const from=routeDir>0?0:68,to=routeDir>0?68:0;
    for(const km of [...Array.from({length:381},(_,i)=>Math.min(i,380.3)),...stops.filter(s=>!s.op).flatMap(st=>[-1.3,-.6,.6,1.3].map(d=>st.km+d).filter(k=>k>=0&&k<=380.3))]){
     S.job={...base,from,to,dir:routeDir};S.pos=km;
     playerRoute11={stationId:-1,lane:null,trackNo:0,assigned:false};
     for(const loco of [...roster,local]){
      S.loco=loco===local?'ВЛ10':loco;
      const front=playerFront4();
      for(const size of [4,8,16]){
       if(loco===local&&size>8)continue;
       verifyJoint(front,1,loco===local?emuCouplerSlots070({loco:'ВЛ10',count:size}):conventionalCouplerSlots070(loco,size,0));
      }
      if(loco!==local){
       const bot={z:front,dir:-1,loco,count:8,from:to,to:from,wait:0,speed:14,routeMode:'main',departLane:baseLaneForDir4(-1),arriveLane:baseLaneForDir4(-1)};
       verifyJoint(front,-1,conventionalCouplerSlots070(loco,8,0),bot);
      }
      samples++;
     }
    }
    S.loco='2ЭС10';S.job={...base,from,to,dir:routeDir};S.mode='running';S.pos=stops[from].km;const open=stops.filter(s=>!s.op);
    for(const s of open)for(const travelDir of modes){
     const center=s.km*WORLD_PER_KM*routeDir,track=stationSpawnLane125(s,travelDir,2);
     const bot={id:1001,z:center+travelDir*72,dir:travelDir,count:8,loco:'2ЭС10',cargo:passengerCargoId033,departStation:s.id,departLane:track,arriveStation:s.id,arriveLane:track,from:s.id,to:s.id};
     const berth=stationSpawnBerth165(bot);
     if(berth)junctions++;
     for(const side of modes){
      const throat=throatCenter4(s,side);
      for(const offset of [-52,0,52]){
       const danger={...bot,z:throat+offset}; // include a nose, a middle and a tail around the protected throat
       if(stationSpawnBerth165(danger))fail.push(['blocked throat berth',s.id,routeDir,travelDir,offset]);
      }
     }
    }
    for(const s of open.filter(yardMajor045))for(const seed of [11,33,81]){
     const cold=s.id===from;
     if(!cold&&(s.km-stops[from].km)*routeDir<=15)continue;
     S.job={...base,from:cold?s.id:from,to,dir:routeDir,yardSeed158:seed};S.pos=cold?s.km:s.km-15*routeDir;S.visualTime=0;
     traffic4={key:'fixture',seed,bots:[],serial:0,seen:new Set(),interlocks:{}};
     playerRoute11={stationId:-1,lane:null,trackNo:0,assigned:false};
     stageYard045(s,cold);const bots=yardStockLive045();
     if(cold&&bots.length){spawnPlaces.push([routeDir,s.id,seed,bots.length]);staged+=bots.length}
     if(!cold&&bots.length)through++;
     for(const b of bots){
      const rr=botRange4(b),throats=modes.map(d=>throatCenter4(s,d));
      if(throats.some(tc=>overlaps4(rr,[tc-68,tc+68]))||!yardRailRange045(b,b.departLane)||overlapPlayer1211(b,86))fail.push(['invalid staged stock',routeDir,s.id,b.id,b.z]);
      variant.add([s.id,b.departLane,Math.round(b.z)].join(':'));lengths.add(b.count);yard++;
     }
     coverage.push([routeDir,s.id,seed,bots.length]);
    }
   }
   traffic4=oldBot;S.job=base;
   return {fail:fail.slice(0,20),failCount:fail.length,samples,joints,min,max,junctions,yard,staged,through,variation:variant.size,lengths:[...lengths],coverage:coverage.length,spawnPlaces,gl:GL.getError()}
  });
  assert.equal(route.gl,0);assert(route.samples>6000&&route.junctions>80&&route.variation>10,JSON.stringify(route));assert.deepEqual(errors,[]);
  console.log(JSON.stringify(route));assert.equal(route.failCount,0);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

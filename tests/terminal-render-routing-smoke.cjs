const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8544/');
  await p.waitForFunction(()=>typeof GL!=='undefined'&&typeof renderTraffic3D==='function');
  const results=await p.evaluate(()=>{
   loop=()=>{};
   if(!GL&&!init3D())throw Error('Missing WebGL');
   S.paused=true;S.audio=false;S.music=false;S.speed=0;S.auto=false;S.mode='running';S.reverse=1;
   const observations=[];
   // Each actual renderer submission must use dispatch coordinates for that
   // vehicle, including its body and yaw on curves, in either orientation.
   const submit=instanceBot4,visible=visibleTrainVehicle065;
   const faults=[];
   let expected,counts;
   instanceBot4=(model,bot,z,flip,lead)=>{
    const lane=laneAt4(bot,z),yaw=routeYawForBot4(bot,z),want=expected.get(bot.id+':'+z);
    counts[bot.emu?'emu':'regular']++;
    if(!want||Math.abs(lane-want[0])>1e-8||Math.abs(yaw-want[1])>1e-8)
     faults.push({geo:S.job?.dir??null,bot:bot.id,z,lane,want});
    return submit(model,bot,z,flip,lead);
   };
   visibleTrainVehicle065=()=>true;
   try{
    for(const dir of [-1,1]){
     const st=dir===1?stops[0]:stops.at(-1),to=dir===1?stops.at(-1).id:stops.find(s=>s.name==='Первоуральск').id;
     const sides=new Set(),sizes=[],submission={emu:0,regular:0};
     for(let seed=1;seed<=24;seed++){
      S.pos=st.km;S.visualTime=0;S.season=seed%4;S.quality='auto';
      S.job={from:st.id,to,dir,count:8,cargo:passengerCargoId033,yardSeed158:seed};
      resetTraffic4();refreshInterlocks4();
      const f=playerFront4(),job=S.job;
      const parked=yardStockLive045().filter(b=>b.departStation===st.id);
      if(new Set(parked.map(b=>b.departLane)).size!==parked.length)
       throw Error('Two staged trains share a road '+st.name+' '+seed);
      for(const b of parked){
       sides.add(b.departLane);
       if(!yardRailRange045(b,b.departLane)||overlapPlayer1211(b,0))
        throw Error('Invalid berth '+st.name+' '+seed);
      }
      for(const b of traffic4.bots)if(overlapPlayer1211(b,0)||anyBotOverlap1211(b,0))
       throw Error('Physical overlap at start '+st.name+' '+seed);
      const signal=nextSignal4();
      if(signal.aspect==='red')throw Error('Occupied fresh player exit '+st.name+' '+seed+' '+JSON.stringify(signal));
      sizes.push(parked.length);
      // Trace a representative subset of initial scenes on each side.
      if(seed>5)continue;
      expected=new Map();counts=submission;
      for(const b of traffic4.bots){
       if(b.done||Math.abs(b.z-f)>AI_VIEW4+472)continue;
       const length=b.loco==='ВЛ23'?23:39;
       const dist=isCommuterEmu040(b)?emuConsist040(b).map(m=>m.dist):
        [...Array.from({length:b.count},(_,i)=>length+i*13.8),...(b.loco==='ВЛ23'?[8]:[24,8])];
       for(const d of dist){
        const z=b.z-d*b.dir;
        expected.set(b.id+':'+z,[laneAt4(b,z),routeYawForBot4(b,z)]);
       }
      }
      renderTraffic3D(f,dir);
      if(S.job!==job)throw Error('Renderer forgot to restore the current job');
     }
     observations.push({dir,station:st.name,sizes,sidings:[...sides],submission});
    }
   }finally{instanceBot4=submit;visibleTrainVehicle065=visible;}
   return {faults:faults.slice(0,8),faultCount:faults.length,observations};
  });
  console.log(JSON.stringify(results));
  assert.equal(results.faultCount,0,'Rendered road must agree with physical road');
  for(const obs of results.observations){
   assert(obs.submission.regular>0);assert(obs.sidings.length>=3);
   if(obs.dir===-1)assert(obs.sizes.every(n=>n>=2),'Cold major terminal starts need two distinct occupied sidings');
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8540/');
 const result=await p.evaluate(()=>{
 const st=stops[28],tc=throatCenter4(st,1),exit=stationExitSignalZ4(st,1),center=st.km*WORLD_PER_KM;
 S.pos=103;S.job={from:0,to:68,dir:1,count:4,cargo:passengerCargoId033,passengerAll044:true};S.mode='running';S.paused=true;S.reverse=1;
 const actual={id:324,z:30645,dir:1,count:6,loco:'ВЛ10',speed:0,wait:.25,cargo:10,done:false,from:28,to:32,departStation:28,departLane:-10,arriveStation:32,arriveLane:-5};
 const protectedBot={...actual,id:315,z:30550,departLane:-15};
 traffic4.bots=[protectedBot];traffic4.interlocks={'28:1':{owner:315,stationId:28,side:1,tc}};traffic4.commuterThroats040={'28:1':{id:315,stationId:28,side:1,tc}};
 const safe={...actual,id:336,z:center-5},infraOnly={...actual,id:337,z:exit+10};
 const births={danger:stationSpawnClear125(actual),safe:stationSpawnClear125(safe),beyondExit:stationSpawnClear125(infraOnly)};
 const noMutation=traffic4.bots.length===1&&traffic4.bots[0]===protectedBot&&protectedBot.z===30550&&routeInterlockOwner4(28,1)===315;
 const variants=[];
 if(typeof stationSpawnBerth165==='function')for(const s of stops.filter(s=>!s.op))for(const d of [1,-1]){
   const k=s.km*WORLD_PER_KM,valid={...actual,departStation:s.id,z:k+d*52,dir:d,count:4};
   for(const front of [throatCenter4(s,-1)+13,throatCenter4(s,1)-13]){
    if(stationSpawnBerth165({...valid,z:front}))throw Error('Admitted physical turnout content '+s.id);
   }
   variants.push(stationSpawnBerth165(valid));
 }
 return {births,noMutation,tc,exit,range:botRange4(actual),fixtures:variants.length,valid:variants.filter(Boolean).length};
 });
 assert.deepEqual(result.births,{danger:false,safe:true,beyondExit:false});assert(result.noMutation);
 assert.equal(result.fixtures,56);assert(result.valid>=52);
 console.log('PASS complete consist behind its exit without stealing prior reservations',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

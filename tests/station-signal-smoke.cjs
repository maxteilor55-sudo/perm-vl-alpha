const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=process.env.PERM_URL||'http://127.0.0.1:8419/';
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.goto(url);
 await p.locator('#menuNew').click();
 await p.locator('#beginNewGame4').click();
 await p.locator('#acceptBtn').click();
 const results=await p.evaluate(()=>{
  const originals={bots:traffic4.bots,locks:traffic4.interlocks,job:{...S.job},state:{...playerRoute11},signalModel4};
  const failures=[];const check=(condition,label)=>{if(!condition)failures.push(label)};
  let checked=0,ghosts=0,drawn=0;
  try {
   traffic4.bots=[];traffic4.interlocks={};
   // Isolate signal direction and lock behavior from the separate freight-reception permission.
   S.job.cargo=passengerCargoId033;
   for(const contractDir of [-1,1]){
    S.job.dir=contractDir;
    for(const st of stops.filter(st=>!st.op)){
     const selected=stationPlayerLanes12(st).find(x=>x<PLAYER_LANE4-4);
     for(const route of [null,selected]){
      playerRoute11.stationId=route==null?-1:st.id;playerRoute11.lane=route;
      for(const facing of [-1,1]){
       for(const kind of ['entry','exit']){
        const sig=stationSignalDescriptor031(st,facing,kind),front=sig.z-facing*5,label=[st.name,contractDir,facing,kind,route].join('/');
        const actual=nextSignal4(front,facing);
        check(actual.z===sig.z&&actual.kind===kind&&actual.distance===5,label+' canonical next');
        check(Math.abs(sig.lateral-playerRouteLane11(sig.z))<.00001,label+' mast on its track');
        const otherSide=throatKey4(st.id,-sig.side);
        traffic4.interlocks[otherSide]={owner:741};
        check(nextSignal4(front,facing).aspect==='green',label+' unrelated lock');
        delete traffic4.interlocks[otherSide];
        const gate=throatKey4(st.id,sig.side);
        traffic4.interlocks[gate]={owner:741};
        check(nextSignal4(front,facing).aspect==='red',label+' own lock');
        traffic4.interlocks[gate]={owner:'player'};
        check(nextSignal4(front,facing).aspect==='green',label+' allowed actor');
        delete traffic4.interlocks[gate];
        const dry=nextSignal4(sig.z+facing*1,facing);
        check(dry.z!==sig.z,label+' passed mast');
        checked++;
       }
      }
     }
     const center=st.km*WORLD_PER_KM*contractDir;
     for(let front=center-780;front<=center+780;front+=27)for(const facing of [-1,1]){
      const sig=nextSignal4(front,facing);
      if(sig.kind==='block'){check(!nearStationSignal4(sig.z),st.name+' no invisible block mast');ghosts++}
     }
    }
   }
   const st=stops.find(x=>!x.op&&x.id!==0&&stationPlayerLanes12(x).some(l=>l<PLAYER_LANE4-4));
   playerRoute11.stationId=st.id;playerRoute11.lane=stationPlayerLanes12(st).find(x=>x<PLAYER_LANE4-4);
   S.job.dir=1;S.reverse=1;
   const sig=stationSignalDescriptor031(st,1,'exit'),front=sig.z-25;
   const lock=throatKey4(st.id,sig.side);traffic4.interlocks[lock]={owner:707};
   const visible=[];
   signalModel4=(_mesh,z,aspect,lane,direction)=>visible.push({z,aspect,lane,direction});
   renderTraffic3D(front,1);
   const matching=visible.filter(q=>q.z===sig.z&&q.direction===1&&Math.abs(q.lane-sig.lateral)<.01);
   check(matching.length===1&&matching[0].aspect==='red','one actual draw mast and it agrees with HUD');
   drawn=visible.length;
  }finally{traffic4.bots=originals.bots;traffic4.interlocks=originals.locks;S.job=originals.job;Object.assign(playerRoute11,originals.state);signalModel4=originals.signalModel4}
  return {failures,checked,main:stops.filter(x=>!x.op).length,ghosts,drawn};
 });
 console.log(JSON.stringify(results));
 assert.deepEqual(results.failures,[]);
 assert.ok(results.checked>400&&results.ghosts>100&&results.drawn>0);
 assert.deepEqual(errors,[]);
 console.log('PASS station signal positions, right throat lock, no ghost block masts, canonical selected-route render, both contract orientations and travel directions');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

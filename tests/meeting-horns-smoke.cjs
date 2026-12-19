const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!prepShift144&&!!S.job);
  const x=await p.evaluate(()=>{
   loop=()=>{};S.paused=true;S.pos=24;S.mode='running';S.job.count=1;S.loco='ВЛ23';S.auto=true;S.reverse=1;
   const events=[],result=[],original=shortTrainSalute101,oldLane=laneAt4,oldPlayerLane=playerRouteLane11;
   laneAt4=()=>5;playerRouteLane11=()=>0;
   shortTrainSalute101=(key,loco,volume,bot)=>{events.push({key,bot:bot?.id,at:bot?.z});return true};
   try{
    for(const direction of [1,-1]){
     S.reverse=direction;const range=playerRange4(),f=playerFront4();
     const head=direction===1?f:range[0],tail=direction===1?range[0]:range[1],b={id:5,z:head+240*direction,dir:-direction,speed:30,loco:'ВЛ10'},q=makeBotAudio101(S.job);
     let t=.1;for(let i=0;i<80;i++){
      const before={z:b.z,playerDirection:direction,meetDelta:(b.z-head)*direction,tailDelta:(b.z-tail)*direction};
      t+=.14;b.z-=4.2*direction;
      botMeetAudio101(q,b,f,t,before);
     }
     result.push({direction,relative:events.slice(-2).map((e,i)=>({key:e.key,gap:(e.at-(i?tail:head))*direction})),
       stationAway:(b.z=head+78*direction,!closeMeetStationHorn149(b,f,range,direction)),stationNear:(b.z=head+15*direction,closeMeetStationHorn149(b,f,range,direction))});
    }
    return {events,result,gl:GL.getError(),button:typeof $('hornBtn').onclick};
   }finally{shortTrainSalute101=original;laneAt4=oldLane;playerRouteLane11=oldPlayerLane}
  });
  assert.equal(x.events.length,4);assert(x.events.every(a=>a.bot===5));
  for(const s of x.result){
   assert.deepEqual(s.relative.map(e=>e.key),['meetHorn101','meetTail101']);
   assert(s.relative[0].gap<=22&&s.relative[0].gap>=-9&&s.relative[1].gap<=0&&s.relative[1].gap>-8);
   assert(s.stationAway&&s.stationNear);
  }
  assert.equal(x.button,'function');assert.equal(x.gl,0);assert.deepEqual(errors,[]);
  console.log('PASS autonomous bot near head/tail both directions, no player response, no duplicate adjacent station horn',x.result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

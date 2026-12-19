const assert=require('node:assert/strict'),{chromium}=require('playwright'),path=require('node:path');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const url=process.argv[2]||process.env.PERM_URL||'file://'+path.resolve(__dirname,'../index.html');
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.waitForFunction(()=>typeof platformFlow300==='function');
 const stats=await p.evaluate(()=>{
  let samples=0,halts=0,eventSlabs=0,maxMove=0;
  let time=0;
  for(const dir of [-1,1])for(const st of stops)for(const slab of paxSlabs061(st,dir)){
   const length=slab.length,blocked=[];
   if(st.op){const shelter=st.id%2?5:-5,bridge=st.id%2?12:-12;blocked.push([shelter-3.1,shelter+3.1],[bridge-2,bridge+2]);}
   else for(let z=-Math.floor((length-8)/44)*22;z<=length*.5-4;z+=22)blocked.push([z-.76,z+.76]);
   const platform={...slab,platformNo:slab.index,blocked,population:platformLayout041(st.id,slab.index,slab.width,length,'auto',st.op,blocked)};
   const indices=platformActors300(platform);
   for(const kind of ['idle','event']){
    const i=indices[kind];if(i<0)continue;
    if(st.op&&kind==='idle')halts++;
    if(kind==='event')eventSlabs++;
    const person=platform.population[i],event=kind==='event'?{kind:st.id%2?'arrival':'departure',eventVisualTime:0}:null;
    let before=person.along,elapsed=0;
    for(let j=0;j<=540;j++){
     const t=j/15,a=platformFlow300(platform,i,t,event,false),again=platformFlow300(platform,i,t,event,false);
     if(a.along!==again.along||a.moving!==again.moving)throw Error('nondeterministic');
     if(Math.abs(a.along)>length*.5-1.08||blocked.some(([f,b])=>a.along>f-.63&&a.along<b+.63))throw Error('off safe platform at '+st.id);
     for(const q of platform.population){if(q===person)continue;if(Math.abs(a.along-q.along)<(q.half||0)+.54)throw Error('crossed waiting pocket at '+st.id);}
     if(j&&Math.abs(a.along-before)*15>1.55)throw Error('walking jump at '+st.id);
     if(platformFlow300(platform,i,t,event,true).along!==person.along)throw Error('player boarding exclusion');
     before=a.along;elapsed=Math.max(elapsed,Math.abs(a.along-person.along));samples++;
    }
    maxMove=Math.max(maxMove,elapsed);time+=elapsed;
   }
  }
  S.job={from:24,to:9,dir:-1,count:16,cargo:3};
  S.pos=stops[24].km;const front=playerFront4();
  const st=stops[24],slabs=paxSlabs061(st,-1).map(s=>({...s,platformNo:s.index,population:platformLayout041(st.id,s.index,s.width,s.length,'auto')}));
  const hold={kind:'arrival',stationId:st.id,z:front,eventVisualTime:0,lane:-5};
  traffic4.commuterEvents040=[hold];
  const active=platformNearEvents300(slabs,front,6,-1,[]);
  if(active?.size!==1||[...active.values()][0]!==hold)throw Error('actual arrival did not pick a platform');
  if(platformNearEvents300(slabs,front,6,-1,[{slab:{stationId:st.id}}]))throw Error('event bypassed player boarding guard');
  if(platformNearEvents300(slabs,front,30,-1,[]))throw Error('stale event remained visible');
  const express={...hold,kind:'departure',passenger:true,eventVisualTime:3};
  const freight={...hold,kind:'departure',passenger:false,eventVisualTime:4};
  traffic4.stationMovements300=[express,freight];
  const newest=platformNearEvents300(slabs,front,6,-1,[]);
  if(newest?.size!==1||[...newest.values()][0]!==express)throw Error('Passenger departure was not chosen over freight');

  const budget=selectAmbientPeople062(slabs,12,260,front,playerTrackX4(front),[]).length;
  return {samples,eventSlabs,halts,maxMove,totalMovement:time,budget};
 });
 assert(stats.samples>10000&&stats.eventSlabs>20&&stats.halts>25&&stats.maxMove>=3&&stats.budget<=12,JSON.stringify(stats));
 assert.deepEqual(errors,[]);console.log(stats);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

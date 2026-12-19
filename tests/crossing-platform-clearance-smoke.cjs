const assert=require('node:assert/strict');
const {chromium}=require('playwright');

(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
  await page.goto(process.env.PERM_URL||'http://127.0.0.1:8633/',{waitUntil:'domcontentloaded'});
  const audit=await page.evaluate(()=>{
   const anchors=[6.6,17.2,31.5,47.8,61.2,78.4,92.8,116.4,139.5,159.2,181.8,204.1,224.6,248.7,272.8,295.6,320.2,344.4,365.5];
   function intersects(a,b){
    for(const shape of [a,b])for(let i=0;i<shape.length;i++){
     const [x,z]=shape[i],[x1,z1]=shape[(i+1)%shape.length],d=[z-z1,x1-x];
     const aa=a.map(v=>v[0]*d[0]+v[1]*d[1]),bb=b.map(v=>v[0]*d[0]+v[1]*d[1]);
     if(Math.max(...aa)<=Math.min(...bb)||Math.max(...bb)<=Math.min(...aa))return false;
    }
    return true;
   }
   function exactDecks(p){
    const L=p.length*.5,w=p.width*.5,n=Math.ceil(p.length/2);
    const pt=(a,t)=>{
     const x=a+paxDeckX150(p,p.z+t*p.cs)-p.x;
     return [p.x+x*p.cs+t*p.sn,p.z-x*p.sn+t*p.cs];
    };
    return Array.from({length:n},(_,i)=>{
     const a=-L+p.length*i/n,b=-L+p.length*(i+1)/n;
     return [pt(-w,a),pt(-w,b),pt(w,b),pt(w,a)];
    });
   }
   const result={stops:stops.length,roadCount:crossings11.length,shifted:crossings11.flatMap((k,i)=>k===anchors[i]?[]:[[anchors[i],+k.toFixed(3)]]),old:[],intersections:[],checkedPairs:0,closedChecks:0,deckCount:0,staleWorker:false};
   for(const dir of [1,-1]){
    const decks=stops.flatMap(st=>paxSlabs061(st,dir).map(p=>({st,p,quads:exactDecks(p)})));
    result.deckCount+=decks.length;
    for(const [list,key] of [[anchors,'old'],[crossings11,'intersections']]){
     for(const km of list){
      const road=[[-320,-6.8],[-320,6.8],[320,6.8],[320,-6.8]].map(([x,z])=>crossingFlatPoint122(km*WORLD_PER_KM*dir,x,z));
      for(const {st,quads} of decks){
       if(key==='intersections')result.checkedPairs++;
       if(Math.abs(st.km-km)<3&&quads.some(q=>intersects(road,q)))result[key].push({dir,km,station:st.name});
      }
     }
    }
   }
   const saved={...S},bots=traffic4.bots;
   try{
    S.mode='running';S.reverse=1;S.loco='ВЛ10';traffic4.bots=[];
    for(const dir of [1,-1]){
     S.job={...saved.job,from:dir===1?0:68,to:dir===1?68:0,count:16,dir};
     for(let i=0;i<crossings11.length;i++){
      const km=crossings11[i],z=km*WORLD_PER_KM*dir;
      S.pos=km-dir*.4;
      const road=crossingRoadState122(i,dir);
      if(road.z!==z||road.profile.z!==z||!crossingClosed125(z))throw Error('wrong crossing approach '+i+'/'+dir);
      const car=road.lanes[1].cars[0];car.q=-32;car.speed=5;
      for(let j=0;j<90;j++)stepCrossingLanes122(road,.1,true);
      if(car.q>-21.8||road.gate!==0)throw Error('queue crosses a closed gate '+i);
      S.pos=km+dir*2.7;
      if(crossingClosed125(z))throw Error('gate did not clear behind train '+i);
      for(let j=0;j<30;j++)stepCrossingLanes122(road,.1,false);
      if(road.gate<.95)throw Error('gate remained shut '+i);
      result.closedChecks++;
     }
    }
   }finally{S=saved;traffic4.bots=bots}
   result.staleWorker=!sceneryWorkerSource4().includes('const crossings11='+JSON.stringify(crossings11));
   return result;
  });
  console.log(JSON.stringify(audit));
  assert.equal(audit.stops,69);
  assert.equal(audit.roadCount,19);
  assert.ok(audit.old.some(x=>x.station==='Мулянка'),'baseline must reproduce the photographed overlap');
  if(process.env.EXPECT_BASELINE==='1'){assert.ok(audit.intersections.some(x=>x.station==='Мулянка'));return}
  assert.deepEqual(audit.intersections,[]);
  assert.equal(audit.closedChecks,38);
  assert.equal(audit.staleWorker,false);

  // Rebuild the actual Mulyanka scene via the production worker as well.
  for(const dir of [1,-1]){
   const scene=await page.evaluate(dir=>new Promise((resolve,reject)=>{
    const u=URL.createObjectURL(new Blob([sceneryWorkerSource4()],{type:'text/javascript'})),w=new Worker(u);
    URL.revokeObjectURL(u);const timer=setTimeout(()=>{w.terminate();reject(Error('worker timeout'))},16000);
    const end=()=>{clearTimeout(timer);w.terminate()};
    w.onerror=e=>{end();reject(Error(e.message))};
    w.onmessage=e=>{const {parts,platforms}=e.data;end();resolve({roadSceneParts:parts.length,mulyankaDecks:platforms.filter(p=>p.stationId===9).length})};
    w.postMessage({front:stops[9].km*WORLD_PER_KM*dir,dir,state:{quality:'low',season:1,time:1099,job:{to:dir===1?68:0,dir}}});
   }),dir);
   console.log({dir,scene});
   assert.ok(scene.roadSceneParts>0&&scene.mulyankaDecks>0);
  }
  assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

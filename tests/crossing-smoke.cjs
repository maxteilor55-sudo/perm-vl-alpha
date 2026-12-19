const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8417/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click({timeout:15000});
 await p.locator('#beginNewGame4').click();
 await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running',undefined,{timeout:30000});
 const state=await p.evaluate(()=>{
  const saved={S:{...S},bots:traffic4.bots};
  const result={};try{
  const k=crossings11[0],z=k*WORLD_PER_KM;
  S.mode='running';S.pos=k-3;S.job={...S.job,dir:1,count:32};S.reverse=1;
  traffic4.bots=[];
  const r=crossingRoadState122(0,1);
  const c=r.lanes[0].cars[1];c.q=-18;c.speed=8;
  const queued=r.lanes[1].cars[0];queued.q=-31;queued.speed=4;
  const caughtStart=[c.q,queued.q];
  stepCrossingLanes122(r,.1,true);
  result.red={red:r.red,gate:r.gate,positions:[c.q,queued.q]};
  if(c.q<caughtStart[0]||queued.q<caughtStart[1]||Math.abs(c.q-caughtStart[0])>1.5||Math.abs(queued.q-caughtStart[1])>1.5)throw Error('car teleported on closure');
  for(let i=0;i<125;i++)stepCrossingLanes122(r,.1,true);
  result.closed={gate:r.gate,canClear:c.q>20,queueLead:Math.max(...r.lanes[1].cars.filter(o=>o.q<-20).map(o=>o.q))};
  if(r.gate!==0||c.q<20||queued.q>-21.8)throw Error('crossing or queue unsafe');
  const stop=queued.q;for(let i=0;i<20;i++)stepCrossingLanes122(r,.1,false);
  result.reopened={gate:r.gate,queueMoved:queued.q>stop};
  if(!result.reopened.queueMoved||r.gate<.9)throw Error('queue stayed stuck');
  const parked={id:999,dir:1,z:z+50,count:16,loco:'ВЛ10',done:false,routeState:'parked'};
  traffic4.bots=[parked];result.parkedOverRail=crossingClosed125(z);
  parked.z=z-160;result.parkedAway=crossingClosed125(z);
  S.pos=k+.25;result.heldByPlayerTail=crossingClosed125(z);
  S.pos=k+3;result.clearAfterTail=!crossingClosed125(z);
  let minSideGap=Infinity,maxGrade=0,deckSamples=0;
  for(const dir of[1,-1]){S.job.dir=dir;for(const quality of['low','auto','high']){
   S.quality=quality;for(const k of crossings11){
    const zz=k*WORLD_PER_KM*dir,p=crossingProfile122(zz);
    for(let x=-320;x<=320;x+=4){
     const y=crossingDeckY122(p,x);if(!Number.isFinite(y))throw Error('invalid road profile');
     if(Math.abs(x)>40)for(const lz of[-5.3,0,5.3]){
      const [wx,wz]=crossingFlatPoint122(zz,x,lz);
      minSideGap=Math.min(minSideGap,y-crossingGround122(wx,wz));
     }
     if(x>-320)maxGrade=Math.max(maxGrade,Math.abs(y-crossingDeckY122(p,x-4))/4);
     deckSamples++;
    }
    const a=crossingRoadPoint122(p,-5,.5),b=crossingRoadPoint122(p,5,.5);
    if(Math.abs(a[1]-trackHeight(zz)-.22)>1e-6||Math.abs(b[1]-trackHeight(zz)-.22)>1e-6)throw Error('deck does not sit below rail top');
   }
  }}
  result.deck={minSideGap,maxGrade,deckSamples};return result;
  }finally{S=saved.S;traffic4.bots=saved.bots}
 });
 console.log(state,errors);
 assert.deepEqual(errors,[]);
 assert.equal(state.parkedOverRail,true);assert.equal(state.parkedAway,false);
 assert.equal(state.heldByPlayerTail,true);assert.equal(state.clearAfterTail,true);
 assert.ok(state.deck.minSideGap>0,'profile must not intersect near terrain');
 const worker=await p.evaluate(()=>new Promise(resolve=>{
  const url=URL.createObjectURL(new Blob([sceneryWorkerSource4()],{type:'text/javascript'})),w=new Worker(url); URL.revokeObjectURL(url);
  const end=result=>{w.terminate();resolve(result)};
  w.onerror=e=>end({error:e.message,line:e.lineno});w.onmessage=e=>end({count:e.data.data.length});
  w.postMessage({front:0,dir:1,state:{season:3,quality:'low',time:760,job:{to:5,dir:1}},junction:null});setTimeout(()=>end({timeout:true}),5000);
 }));console.log('worker diagnostics',worker);
 await p.evaluate(()=>{S.pos=crossings11[0]-.05;S.paused=false;S.weather=false;S.time=830;envCell=null;lastRenderSignature='';camera3D.mode=0;camera3D.azimuth=.86;camera3D.zoom=.9;draw();S.paused=false});
 await p.waitForTimeout(1000);
 const render=await p.evaluate(()=>({webgl:!contextBroken&&!!GL,renderFaultCount4,sceneryWorkerFailed4,roadVertices:crossingMesh125.count/9}));
 console.log(render);assert.equal(render.webgl,true);assert.equal(render.renderFaultCount4,0);assert.ok(render.roadVertices>0);
 await p.locator('#world').screenshot({path:'/tmp/perm-level-crossing.jpg'});
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.PERM_URL||'file://'+path.resolve(process.argv[2]||'/tmp/perm-pax069-test.html'));
 await page.locator('#menuFullRoute').tap();
 await page.locator('#cargoSelect').selectOption('local044');
 await page.locator('#destSelect').selectOption('24');
 await page.locator('#acceptBtn').tap();
 await page.evaluate(()=>{
  closeModal();S.mode='running';S.audio=false;S.speed=0;S.brake=100;S.auto=false;S.paused=false;
  resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;
  window.place069=id=>{
   const st=stops[id];S.speed=0;S.throttle=0;
   for(let delta=-.02;delta<=.10;delta+=.004){
    S.pos=localGoal044(st)+delta;
    if(playerBoardingDoors061(st).length&&segmentInfo().near.id===id){updateUI();return;}
   }
   throw Error('Could not physically align doors at stop '+id);
  };
  place069(1);
 });
 await page.locator('#unloadBtn').tap();
 await page.evaluate(()=>{unload();for(let i=0;S.passengerAlight>0&&i<900;i++)update(.1);if(S.passengerAlight)throw Error('1436 close timeout');paxVisitSeed069(S.job,2);paxVisualSeeds069.get(S.job).set(2,131);place069(2)});
 const waiting=await page.evaluate(()=>paxPlatformActors069(playerFront4()).filter(q=>q.boarding));
 assert(waiting.length>=1&&waiting.every(q=>q.stage==='waiting'),'waiting residents exist before pressing open');
 await page.screenshot({path:'/tmp/perm-bakharevka-pax-wait.png'});
 await page.locator('#unloadBtn').tap();
 const result=await page.evaluate(seed=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  const j=S.job,tx=j.boarding061;
  check(tx?.id===2&&tx.off>0&&tx.on>0,'Expected both alighting and boarding at Baharevka');
  const crossSeeds=new Set();
  const snapshots=new Map(),edges=paxTxnEvents061(tx).events,stageBySeed=new Map();
  let active=[];
  for(let i=0;i<4000;i++){
   const prev=active;active=paxPlatformActors069(playerFront4());
   check(active.length<=24,'actor cap');
   for(const q of active){
    let st=stageBySeed.get(q.seed);if(!st){st=new Set();stageBySeed.set(q.seed,st)}st.add(q.stage);
    if(q.stage==='crossing'||q.stage==='inside')crossSeeds.add(q.seed);
    const old=prev.find(r=>r.seed===q.seed);if(old&&i>0)check(Math.hypot(q.x-old.x,q.y-old.y,q.z-old.z)<.43,'teleported '+q.seed+' '+old.stage+' to '+q.stage);
   }
   if(i===0)check(active.some(q=>q.seed===seed),'Waiting identity changed on opening');
   if(i===10)unload();
   if(!S.passengerAlight)break;
   update(.025);
  }
  check(!S.passengerAlight,'did not close');
  check(crossSeeds.size===edges.length,'not all '+ edges.length+' crossings rendered: '+ crossSeeds.size);
  const post=paxPlatformActors069(playerFront4()).filter(q=>!q.boarding);
  check(post.length>0&&post.every(q=>q.stage==='leaving'||q.stage==='platform'),'alighters absent after closure');
  check(stageBySeed.get(seed)?.has('approach')&&stageBySeed.get(seed)?.has('crossing')&&stageBySeed.get(seed)?.has('inside'),'missing boarded actor stages');
  check(!active.some(q=>q.seed===seed),'boarded actor alive outside after closure');
  for(const q of post)check(stageBySeed.get(q.seed)?.has('inside')&&stageBySeed.get(q.seed)?.has('crossing'),'alighter materialized on platform');
  check(j.passengerLedger061[2].on===tx.on&&j.passengerLedger061[2].off===tx.off,'ledger total altered');
  S.pos+=.020;S.visualTime+=.25;
  const departure=paxPlatformActors069(playerFront4());
  check(post.every(q=>departure.some(r=>r.seed===q.seed)),'departure removed platform alighters');
  return {on:tx.on,off:tx.off,animated:stageBySeed.size,departures:departure.length};
 },waiting[0].seed);
 await page.screenshot({path:'/tmp/perm-bakharevka-pax-depart.png'});
 assert.deepEqual(errors,[]);
 console.log(result);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

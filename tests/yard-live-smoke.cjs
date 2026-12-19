const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:411,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8533/perm-vl-yard-live/');
 await p.locator('#menuNew').tap();await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#beginNewGame4').tap();await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
 const initial=await p.evaluate(()=>{
  S.paused=true;S.auto=true;const st=stops[0],pick=yardStockLive045().filter(b=>b.departStation===0);
  if(pick.length<2)throw Error('Station lacks visible parked material');
  if(S.job.count!==8||S.loco!=='2ЭС10'||S.pos!==0)throw Error('User start not reproduced');
  for(const a of pick){
   const r=botRange4(a);
   if(a.departLane> -60||a.departLane< -72||a.z>170||r[0]<8||!yardRailRange045(a,a.departLane)||overlapPlayer1211(a,86))throw Error('Spawn missed physical visible berth');
   if([-1,1].some(side=>{const tc=throatCenter4(st,side);return overlaps4(r,[tc-68,tc+68])}))throw Error('Yard blocks throat');
  }
  if(new Set(pick.map(a=>a.departLane)).size!==pick.length)throw Error('Repeated siding');
  refreshInterlocks4();const initial=nextSignal4();
  return {count:pick.length,lanes:pick.map(b=>b.departLane),signal:initial.aspect,loco:S.loco,cars:S.job.count,parked:pick.map(x=>x.z)};
 });
 assert.equal(initial.signal,'green');assert.equal(initial.count,2);
 await p.waitForFunction(()=>!!GL&&!!sceneryActive4,undefined,{timeout:35000});
 const state=await p.evaluate(()=>{
  S.mode='running';S.couple=5;S.speed=0;S.time=780;S.weather=false;S.weatherMode='clear';S.season=1;
  const st=stops[0],parked=yardStockLive045().filter(b=>b.departStation===0);
  const items=parked.map(b=>({id:b.id,z:b.z,lane:b.departLane,range:botRange4(b)}));
  for(let second=1;second<=96;second++){
   S.visualTime=second;
   for(const b of parked)if(!yardDepartureHold045(b)||b.speed!==0||b.yardStock045.phase!=='staged')throw Error('Origin departed against held player approach');
   refreshInterlocks4();
   if(nextSignal4().aspect==='red')throw Error('Yard parked traffic blocked Perm II at second '+second);
   if(Object.values(traffic4.interlocks).some(lock=>parked.some(b=>lock.owner===b.id)))throw Error('Parked trains reserved a throat');
  }
  for(const a of items){
   const b=parked.find(b=>b.id===a.id);
   if(b.z!==a.z||b.departLane!==a.lane||b.done)throw Error('Parked stock slipped or disappeared');
  }
  // With the full 8-car player consist through the departure throat and branch, an
  // adjacent train gets a real slot after its time. No relocation/release by force.
  const isolated=parked.slice(),original=traffic4.bots.slice(),tc=throatCenter4(st,1);
  traffic4.bots=isolated;S.pos=(tc+610)/WORLD_PER_KM;
  refreshInterlocks4();
  for(const b of isolated)yardDepartureHold045(b);
  S.visualTime+=125;
  refreshInterlocks4();
  for(const b of isolated)yardDepartureHold045(b);
  const released=isolated.filter(b=>b.yardStock045.phase==='released');
  if(released.length!==1)throw Error('Exactly one scheduled slot must open at a time: '+released.length);
  if(released[0].z!==items.find(x=>x.id===released[0].id).z)throw Error('Departure teleported');
  const owner=routeInterlockOwner4(0,1);
  if(owner!==released[0].id)throw Error('Scheduled release wrong route');
  // Resume from the original platforms rebuilds eligible real yard stock.
  S.pos=0;S.speed=0;S.mode='running';S.visualTime=0;traffic4.bots=original;
  resetTraffic4();
  const reseeded=yardStockLive045().filter(b=>b.departStation===0);
  if(reseeded.length<2)throw Error('Continue-at-origin misses parked trains');
  camera3D.mode=0;camera3D.azimuth=-.85;camera3D.elevation=.35;camera3D.zoom=.77;
  lastRenderSignature='';draw();
  return {held:96,released:1,owner,reseeded:reseeded.length,visible:reseeded.filter(b=>Math.abs(b.z)<160).length,gl:GL.getError()}
 });
 assert.equal(state.gl,0);assert.equal(state.visible,2);assert.deepEqual(errors,[]);
 await p.screenshot({path:'/tmp/perm-yard-live-perm-ii.jpg',quality:92});
 console.log({initial,state});
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

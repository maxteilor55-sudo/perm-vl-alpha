const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:780},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL);
 await p.locator('#menuNew').tap();
 if(await p.locator('#beginNewGame4').isVisible()){await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#beginNewGame4').tap()}
 await p.locator('#workshopLoco032').selectOption('2ЭС10');
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
 await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>!!GL&&!!sceneryActive4,undefined,{timeout:35000});
 const state=await p.evaluate(()=>{
  loop=()=>{};S.paused=true;S.mode='running';S.auto=true;S.speed=0;
  if(S.job.count!==8||S.loco!=='2ЭС10'||S.pos!==0)throw Error('Missing real start');
  const firstSave=JSON.parse(localStorage.getItem('permvl-3d-v1'));
  const st=stops[0],job=S.job,looks=new Set(),counts=new Set(),locos=new Set(),berths=new Set(),
   species=new Set(),plans=new Set(),shifts=[];
  function verify(st,bots){
   if(new Set(bots.map(b=>b.departLane)).size!==bots.length)throw Error('Repeated siding at '+st.name);
   for(const a of bots){
    const r=botRange4(a);
    if(!yardRailRange045(a,a.departLane)||overlapPlayer1211(a,86))throw Error('Invalid physical berth '+st.name+' '+a.departLane);
    if([-1,1].some(side=>{const tc=throatCenter4(st,side);return overlaps4(r,[tc-68,tc+68])}))throw Error('Parked stock obstructs points '+st.name);
   }
  }
  for(let seed=1;seed<=36;seed++){
   S.pos=0;S.visualTime=0;S.job=job;S.job.yardSeed158=seed;resetTraffic4();
   const bots=yardStockLive045().filter(b=>b.departStation===0);
   verify(st,bots);if(!bots.length)throw Error('Empty terminal start '+seed);
   const appearance=bots.map(b=>[(b.emu||b.loco),b.cargo,b.count,b.departLane,b.z]).join('|');
   looks.add(appearance);counts.add(bots.length);
   for(const b of bots){locos.add(b.emu||b.loco);berths.add(b.departLane);species.add(b.cargo===passengerCargoId033?'passenger':'freight');plans.add(b.yardStock045.dwell)}
   refreshInterlocks4();if(nextSignal4().aspect==='red')throw Error('Starter display blocked exit '+seed+' '+JSON.stringify(nextSignal4()));
   resetTraffic4();
   const same=yardStockLive045().filter(b=>b.departStation===0).map(b=>[(b.emu||b.loco),b.cargo,b.count,b.departLane,b.z]).join('|');
   if(same!==appearance)throw Error('Rerolled same shift '+seed);
   if(bots.length>=2)shifts.push(seed);
  }
  const frontTc=throatCenter4(st,1);
  S.pos=0;S.job.yardSeed158=shifts[0];resetTraffic4();
  const parked=yardStockLive045().filter(b=>b.departStation===0),before=parked.map(b=>b.z);
  for(let second=1;second<=96;second++){
   S.visualTime=second;
   for(const b of parked)if(!yardDepartureHold045(b)||b.speed!==0||b.yardStock045.phase!=='staged')throw Error('Parked stock departed across start');
   refreshInterlocks4();if(nextSignal4().aspect==='red')throw Error('Stopped player lost route');
  }
  traffic4.bots=parked.slice();S.pos=(frontTc+610)/WORLD_PER_KM;
  refreshInterlocks4();for(const b of parked)yardDepartureHold045(b);
  S.visualTime+=125;refreshInterlocks4();for(const b of parked)yardDepartureHold045(b);
  const released=parked.filter(b=>b.yardStock045.phase==='released');
  if(released.length!==1||routeInterlockOwner4(0,1)!==released[0].id)throw Error('Shared throat lost departure ordering');
  if(released[0].z!==before[parked.indexOf(released[0])])throw Error('Departure teleported');
  let checked=0,populated=0,quiet=0,early=0;
  const small=new Set(),eastWest=new Set();
  for(const geo of [1,-1]){
   const stations=stops.filter(yardMajor045).filter(s=>s.km>16&&s.km<stops.at(-1).km-16);
   for(const s of stations)for(const seed of [11,33,81]){
    S.job={...job,from:geo===1?0:68,to:geo===1?68:0,dir:geo,yardSeed158:seed};
    S.visualTime=0;S.pos=s.km-15*geo;S.speed=40;
    const active=traffic4;traffic4={key:'fixture',seed,bots:[],serial:0,seen:new Set(),interlocks:{}};
    playerRoute11={stationId:-1,lane:null,trackNo:0,assigned:false};
    stageYard045(s,false);const staged=yardStockLive045();
    verify(s,staged);checked++;
    if(staged.length){
     populated++;eastWest.add(geo);if(stationTrackCount4(s.id)<8)small.add(s.id);
     early+=staged.filter(b=>Number.isFinite(b.yardStock045.due)).length;
     if(staged.some(b=>trafficDistance037(b)<=AI_VIEW4+TRAFFIC_PORTAL_PAD037))throw Error('Materialized in sight '+s.name);
    }else quiet++;
    traffic4=active;
   }
  }
  S.pos=0;S.job=job;resetTraffic4();camera3D.mode=0;lastRenderSignature='';draw();
  return {looks:looks.size,counts:[...counts].sort(),locos:locos.size,berths:berths.size,species:[...species],plans:plans.size,
   checked,populated,quiet,small:small.size,early,eastWest:[...eastWest],saved:firstSave?.job?.yardSeed158,gl:GL.getError()};
 });
 assert(state.looks>=30&&state.counts.length>=2&&state.locos>=7&&state.berths>=4&&state.species.length===2&&state.plans>=12,JSON.stringify(state));
 assert(state.checked>=40&&state.populated>20&&state.quiet>10&&state.early>0&&state.eastWest.length===2,JSON.stringify(state));
 assert(state.saved>0);assert.equal(state.gl,0);assert.deepEqual(errors,[]);
 console.log('PASS varied real station stock, no obstructed start, quiet yards, departures and both directions',state);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

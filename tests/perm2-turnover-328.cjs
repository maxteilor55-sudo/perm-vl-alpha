const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 p.setDefaultTimeout(90000);p.setDefaultNavigationTimeout(90000);
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.addInitScript(seed=>{let i=seed>>>0;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}},+(process.env.PERM_SEED||247209304));
 await p.goto(process.env.PERM_URL,{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
 await p.locator('#startStation4').selectOption('0');await p.locator('#startSeason4').selectOption('3');
 await p.evaluate(()=>document.getElementById('startTime4').add(new Option('14:40','880')));await p.locator('#startTime4').selectOption('880');
 if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap();
 if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();
 await p.locator('#destSelect').selectOption('5');await p.locator('#cargoSelect').selectOption({label:'Щебень'});await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job&&!!GL,null,{timeout:85000});
 const state=await p.evaluate(({seconds,clockEnd})=>{
  loop=()=>{};S.audio=false;S.music=false;S.auto=false;setControls(0,100);S.speed=0;S.paused=false;
  const setupClock=S.time;S.time=880;S.dayNumber=1;
  traffic4.commuterClockAnchor154={visual:S.visualTime,time:1440+880};
  const start=S.pos,t0=S.visualTime,front=playerFront4(), prev=new Map(),moving=new Map(),events=new Map(), arr=new Map(), sign=new Map(), added=new Map(), byRoad=new Map(),pass=new Map(),trackRange=new Map(),rested=new Map(),departures=new Map(),depot=new Map(),hideChecks=new Map();
  const hiddenFn=alifeHiddenAtPortal318;
  alifeHiddenAtPortal318=function(b,realFront){const out=hiddenFn(b,realFront);if(b?.permDepot328){const x=hideChecks.get(b.id)||{id:b.id,service:b.serviceNo,visibleRejects:0};if(!out)x.visibleRejects++;else Object.assign(x,{hidden:true,tail:botRange4(b)[1],head:b.z,t:Math.round((S.visualTime-t0)*1000)/1000,throat:b.permDepot328.throat,aligned:botConsistOnPhysicalRail1212(b)});hideChecks.set(b.id,x);}return out;};
  let active=0,mode='',playerContact=null,unsafe=null,signals={},shortCheckpoint=null,near=0;
  let steps=0;
  for(let i=0;i<seconds*120;i++){
   const playerBefore=playerFront4(), sig=nextSignal4();update(1/120);steps++;
   mode=S.mode;if(mode!=='running'){playerContact={mode,pos:S.pos,i};break}
   if(sig.aspect==='red'&&playerBefore<sig.z&&playerFront4()>=sig.z)unsafe={red:sig,pos:S.pos,i};
   for(const local of traffic4.bots)if(!local.done&&(local.permWestLead327||local.permDepot328)&&(overlapPlayer1211(local,0)||traffic4.bots.some(b=>botConflicts14(local,b,0))))unsafe={physicalOverlap:local.serviceNo,i};
   for(const local of traffic4.bots)if(local.permDepot328){const key=local.id,t=Math.round(S.visualTime-t0),d=depot.get(key)||{id:key,service:local.serviceNo,lane:local.arriveLane,start:local.z,begin:t};if(!d.depart&&Math.abs(local.z-d.start)>3&&local.speed>.3)d.depart=t;Object.assign(d,{end:local.z,tail:botRange4(local)[1],stop:local.done,seen:t,throat:local.permDepot328.throat,worldEnd:local.permDepot328.end});depot.set(key,d);}
   if(i%30!==0)continue;
   const roster=traffic4.bots.filter(b=>!b.done);
   active=Math.max(active,roster.length);near=Math.max(near,roster.filter(b=>Math.abs(b.z-front)<1150).length);
   for(const t of roster){
    if(t.permWestLead327||t.idleService322!=null||t.terminalService327!=null)added.set(t.id,{service:t.serviceNo,kind:t.permWestLead327?"west local":t.idleService322??t.terminalService327,origin:t.from,to:t.to,dir:t.dir});if(t.speed<.68&&t.serviceStop040===0&&!rested.has(t.id))rested.set(t.id,{id:t.id,service:t.serviceNo,lane:t.arriveLane,dir:t.dir,time:Math.round(S.visualTime-t0),z:Math.round(t.z)});
    const dx=t.z-front,r=trackRange.get(t.id)||[dx,dx];r[0]=Math.min(r[0],dx);r[1]=Math.max(r[1],dx);trackRange.set(t.id,r);if(r[0]<-135&&r[1]>135)pass.set(t.id,{service:t.serviceNo,dir:t.dir,extent:r,lane:t.lane}); if(Math.abs(dx)>1150)continue;
    const a=prev.get(t.id)??t.z;prev.set(t.id,a);
    if(Math.abs(t.z-a)>15)moving.set(t.id,{service:t.serviceNo,delta:Math.round(t.z-a),from:t.from,to:t.to,dir:t.dir});
   }
   for(const x of (traffic4.stationMovements300||[]))if(x.stationId===0&&(x.eventVisualTime??0)>=t0){
    const row={id:x.b?.id,kind:x.kind,service:x.serviceNo,lane:x.lane,time:Math.round((x.eventVisualTime??0)-t0),origin:x.serviceOrigin,dest:x.serviceDestination};
    events.set(x.serial,row);if(x.kind==='departure')departures.set(x.b?.id??x.serviceNo,row);
    const t=roster.find(t=>t.serviceNo===x.serviceNo||t.id===x.b?.id);
    if(x.kind==='arrival'){const previous=arr.get(x.serial);if(!previous||(!previous.dir&&t?.dir))arr.set(x.serial,{...row,dir:t?.dir});}
   }
   for(const row of stationInbound321(stops[0]))if(row.approach){const b=roster.find(b=>b.id===row.botId);if(!b||b.speed<=.45||b.to!==0)unsafe={phantomRow:row,i};sign.set(row.key,{service:row.serviceNo,origin:row.originId,track:row.track,dir:b?.dir});}
   if(!shortCheckpoint&&S.time>=clockEnd)shortCheckpoint={clock:S.time,elapsed:Math.round(S.visualTime-t0),active,near,moving:[...moving.values()],events:[...events.values()]};
  }
  for(const d of depot.values())if(d.depart!=null&&!departures.has(d.id))departures.set(d.id,{id:d.id,kind:"depot transfer departure",service:d.service,lane:d.lane,time:d.depart});
  const quiet=[0,...[...events.values(),...rested.values(),...departures.values()].filter(x=>x.time>0).map(x=>x.time).sort((a,b)=>a-b),Math.round(S.visualTime-t0)];
  const maxQuiet=Math.max(...quiet.slice(1).map((t,i)=>t-quiet[i]));
  const qArrival=[...arr.values(),...rested.values()].filter(x=>x.time>0), tracks=[...new Set([...qArrival,...departures.values()].map(x=>x.lane))];
  S.paused=true;save(); return {build:PERM_VL_ALPHA_BUILD,seed:S.job?.yardSeed158,job:{from:S.job?.from,to:S.job?.to,dir:S.job?.dir,count:S.job?.count,cargo:cargoTypes[S.job?.cargo]?.type},winter:S.season,day:S.dayNumber,setupClock,start,end:S.pos,clock:S.time,elapsed:Math.round(S.visualTime-t0),steps,mode,active,near,maxQuiet,distinctArrivals:[...new Set(qArrival.map(x=>x.service))],distinctDepartures:[...new Set([...departures.values()].map(x=>x.service))],arrivalInstanceCount:new Set(qArrival.map(x=>x.id??x.service)).size,departureInstanceCount:departures.size,hideChecks:[...hideChecks.values()],tracks,depot:[...depot.values()],shortCheckpoint,moving:[...moving.values()],events:[...events.values()],actualArrivals:[...arr.values()],confirmedParked:[...rested.values()],through:[...pass.values()],live:[...sign.values()],added:[...added.values()],idleSerial:traffic4.idleSerial322??0,finalRoster:traffic4.bots.filter(b=>!b.done).map(b=>({id:b.id,service:b.serviceNo,z:Math.round(b.z),dir:b.dir,count:b.count,speed:Math.round(b.speed),state:b.routeState,from:b.from,to:b.to,arrive:b.arriveLane,platform:b.serviceStop040})),signal:nextSignal4(),unsafe,playerContact};
 },{seconds:Number(process.env.SIM_SECONDS||900),clockEnd:895});
 console.log(JSON.stringify({state,errors}));assert.deepEqual(errors,[]);assert.equal(state.mode,'running');assert.equal(state.start,0);assert.equal(state.start,state.end);assert.equal(state.job.count,8);assert.equal(state.job.from,0);assert.equal(state.job.to,5);assert.equal(state.job.dir,1);assert.equal(state.job.cargo,'rubble');assert.equal(state.winter,3);assert.equal(state.day,1);assert.equal(state.unsafe,null);assert.equal(state.playerContact,null);assert(state.shortCheckpoint);
 if(Number(process.env.SIM_SECONDS||900)>=900&&!process.env.PERM_SEED){
  assert(state.arrivalInstanceCount>=8&&state.departureInstanceCount>=8,JSON.stringify(state));
  assert(state.tracks.length>=6&&state.maxQuiet<250,JSON.stringify(state));
  assert(state.active<=8&&state.near<=5,JSON.stringify(state));
 }
 await p.reload({waitUntil:'domcontentloaded',timeout:85000});await p.locator('#menuContinue').tap();await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,null,{timeout:85000});
 const resume=await p.evaluate(()=>({count:S.job.count,from:S.job.from,to:S.job.to,pos:S.pos,season:S.season}));assert.deepEqual(resume,{count:8,from:0,to:5,pos:0,season:3});console.log(JSON.stringify({resume}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

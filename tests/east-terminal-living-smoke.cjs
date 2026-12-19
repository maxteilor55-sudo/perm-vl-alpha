const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8574/');
 await p.locator('#menuNew').click();
 if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').click()}
 await p.locator('#startStation4').selectOption('68');await p.locator('#startLoco4').selectOption('2ЭС10');
 await p.locator('#startSeason4').selectOption('3');await p.locator('#startTime4').selectOption('780');
 await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').click();
 await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});
 await p.locator('#destSelect').selectOption('0');await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:40000});
 const result=await p.evaluate(()=>{
  loop=()=>{};closeModal();S.paused=false;S.audio=false;S.music=false;S.auto=false;setControls(0,100);
  const base={...S},job=S.job,st=stops[68],pos=S.pos,results=[];
  for(const seed of [1,54108,247209304,20918427]){
   Object.assign(S,base);S.pos=pos;S.visualTime=0;S.job={...job,yardSeed158:seed};resetTraffic4();
   const staged=yardStockLive045().filter(b=>b.departStation===68),arrival=traffic4.bots.find(b=>b.terminalInbound208);
   if(staged.length<1||!arrival)throw Error('Missing live station starts '+seed+' '+staged.length+' '+traffic4.bots.map(b=>b.serviceKey040));
   const initial=staged.map(b=>[b,b.z]),start=arrival.z;
   const safe=commuterPathClear040(staged[0],staged[0].z+3,throatCenter4(st,1)+130);
   const idleBlocked=yardProtectPlayer076(staged[0],st,staged[0].yardStock045);
   S.throttle=3;const requestingHeld=yardProtectPlayer076(staged[0],st,staged[0].yardStock045);S.throttle=0;
   // Directly put a parallel departure on the occupied player road in a discarded candidate;
   // geometric authority must refuse it even while the player observes.
   const ob={...staged[0],id:9991,z:playerRange4()[0]-40,departLane:PLAYER_LANE4};
   const conflictClear=commuterPathClear040(ob,ob.z+3,throatCenter4(st,1)+130);
   const seen=new Set(),red=new Set();let seconds=0,lastOwners=[];
   for(let frame=0;frame<4600;frame++){
    update(.05);seconds+=.05;
    if(S.mode==='crashed'||Math.abs(S.pos-pos)>1e-8)throw Error('Station traffic disturbed the parked player '+seed);
    if(frame%6===0){
     if(traffic4.bots.some(b=>overlapPlayer1211(b,0)))throw Error('Passed through the parked player '+seed);
     for(const [b,z] of initial)if((b.z-z)*b.dir>12)seen.add(b.id);
     const sig=nextSignal4();if(sig.aspect==='red')red.add(sig.reasonKind||sig.reason);
     if(lastOwners.length<5){const o=routeInterlockOwner4(68,1);if(o&&!lastOwners.includes(o))lastOwners.push(o)}
    }
    if(arrival.terminal040&&seen.size>=Math.min(2,staged.length))break;
   }
   const events=commuterEvents040().filter(e=>e.stationId===68).map(e=>[e.kind,e.serviceNo,Math.round(e.eventVisualTime)]);
   results.push({seed,safe,idleBlocked,requestingHeld,conflictClear,departed:[...seen],arrived:arrival.terminal040,approach:start-arrival.z,seconds,red:[...red],events,lastOwners});
  }
  return results;
 });
 console.log(JSON.stringify({result,errors}));
 for(const r of result){
  assert(r.requestingHeld&&!r.idleBlocked&&!r.conflictClear);
  assert(r.departed.length>=1&&r.arrived&&r.approach>500,JSON.stringify(r));
  assert(r.events.some(e=>e[0]==='arrival'));assert(r.events.some(e=>e[0]==='departure'));
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

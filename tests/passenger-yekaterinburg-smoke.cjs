const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const seed=process.env.PERM_SEED===undefined?247209304:+process.env.PERM_SEED;
 if(Number.isFinite(seed))await page.addInitScript(s=>{let i=s>>>0;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296};},seed);
 await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await page.goto(process.env.PERM_URL||'file://'+path.resolve(process.argv[2]||'index.html'));
 const reverse=process.env.PERM_REVERSE==='1';
 await page.locator('#menuNew').click();
 if(reverse){
  await page.locator('#garageMenu').click();await page.locator('#menuNew').click();
  await page.locator('#startStation4').selectOption('68');await page.locator('#confirmReset4').check();
 }
 console.error('postMenu',await page.evaluate(()=>({mode:modalKind,buttons:[...document.querySelectorAll('#modal button')].map(b=>b.id).filter(Boolean)})));
 if(await page.locator('#beginNewGame4').count())await page.locator('#beginNewGame4').tap();
 if(await page.locator('#garageContract').isVisible())await page.locator('#garageContract').tap();
 await page.locator('#cargoSelect').selectOption('local044');
 await page.locator('#destSelect').selectOption(reverse?'0':'68');
 await page.locator('#acceptBtn').tap();
 await page.waitForFunction(()=>!prepShift144&&!!S.job,{}, {timeout:30000});
 const result=await page.evaluate(({traffic,dt,stopAt})=>{
  closeModal();S.paused=false;S.audio=false;S.music=false;S.ambientSound=false;S.railSound=false;
  if(!traffic){
   resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));
   traffic4.nextPortal037=Infinity;traffic4.yardNext045=Infinity;
   updateTraffic=()=>{};
  }
  S.auto=true;
  const j=S.job,expect=passengerPlan038(j).map(x=>x.id),money=S.money,completed=S.completed;
  const seen=[],departures=[],illegal=[],pax=[],timings=[];
  let comfort={overspeed:0,heavyBrake:0,events:[]};let t=0,lastAt=0,lastPos=S.pos,lastStop=null,seenTx=null,blocked=null,maxMove=0;
  let closed=0,steps=0;
  for(let i=0;i<(stopAt?360000:1300000)&&S.job;i++){
   const prev=S.pos,oldComfort=S.integrity;update(dt);t+=dt;steps++;
   const loss=oldComfort-S.integrity;
   if(loss>.000001){
    const high=S.speed>S.limit+5?(S.speed-S.limit-5)*dt*.024:0,heavy=S.air>95&&S.speed>20?dt*.88:0;
    comfort.overspeed+=high;comfort.heavyBrake+=heavy;
    if(comfort.events.length<12)comfort.events.push({pos:S.pos,speed:S.speed,limit:S.limit,air:S.air,brake:S.brake,loss,reason:nextSignal4().aspect});
   }
   const inc=Math.abs(S.pos-prev);
   if(S.job)maxMove=Math.max(maxMove,inc);
   if(S.job&&inc>.09)illegal.push({kind:'jump',inc,prev,pos:S.pos});
   if(!S.job)break;
   const a=S.job.boarding061;
   if(a&&a!==seenTx){
    seenTx=a;const station=stops[a.id],doors=playerBoardingDoors061(station);
    if(S.speed>.15||!doors.length||!framePlayerDoors064(playerFront4())?.doors.length)illegal.push({kind:'fake stop',id:a.id,speed:S.speed,doors:doors.length});
    seen.push(a.id);pax.push([a.id,a.on,a.off]);timings.push([a.id,Math.round(t),S.pos]);lastStop=a.id;
    if(a.manualHold067&&!Number.isFinite(a.closeDoorAt067))unload();
   }
   if(!a&&seenTx){
    departures.push(lastStop);seenTx=null;closed++;if(stopAt&&closed>=stopAt)break;
    if(S.money!==money||S.completed!==completed)illegal.push({kind:'intermediate payout',lastStop});
   }
   if(Math.abs(S.pos-lastPos)>.04){lastPos=S.pos;lastAt=t;}
   else if(t-lastAt>210||S.mode==='crash'){
    const sig=nextSignal4();blocked={t:Math.round(t),pos:S.pos,speed:S.speed,mode:S.mode,brake:S.brake,air:S.air,next:nextPassengerStop038()?.id,goal:stops[nextPassengerStop038()?.id]&&localGoal044(stops[nextPassengerStop038().id]),reverse:S.reverse,tx:S.job?.boarding061,sig,diagnostics:(()=>{const st=stops[sig.stationId],key=throatKey4(st.id,1),tc=throatCenter4(st,1),z=[tc-62,tc+62],own=routeInterlockOwner4(st.id,1),source=traffic4.bots.find(b=>b.id===own),pr=playerRange4();return {st:st.id,key,tc,own,pr,z,route:playerRoute11,interlocks:traffic4.interlocks[key],commuter:traffic4.commuterThroats040?.[key],yield:traffic4.playerYieldExit041,freight:traffic4.playerFreightExit069,source,sourceRange:source&&botRange4(source),physical:tBots(z),pathOccupied:signalPathOccupied031(sig.z,sectionEnd156(sig),'player',true,null),end:sectionEnd156(sig),throatPlayer:overlaps4(pr,z)};function tBots(z){return traffic4.bots.filter(b=>!b.done&&overlaps4(botRange4(b),z)).map(b=>[b.id,b.dir,b.z,laneAt4(b,b.z),botRange4(b)])}})(),near:segmentInfo().near.id,bots:traffic4.bots.filter(b=>Math.abs(b.z-playerFront4())<1800).slice(0,8).map(b=>({id:b.id,z:b.z,speed:b.speed,dir:b.dir,state:b.routeState,from:b.from,to:b.to}))};break;
   }
  }
  return {seed:j.yardSeed158,expect,seen,departures,illegal,pax,timings,comfort,steps,elapsedSeconds:Math.round(t),maxStepKm:maxMove,blocked,finished:!S.job,mode:S.mode,terminal:S.station,payout:S.money-money,ledger:contractLedger4(j,S.energy,S.integrity),integrity:S.integrity,energy:S.energy,quote:j.pay,completed:S.completed-completed,position:S.pos,lastLog:S.logs[0]};
 },{traffic:process.env.PERM_AI!=='off',dt:+process.env.PERM_DT||.1,stopAt:+process.env.PERM_STOPS||0});
 console.log(JSON.stringify({result,errors}));
 assert.deepEqual(errors,[]);if(process.env.PERM_STOPS)return;
 assert.deepEqual(result.illegal,[]);
 assert.deepEqual(result.seen,result.expect);
 assert.deepEqual(result.departures,result.expect.slice(0,-1));
 assert.equal(result.terminal,reverse?0:68);assert.equal(result.completed,1);assert(Number.isFinite(result.payout)&&result.finished);
 }finally{await browser.close()}
})().catch(err=>{console.error(err.message);process.exit(1)});

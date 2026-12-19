const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8557/perm-vl-b145-release/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();
 await p.locator('#cargoSelect').selectOption(String(await p.evaluate(()=>passengerCargoId033)));
 await p.locator('#destSelect').selectOption('24');await p.locator('#countSelect').selectOption('8');
 await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>!prepShift144&&S.mode==='running',undefined,{timeout:35000});
 const located=await p.evaluate(()=>{
  const st=stops.find(s=>s.name==='Бахаревка');S.throttle=0;S.speed=0;S.auto=false;S.brake=100;S.paused=false;
  traffic4.bots=[];updateTraffic=()=>{};
  const goal=localGoal044(st);for(let i=-16;i<=16;i++){S.pos=goal+i*.004;if(passengerHere036()?.id===st.id)break}
  if(passengerHere036()?.id!==st.id)throw Error('not physically aligned');
  lastRenderSignature='';envCell=null;draw();updateUI();
  return {id:st.id,name:st.name,doors:playerBoardingDoors061(st).length,active:sceneryActive4?.cell};
 });
 assert(located.doors>0&&located.name==='Бахаревка');
 await p.waitForFunction(()=>sceneryActive4&&sceneryChunkClose4(sceneryActive4,playerFront4(),S.job.dir),undefined,{timeout:35000});
 const waiting=await p.evaluate(()=>{
  const a=paxPlatformActors069(playerFront4());return a.filter(q=>q.stage==='waiting').map(q=>q.seed);
 });
 assert(waiting.length,'No visible waiting actors before pressing Open');
 await p.locator('#unloadBtn').tap();
 const transitions=await p.evaluate(()=>{
  const chosen={},all={},heritage=new Set(),surface=new Set(),stillWaiting=new Set();
  for(let i=0;i<1400&&S.passengerAlight;i++){
   for(const a of paxPlatformActors069(playerFront4())){
    (all[a.seed]??=[]).push(a.stage);if(a.boarding&&a.stage==='approach')heritage.add(a.seed);
    if(!a.boarding&&['leaving','platform'].includes(a.stage))surface.add(a.seed);
   }
   update(.05);
   if(S.job.boarding061.done===S.job.boarding061.on+S.job.boarding061.off&&i>200)break;
  }
  for(const a of paxPlatformActors069(playerFront4()))if(a.stage==='waiting')stillWaiting.add(a.seed);
  const rec=paxTxnCounts061(S.job.boarding061);
  return {boarders:[...heritage],alighters:[...surface],all,rec,hold:S.job.boarding061.manualHold067};
 });
 assert(transitions.hold);
 assert(transitions.boarders.some(seed=>waiting.includes(seed)),'approaching actor never existed in initial queue');
 assert(transitions.rec.on>0&&transitions.rec.off>0&&transitions.alighters.length,'no on/off transitions');
 await p.locator('#unloadBtn').tap();
 const depart=await p.evaluate(()=>{
  for(let i=0;i<1500&&S.passengerAlight;i++)update(.05);
  const a=paxPlatformActors069(playerFront4()),left=a.filter(q=>!q.boarding&&['leaving','platform'].includes(q.stage));
  return {stop:S.passengerStopId,a:left.map(q=>q.seed),receipt:S.job.passengerLedger061[2],errs:GL.getError()};
 });
 assert.equal(depart.stop,-1);assert.deepEqual(depart.receipt,transitions.rec);assert.equal(depart.errs,0);
 assert(depart.a.some(s=>transitions.alighters.includes(s)),'alighting people disappeared upon closing');
 assert.deepEqual(errors,[]);console.log(JSON.stringify({located,waiting:waiting.length,rec:transitions.rec,left:depart.a.length}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8550/perm-vl-b144-release/');
 await p.evaluate(()=>{
  menuReturn4=false;closeModal();const st=stops.find(s=>s.name==='Ферма');
  restore({...S,job:{from:0,to:24,count:8,cargo:passengerCargoId033,pay:3500},mode:'running',speed:0,throttle:0,pos:st.km});
  S.pos=localGoal044(st);closeModal();S.paused=false;traffic4.bots=[];updateTraffic=()=>{};updateUI();
  const original=announcePassengerDoors067;window.doorCuts=[];announcePassengerDoors067=(direction)=>{doorCuts.push(direction);return original(direction)};
 });
 await p.locator('#unloadBtn').tap();
 assert.match(await p.locator('#unloadBtn').innerText(),/Закрыть двери/);
 assert.deepEqual(await p.evaluate(()=>doorCuts),['open']);
 const first=await p.evaluate(()=>{
  const tx=S.job.boarding061,goal=paxTxnEvents061(tx).doneAt,pre=S.pos;
  for(let i=0;i<Math.ceil((goal+9)/.05);i++)update(.05);
  S.throttle=8;update(.05);updateUI();
  const a=framePlayerDoors064(playerFront4());save();
  return {clock:S.passengerAlight,goal,old:pre,current:S.pos,complete:tx.done===tx.on+tx.off,motion:a.motion,active:a.bySlot.size,count:tx.doors,undistributed:S.job.passengerStops.length,op:tx.manualHold067};
 });
 assert(first.complete&&first.op&&first.motion===1&&first.old===first.current);
 assert.equal(first.clock,first.goal);assert.equal(first.active,8);assert(first.count<=4);assert.equal(first.undistributed,0);
 await p.reload({waitUntil:'domcontentloaded'});
 await p.locator('#menuContinue').tap();await p.locator('#shiftPreparationSkip144').tap();
 assert.match(await p.locator('#unloadBtn').innerText(),/Закрыть двери/);
 await p.evaluate(()=>{const original=announcePassengerDoors067;window.doorCuts=[];announcePassengerDoors067=(direction)=>{doorCuts.push(direction);return original(direction)};});
 await p.locator('#unloadBtn').tap();
 assert.deepEqual(await p.evaluate(()=>doorCuts),['close']);
 const closed=await p.evaluate(()=>{
  const tx=S.job.boarding061;
  let frames=[];traffic4.bots=[];updateTraffic=()=>{};
  for(let i=0;i<32&&S.passengerAlight;i++){
    update(.05);frames.push(framePlayerDoors064(playerFront4())?.motion||0);
  }
  return {frames,clock:S.passengerAlight,rows:Object.keys(S.job.passengerLedger061),receipt:S.job.passengerLedger061[5],tx:[tx.on,tx.off],cleared:!S.job.boarding061,pos:S.pos};
 });
 assert(closed.frames.some(x=>x>0&&x<1));assert(closed.cleared&&closed.clock===0&&closed.rows.length===1&&closed.pos===first.old);assert.deepEqual(closed.receipt,{on:closed.tx[0],off:closed.tx[1]});
 assert.deepEqual(errors,[]);console.log(JSON.stringify({first,closed,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

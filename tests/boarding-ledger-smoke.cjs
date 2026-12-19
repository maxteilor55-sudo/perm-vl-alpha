const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8530/');
 const seed=await p.evaluate(()=>{
  const st=stops.find(s=>s.name==='Ферма');restore({...S,job:{from:0,to:24,count:4,cargo:passengerCargoId033,pay:3500},mode:'running',speed:0,throttle:0,pos:st.km});
  S.pos=localGoal044(st);closeModal();S.paused=false;traffic4.bots=[];updateTraffic=()=>{};updateUI();
  const doors=playerBoardingDoors061(st);
  if(!doors.length)throw Error('Ferma has no same-side door');
  if(doors.some(d=>d.gap>1.10))throw Error('excessive gap');
  return {doors:doors.length,id:st.id};
 });
 assert.ok(seed.doors>0);
 await p.locator('#unloadBtn').tap();
 const staged=await p.evaluate(()=>{
   const j=S.job,tx=j.boarding061;if(!tx)throw Error('no boarding transaction');
   const ev=paxTxnEvents061(tx).events,e=ev[0];if(!e)throw Error('first physical passenger absent');
   for(let i=0;i<tx.doors;i++){const queue=ev.filter(row=>row.door===i);for(let n=1;n<queue.length;n++)if(queue[n-1].at+queue[n-1].d>queue[n].at)throw Error('door overlap');}
   S.passengerAlight=e.cross-.008;advancePaxVisit061(j,S.passengerAlight);
   const before=tx.done,shownBefore=paxVisibleCrossings061().some(x=>x.seed===e.seed&&x.progress<.5);
   S.passengerAlight=e.cross+.008;advancePaxVisit061(j,S.passengerAlight);advancePaxVisit061(j,S.passengerAlight);
   const after=tx.done,shownAfter=paxVisibleCrossings061().some(x=>x.seed===e.seed&&x.progress>.5);
   S.paused=true;save();updateUI();
   if(GL){lastRenderSignature='';draw(); if(!boardingMesh061||boardingMesh061.count<400||GL.getError())throw Error('door/actor geometry did not render');}
   return {id:tx.id,seed:tx.seed,off:tx.off,on:tx.on,done:tx.done,before,after,shownBefore,shownAfter,doorOpen:$('paxCount061')?.textContent};
 });
 assert.equal(staged.before,0); assert.equal(staged.after,1);assert.ok(staged.shownBefore&&staged.shownAfter);
 await p.reload({waitUntil:'domcontentloaded'});
 const restored=await p.evaluate(()=>{
  const q=S.job.boarding061;return {id:q.id,seed:q.seed,off:q.off,on:q.on,done:q.done};
 });
 assert.deepEqual(restored,{id:staged.id,seed:staged.seed,off:staged.off,on:staged.on,done:staged.done});
 const complete=await p.evaluate(()=>{
  updateTraffic=()=>{};traffic4.bots=[];continueFromMenu4();if(typeof prepShift144!=='undefined'&&prepShift144)finishPrepShift144(prepShift144,'skip');S.paused=false;
  if(S.job.boarding061?.manualHold067)unload();
  for(let i=0;i<10000&&S.passengerAlight;i++)update(.05);
  const receipts=S.job.passengerLedger061[5],capacity=paxTotals038(S.job), variants=new Set(Array.from({length:18},(_,i)=>{const a=paxVisitPlan061(S.job,9,2,65519+i*85);return [a.off,a.on].join('|')}));
  return {receipts,done:S.job.passengerStops.filter(id=>id===5).length,active:!!S.job.boarding061,variants:variants.size,inRange:capacity.onboard<=capacity.capacity};
 });
 assert.deepEqual(complete.receipts,{off:staged.off,on:staged.on});assert.equal(complete.done,1);assert.equal(complete.active,false);assert.ok(complete.variants>=3&&complete.inRange);
 assert.deepEqual(errors,[]);console.log('PASS physical threshold counts exactly once, same-side Ferma, stored randomness, exact resume and committed totals',staged,complete);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

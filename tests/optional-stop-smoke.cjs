const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 const check=(v,m)=>{if(!v)throw Error(m)};
 try{
 await page.goto(process.argv[2]?.startsWith('http')?process.argv[2]:'file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-optional-stop-test.html'),{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>{
  window.testOptional063={
   run(local=false,to=24){
    menuReturn4=false;closeModal();
    restore({...S,job:{from:0,to,cargo:passengerCargoId033,count:4,pay:3500,demand:.95,passengerAll044:local},station:0,pos:0,speed:0,throttle:0,brake:0,air:0,mode:'running',audio:false,passengerAlight:0,passengerStopId:-1});
    closeModal();S.paused=false;S.auto=false;resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;traffic4.yardNext045=Infinity;
   },
   position(id){
    const st=stops[id];S.speed=0;S.throttle=0;
    for(let i=0;i<37;i++){
     S.pos=Math.max(0,st.km-.04+i*.010);
     if(playerBoardingDoors061(st).length&&segmentInfo().near.id===id){updateUI();return;}
    }
    throw Error('Could not physically align doors at stop '+id);
   },
   finish(){
    if(S.job.boarding061?.manualHold067&&!Number.isFinite(S.job.boarding061.closeDoorAt067))unload();for(let i=0;S.passengerAlight>0&&i<1000;i++)update(.1);
    if(S.passengerAlight>0)throw Error('Doors did not complete cycle');
   },
  };
  testOptional063.run();testOptional063.position(1);
 });
 const button=page.locator('#unloadBtn');
 check(await button.isEnabled()&&(await button.innerText()).includes('внепланово'),'real mobile optional door button at minor express platform');
 const before=await page.evaluate(()=>({money:S.money,done:S.completed,goal:nextPassengerStop038().id,onboard:paxTotals038(S.job).onboard}));
 await button.click();
 const active=await page.evaluate(()=>{
  S.throttle=8;update(2.4);S.paused=true;save();
  return {stop:S.passengerStopId,clock:S.passengerAlight,off:paxTxnCounts061(S.job.boarding061).off,kind:S.job.boarding061.visitKind063,
   speed:S.speed,throttle:S.throttle,cross:S.job.boarding061.done,seed:S.job.boarding061.seed};
 });
 check(active.kind==='optional'&&active.off>=1&&active.speed===0&&active.throttle===0,'real staged crossings, throttle held with doors open');
 await page.reload({waitUntil:'domcontentloaded'});
 const state=await page.evaluate(()=>({clock:S.passengerAlight,stop:S.passengerStopId,kind:S.job.boarding061?.visitKind063,cross:S.job.boarding061?.done,seed:S.job.boarding061?.seed}));
 check(state.clock===active.clock&&state.stop===active.stop&&state.kind===active.kind&&state.cross===active.cross&&state.seed===active.seed,'exact optional crossing reload');
 const settled=await page.evaluate(()=>{
  menuReturn4=false;closeModal();S.paused=false;S.throttle=0;
  if(S.job.boarding061?.manualHold067&&!Number.isFinite(S.job.boarding061.closeDoorAt067))unload();for(let i=0;S.passengerAlight>0&&i<1000;i++)update(.1);
  updateUI();
  return {optional:S.job.passengerOptional063.slice(),plan:S.job.passengerStops.slice(),goal:nextPassengerStop038().id,
   totals:paxTotals038(S.job),money:S.money,done:S.completed,entry:S.job.passengerLedger061[1],blocked:$('unloadBtn').disabled,order:S.job.passengerVisitOrder063};
 });
 check(settled.optional.join()==='1'&&!settled.plan.length&&settled.goal===before.goal&&settled.money===before.money&&settled.done===before.done&&settled.blocked,'completed once, only optional accounting');
 check(settled.totals.onboard===before.onboard-settled.entry.off+settled.entry.on&&settled.entry.off+settled.entry.on>0,'actual rider totals preserved');
 await page.locator('#paxSchedule038').click();
 check((await page.locator('#modal').innerText()).includes('Внеплановые остановки')&&(await page.locator('#modal').innerText()).includes('1436 км'),'distinct schedule ledger visible');
 await page.locator('#paxScheduleClose038').click();
 const secondary=await page.evaluate(()=>{
  function check(v,m){if(!v)throw Error(m)}
  const run=(local=false,to=24)=>{
   menuReturn4=false;closeModal();
   restore({...S,job:{from:0,to,cargo:passengerCargoId033,count:4,pay:3500,demand:.95,passengerAll044:local},station:0,pos:0,speed:0,throttle:0,brake:0,air:0,mode:'running',audio:false,passengerAlight:0,passengerStopId:-1});
   closeModal();S.paused=false;S.auto=false;resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;traffic4.yardNext045=Infinity;
  };
  const position=id=>{
   const st=stops[id];S.speed=0;S.throttle=0;
   for(let i=0;i<37;i++){
    S.pos=Math.max(0,st.km-.04+i*.01);
    if(playerBoardingDoors061(st).length&&segmentInfo().near.id===id){updateUI();return;}
   }
   throw Error('Test alignment '+id);
  };
  const finish=()=>{if(S.job.boarding061?.manualHold067&&!Number.isFinite(S.job.boarding061.closeDoorAt067))unload();for(let i=0;S.passengerAlight>0&&i<1000;i++)update(.1);check(!S.passengerAlight,'doors cycle complete');};
  run();
  position(0);const first=paxTotals038(S.job);unload();
  check(S.job.boarding061?.visitKind063==='origin'&&paxVisibleCrossings061().length===0,'origin opens cosmetically without riders');
  finish();check(!paxVisitOrder063(S.job).length&&paxTotals038(S.job).onboard===first.onboard,'origin no ledger duplication');
  const skipped=nextPassengerStop038(S.job).id;S.job.passengerSkipped=[skipped];
  position(skipped);unload();check(S.job.boarding061?.visitKind063==='optional','explicitly skipped express station classified ad hoc');
  finish();check(S.job.passengerOptional063.includes(skipped)&&S.job.passengerSkipped.includes(skipped)&&!S.job.passengerStops.includes(skipped),'a skipped call does not restore schedule credit');

  run(true,5);position(2);unload();check(S.job.boarding061?.visitKind063==='optional','out of order all-stop explicitly optional');
  finish();const order=paxVisitOrder063(S.job),earlier=nextPassengerStop038(S.job).id;
  check(order.join()==='2'&&earlier===1,'still owes first mandatory stop');
  position(5);unload();check(!S.passengerAlight&&S.job.to===5,'terminal payout gated while mandatory stop missing');
  position(1);unload();check(S.job.boarding061?.visitKind063==='scheduled','first scheduled proper');finish();
  position(2);const once=S.job.passengerLedger061[2],before=paxTotals038(S.job);unload();
  check(S.job.boarding061?.visitKind063==='confirmation'&&S.job.boarding061.off+S.job.boarding061.on===0,'later mandatory check-in no second transfer');
  finish();
  check(paxVisitOrder063(S.job).join()==='2,1'&&S.job.passengerStops.join()==='1,2'&&nextPassengerStop038().id===3&&
    S.job.passengerLedger061[2]===once&&paxTotals038(S.job).onboard===before.onboard,'separate optional and mandatory chronology');
  return {skipped,order:paxVisitOrder063(S.job),mandatories:S.job.passengerStops,optional:S.job.passengerOptional063};
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log({active,settled,secondary});
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

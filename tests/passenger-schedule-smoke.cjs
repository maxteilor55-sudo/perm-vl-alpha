const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 const check=(v,m)=>{if(!v)throw Error(m)};
 try{
 await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await page.goto(process.env.PERM_URL||('file://'+path.resolve(process.argv[2]||'index.html')),{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>{S.job=null;S.mode='depot';S.station=0;S.pos=0;S.speed=0;S.audio=false;depot()});
 const paxId=await page.evaluate(()=>passengerCargoId033);
 await page.locator('#cargoSelect').selectOption(String(paxId));
 await page.locator('#destSelect').selectOption('68');
 await page.locator('#acceptBtn').click();
 await page.evaluate(()=>{
  update(9);resetTraffic4();traffic4.bots=[];S.audio=false;S.music=false;S.ambientSound=false;S.railSound=false;updateUI();
 });
 check(await page.locator('#paxSchedule038').isVisible(),'schedule button in visible mobile HUD');
 const firstName=await page.evaluate(()=>stops[nextPassengerStop038().id].name);
 check((await page.locator('#arrivalLine').innerText()).includes(firstName),'next stop in HUD');
 await page.locator('#paxSchedule038').click();
 check((await page.locator('#modal').innerText()).includes('Расписание'),'timetable opens');
 await page.locator('#paxSkip038').click();
 check((await page.locator('#modal').innerText()).includes('Пропущена'),'explicit skip displayed');
 await page.locator('#paxScheduleClose038').click();
 await page.evaluate(()=>{
  const st=stops[nextPassengerStop038().id];S.pos=st.km;S.speed=0;S.throttle=0;S.auto=false;updateUI();
 });
 check(await page.locator('#unloadBtn').isEnabled(),'doors button active');
 await page.locator('#unloadBtn').click();
 const saved=await page.evaluate(()=>{
  update(4);S.paused=true;save();return {stop:S.passengerStopId,skip:S.job.passengerSkipped[0],timer:S.passengerAlight,onboard:paxTotals038(S.job).onboard,money:S.money,done:S.completed};
 });
 await page.reload({waitUntil:'domcontentloaded'});
 const after=await page.evaluate(()=>({stop:S.passengerStopId,skip:S.job.passengerSkipped[0],timer:S.passengerAlight,onboard:paxTotals038(S.job).onboard,money:S.money,done:S.completed}));
 check(JSON.stringify(saved)===JSON.stringify(after),'dwell and skip persisted exactly');
 const served=await page.evaluate(()=>{
  menuReturn4=false;closeModal();S.paused=false;S.throttle=0;update(14);
  return {served:S.job.passengerStops.includes(S.passengerStopId),first:S.job.passengerStops[0],total:paxTotals038(S.job),money:S.money,done:S.completed};
 });
 check(served.first===saved.stop&&served.money===saved.money&&served.done===saved.done,'boarding updates service without premature payout');
 check(served.total.total>saved.onboard&&served.total.onboard<=served.total.capacity,'boarding and seat capacity');
 const auto=await page.evaluate(()=>{
  const st=stops[nextPassengerStop038().id];S.pos=st.km;S.speed=0;S.throttle=0;S.auto=true;update(.025);
  const started=S.passengerStopId===st.id&&S.passengerAlight>0;
  update(14);return {started,continued:S.auto,served:S.job.passengerStops.includes(st.id)};
 });
 check(auto.started&&auto.continued&&auto.served,'autopilot boards and continues run');
 const terminal=await page.evaluate(()=>{
  S.pos=stops[S.job.to].km;S.auto=false;S.throttle=0;S.speed=0;
  const before=S.completed,money=S.money;
  unload();update(7);const done=S.completed,paid=S.money-money;
  unload();update(7);return {before,done,after:S.completed,paid,modal:$('modal').textContent};
 });
 check(terminal.done===terminal.before+1&&terminal.after===terminal.done&&terminal.modal.includes('Премия за остановки'),'terminal settled exactly once');
 const migration=await page.evaluate(()=>{
  closeModal();
  const old={...S,station:68,pos:150,throttle:0,speed:0,job:{from:68,to:0,cargo:passengerCargoId033,count:4,pay:3500},mode:'running'};
  const checkRestore=restore(old);const j=S.job,slots=passengerPlan038(j);
  const valid=slots.every((slot,i)=>i===0||slot.id<slots[i-1].id);
  const ahead=stops[nextPassengerStop038().id].km<=S.pos+.3;
  const queued=j.passengerSkipped.length;
  return {checkRestore,valid,ahead,queued};
 });
 check(migration.checkRestore&&migration.valid&&migration.ahead&&migration.queued>0,'reverse legacy migration skips earlier physical stops');
 const realDriving=await page.evaluate(()=>{
  closeModal();
  restore({...S,station:0,pos:0,speed:0,throttle:0,air:0,brake:0,elapsed:0,job:{from:0,to:68,cargo:passengerCargoId033,count:4,pay:3500},mode:'running'});
  closeModal();S.paused=false;S.auto=true;S.audio=false;S.music=false;
  const next=nextPassengerStop038(),st=stops[next.id];S.pos=st.km-.58;S.speed=55;
  resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));
  let began=false;
  for(let i=0;i<3500;i++){
   update(.05);if(!S.job)break;
   if(S.passengerStopId===st.id&&S.passengerAlight>0)began=true;
   if(S.job.passengerStops?.includes(st.id))break;
  }
  return {began,served:S.job?.passengerStops?.includes(st.id),dist:Math.abs(S.pos-st.km),auto:S.auto};
 });
 check(realDriving.began&&realDriving.served&&realDriving.auto&&realDriving.dist<.13,'moving autovod approaches, stops, handles doors and remains enabled');
 const freight=await page.evaluate(()=>{
  const st=stops[5];closeModal();
  restore({...S,station:0,pos:st.km,job:{from:0,to:68,cargo:2,count:4,pay:3500},throttle:0,speed:0,mode:'running',passengerAlight:0});
  closeModal();S.paused=false;updateUI();
  const hudHidden=$('paxSchedule038').hidden,preMoney=S.money,preCount=S.completed;
  confirmTripEnd035();$('endTripConfirm035').click();
  const calls=[];smokePuffs1212({transform:(x,y,z)=>calls.push({x,y,z}),cone:()=>{}},[0,10,-90000],-950,1);
  return {hudHidden,cancelled:!S.job&&S.station===st.id&&S.money===preMoney&&S.completed===preCount,smoke:calls.length===5&&calls.every(o=>o.y>=10&&o.y<15)};
 });
 check(freight.hudHidden&&freight.cancelled&&freight.smoke,'freight/cancel unchanged, reverse smoke finite and above roof');
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log({pass:true,stop:served.first,capacity:served.total.capacity,rideTotal:served.total.total,migration});
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

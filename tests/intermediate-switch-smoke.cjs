const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8592/');
 await p.locator('#menuNew').tap();
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
 await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('68');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
 const verification=await p.evaluate(()=>{
  loop=()=>{};S.audio=false;S.music=false;S.auto=false;setControls(0,100);S.speed=0;
  let matrix=0;
  for(const st of stops){
   S.pos=st.km;
   if(st.id!==S.job.to&&stopForTripEnd035()?.id!==st.id)throw Error('Missing stop '+st.id);
   if(st.id===S.job.to&&stopForTripEnd035())throw Error('Early cancellation overrides terminal settlement');
   S.speed=1;if(stopForTripEnd035())throw Error('Can swap moving train');
   S.speed=0;matrix++;
  }
  S.pos=stops[16].km;const doors=playerBoardingDoors061(stops[16]);
  S.passengerAlight=1;S.job.boarding061={id:16};if(stopForTripEnd035())throw Error('Can swap with open doors');
  delete S.job.boarding061;S.passengerAlight=0;
  S.pos=(stops[16].km+stops[17].km)*.5;
  if(stopForTripEnd035())throw Error('Can swap in the middle of track');
  S.pos=stops[16].km;S.speed=0;updateUI();
  return {matrix,old:[S.money,S.completed,S.reputation,S.logs.length],doors:doors.length};
 });
 assert.equal(verification.matrix,69);
 await p.locator('#endTrip035').tap();
 assert.match(await p.locator('#modal').innerText(),/0 ₽/);
 await p.locator('#endTripBack035').tap();assert.equal(await p.evaluate(()=>S.job.passengerAll044),true);
 await p.locator('#endTrip035').tap();await p.locator('#endTripConfirm035').tap();
 await p.locator('#garageTitle').waitFor();
 assert.equal(await p.locator('#garageTitle').innerText(),'Пункт смены');
 assert.equal(await p.locator('#garagePreview').isVisible(),false);
 const arrived=await p.evaluate(()=>({st:S.station,pos:S.pos,job:S.job,mode:S.mode,ledger:[S.money,S.completed,S.reputation,S.logs.length]}));
 assert.equal(arrived.st,16);assert.equal(arrived.job,null);assert.equal(arrived.mode,'depot');
 assert.deepEqual(arrived.ledger,verification.old);
 await p.reload();
 await p.locator('#menuContinue').waitFor({state:'visible',timeout:45000});await p.locator('#menuContinue').tap();
 assert.equal(await p.locator('#garageTitle').innerText(),'Пункт смены');
 await p.locator('#workshopLoco032').selectOption('2ЭС10');
 await p.locator('#garageContract').tap();
 await p.locator('#cargoSelect').selectOption({label:'Цемент'});await p.locator('#destSelect').selectOption('9');await p.locator('#countSelect').selectOption('16');
 await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.job?.from===16&&!prepShift144&&S.mode==='running',undefined,{timeout:50000});
 const after=await p.evaluate(()=>({from:S.job.from,to:S.job.to,dir:S.job.dir,count:S.job.count,loco:S.loco,cargo:cargoTypes[S.job.cargo].type,mode:S.mode,preparation:!!prepShift144}));
 assert.deepEqual(after,{from:16,to:9,dir:-1,count:16,loco:'2ЭС10',cargo:'cement',mode:'running',preparation:false});
 const delivery=await p.evaluate(()=>{
  closeModal();S.paused=false;S.auto=true;S.audio=false;S.music=false;
  let delay=0,prev=S.pos,stall=null;
  for(let i=0;i<50000&&S.job&&!stall;i++){
   const j=S.job;
   if(!j.reception035?.requested&&distance()<FREIGHT_REQUEST_RADIUS035*.67)freightRequest035();
   if(j.reception035?.entered&&freightReceptionReady035()){unload();break}
   update(.10);
   if(Math.abs(S.pos-prev)>.020){prev=S.pos;delay=0}else delay+=.1;
   if(delay>330||S.mode==='crashed')stall={km:S.pos,signal:nextSignal4(),mode:S.mode};
  }
  return {finished:!S.job,station:S.station,completed:S.completed,stall};
 });
 assert.deepEqual(delivery,{finished:true,station:9,completed:1,stall:null});
 assert.deepEqual(errors,[]);console.log({verification,arrived,after,delivery});
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

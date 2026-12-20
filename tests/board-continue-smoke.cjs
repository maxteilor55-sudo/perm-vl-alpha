const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 for(const cargo of ['express','local']){
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8650/',{waitUntil:'domcontentloaded'});
  const boot=()=>p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await boot();await p.evaluate(()=>newGameSetup4());await p.locator('#beginNewGame4').tap();
  async function contract(){
   if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
   await p.locator('#cargoSelect').selectOption({label:cargo==='express'?'Пассажирский экспресс':'Электричка со всеми остановками'});
   await p.locator('#destSelect').selectOption('68');await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
   await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  }
  await contract();
  const prior=await p.evaluate(()=>{
   loop=()=>{};S.paused=false;S.audio=false;S.music=false;S.ambientSound=false;traffic4.bots=[];
   const j=S.job,st=stops[1],goal=localGoal044(st);S.speed=0;setControls(0,100);
   let aligned=false;
   for(let i=-16;i<=16;i++){S.pos=goal+i*.004;if(passengerHere036()?.id===st.id){aligned=true;break}}
   if(!aligned)throw Error('Missing platform alignment');
   unload();
   S.passengerAlight=paxDwell038(j,st.id);advancePaxVisit061(j,S.passengerAlight);unload();
   for(let i=0;i<30&&S.passengerAlight>0;i++)update(.05);
   const get=k=>trafficBoardRows304(st.id,k).find(e=>e.player);
   if(S.passengerAlight||!get('arrival')||get('departure'))throw Error('Expected only actual arrival');
   const pending=localPax044(j)?j.localDeparture044:j.playerDeparture154;
   if(pending?.id!==1)throw Error('Missing booked departure before saving');
   save();return {arr:get('arrival'),pos:S.pos,pending};
  });
  await p.reload({waitUntil:'domcontentloaded'});await boot();
  await p.locator('#menuContinue').tap();
  await p.waitForFunction(()=>!prepShift144&&!!S.job,undefined,{timeout:50000});
  const after=await p.evaluate(()=>{
   loop=()=>{};S.paused=false;S.audio=false;S.music=false;S.ambientSound=false;
   const j=S.job,arr=trafficBoardRows304(1,'arrival').find(e=>e.player);
   const pending=localPax044(j)?j.localDeparture044:j.playerDeparture154,
     quiet=!localPlayerEvents044().length&&!(playerRegularDepart154.get(j)||[]).length;
   return {arr,pending,quiet};
  });
  assert.deepEqual(after.pending,prior.pending,'lost a real departure opportunity while restoring save');
  assert.deepEqual(after.arr,prior.arr,'lost the real arrival from the shift board after reload');assert.ok(after.quiet,'restored journal should not replay PA');
  await p.locator('#trafficBtn').tap();await p.locator('#trafficBoard304').tap();
  await p.locator('#boardStation304').selectOption('1');await p.locator('#boardKind304').selectOption('arrival');
  assert.match(await p.locator('#boardRows304').innerText(),/Прибыл · 1436 км[\s\S]*Ваш поезд/);
  await p.locator('#trafficBoardClose304').tap();
  const dep=await p.evaluate(()=>{
   const j=S.job,pos=S.pos;S.reverse=-1;S.speed=3;S.pos=pos-.015*j.dir;localDepartureTick044();
   if(trafficBoardRows304(1,'departure').some(e=>e.player))throw Error('wrong-way departure');
   S.reverse=1;S.pos=pos+.018*j.dir;localDepartureTick044();localDepartureTick044();
   return trafficBoardRows304(1,'departure').filter(e=>e.player);
  });
  assert.equal(dep.length,1);assert.equal(dep[0].serviceNo,prior.arr.serviceNo);
  await p.reload({waitUntil:'domcontentloaded'});await boot();await p.locator('#menuContinue').tap();
  await p.waitForFunction(()=>!prepShift144&&!!S.job,undefined,{timeout:50000});
  await p.locator('#trafficBtn').tap();await p.locator('#trafficBoard304').tap();
  await p.locator('#boardStation304').selectOption('1');await p.locator('#boardKind304').selectOption('departure');
  assert.match(await p.locator('#boardRows304').innerText(),/Отправился · 1436 км[\s\S]*Ваш поезд/);
  await p.evaluate(()=>newGameSetup4());if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
  await p.locator('#beginNewGame4').tap();await contract();
  assert.equal(await p.evaluate(()=>trafficBoardRows304().filter(e=>e.player).length),0);
  assert.deepEqual(errors,[]);console.log(JSON.stringify({cargo,arrival:prior.arr,departure:dep[0],newShiftEmpty:true}));
 }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)});

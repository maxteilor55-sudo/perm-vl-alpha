const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8841');await p.locator('#programBoot146').waitFor({state:'hidden',timeout:45000});
 await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();
 await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption(process.argv.includes('--terminal')?'24':'68');
 await p.locator('#acceptBtn').tap();
 const terminal=process.argv.includes('--terminal');
 const old=await p.evaluate(terminal=>{
  if(prepShift144)finishPrepShift144(prepShift144,'skip');
  S.mode='running';S.audio=false;S.speed=0;S.brake=100;S.auto=false;S.paused=false;
  resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;
  if(terminal)S.job.passengerStops=passengerPlan038(S.job).filter(e=>!e.terminal).map(e=>e.id);
  const st=stops[24];S.throttle=0;
  let found=false;for(let delta=-.02;delta<=.10;delta+=.004){S.pos=localGoal044(st)+delta;if(playerBoardingDoors061(st).length&&segmentInfo().near.id===24){found=true;break}}
  if(!found)throw Error('Kun­­gur platform alignment');
  updateUI();return {money:S.money,completed:S.completed,rep:S.reputation,logs:S.logs.length};
 },terminal);
 if(terminal){
  assert(await p.locator('#endTrip035').isHidden());
  await p.locator('#unloadBtn').tap();
  await p.evaluate(()=>{unload();for(let i=0;S.job&&S.passengerAlight>0&&i<900;i++)update(.1);if(S.job)throw Error('Terminal did not finish')});
  await p.locator('#nextJob').tap();
 }else{
  assert.match(await p.locator('#endTrip035').innerText(),/Кунгур/);
  await p.locator('#endTrip035').tap();assert.match(await p.locator('#modal').innerText(),/Пассажирский рейс.*0 ₽/s);
  await p.locator('#endTripBack035').tap();assert.equal(await p.evaluate(()=>S.job.to),68);
  await p.locator('#endTrip035').tap();await p.locator('#endTripConfirm035').tap();
 }
 await p.locator('#garageContract').waitFor();
 const actual=await p.evaluate(()=>({station:stops[S.station].name,job:S.job,money:S.money,completed:S.completed,rep:S.reputation,logs:S.logs.length}));
 assert.equal(actual.station,'Кунгур');assert.equal(actual.job,null);
 if(!terminal)assert.deepEqual(actual,{...old,station:'Кунгур',job:null});else assert.equal(actual.completed,old.completed+1);
 await p.reload();await p.locator('#programBoot146').waitFor({state:'hidden',timeout:45000});
 await p.locator('#menuContinue').tap();await p.locator('#garageContract').tap();
 await p.locator('#workshopLoco032').selectOption('2ЭС10');
 const shalya=await p.evaluate(()=>String(stops.find(st=>st.name==='Шаля').id));
 await p.locator('#cargoSelect').selectOption('0');await p.locator('#destSelect').selectOption(shalya);await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
 assert.deepEqual(await p.evaluate(()=>[S.job?.from,S.job?.to,S.job?.count,S.job?.cargo,S.loco,S.mode]),[24,+shalya,8,0,'2ЭС10','coupling']);
 assert.deepEqual(errors,[]);
 console.log('PASS',terminal?'terminal settlement':'confirmed passenger early exit w/ cancellation','then Kungur → Shalya freight, same forward direction, reload',actual);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

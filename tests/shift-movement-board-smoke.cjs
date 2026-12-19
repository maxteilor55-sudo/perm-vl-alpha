const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8650/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.evaluate(()=>{newGameSetup4()});
  const options=await p.locator('#startLoco4 option').evaluateAll(o=>o.map(x=>x.value));
  assert.deepEqual(options,['ВЛ10','ВЛ11','ВЛ8','ВЛ23','2ТЭ10В','2ТЭ116','2ЭС6','2ЭС10']);
  for(const name of ['2ТЭ10В','2ТЭ116','2ЭС10']){
   if(!await p.locator('#startLoco4').isVisible())await p.evaluate(()=>newGameSetup4());
   await p.locator('#startStation4').selectOption('68');await p.locator('#startLoco4').selectOption(name);
   if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
   await p.locator('#beginNewGame4').tap();
   assert.deepEqual(await p.evaluate(()=>({loco:S.loco,st:S.station})),{loco:name,st:68});
  }
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});
  await p.locator('#destSelect').selectOption('0');await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  const evidence=await p.evaluate(()=>{
   loop=()=>{};closeModal();S.paused=false;S.audio=false;S.music=false;S.auto=false;setControls(0,100);
   const pos=S.pos,job=S.job;
   S.visualTime=0;S.job={...job,yardSeed158:54108};resetTraffic4();
   const empty=trafficBoardRows304().length;
   for(let i=0;i<4600;i++){
    update(.05);
    if(S.mode==='crashed'||Math.abs(S.pos-pos)>1e-8||i%20===0&&traffic4.bots.some(b=>overlapPlayer1211(b,0)))throw Error('Station traffic disturbed parked player');
    const board=trafficBoardRows304(68);
    if(board.some(e=>e.kind==='arrival')&&board.some(e=>e.kind==='departure'))break;
   }
   return {empty,board:trafficBoardRows304(68),muted:!S.audio,actual:commuterEvents040().filter(e=>e.stationId===68).length};
  });
  assert.equal(evidence.empty,0);
  assert.ok(evidence.board.some(e=>e.kind==='arrival')&&evidence.board.some(e=>e.kind==='departure'));
  assert.ok(evidence.muted&&evidence.actual>0);
  assert.equal(new Set(evidence.board.map(e=>[e.serviceNo,e.kind,e.stationId,Math.round(e.t)].join(':'))).size,evidence.board.length);
  assert.ok(evidence.board.every(e=>Number.isFinite(e.clock)));
  await p.locator('#trafficBtn').tap();await p.locator('#trafficBoard304').tap();
  await p.locator('#boardStation304').selectOption('68');await p.locator('#boardKind304').selectOption('arrival');
  assert.match(await p.locator('#boardRows304').innerText(),/Прибыл.*Екатеринбург-Пассажирский/);
  assert.doesNotMatch(await p.locator('#boardRows304').innerText(),/Отправился/);
  await p.locator('#boardStation304').selectOption('5');
  assert.match(await p.locator('#boardRows304').innerText(),/нет записанных событий/);
  await p.locator('#trafficBoardBack304').tap();
  assert.ok(await p.locator('#closeTraffic').isVisible());
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({options,evidence,ui:'station and event filters; back to dispatch'}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

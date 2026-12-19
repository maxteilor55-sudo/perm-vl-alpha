const assert=require('node:assert/strict'),{chromium}=require('playwright');
const cases=[
 ['2ЭС10','Нефтепродукты',32,68,0],['2ЭС6','Контейнеры',16,0,68],
 ['ВЛ10','Цемент',16,24,9],['2ТЭ116','Уголь',32,68,0],
 ['ВЛ23','Пиломатериалы',4,0,68],['ВЛ8','Щебень',6,68,0],
 ['ВЛ11','Железная руда',8,0,68],['2ТЭ10В','Зерно',32,68,0],
 ['2ТЭ10В','Стальной прокат',8,0,24],['2ТЭ116','Промышленная техника',6,24,0],
 ['ВЛ10','Электричка со всеми остановками',8,0,68],['ВЛ10','Электричка со всеми остановками',4,68,0],
 ['2ЭС10','Пассажирский экспресс',16,68,0],['2ЭС6','Пассажирский экспресс',16,0,68]
];
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const launch=()=>chromium.launch({executablePath:portable.binary,args:[...portable.args,'--enable-unsafe-swiftshader']});
 portable.binary=await portable.executablePath();
 const indices=(process.env.PERM_CASES||cases.map((_,i)=>i).join(',')).split(',').map(Number);
 let fail=0;
 for(const idx of indices){
   const browser=await launch();
   const [loco,cargo,count,from,to]=cases[idx],p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1}),errors=[];
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('console',e=>{if(e.text().startsWith('NATIVE_PROGRESS'))process.stderr.write(e.text()+'\n')});
   try {
    await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
    await p.addInitScript(seed=>{let i=seed>>>0;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}},+(process.env.PERM_SEED||247209304));
    await p.goto(process.env.PERM_URL||'http://127.0.0.1:8661/',{waitUntil:'domcontentloaded'});
    // Start through the real new-game UI. On a clean first launch, New may open the default Perm II garage directly.
    await p.locator('#menuNew').tap();
    if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
    if(await p.locator('#startStation4').isVisible()){
     await p.locator('#startStation4').selectOption(String(from));
     if(loco==='ВЛ11')await p.locator('#startLoco4').selectOption('ВЛ11');
     if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
     await p.locator('#beginNewGame4').tap();
    }
    await p.locator('#workshopLoco032').selectOption(loco,{timeout:15000});
    if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap({timeout:15000});
    await p.locator('#destSelect').selectOption(String(to));
    await p.locator('#cargoSelect').selectOption({label:cargo});
    await p.locator('#countSelect').selectOption(String(count));await p.locator('#acceptBtn').tap();
    await p.waitForFunction(()=>!!S.job&&S.mode==='running'&&!prepShift144,null,{timeout:45000});
    const result=await p.evaluate(()=>{
     S.audio=false;S.music=false;S.auto=true;S.paused=false;loop=()=>{};
     const j=S.job,origin=S.pos,completed=S.completed,startMoney=S.money,expect=passengerPlan038(j).map(p=>p.id),seen=[];
     let time=0,lastProgress=0,prev=origin,max=0,lastTx=null,stall=null,contact=null;
     const season=S.season;let crossedMulyanka=false,milestone=0,steps=0;
     for(let i=0;i<1400000&&S.job&&!stall;i++){
      const before=S.pos,dt=1/120;
      if(freightJob035(j)){
       if(!j.reception035?.requested&&distance()<FREIGHT_REQUEST_RADIUS035*.67)freightRequest035();
       if(j.reception035?.entered&&freightReceptionReady035()){unload();break}
      }else if(!j.boarding061&&S.speed<.15&&nextPassengerStop038(j)?.terminal&&Math.abs(stops[j.to].km-S.pos)<.30&&playerBoardingDoors061(stops[j.to]).length>=j.count){unload()}
      update(dt);time+=dt;steps++;
      if(S.job){
       max=Math.max(max,Math.abs(S.pos-before));
       if((before-31.7)*(S.pos-31.7)<=0)crossedMulyanka=true;
       if(Math.abs(S.pos-origin)>milestone+20){milestone+=20;console.log('NATIVE_PROGRESS '+JSON.stringify({m:milestone,pos:S.pos,time,b:PERM_VL_ALPHA_BUILD}))}
      }
      const tx=S.job?.boarding061;
      if(tx&&tx!==lastTx){
       lastTx=tx;seen.push([tx.id,tx.doors]);
       if(tx.manualHold067&&!Number.isFinite(tx.closeDoorAt067))unload();
      }
      if(S.mode==='crashed'){contact={pos:S.pos,time};break}
      if(Math.abs(S.pos-prev)>.018||tx){prev=S.pos;lastProgress=time}
      if(time-lastProgress>420)stall={pos:S.pos,signal:nextSignal4(),job:S.job?.reception035,speed:S.speed,air:S.air,nextStop:nextPassengerStop038(j),snapshot:{S,traffic:traffic4,route:playerRoute11,interlocks:traffic4.interlocks,throats:traffic4.commuterThroats040}};
     }
     return {build:PERM_VL_ALPHA_BUILD,loco:S.loco,from:j.from,to:j.to,dir:j.dir,count:j.count,cargo:cargoTypes[j.cargo].type,seed:j.yardSeed158,time:Math.round(time),pos:S.pos,travelled:Math.abs(S.pos-origin),terminal:S.station,result:S.mode,modal:modalKind,finished:!S.job,completeDelta:S.completed-completed,season,stall,contact,max,expect,seen,crossedMulyanka,steps,moneyDelta:S.money-startMoney};
    });
    console.log(JSON.stringify({idx,result,errors}));
    assert.deepEqual(errors,[]);assert.equal(result.build,process.env.EXPECT_BUILD||'beta-3.0.7');assert(result.crossedMulyanka&&result.travelled>380&&result.max<.01&&result.moneyDelta>0);assert(!result.contact&&!result.stall&&result.finished&&result.completeDelta===1&&result.terminal===to&&result.from===from&&result.count===count);
    if(result.expect.length)assert.deepEqual(result.seen.map(x=>x[0]),result.expect);
   }catch(e){fail++;console.log(JSON.stringify({idx,error:String(e)}))}
   finally{await browser.close()}
  }
 assert.equal(fail,0,'some rides failed');
})().catch(err=>{console.error(err);process.exit(1)});

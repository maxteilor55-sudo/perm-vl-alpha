const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8454/');
 const goods=await p.evaluate(()=>{
   const from=24,to=5;
   for(const a of stops.filter(s=>!s.op))for(const b of stops.filter(s=>!s.op && s.id!==a.id)){
    S.station=a.id;
    for(const c of [0,passengerCargoId033])for(const count of [4,6,8,16,32]){
      const j=quote(b.id,c,count), est=estimatedEnergy(j), out=contractLedger4(j,est,87.5);
      if(!Number.isFinite(out.earned)||j.pay<=0||est<0||j.pay-out.energy-out.service-out.wagons+out.bonus-out.damage!==out.earned)throw Error('ledger');
    }
   }
   restore({...S,station:from,job:{from,to,count:6,cargo:0,pay:3500},mode:'running',speed:0,throttle:0,money:3210,completed:3,pos:stops[to].km,energy:22,integrity:93});
   closeModal();S.paused=false;
   const station=stops[to];
   S.pos=station.km-S.job.dir*4;S.paused=true;freightReceptionHUD035();
   const requestDisabled=$('unloadBtn').disabled;unload();
   const noRequest=!S.job.reception035.requested;S.paused=false;S.pos=station.km;
   const lane=stationPlayerLanes12(station).find(x=>freightReceptionTrack035(station,x));
   S.job.reception035={requested:true,entered:true,legacy:false,lane};
   playerRoute11={stationId:to,lane,assigned:true};traffic4.bots=[];
   if(!freightReceptionReady035())throw Error('bad freight fixture '+JSON.stringify({lane,playerRoute11,x:playerRouteLane11(playerFront4())}));
   const bill=settlement();S.paused=true;freightReceptionHUD035();const pausedDisabled=$('unloadBtn').disabled;unload();
   const pausedCash=S.money;S.paused=false;unload();unload();save();
   return {requestDisabled,noRequest,pausedDisabled,pausedCash,money:S.money,completed:S.completed,bill,mode:S.mode,logs:S.logs[0]};
 });
 assert.equal(goods.requestDisabled,true);assert.equal(goods.noRequest,true);assert.equal(goods.pausedDisabled,true);assert.equal(goods.pausedCash,3210);
 assert.equal(goods.money,3210+goods.bill.earned);assert.equal(goods.completed,4);
 assert.equal(goods.logs.earned,goods.bill.earned);
 await p.reload();assert.equal(await p.evaluate(()=>S.money),goods.money);
 const pax=await p.evaluate(()=>{
   const from=5,to=24;
   restore({...S,station:from,job:{from,to,count:6,cargo:passengerCargoId033,pay:4100,demand:.96},mode:'running',speed:0,throttle:0,money:3210,completed:3,pos:stops[to].km,energy:47,integrity:98});
   closeModal();S.paused=false;
   unload();const before=S.money,opened=S.passengerAlight>0;
   const bill=settlement();
   unload(); // Request closure, then let the real boarding transaction finish.
   for(let i=0;S.passengerAlight>0&&i<1000;i++)update(.1);
   unload();save();
   return {before,money:S.money,completed:S.completed,bill,opened,logs:S.logs[0]};
 });
 assert.equal(pax.before,3210);assert.equal(pax.opened,true);
 assert.equal(pax.money,3210+pax.bill.earned);assert.equal(pax.completed,4);assert.equal(pax.logs.earned,pax.bill.earned);
 await p.reload();assert.equal(await p.evaluate(()=>S.money),pax.money);
 const signed=await p.evaluate(()=>{
   const good=[careerTier333(0,100),careerTier333(3,55),careerTier333(9,68),careerTier333(18,82),careerTier333(18,49)];
   const input={km:12,count:8,cargo:0,pay:3500},plain=contractLedger4(input,22,93),withTier=contractLedger4({...input,eco333:{v:1,tier:3}},22,93);
   const from=24,to=5;
   restore({...S,station:from,job:{from,to,count:6,cargo:0,pay:3500,eco333:{v:1,tier:3}},mode:'running',money:3210});
   save();
   return {good,plain,withTier,actual:settlement(),tier:S.job.eco333.tier};
 });
 assert.deepEqual(signed.good,[0,1,2,3,0]);
 assert.equal(signed.plain.callout,0);
 assert.equal(signed.plain.rebate,0);
 assert.equal(signed.withTier.callout,380);
 assert.equal(signed.withTier.rebate,Math.round(signed.plain.service*.15));
 assert.equal(signed.withTier.earned,signed.plain.earned+signed.withTier.callout+signed.withTier.rebate);
 assert.equal(signed.tier,3);
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>settlement()),signed.actual);
 assert.equal(await p.evaluate(()=>S.job.eco333.tier),3);
 assert.deepEqual(errors,[]);
 console.log('PASS 7560 quote/ledger cases; freight paused cannot pay or request; freight reverse and final passenger settle once and reload exactly.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

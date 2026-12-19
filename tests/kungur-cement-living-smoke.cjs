const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(()=>{let seed=247209304;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8580/');
 await p.locator('#menuNew').click();
 if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').click()}
 await p.locator('#startStation4').selectOption('24');await p.locator('#startLoco4').selectOption('ВЛ10');
 await p.locator('#startSeason4').selectOption('3');await p.locator('#startTime4').selectOption('1380');
 await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').click();
 assert.equal(await p.locator('#cargoSelect option[value=local044]').count(),1);
 await p.locator('#cargoSelect').selectOption({label:'Цемент'});
 await p.locator('#destSelect').selectOption('9');await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
 const out=await p.evaluate(()=>{
  loop=()=>{};closeModal();S.paused=false;S.audio=false;S.music=false;S.auto=false;setControls(0,100);
  const j=S.job,origin=S.pos,loco=S.loco,startHours=S.time,yard=traffic4.bots.map(b=>[b,b.z]),movements=[];
  for(let i=0;i<2000;i++){
   update(.05);
   if(S.mode==='crashed'||Math.abs(S.pos-origin)>1e-8)throw Error('Station traffic moved idle player');
   if(i%12===0&&traffic4.bots.some(b=>overlapPlayer1211(b,0)))throw Error('Traffic passed through stationary player');
  }
  for(const [b,z] of yard)if(Math.abs(b.z-z)>20)movements.push([b.id,Math.round(b.z-z),b.serviceNo]);
  const stationEvents=[...(traffic4.stationMovements300||[]),...commuterEvents040()].filter(e=>e.stationId===24).map(e=>[e.kind,e.serviceNo,Math.round(e.eventVisualTime)]);
  S.auto=true;setControls(0,0);
  let t=0,last=0,prev=S.pos,stall=null;
  for(let i=0;i<100000&&S.job&&!stall;i++){
   const step=Math.abs(S.pos-origin)<1?1/120:.10;
   if(!j.reception035?.requested&&distance()<FREIGHT_REQUEST_RADIUS035*.67)freightRequest035();
   if(j.reception035?.entered&&freightReceptionReady035()){unload();break}
   update(step);t+=step;
   if(Math.abs(S.pos-prev)>.018){prev=S.pos;last=t}
   if(t-last>360||S.mode==='crashed')stall={pos:S.pos,signal:nextSignal4(),job:S.job?.reception035,speed:S.speed,air:S.air,mode:S.mode};
  }
  return {mode:S.mode,terminal:S.station,finished:!S.job,from:j.from,to:j.to,cargo:cargoTypes[j.cargo].type,loco,count:j.count,startHours,movements,stationEvents,stall,t};
 });
 console.log(JSON.stringify({out,errors}));
 assert(out.movements.length>=1&&out.stationEvents.length>=1,JSON.stringify(out));
 assert.equal(out.cargo,'cement');assert.equal(out.loco,'ВЛ10');assert.equal(out.count,16);
 assert.equal(out.stall,null);assert.equal(out.finished,true);assert.equal(out.terminal,9);assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

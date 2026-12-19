const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(()=>{let s=54108;Math.random=()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8552/');
 if(process.env.PERM_EXPECT_BUILD)assert.equal(await p.evaluate(()=>PERM_VL_ALPHA_BUILD),process.env.PERM_EXPECT_BUILD);
 await p.locator('#menuNew').click();
 if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').click()}
 const dir=process.env.PERM_EAST==='1'?1:-1,from=dir>0?0:68,to=process.env.PERM_SHORT==='1'?57:dir>0?68:0;
 await p.locator('#startStation4').selectOption(String(from));
 await p.locator('#confirmReset4').check();
 await p.locator('#beginNewGame4').click();
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').click();
 const cargo=await p.evaluate(()=>String(passengerCargoId033));
 await p.locator('#destSelect').selectOption('2');
 await p.locator('#cargoSelect').selectOption(cargo);
 const opt=n=>p.locator('#countSelect option[value="'+n+'"]');
 assert.equal(await opt(16).isDisabled(),true);
 await p.locator('#destSelect').selectOption(String(to));
 assert.equal(await opt(16).isEnabled(),true);
 assert.equal(await opt(32).isDisabled(),true);
 await p.locator('#cargoSelect').selectOption('local044');assert.equal(await opt(16).isDisabled(),true);
 await p.locator('#cargoSelect').selectOption(cargo);
 await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>!!S.job&&!prepShift144&&S.mode==='running',undefined,{timeout:35000});
 const base=await p.evaluate(()=>{
  loop=()=>{};S.paused=true;save();
  const st=stops[S.job.from],doors=playerBoardingDoors061(st);
  return {count:S.job.count,slots:[...new Set(doors.map(d=>d.slot))],plan:passengerPlan038(S.job).map(x=>x.id),start:st.id};
 });
 assert.equal(base.count,16);assert.equal(base.slots.length,16);
 await p.reload();await p.waitForFunction(()=>typeof S!=='undefined'&&typeof update==='function');
 const result=await p.evaluate(()=>{
  loop=()=>{};closeModal();S.paused=false;S.audio=false;S.music=false;S.auto=true;S.season=3;S.time=780;
  const j=S.job,completed=S.completed,expect=passengerPlan038(j).map(p=>p.id),seen=[],gaps=[];
  let lastPos=S.pos,still=0,lastTx=null;
  for(let i=0;i<190000&&S.job;i++){
   const dt=i<3600?1/120:.10;update(dt);
   const tx=S.job?.boarding061;
   if(tx&&tx!==lastTx){
    lastTx=tx;seen.push([tx.id,tx.doors,Math.round(S.pos*1000)/1000]);
    if(tx.doors!==16)throw Error('Missing platform doors at '+stops[tx.id].name+' '+tx.doors);
    if(tx.id===j.to){
     const n={...S,job:structuredClone(j)};restorePaxVisits061(n,j);
     if(n.job.boarding061?.doors!==16)throw Error('Long boarding not restored');
    }
    if(tx.manualHold067&&!Number.isFinite(tx.closeDoorAt067))unload();
   }
   if(!S.job)break;
   if(!tx&&S.auto&&S.speed<.15&&nextPassengerStop038(j)?.terminal&&Math.abs(stops[j.to].km-S.pos)<.30&&playerBoardingDoors061(stops[j.to]).length===16)unload();
   if(Math.abs(S.pos-lastPos)>.04||tx){lastPos=S.pos;still=0}else if((still+=dt)>340||S.mode==='crashed'){
    gaps.push({pos:S.pos,sig:nextSignal4(),mode:S.mode,route:playerRoute11,to:nextPassengerStop038(j)});break;
   }
  }
  return {count:j.count,finished:!S.job,mode:S.mode,terminal:S.station,completed:S.completed-completed,expect,seen,gaps};
 });
 console.log(JSON.stringify({base,result,errors}));
 assert.deepEqual(errors,[]);assert.equal(result.count,16);assert.equal(result.finished,true);
 assert.equal(result.terminal,to);assert.equal(result.completed,1);assert.deepEqual(result.seen.map(x=>x[0]),result.expect);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

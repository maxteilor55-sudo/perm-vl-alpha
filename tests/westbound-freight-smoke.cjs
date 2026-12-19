const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(seed=>{let i=seed>>>0;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}},+(process.env.PERM_SEED||247209304));
 await p.goto(process.env.PERM_URL);
 await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,null,{timeout:35000});
 const west=process.env.PERM_EAST!=='1',from=west?'68':'0',to=west?'0':'68';
 await p.locator('#menuNew').click();
 if(west){await p.locator('#garageMenu').click();await p.locator('#menuNew').click();await p.locator('#startStation4').selectOption(from);await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click()}
 await p.locator('#workshopLoco032').selectOption('2ЭС10');await p.locator('#garageContract').click();await p.locator('#cargoSelect').selectOption({label:'Нефтепродукты'});await p.locator('#countSelect').selectOption('32');await p.locator('#destSelect').selectOption(to);await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>!prepShift144&&S.mode==='running'&&!!sceneryActive4?.sections?.length,null,{timeout:55000});
 const opt={nativeKm:+(process.env.PERM_NATIVE_KM||2),limit:+(process.env.PERM_LIMIT_KM||0)};
 const q=await p.evaluate(({nativeKm,limit})=>{
  S.audio=false;S.music=false;S.auto=true;S.paused=false;
  const j=S.job,origin=S.pos;let time=0,lastProgress=0,prev=origin,max=0,red=0;
  let stall=null,contact=null;
  for(let i=0;i<320000&&S.job&&!stall;i++){
   const travelled=Math.abs(S.pos-origin),step=travelled<nativeKm?1/120:.1,before=S.pos;
   if(!j.reception035?.requested&&distance()<FREIGHT_REQUEST_RADIUS035*.67)freightRequest035();
   if(j.reception035?.entered&&freightReceptionReady035()){unload();break}
   update(step);time+=step;
   if(S.mode==='crashed'){contact={pos:S.pos,time};break}
   if(Math.abs(S.pos-prev)>.018){prev=S.pos;lastProgress=time}
   if(time-lastProgress>420)stall={pos:S.pos,signal:nextSignal4(),job:S.job?.reception035,speed:S.speed,air:S.air};
   max=Math.max(max,Math.abs(S.pos-before));if(i%120===0&&nextSignal4().reasonKind==='obstruction')red++;
   if(limit&&travelled>=limit)break;
  }
  return {from:j.from,to:j.to,dir:j.dir,count:j.count,cargo:cargoTypes[j.cargo].type,seed:j.yardSeed158,time,pos:S.pos,
   travelled:Math.abs(S.pos-origin),terminal:S.station,result:S.mode,modal:modalKind,finished:!S.job,stall,contact,max,obstructionSamples:red,limit}
 },opt);
 console.log(JSON.stringify({q,errors}));assert.deepEqual(errors,[]);assert(!q.contact&&!q.stall&&q.count===32&&q.cargo==='tank'&&q.max<.06,JSON.stringify(q));assert(q.limit?q.travelled>=q.limit:q.finished&&q.terminal===+to&&q.result==='depot'&&q.modal==='result',JSON.stringify(q));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

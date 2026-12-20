const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,b=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});try{
const p=await b.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1}),errors=[];p.setDefaultTimeout(75000);p.on('pageerror',e=>errors.push(String(e)));
await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
await p.addInitScript(()=>{let i=247209304;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}});
await p.goto(process.env.PERM_URL,{waitUntil:'domcontentloaded'});await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap();}
await p.locator('#startStation4').selectOption('68');await p.locator('#startSeason4').selectOption('3');
if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap();if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();
await p.locator('#destSelect').selectOption('0');await p.locator('#cargoSelect').selectOption({label:'Щебень'});await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job&&!!GL,null,{timeout:75000});
const res=await p.evaluate(()=>{
loop=()=>{};S.audio=false;S.music=false;S.auto=false;setControls(0,100);S.speed=0;S.paused=false; S.time=880;S.dayNumber=1;
traffic4.commuterClockAnchor154={visual:S.visualTime,time:1440+880};
const start=S.pos,arr=new Set(),move=new Map(),bad=[],seen=new Set();let peak=0;
const t0=S.visualTime,hidden=alifeHiddenAtPortal318;
alifeHiddenAtPortal318=(bot,f)=>{const a=hidden(bot,f);if(bot.permDepot328&&a){const [lo,hi]=botRange4(bot);const rec=move.get(bot.id);if(rec)rec.hide={t:S.visualTime-t0,head:bot.z,tail:bot.dir>0?lo:hi,throat:bot.permDepot328.throat,rail:botConsistOnPhysicalRail1212(bot)};}return a};
for(let i=0;i<86400;i++){
 update(1/120);if(S.mode!=='running'||Math.abs(start-S.pos)>1e-8||i%12===0&&collisionBot14()){bad.push({i,mode:S.mode,pos:S.pos});break;}
 if(i%24)continue;
 const bots=traffic4.bots.filter(b=>!b.done&&b.permDepot328);
 if(bots.length>1)bad.push({i,quota:true});
 for(const b of bots){const m=move.get(b.id)||{id:b.id,start:b.z,t:S.visualTime-t0,service:b.serviceNo,dir:b.dir};m.end=b.z;move.set(b.id,m);if(!botConsistOnPhysicalRail1212(b))bad.push({i,rail:b.id});}
 for(const e of [...(traffic4.stationMovements300||[]),...(traffic4.commuterEvents040||[])])if(e.stationId===68&&e.kind==='arrival')arr.add([e.serviceNo,Math.round(e.eventVisualTime-t0),e.lane].join('/'));
 for(const b of traffic4.bots)if(!b.done&&b.speed>1&&Math.abs(b.z-playerFront4())<700)seen.add(b.id);
 peak=Math.max(peak,traffic4.bots.length);
}
return {build:PERM_VL_ALPHA_BUILD,newBuild:typeof stageDistrictDepot329==='function',start,end:S.pos,arr:[...arr],transfers:[...move.values()],seen:seen.size,peak,bad,gl:GL.getError()};
});
console.log(JSON.stringify({res,errors}));assert.deepEqual(errors,[]);assert.deepEqual(res.bad,[]);assert.equal(res.start,res.end);assert.equal(res.gl,0);
if(process.env.PERM_EXPECT_OLD!=='1'){
 assert.ok(res.newBuild&&res.arr.length>=3,JSON.stringify(res));
 assert.ok(res.transfers.some(t=>t.hide&&t.hide.rail&&(t.hide.tail-t.hide.throat)*t.dir>78),JSON.stringify(res));
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});

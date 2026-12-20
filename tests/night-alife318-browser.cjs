const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8720/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();
  if(await p.locator('#beginNewGame4').isVisible()){await p.locator('#beginNewGame4').tap()}
  if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Цемент'});
  await p.locator('#destSelect').selectOption('2');
  await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job&&!!GL,null,{timeout:45000});
  const before=await p.evaluate(()=>{
   loop=()=>{};S.audio=false;S.music=false;S.auto=false;setControls(0,100);S.speed=0;S.paused=false;
   const start=S.pos,t=S.visualTime,first=alifeRows318();let active=0,mode='';
   for(let i=0;i<14400;i++){update(1/120);active=Math.max(active,traffic4.bots.filter(b=>!b.done).length);mode=S.mode}
   const last=alifeRows318(),changes=last.filter((r,i)=>r.phase!==first[i].phase||r.dir!==first[i].dir).length;
   S.paused=true;save();return {positionStable:S.pos===start,clock:Math.round(S.visualTime-t),active,mode,changes,last:JSON.stringify(last)};
  });
  assert.equal(before.mode,'running');assert.equal(before.positionStable,true);assert.equal(before.clock,120);assert(before.changes>20);
  await p.reload({waitUntil:'domcontentloaded'});
  await p.locator('#menuContinue').waitFor({state:'visible',timeout:45000});await p.locator('#menuContinue').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,null,{timeout:45000});
  // Opening the regular ДЦ panel freezes the game and renders a plan-only ledger.
  await p.locator('#trafficBtn').tap();
  const heading=p.getByText('Фоновый график всей линии · 56 маршрутов',{exact:true});
  await heading.waitFor({state:'visible',timeout:15000});await heading.tap();
  assert.equal(await heading.locator('..').locator('.traffic-list').count(),56);
  assert.match(await heading.locator('..').innerText(),/План вне видимости, не фактические разрешения/);
  const resumed=await p.evaluate(()=>JSON.stringify(alifeRows318()));
  // If the renderer advanced Continue by a fraction of a tick, rounded countdown
  // can change by one. Route identities and rolling phases must still match.
  function comparable(s){return JSON.parse(s).map(({key,cycle,kind,phase,dir,from,to,cargo,count})=>[key,cycle,kind,phase,dir,from,to,cargo,count])}
  assert.deepEqual(comparable(resumed),comparable(before.last));
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({features:56,continued:true,positionStable:before.positionStable,clock:before.clock,activePeak:before.active,phaseChanges:before.changes,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

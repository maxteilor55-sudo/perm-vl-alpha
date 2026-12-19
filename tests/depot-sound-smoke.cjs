const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[],requested=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>requested.push(r.url()));
  await p.goto(process.env.PERM_URL);
  await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,null,{timeout:16000});
  assert.equal(await p.evaluate(()=>garageSound164),null);
  await p.locator('[data-garage-view161=orbit]').tap();
  await p.waitForFunction(()=>ac?.state==='running'&&garageSound164?.station===0&&garageSound164?.serial>0);
  await p.waitForFunction(()=>recordedShots4.garagePA164?.clip==='perm-ii',null,{timeout:10000});
  assert.match(await p.locator('#garagePA164').innerText(),/Пермь II/);
  const position=await p.evaluate(()=>{
   const x=stops.find(st=>st.name==='Кунгур');S.job={from:0,to:68,dir:1,count:8,cargo:passengerCargoId033,pay:3500,km:stops[68].km,demand:1};S.loco='2ЭС10';
   S.pos=x.km;S.speed=0;S.mode='running';S.paused=true;mainMenu4(true);
   return {id:x.id,pos:S.pos,save:S.station};
  });
  await p.waitForFunction(id=>garageSound164?.station===id&&garageScene4?.info.id===id,position.id);
  await p.waitForFunction(()=>recordedShots4.garagePA164?.clip==='kungur',null,{timeout:10000});
  assert.match(await p.locator('#garagePA164').innerText(),/Кунгур/);
  assert.deepEqual(await p.evaluate(()=>[S.pos,S.station,S.job.from,S.job.to]),[position.pos,position.save,0,68]);
  assert(requested.some(u=>u.endsWith('/stations/perm-ii.mp3'))&&requested.some(u=>u.endsWith('/stations/kungur.mp3')));
  assert.equal((await p.evaluate(()=>stops.filter(s=>!s.op&&stationPAFiles034.has(s.id)).length)),28);
  assert.equal(await p.evaluate(()=>S.pos),position.pos);
  await p.locator('#menuSettings').tap();
  assert.equal(await p.evaluate(()=>garageSound164),null);
  await p.locator('#closeSettings').tap();
  await p.waitForFunction(()=>garageSound164?.station===24,undefined,{timeout:10000});
  await p.locator('#menuContinue').tap();
  assert.equal(await p.evaluate(()=>garageSound164),null);
  assert.equal(await p.evaluate(()=>modalKind),'');
  assert.deepEqual(errors,[]);console.log('PASS depot-only ambient workshop, authentic current-station cue, gesture start and cleanup');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

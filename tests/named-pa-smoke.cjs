const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[],req=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>req.push(r.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8502/');
 assert.ok(req.every(x=>!x.includes('/pa-female/')));
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.selectOption('#cargoSelect',String(await p.evaluate(()=>passengerCargoId033)));await p.selectOption('#destSelect','24');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running');
 const mix=await p.evaluate(async()=>{
  const j=S.job,event={kind:'boarding',serviceNo:paxPlayerService041(j),serviceOrigin:j.from,serviceDestination:j.to};
  const working=await composePaxVoice041(event,0);
  return {secs:working.duration,rate:working.sampleRate,tokens:paxVoiceTokens041(event,0),nonzero:working.getChannelData(0).some(v=>Math.abs(v)>.03)};
 });
 assert.ok(mix.secs>5&&mix.secs<21&&mix.nonzero);
 assert.ok(mix.tokens.includes('s0')&&mix.tokens.includes('s24'));
 await p.waitForFunction(()=>document.getElementById('railRadio034').textContent.includes('Пермь II → Кунгур'));
 const paused=await p.evaluate(()=>{S.paused=true;stationPAUpdate032(false);return !recordedShots4.stationPA&&$('railRadio034').hidden});assert.ok(paused);
 const e=await p.evaluate(()=>{
  S.paused=false;S.mode='running';S.pos=stops[5].km;S.speed=0;S.elapsed=260;S.audio=false;S.ambientSound=true;
  const event={serial:890101,kind:'arrival',stationId:5,serviceNo:'6049',serviceOrigin:0,serviceDestination:24,actualTime:S.time,eventVisualTime:S.visualTime};
  traffic4.commuterEvents040=[event];paxPA041.availableAt=0;paxPA041.retryAt=0;
  nextSignal4=()=>({aspect:'green',distance:760,kind:'block'});
  stationPAUpdate032(true);return paxAnnouncementCandidates041(stops[5])[0];
 });
 assert.equal(e.serviceNo,'6049');
 await p.waitForFunction(()=>$('railRadio034').textContent.includes('6049')&&!$('railRadio034').hidden);
 assert.ok(req.some(x=>x.endsWith('/pa-female/core.mp3')));
 assert.deepEqual(errors,[]);
 console.log('PASS female numbered player and bot PA, route names, offline assets, no preload, resume and pause');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[],network=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',req=>network.push(req.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8485/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.vlHorn);
 const heard=await p.evaluate(()=>{
  S.mode='running';S.audio=true;S.ambientSound=true;S.elapsed=99;S.speed=26;S.auto=false;const st=stops.find(s=>s.name==='Ферма');
  S.job.to=24;const line=stationSignalDescriptor031(st,1,'entry').z;
  S.pos=line/WORLD_PER_KM-.9;S.paused=false;
  const bot={id:741,z:line-2,dir:1,arriveStation:st.id,departStation:2,loco:'ВЛ11',speed:7,count:4,cargo:passengerCargoId033,done:false};
  traffic4.bots=[bot];botStationAudio101(true);
  const none=botSignalAudio101.events.length===0;
  bot.z=line+1;botSignalAudio101.at=0;botStationAudio101(true);
  const hasHorn=!!recordedShots4.botHorn101;
  botStationAudio101.at=0;botStationAudio101(true);
  const entered=botSignalAudio101.events.length===1&&botSignalAudio101.events[0].kind==='entry';
  nextSignal4=()=>({aspect:'green',distance:500,kind:'block',z:501,stationId:-1});
  resetSpeech034();speech034.radioNext=0;speech034.paNext=1e5;botSignalAudio101.radioAt=0;stationPAUpdate032(true);
  S.paused=true; // stop the loop from moving fixtures while the network buffer arrives
  S.paused=false;
  return {none,hasHorn,entered};
 });
 assert.deepEqual(heard,{none:true,hasHorn:true,entered:true});
 await p.waitForFunction(()=>document.getElementById('railRadio034').textContent.includes('Другой состав проходит'));
 assert.ok(network.some(x=>/radio-botarrive-[12]\.mp3$/.test(x)));
 const exit=await p.evaluate(()=>{
  const st=stops.find(s=>s.name==='Ферма'),line=stationSignalDescriptor031(st,1,'exit').z;
  const bot={id:742,z:line-2,dir:1,arriveStation:9,departStation:st.id,loco:'ВЛ11',speed:7,count:4,cargo:passengerCargoId033,done:false};
  traffic4.bots=[bot];S.pos=line/WORLD_PER_KM-.9;botSignalAudio101.at=0;botStationAudio101(true);
  bot.z=line+2;botSignalAudio101.at=0;botSignalAudio101.hornAt=0;botStationAudio101(true);
  return botSignalAudio101.events.some(e=>e.kind==='exit'&&e.id===st.id);
 });
 assert.equal(exit,true);
 assert.deepEqual(errors,[]);console.log('PASS physical bot entry/exit crossings, actual nearby authentic horn and live radio caption, no repeat while unchanged');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

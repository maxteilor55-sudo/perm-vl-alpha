const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[],network=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',req=>network.push(req.url()));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8584/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.vlHorn&&!prepShift144,null,{timeout:35000});
  const r=await p.evaluate(()=>{
   loop=()=>{};S.mode='running';S.audio=true;S.ambientSound=true;S.speed=0;S.paused=false;S.elapsed=93;S.job.to=68;
   const st=stops.find(x=>x.op&&x.km>21),z=st.km*WORLD_PER_KM*S.job.dir;
   S.pos=st.km;S.visualTime=42;
   const bot={id:985,serviceNo:6127,z,dir:1,loco:'ВЛ10',speed:0,count:4,cargo:passengerCargoId033,departLane:-10,arriveLane:-15,departStation:st.id,arriveStation:st.id,from:0,to:24};
   window.stationAudioFixture={bot,st,z};traffic4.bots=[bot];traffic4.stationMovements300=[];traffic4.interlocks={};
   const idle=nearestMovementPA300()?.id!==st.id, rejectedDeparture=recordStationMovement300(bot,'departure',st.id)===null;
   bot.z=z+1000;const rejectedFar=recordStationMovement300(bot,'arrival',st.id)===null;bot.z=z;
   const arrival=recordStationMovement300(bot,'arrival',st.id);
   const duplicate=recordStationMovement300(bot,'arrival',st.id)===null,selected=nearestMovementPA300()?.id===st.id;
   nextSignal4=()=>({aspect:'green',distance:500,kind:'block',z:501,stationId:-1});
   resetSpeech034();speech034.paNext=0;speech034.radioNext=Infinity;
   trainSound155.at=-Infinity;trainSoundUpdate155(true);stationPAUpdate032(true);
   return {idle,rejectedDeparture,rejectedFar,duplicate,selected,arrivalLane:arrival.lane,station:st.id,stationName:st.name};
  });
  assert(r.idle&&r.rejectedDeparture&&r.rejectedFar&&r.duplicate&&r.selected&&r.arrivalLane===-15,JSON.stringify(r));
  await p.waitForFunction(()=>document.getElementById('railRadio034').textContent.includes('Прибыл поезд №6127'),null,{timeout:10000});
  assert(network.some(x=>/pa-commuter-[1-6]\.mp3$/.test(x)));
  const horn=await p.evaluate(()=>{
   const {bot,st,z}=window.stationAudioFixture;
   stopRecordedShot4('stationPA');stopRecordedShot4('botHorn101');
   bot.speed=.55;bot.z=z+3;const e=recordStationMovement300(bot,'departure',st.id);
   botSignalAudio101.at=0;botSignalAudio101.hornAt=0;botStationAudio101(true);
   const sounded=recordedShots4.botHorn101?.worldBot155===bot;
   stopRecordedShot4('botHorn101');botSignalAudio101.at=0;botSignalAudio101.hornAt=0;botStationAudio101(true);
   return {sounded,repeat:!!recordedShots4.botHorn101,departureLane:e?.lane};
  });
  assert.deepEqual(horn,{sounded:true,repeat:false,departureLane:-10});
  const reserved=await p.evaluate(()=>{
   const st=stops.find(x=>x.name==='Ферма'),tc=throatCenter4(st,1),bot={id:997,z:tc-123,dir:1,loco:'ВЛ10',speed:4,count:4,cargo:10,departLane:-10,departStation:st.id,arriveStation:9,from:st.id,to:9,serviceNo:6128,wait:0};
   traffic4.bots=[bot];traffic4.interlocks={};S.pos=st.km;botSignalAudio101.at=0;botStationAudio101(true);
   const absent=!botSignalAudio101.events.some(e=>e.kind==='route'&&e.b===bot);
   traffic4.interlocks[throatKey4(st.id,1)]={owner:bot.id,tc,stationId:st.id,side:1};
   botSignalAudio101.at=0;botStationAudio101(true);
   const present=botSignalAudio101.events.filter(e=>e.kind==='route'&&e.b===bot);
   speech034.radioNext=0;botSignalAudio101.radioAt=0;trainSound155.at=-Infinity;trainSoundUpdate155(true);stationPAUpdate032(true);
   return {absent,one:present.length===1,track:present[0]?.trackNo};
  });
  assert(reserved.absent&&reserved.one&&reserved.track>=1,JSON.stringify(reserved));
  await p.waitForFunction(()=>document.getElementById('railRadio034').textContent.includes('Маршрут закреплён за поездом №6128'),null,{timeout:10000});
  assert(network.some(x=>/radio-route-(elena|denis|anna|dmitri)-[12]\.mp3$/.test(x)));
  assert.deepEqual(errors,[]);
  console.log('PASS actual berth, standstill PA, departure horn once and assigned dispatcher route',r,horn,reserved);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

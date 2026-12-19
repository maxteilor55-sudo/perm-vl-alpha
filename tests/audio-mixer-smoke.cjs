const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{window.audioLinks=new WeakMap();const original=AudioNode.prototype.connect;
  AudioNode.prototype.connect=function(node,...args){if(node instanceof AudioNode){const a=audioLinks.get(this)||[];a.push(node);audioLinks.set(this,a)}return original.call(this,node,...args)};
 });
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8515/');
 await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.brake&&recordedBuffers4.vlHorn);
 await p.locator('#settingsBtn').tap();if(await p.locator('#settings151-sound').count())await p.locator('#settings151-sound').tap();
 assert.equal(await p.locator('[data-mix-155]').count(),8);
 const orig=await p.evaluate(()=>({storage:localStorage.getItem('permvl-3d-v1'),cab:cabBroadcast.volume,flags:[S.audio,S.railSound,S.ambientSound,S.music]}));
 async function change(id,v){
  const n=p.locator('#audioMix-'+id);
  await n.evaluate((el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}))},v);
  assert.equal(await p.locator('#audioMix-'+id+'-out').textContent(),v+'%');
 }
 await change('traction',0);await change('music',34);await change('horn',67);await change('dispatch',21);await change('onboard',44);
 const ver=await p.evaluate(async()=>{
  const buses=Object.fromEntries(audioMixChannels155.map(([k])=>[k,audioVolumeBus155(k)]));
  await new Promise(r=>setTimeout(r,200));
  const links=(a,b)=>audioLinks.get(a)?.includes(b);
  const rec=await loadStationPA032('radio-route-1'),station=await loadStationPA032('perm-ii');
  for(const key of ['radio034','stationPA','horn','brake'])stopRecordedShot4(key);
  playRecorded4('radio034',.1,1,rec);playRecorded4('stationPA',.1,1,station);
  playRecorded4('horn',.1,1,recordedBuffers4.vlHorn);playRecorded4('brake',.1,1,recordedBuffers4.brake);
  const value=Object.fromEntries(Object.entries(buses).map(([k,b])=>[k,b.gain.value]));
  const good={
   traction:links(trainSound155.cab.pan,buses.traction),wheel:links(trainSound155.wheels.pan,buses.wheel),horn:links(trainSound155.horn.pan,buses.horn),
   station:links(recordedShots4.stationPA?.gain,buses.station),dispatch:links(recordedShots4.radio034?.gain,buses.dispatch),
   hiss:links(recordedShots4.brake?.gain,trainSound155.wheels.input),
   squelch:radioGateNodes154.every(a=>links(a.gain,buses.dispatch))};
  return {value,good,storage:localStorage.getItem('permvl-3d-v1'),cab:cabBroadcast.volume,flags:[S.audio,S.railSound,S.ambientSound,S.music]};
 });
 assert.equal(ver.cab,orig.cab);assert.deepEqual(ver.flags,orig.flags);assert.equal(ver.storage,orig.storage);
 assert.ok(Object.values(ver.good).every(Boolean),JSON.stringify(ver.good));
 for(const [k,v] of [['traction',0],['music',.34],['horn',.67],['dispatch',.21],['onboard',.44],['wheel',1]])
  assert.ok(Math.abs(ver.value[k]-v)<.02,JSON.stringify(ver.value));
 await p.reload();
 assert.deepEqual(await p.evaluate(()=>['traction','music','horn','dispatch','onboard'].map(audioVolume155)),[0,.34,.67,.21,.44]);
 const n=await p.evaluate(()=>{settings();return [...document.querySelectorAll('[data-mix-155]')].map(e=>[e.id,e.value])});
 assert.ok(n.some(e=>e[0]==='audioMix-traction'&&e[1]==='0'));assert.deepEqual(errors,[]);
 console.log('PASS 8 live separate channels, true audio graph, saved 0 and independent radio/game state',ver.value);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

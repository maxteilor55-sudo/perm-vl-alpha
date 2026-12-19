const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const captured=process.env.PERM_RADIO_CAPTURE, direct=process.argv.includes('--live')||Boolean(captured), proxy=process.env.HTTPS_PROXY;
 const args=portable.args.filter(a=>!a.includes('proxy'));
 if(direct&&!captured&&proxy){const u=new URL(proxy);args.push('--proxy-server='+u.origin,'--proxy-bypass-list=127.0.0.1;localhost')}
 const b=await chromium.launch({executablePath:await portable.executablePath(),args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1,ignoreHTTPSErrors:direct});
 const errors=[],network=[];
 p.on('pageerror',e=>errors.push(e.message));
 p.on('response',r=>{if(/hostingradio\.ru|myradio24/.test(r.url()))network.push([r.status(),r.url(),r.headers()['content-type']])});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 if(captured)await p.route('https://kpradio.hostingradio.ru:8000/**',r=>r.fulfill({path:captured,contentType:'audio/mpeg'}));
 if(!direct)await p.addInitScript(()=>{
  window.fakeRadio=[];window.realAudio=Audio;
  window.Audio=class extends EventTarget{constructor(){super();this.volume=1;this.muted=false;window.fakeRadio.push(this)}removeAttribute(k){delete this[k]}load(){}pause(){this.paused=true}play(){this.paused=false;queueMicrotask(()=>this.dispatchEvent(new Event('playing')));return Promise.resolve()}}
 });
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8438/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running',undefined,{timeout:35000});
 await p.locator('#cabRadioToggle').click();
 assert.equal(await p.locator('#cabRadioToggle').getAttribute('aria-expanded'),'true');
 assert.equal(await p.locator('#cabRadioStation').inputValue(),'perm');
 assert.equal(await p.locator('#cabRadioStation option').count(),4);
 if(!direct)assert.equal(await p.evaluate(()=>fakeRadio.length),0);
 await p.locator('#cabRadioPlay').click();
 if(direct){
  try{await p.waitForFunction(()=>cabBroadcast.state==='on'&&cabBroadcast.player?.currentTime>.5,undefined,{timeout:19000});
   const info=await p.evaluate(()=>({seconds:cabBroadcast.player.currentTime,ready:cabBroadcast.player.readyState,url:cabBroadcast.player.currentSrc}));console.log({info,network,errors});assert.deepEqual(errors,[]);
  }catch(e){console.log({network,errors,status:await p.locator('#cabRadioStatus').innerText()});throw e}
 }else{
  await p.waitForFunction(()=>cabBroadcast.state==='on');
  assert.match(await p.locator('#cabRadioStatus').innerText(),/Пермь/);
  assert.match(await p.evaluate(()=>cabBroadcast.player.src),/^https:\/\/kpradio.*perm/);
  await p.evaluate(()=>{recordedShots4.radio034={};});
  await p.waitForFunction(()=>cabBroadcast.player?.muted);
  await p.evaluate(()=>{delete recordedShots4.radio034;});
  await p.waitForFunction(()=>cabBroadcast.player?.muted===false);
  await p.locator('#cabRadioVolume').fill('42');
  assert.equal(await p.evaluate(()=>cabBroadcast.player.volume),.42);
  await p.locator('#cabRadioMute').click();assert.equal(await p.evaluate(()=>cabBroadcast.player.muted),true);
  await p.locator('#cabRadioMute').click();assert.equal(await p.evaluate(()=>cabBroadcast.player.muted),false);
  await p.locator('#cabRadioStation').selectOption('russia');
  assert.equal(await p.evaluate(()=>cabBroadcast.player),null);
  await p.locator('#cabRadioPlay').click();
  await p.waitForFunction(()=>cabBroadcast.state==='on');
  await p.evaluate(()=>cabBroadcast.player.dispatchEvent(new Event('error')));
  assert.equal(await p.evaluate(()=>cabBroadcast.state),'error');
  await p.locator('#cabRadioClose').click();
  await p.reload({waitUntil:'domcontentloaded'});
  assert.equal(await p.evaluate(()=>cabBroadcast.state),'off');assert.equal(await p.evaluate(()=>fakeRadio.length),0);
  assert.equal(await p.evaluate(()=>cabBroadcast.station.id),'russia');assert.equal(await p.evaluate(()=>cabBroadcast.volume),42);
  console.log({state:'UI passed, no autoplay, priority/mute/volume/selection/errors tested',errors});assert.deepEqual(errors,[]);
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

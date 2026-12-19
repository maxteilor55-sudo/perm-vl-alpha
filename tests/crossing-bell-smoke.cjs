const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8498/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running');
 const data=await p.evaluate(()=>{
  const z=crossings11[0]*WORLD_PER_KM,base=ac.createBufferSource.bind(ac);let played=[];
  S.mode='running';S.paused=true;S.ambientSound=true;S.speed=85;traffic4.bots=[];
  ac.createBufferSource=function(){const source=base(),start=source.start.bind(source);source.start=(...args)=>{if(source.buffer===crossingBell154?.buffer)played.push(source.playbackRate.value);return start(...args)};return source};
  crossingRoads122.clear();
  function at(renderZ){S.pos=renderZ/WORLD_PER_KM;if(crossingBell154)crossingBell154.last=-Infinity;crossingBellUpdate154(true);}
  at(z-295);if(crossingBell154)throw Error('open barrier audible');
  traffic4.bots=[{id:1,z,count:4,loco:'ВЛ10',dir:1,done:false}];at(z-415);if(crossingBell154)throw Error('far blocked crossing audible');traffic4.bots=[];
  at(z-205);if(crossingBell154?.id!==0||played[0]<=1)throw Error('no real approach bell');
  const same=crossingBell154.next;at(z-180);if(crossingBell154.next!==same||played.length!==1)throw Error('machinegun repeat');
  crossingBell154.next=-Infinity;at(z+35);if(crossingBell154.id!==0||played[1]>=1)throw Error('no receding pitch');
  at(z+310);if(crossingBell154.id!==-1)throw Error('after clearing tail bell persists');
  S.ambientSound=false;at(z-100);if(crossingBell154.id!==-1)throw Error('ambient mute ignored');
  const q=[crossingBellSpatial154(16,190,0,1,26),crossingBellSpatial154(16,-190,0,1,26),crossingBellSpatial154(16,0,0,1,26),crossingBellSpatial154(16,500,0,1,26),crossingBellSpatial154(16,-190,0,-1,26)];
  return{played,q,bellDuration:crossingBell154.buffer.duration,stereo:!!crossingBell154.pan};
 });
 assert.ok(data.stereo);assert.ok(data.bellDuration>.6);assert.ok(data.q[0].rate>1&&data.q[1].rate<1&&data.q[4].rate>1);
 assert.ok(data.q[2].gain>data.q[0].gain&&data.q[3].gain===0);assert.ok(data.q[0].pan>0&&data.q[4].pan<0);
 assert.deepEqual(errors,[]);console.log('PASS mobile AudioContext, closed/clear, ambient mute, cadence and signed Doppler',data);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

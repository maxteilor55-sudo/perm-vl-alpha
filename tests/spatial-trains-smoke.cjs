const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8506/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.roll&&recordedBuffers4.vlHorn);
 const data=await p.evaluate(async()=>{
  S.mode='running';S.ambientSound=true;S.audio=true;S.railSound=true;S.music=false;S.paused=true;S.speed=85;camera3D.mode=2;
  const f=playerFront4();
  const make=(i,z,dir,done=false)=>({id:i,z,dir,done,count:4,loco:'ВЛ10',speed:22,wait:0});
  const a=make(1,f+20,-1),outside=make(2,f+1700,1),b=make(3,f+55,-1),c=make(4,f+115,1),d=make(5,f+150,1);
  traffic4.bots=[a,outside,b,c,d];
  const q=trainSound155; q.at=-Infinity;trainSoundUpdate155(true);
  if(q.bots.length!==3||q.bots.some(x=>x.bot===outside)||q.bots.filter(x=>x.loop?.buffer===recordedBuffers4.roll).length!==3)throw Error('voice cap/nearby recording');
  if(!q.cab.pan||!q.wheels.pan||!q.listener)throw Error('player stereo missing');
  const frontListener=q.listener,z=a.z-a.dir*7;
  const expected=trainSpatial155(frontListener,trackX(z)+laneAt4(a,z),trackHeight(z)+3.6,z,1080,260,a.speed*a.dir-trainWorldRate155(S.speed)*playerWorldDir4());
  if(!trainHorn155('botHorn101',a,.55,recordedBuffers4.vlHorn))throw Error('real AI horn did not start');
  const own=recordedShots4.botHorn101;
  if(own.source.buffer!==recordedBuffers4.vlHorn||Math.abs(own.source.playbackRate.value-expected.rate)>.001||!own.spatialOutput155?.pan)throw Error('wrong AI horn');
  if(trainHorn155('meetHorn101',outside,.55,recordedBuffers4.vlHorn))throw Error('far horn audible');
  camera3D.mode=3;q.at=-Infinity;trainSoundUpdate155(true);
  if(Math.abs(q.listener.x-frontListener.x)<20)throw Error('listener not moved with camera');
  const mic={x:0,y:0,z:0,rx:1,rz:0},left=trainSpatial155(mic,-16,0,45,475,86,-42),right=trainSpatial155(mic,16,0,-45,475,86,-42);
  if(!(left.pan<0&&right.pan>0&&left.rate>1&&right.rate<1))throw Error('spatial signs');
  S.ambientSound=false;q.at=-Infinity;trainSoundUpdate155(true);
  if(q.bots.some(x=>x.bot))throw Error('muted ambience retained AI voice');trainSoundUpdate155(false);
  return {cap:q.bots.length,stereo:!!q.cab.pan,expected,orientation:[left.pan,right.pan],doppler:[left.rate,right.rate]};
 });
 assert.deepEqual(errors,[]);console.log('PASS mobile Telegram mock, recorded nearby wheels/horn, three voice cap, camera stereo listener, ambient mute, Doppler',data);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

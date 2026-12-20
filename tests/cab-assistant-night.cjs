const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8433/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!!GL&&!contextBroken,undefined,{timeout:85000});
  const snapshots=await p.evaluate(async()=>{
   S.paused=true;S.pos=6.85;S.speed=26;camera3D.mode=0;camera3D.zoom=.20;camera3D.azimuth=.93;
   const gl=GL,scene=cabFaceScene333(gl),end=performance.now()+8000;
   while(!scene.ready&&performance.now()<end)await new Promise(r=>setTimeout(r,40));
   if(!scene.ready)throw Error('reuse portrait asset/shader failed');
   lastRenderSignature='';draw();const overview=cabAssistant333.lastPose;
   camera3D.mode=1;cineCut331(playerFront4());for(let i=0;i<cineShots331.length&&cine331.index!==10;i++)cineCut331(playerFront4(),1);
   lastRenderSignature='';draw();const cinematic=cabAssistant333.lastPose;
   camera3D.mode=2;camera3D.zoom=1.02;cabAssistant333.gaze=0;lastRenderSignature='';draw();
   const rest=cabAssistant333.lastPose;
   const front=playerFront4(),view=driverCabCamera148(front,renderAspect),head=cabAssistantHeadAt333(front);
   const target=[head.at[0]-view.eye[0],head.at[1]-view.eye[1],head.at[2]-front-view.eye[2]];
   driverYaw148=Math.atan2(target[0],target[2])-head.a.yaw;
   driverPitch148=Math.atan2(target[1],Math.hypot(target[0],target[2]));
   const focus=cabAssistantFocus333(front,driverCabCamera148(front,renderAspect));
   cabAssistant333.gaze=1;lastRenderSignature='';draw();const eyeContact=cabAssistant333.lastPose;
   return {overview,cinematic,rest,eyeContact,focus,gl:gl.getError(),nativeCanvas:$('fallbackScene').hidden};
  });
  assert.equal(snapshots.overview?.mode,0);assert.equal(snapshots.cinematic?.mode,1);assert.equal(snapshots.rest?.mode,2);
  assert.equal(snapshots.focus,true);assert.ok(Math.abs(snapshots.rest.yaw-snapshots.eyeContact.yaw)>1);
  assert.equal(snapshots.gl,0);assert.equal(snapshots.nativeCanvas,true);
  await p.screenshot({path:'/tmp/night-crew/cab-portrait.png'});
  const data=await p.evaluate(async()=>{
   S.paused=false;S.audio=true;await ac.resume();
   const buffers=await Promise.all(Array.from({length:8},(_,i)=>fetch('./assets/audio/cab-assistant/0'+(i+1)+'.mp3').then(r=>r.arrayBuffer()).then(a=>ac.decodeAudioData(a))));
   cabAssistant333.next=-Infinity;cabAssistant333.look=2;
   let radioValue=.42,radioMuted=false;
   const live={get volume(){return radioValue},set volume(v){radioValue=v},get muted(){return radioMuted},set muted(v){radioMuted=v}};
   const original=cabBroadcast.player,vol=cabBroadcast.volume,mute=cabBroadcast.muted;
   cabBroadcast.player=live;cabBroadcast.volume=42;cabBroadcast.muted=false;
   try{
    tickCabAssistant333(.5);
    const until=performance.now()+8000;
    while(!cabAssistant333.clip&&performance.now()<until)await new Promise(r=>setTimeout(r,45));
    const spoke=!!cabAssistant333.clip;cabBroadcastPriority();
    const untouched=radioValue===.42&&!radioMuted;
    const cooldown=cabAssistant333.next-(S.visualTime||0);
    camera3D.mode=1;tickCabAssistant333(.05);
    const ended=!cabAssistant333.clip&&!cabAssistant333.loading;
    camera3D.mode=2;cabAssistant333.next=-Infinity;cabAssistant333.look=2;
    const before=recordedShots4.radio034;recordedShots4.radio034={};
    const dispatchPriority=!cabAssistantAudioAllowed333();
    if(before)recordedShots4.radio034=before;else delete recordedShots4.radio034;
    return {duration:buffers.map(b=>b.duration),spoke,untouched,ended,cooldown,dispatchPriority};
   }finally{cabBroadcast.player=original;cabBroadcast.volume=vol;cabBroadcast.muted=mute;}
  });
  assert.ok(data.duration.every(v=>v>2&&v<12));assert.ok(data.spoke&&data.untouched&&data.ended&&data.dispatchPriority);
  assert.ok(data.cooldown>95);
  const forcedRestore=await p.evaluate(()=>{
   const x=GL.getExtension('WEBGL_lose_context');if(!x)return false;
   window.beforePortraitNight=cabAssistant333.scene;
   $('world').addEventListener('webglcontextlost',()=>setTimeout(()=>x.restoreContext(),180),{once:true});
   x.loseContext();return true;
  });
  if(forcedRestore)await p.waitForFunction(()=>!contextBroken&&
     cabAssistant333.scene?.ready&&cabAssistant333.scene!==window.beforePortraitNight,undefined,{timeout:35000});
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({snapshots,data,forcedRestore}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

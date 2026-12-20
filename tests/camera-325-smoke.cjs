const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8325/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&!!GL&&!contextBroken,undefined,{timeout:85000});
 const state=()=>p.evaluate(()=>{
  const a=cameraView3D(playerFront4(),renderAspect);
  return {mode:camera3D.mode,zoom:camera3D.zoom,distance:Math.hypot(...a.eye.map((x,i)=>x-a.target[i])),speed:S.speed};
 });
 const plus=p.locator('#zoomIn3D'),minus=p.locator('#zoomOut3D');
 await p.evaluate(()=>{S.paused=true;S.speed=26;camera3D.mode=0;camera3D.zoom=.56;});
 const before=await state();
 await plus.tap({timeout:15000});
 const touch=await state();assert(touch.zoom<before.zoom);assert(touch.distance<before.distance);
 await plus.click({timeout:15000});
 const mouse=await state();assert(mouse.zoom<touch.zoom);assert(mouse.distance<touch.distance);
 await minus.tap({timeout:15000});assert((await state()).zoom>mouse.zoom);
 const limits=await p.evaluate(()=>{
  const actualDraw=draw;draw=()=>{};
  try{
   const plus=$('zoomIn3D'),out=$('zoomOut3D'),rows=[],garage=garageLook161.zoom;
   const hit=(mode,start,min,max)=>{
    camera3D.mode=mode;camera3D.zoom=start;
    for(let i=0;i<30;i++)plus.click();
    if(Math.abs(camera3D.zoom-min)>1e-8)throw Error('wrong zoom lower bound in '+mode);
    const angles=[];
    for(const aspect of [.52,1,1.8])for(const dir of [-1,1]){
     S.job.dir=dir;
     for(let k=0;k<16;k++){
      camera3D.azimuth=k*Math.PI/8;camera3D.elevation=.08;
      const front=playerFront4(),v=cameraView3D(front,aspect),z=v.eye[2]+front;
      if(![...v.eye,...v.target,...v.matrix].every(Number.isFinite))throw Error('bad camera '+mode);
      if(mode===0&&Math.abs(v.eye[0]-playerTrackX4(z))<2.8&&v.eye[1]<trackHeight(z)+6.24)throw Error('eye in the roof clearance');
      if(mode<2)angles.push(Math.hypot(...v.eye.map((x,i)=>x-v.target[i])));
     }
    }
    for(let i=0;i<30;i++)out.click();
    if(Math.abs(camera3D.zoom-max)>1e-8)throw Error('wrong zoom upper bound in '+mode);
    rows.push({mode,min,max,samples:angles.length,closest:angles.length?Math.min(...angles):null,farthest:angles.length?Math.max(...angles):null});
   };
   hit(0,1,.145,1.8);hit(1,1,.22,1.8);hit(2,1,.84,1.08);hit(COACH_CAM074,1,.55,wideCameraZoom154(COACH_CAM074));
   if(garageLook161.zoom!==garage)throw Error('garage zoom changed');
   if(S.speed!==26)throw Error('camera changed train state');
   return rows;
  }finally{draw=actualDraw;}
 });
 assert.equal(touch.speed,26);assert.equal(mouse.speed,26);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({touch,mouse,limits}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

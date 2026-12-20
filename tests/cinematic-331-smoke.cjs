const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8331/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!!GL&&!contextBroken,undefined,{timeout:85000});
  await p.locator('#cameraBtn').tap();
  const shot=()=>p.evaluate(()=>cameraView3D(playerFront4(),renderAspect).cineShot);
  assert.equal(await shot(),'chase');
  const box=await p.locator('#world').boundingBox();
  await p.mouse.move(box.x+box.width*.75,box.y+box.height*.45);
  await p.mouse.down();await p.mouse.move(box.x+box.width*.17,box.y+box.height*.45,{steps:10});await p.mouse.up();
  assert.equal(await shot(),'lead');
  const results=await p.evaluate(()=>{
   const results=[],prev={pos:S.pos,speed:S.speed,clock:S.visualTime,dir:S.job.dir,pause:S.paused,zoom:camera3D.zoom};
   S.paused=true;S.speed=71;
   const check=(v,f)=>{
    if(![...v.eye,...v.target,...v.matrix].every(Number.isFinite))throw Error('non-finite camera');
    if(v.eye[1]<terrainHeight(v.eye[0],f+v.eye[2])+2.99)throw Error('underground camera');
    if(Math.abs(v.eye[0]-playerTrackX4(f+v.eye[2]))<=5&&v.eye[1]<trackHeight(f+v.eye[2])+6.5)throw Error('inside stock');
   };
   for(const dir of [-1,1])for(const pos of [0,6.85,52.4,102,211,377.6,380.3])for(const aspect of [.45,1,1.8]){
    S.job.dir=dir;S.pos=pos;
    const front=playerFront4();
    cineCut331(front);let anchor=null;
    for(let i=0;i<5;i++){
     if(i){S.visualTime+=cineShots331[i-1].seconds+.01;cineAdvance331(front);}
     for(const zoom of [.22,1,1.8]){
      camera3D.zoom=zoom;
      const v=cameraView3D(front,aspect);check(v,front);
      if(v.cineShot!==cineShots331[i].name)throw Error('shot order');
      if(i===2 && zoom===1)anchor=v;
     }
    }
    const a=results.length;results.push({dir,pos,aspect,anchor:anchor.eye});
   }
   camera3D.zoom=1;S.job.dir=1;S.pos=6.85;
   const f=playerFront4();cineCut331(f);cineCut331(f,1);cineCut331(f,1);
   const v1=cameraView3D(f,.45),q=cine331,v2=cameraView3D(f+50,.45);
   if(v1.eye[0]!==v2.eye[0]||Math.abs(v1.eye[2]-v2.eye[2]-50)>1e-8||v1.target[2]+f===v2.target[2]+f+50||q!==cine331)throw Error('trackside must remain anchored and pan');
   if(S.speed!==71||S.pos!==6.85)throw Error('camera mutated the train');
   S.pos=prev.pos;S.speed=prev.speed;S.visualTime=prev.clock;S.job.dir=prev.dir;S.paused=prev.pause;camera3D.zoom=prev.zoom;
   cineCut331(playerFront4());lastRenderSignature='';draw();
   return results.length;
  });
  assert.equal(results,42);
  await p.locator('#zoomIn3D').tap();assert.equal(await shot(),'chase');
  await p.locator('#cameraBtn').tap();assert.match(await p.locator('#cameraBtn').textContent(),/Кабина/);
  await p.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await p.evaluate(()=>{
   camera3D.mode=1;const front=playerFront4(),q=cineCut331(front);S.visualTime+=60;cineAdvance331(front);
   return q===cine331&&cameraView3D(front,renderAspect).cineShot==='chase';
  }),true);
  assert.deepEqual(errors,[]);
  console.log('Mobile controls and WebGL passed. 630 camera poses passed in both directions. Reduced-motion mode passed.');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

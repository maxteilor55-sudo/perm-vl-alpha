const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8332/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!!GL&&!contextBroken,undefined,{timeout:85000});
  await p.locator('#cameraBtn').tap();
  const state=()=>p.evaluate(()=>({shot:cameraView3D(playerFront4(),renderAspect).cineShot,zoom:camera3D.zoom}));
  const first=await state(),plus=p.locator('#zoomIn3D'),minus=p.locator('#zoomOut3D');
  assert.equal(await plus.getAttribute('aria-label'),'Следующий ракурс');
  assert.equal(await minus.getAttribute('aria-label'),'Предыдущий ракурс');
  await plus.tap();const next=await state();assert.notEqual(first.shot,next.shot);assert.equal(first.zoom,next.zoom);
  await minus.tap();assert.deepEqual(await state(),first);
  await minus.tap();const previous=await state();assert.notEqual(previous.shot,first.shot);
  await plus.tap();assert.deepEqual(await state(),first);
  const box=await p.locator('#world').boundingBox();
  await p.mouse.move(box.x+box.width*.75,box.y+box.height*.45);
  await p.mouse.down();await p.mouse.move(box.x+box.width*.17,box.y+box.height*.45,{steps:10});await p.mouse.up();
  assert.deepEqual(await state(),next);
  const results=await p.evaluate(()=>{
   const prev={pos:S.pos,speed:S.speed,clock:S.visualTime,dir:S.job.dir,pause:S.paused,zoom:camera3D.zoom,count:S.job.count,loco:S.loco};
   S.paused=true;S.speed=71;
   const check=(v,f)=>{
    if(![...v.eye,...v.target,...v.matrix].every(Number.isFinite))throw Error('non-finite camera');
    if(v.eye[1]<terrainHeight(v.eye[0],f+v.eye[2])+1.79)throw Error('underground camera');
    if(Math.abs(v.eye[0]-playerTrackX4(f+v.eye[2]))<=5&&v.eye[1]<trackHeight(f+v.eye[2])+6.5)throw Error('inside stock');
   };
   let checked=0;
   for(const dir of [-1,1])for(const pos of [0,6.85,52.4,102,211,377.6,380.3])for(const aspect of [.45,1,1.8])for(const count of [0,8,32]){
    S.job.dir=dir;S.pos=pos;S.job.count=count;
    const front=playerFront4();
    cineCut331(front);const ids=new Set();
    for(let i=0;i<cineShots331.length;i++){
     if(i){S.visualTime+=cineShots331[cine331.index].seconds+.01;cineAdvance331(front);}
     for(const zoom of [.22,1,1.8]){
      camera3D.zoom=zoom;
      const v=cameraView3D(front,aspect);check(v,front);checked++;
      if(v.cineShot!==cineShots331[cine331.index].name)throw Error('shot mismatch');
      if(zoom===1)ids.add(v.cineShot);
     }
    }
    if(ids.size!==cineShots331.length)throw Error('duplicate within shuffled reel');
    const last=cine331.index;cineCut331(front,1);
    if(cine331.index===last)throw Error('duplicate at boundary');
    cineCut331(front,-1);if(cine331.index!==last)throw Error('no back history');
   }
   camera3D.zoom=1;S.job.dir=1;S.pos=6.85;
   const f=playerFront4();cineCut331(f);
   for(let i=0;i<cineShots331.length&&cine331.index!==2;i++)cineCut331(f,1);
   const v1=cameraView3D(f,.45),q=cine331,v2=cameraView3D(f+50,.45);
   if(v1.eye[0]!==v2.eye[0]||Math.abs(v1.eye[2]-v2.eye[2]-50)>1e-8||v1.target[2]+f===v2.target[2]+f+50||q!==cine331)throw Error('trackside must remain anchored and pan');
   S.job.count=32;cineCut331(f);for(let i=0;i<cineShots331.length&&cine331.index!==17;i++)cineCut331(f,1);
   const fixed=cine331,clear=fixed.anchor+length4(S.job.count,S.loco)+25,origin=cameraView3D(f,.45).eye;
   for(let z=f+24;z<clear;z+=24){
    S.visualTime+=.82;
    if(cineAdvance331(z)!==fixed)throw Error('cut before tail cleared');
    const eye=cameraView3D(z,.45).eye;
    if(eye[0]!==origin[0]||Math.abs(eye[2]+z-origin[2]-f)>.0001)throw Error('tripod drift');
   }
   S.visualTime+=1.4;if(cineAdvance331(clear)===fixed)throw Error('tripod failed to cut after tail');
   if(S.speed!==71||S.pos!==6.85)throw Error('camera mutated the train');
   S.pos=prev.pos;S.speed=prev.speed;S.visualTime=prev.clock;S.job.dir=prev.dir;S.paused=prev.pause;S.loco=prev.loco;S.job.count=prev.count;camera3D.zoom=prev.zoom;
   cineCut331(playerFront4());lastRenderSignature='';draw();
   return checked;
  });
  assert.equal(results,6804);
  await p.screenshot({path:'/tmp/cine-qa/current.png'});
  await p.locator('#cameraBtn').tap();assert.match(await p.locator('#cameraBtn').textContent(),/Кабина/);
  assert.equal(await plus.getAttribute('aria-label'),'Приблизить');
  await p.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await p.evaluate(()=>{
   camera3D.mode=1;const front=playerFront4(),q=cineCut331(front);S.visualTime+=60;cineAdvance331(front);
   if(q!==cine331||cameraView3D(front,renderAspect).cineShot!=='chase')return false;
   cineManual332(1);return cine331.index!==0;
  }),true);
  assert.deepEqual(errors,[]);
  console.log('Mobile UI and WebGL passed, 6804 camera poses; random cycles, two-way history, swipe, button labels and reduced motion passed.');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

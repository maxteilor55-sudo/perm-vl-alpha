const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [name,width,height] of [['local',393,873],['regular',873,393],['freight',393,873]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.PERM_URL||('file://'+path.resolve(process.argv[2]||'/tmp/perm-seated-test.html')));
  await page.locator('#menuFullRoute').tap();
  const cargo=await page.evaluate(name=>name==='local'?'local044':name==='regular'?String(passengerCargoId033):'0',name);
  await page.locator('#cargoSelect').selectOption(cargo);
  await page.locator('#destSelect').selectOption('24');
  await page.locator('#acceptBtn').tap();
  for(let i=0;i<4;i++)await page.locator('#cameraBtn').tap();
  assert.equal(await page.evaluate(()=>camera3D.mode),name==='freight'?0:4);
  if(name!=='freight'){
   await page.evaluate(()=>{S.mode='running';S.audio=false;S.paused=false;S.time=690;S.speed=0;S.pos=.4;lastRenderSignature='';draw()});
   const initial=await page.evaluate(()=>{
    const f=playerFront4(),p=coachPose074(f),v=coachView074(f,1),n=coachInfo074(),gl=GL,
      point=coachPoint074(p,coachPassengerSeat151.eyeX+p.sway,coachPassengerSeat151.y+p.lift,coachPassengerSeat151.eyeZ,f);
    return {coach:p,point,eye:v.eye,next:n,target:v.target,oneMesh:coachRoom074?.filter(Boolean).length,checksum:gl.getError(),shownStatus:$('coachCameraStatus074').textContent};
   });
   assert(initial.coach&&initial.next.name&&initial.oneMesh===1&&initial.checksum===0);
   assert.deepEqual(initial.point,initial.eye);assert(initial.target[0]<initial.eye[0]);
   assert(initial.next.remainingKm>0&&initial.next.distanceText.endsWith('км'));
   await page.screenshot({path:'/tmp/perm-seat-'+name+'-window.png'});
   // Follow the same drag handler as an Android finger, not by mutating the camera.
   const x0=width*.34,y0=height*.36,y1=Math.min(height*.68,y0+345);
   const pan=await page.evaluate(()=>coachPan074);
   await page.mouse.move(x0,y0);await page.mouse.down();await page.mouse.move(x0,y1,{steps:9});await page.mouse.up();
   assert(Math.abs(await page.evaluate(()=>coachPan074)-pan)<.00001,'vertical swipe steered yaw');
   if(name==='regular'){
    await page.mouse.move(x0,y0);await page.mouse.down();await page.mouse.move(x0,y1,{steps:9});await page.mouse.up();
   }
   const oldPitch=await page.evaluate(()=>coachPitch074);
   await page.mouse.move(x0,y0);await page.mouse.down();await page.mouse.move(x0+92,y0,{steps:8});await page.mouse.up();
   assert(Math.abs(await page.evaluate(()=>coachPitch074)-oldPitch)<.00001,'horizontal swipe steered pitch');
   let pose=await page.evaluate(()=>({pitch:coachPitch074,target:coachView074(playerFront4(),1).target,eye:coachView074(playerFront4(),1).eye}));
   assert(pose.pitch<-.44,'inverted pitch gesture not applied: '+pose.pitch);
   assert(pose.target[1]<pose.eye[1]-3);
   await page.screenshot({path:'/tmp/perm-seat-'+name+'-legs.png'});
   for(let i=0;i<(name==='regular'?2:1);i++){
    await page.mouse.move(x0,y1);await page.mouse.down();await page.mouse.move(x0,y0,{steps:9});await page.mouse.up();
   }
   await page.screenshot({path:'/tmp/perm-seat-'+name+'-display.png'});
   const light=await page.evaluate(()=>{
    function sample(time){
     S.time=time;lastRenderSignature='';draw();
     const g=GL,w=g.drawingBufferWidth,h=g.drawingBufferHeight,pix=new Uint8Array(4),samples=[];
     for(let iy=2;iy<=7;iy+=2)for(let ix=2;ix<=7;ix+=2){
      g.readPixels(Math.floor(w*ix/9),Math.floor(h*iy/9),1,1,g.RGBA,g.UNSIGNED_BYTE,pix);
      samples.push([...pix.slice(0,3)]);
     }
     return {sun:railSolar032(S.time,S.season,S.pos).elevation,night:g.getUniform(program3D,loc3D.uCoachNight151),samples,sign:coachSign074.displayKey151};
    }
    const a=sample(720),b=sample(1435),c=sample(720);
    return {day:a,night:b,again:c,change:a.samples.reduce((n,q,i)=>n+Math.abs(q[0]-b.samples[i][0])+Math.abs(q[1]-b.samples[i][1])+Math.abs(q[2]-b.samples[i][2]),0)/(a.samples.length*3)};
   });
   assert(light.day.sun>0&&light.day.night===0&&light.night.sun<0&&light.night.night===1);
   assert.equal(light.day.sign,light.night.sign);assert(light.change>12,'night barely alters pixels: '+light.change);
   await page.evaluate(()=>{S.time=1435;lastRenderSignature='';draw()});
   await page.screenshot({path:'/tmp/perm-seat-'+name+'-display-night.png'});
   await page.evaluate(()=>{S.time=720;lastRenderSignature='';draw()});
   const motion=await page.evaluate(()=>{
    const before={p:S.pos,r:coachInfo074().remainingKm},g=playerFront4();
    S.speed=42;S.throttle=0;S.brake=0;S.air=0;S.auto=false;S.paused=false;
    for(let i=0;i<8;i++)update(.1);
    const after={p:S.pos,r:coachInfo074().remainingKm};
    S.speed=0;S.brake=100;S.air=100;
    return {before,after,advance:playerFront4()-g};
   });
   assert(motion.advance>0&&motion.after.r<motion.before.r,'distance did not fall as train physically advanced');
   assert(Math.abs((motion.before.r-motion.after.r)-(motion.after.p-motion.before.p))<1e-8);
   const id=initial.next.id;
   const facts=await page.evaluate(id=>{
    const f=playerFront4(),v=coachView074(f,1),p=coachPose074(f),dir=S.job.dir;
    const sign=coachSign074,before=sign.displayKey151,start=S.pos;
    const a=coachInfo074(),target=stops[id].km;
    // Drive same game distance through both threshold resolutions.
    S.pos=target-dir*.375;const meters=coachInfo074();
    const last=sign.uploadedAt151=performance.now();
    drawCoachSign074(p,f,v);
    const throttled=sign.uploadedAt151===last&&sign.displayKey151===before;
    sign.uploadedAt151=performance.now()-300;drawCoachSign074(p,f,v);
    const updated=sign.displayKey151.endsWith(meters.distanceText);
    S.pos=target+dir*.124;const passed=coachInfo074();
    S.pos=start;const optional=stops.find(st=>st.id!==id&&st.id>S.job.from&&st.id<S.job.to);
    S.passengerAlight=1;S.passengerStopId=optional.id;S.job.boarding061={id:optional.id,visitKind063:'optional'};
    const duringOptional=coachInfo074();
    S.passengerStopId=id;S.job.boarding061={id,visitKind063:'scheduled'};
    const duringScheduled=coachInfo074();
    S.passengerAlight=0;S.passengerStopId=-1;delete S.job.boarding061;
    const oldJob=S.job;
    S.job={...oldJob,from:oldJob.to,to:oldJob.from,dir:-dir,passengerStops:[],passengerSkipped:[]};
    S.pos=stops[S.job.from].km-.4;const reverseBefore=coachInfo074();
    S.pos=stops[reverseBefore.id].km+.247;const reverseNear=coachInfo074();
    S.job=oldJob;S.pos=start;lastRenderSignature='';
    return {past:passed.distanceText,throttled,updated,meters:meters.distanceText,duringOptional,duringScheduled,reverseBefore,reverseNear,regular:a};
   },id);
   assert(facts.throttled&&facts.updated);assert.match(facts.meters,/^380 м$/);assert.match(facts.past,/позади/);
   assert.equal(facts.duringOptional.id,id);assert(!facts.duringOptional.atStop);
   assert.equal(facts.duringScheduled.distanceText,'НА СТАНЦИИ');
   assert(Math.abs(facts.reverseNear.remainingKm-.247)<.00001);
   assert(facts.reverseBefore.remainingKm>facts.reverseNear.remainingKm);
   await page.locator('#cameraBtn').focus();await page.locator('#cameraBtn').press('Enter');
   assert.equal(await page.evaluate(()=>camera3D.mode),0);
   console.log(name,{start:initial.next,meters:facts.meters,reverse:facts.reverseNear.distanceText,pitch:pose.pitch,movementMeters:Math.round((motion.after.p-motion.before.p)*1000),lightContrast:light.change});
  }
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

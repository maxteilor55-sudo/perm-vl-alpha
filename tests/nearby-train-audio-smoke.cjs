const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.stack||String(e)));
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuFullRoute').tap();await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&ac?.state==='running'&&recordedBuffers4.roll&&recordedBuffers4.joint,null,{timeout:25000});
  const result=await p.evaluate(async()=>{
   loop=()=>{};S.pos=24;S.mode='running';S.audio=true;S.railSound=true;S.ambientSound=false;S.auto=false;camera3D.mode=2;
   const f=playerFront4();
   const other=(id,along,dir,loco)=>({id,z:f+along,dir,loco,count:5,done:false,speed:14,wait:0,from:2,to:5,departStation:2,arriveStation:5,departLane:baseLaneForDir4(dir),arriveLane:baseLaneForDir4(dir),routeMode:'main',routeState:'running'});
   const b=other(2,30,-1,'2ТЭ116'),opposite=other(3,580,1,'ВЛ10');
   traffic4.bots=[b,opposite];
   const q=trainSound155,measure=()=>{q.at=-Infinity;trainSoundUpdate155(true)};
   const wait=ms=>new Promise(r=>setTimeout(r,ms));
   const snapshot=a=>({roll:a?.roll.gain.value,engine:a?.engine.gain.value,railGain:a?.bus.input.gain.value,motorGain:a?.motor.input.gain.value,pan:a?.bus.pan?.pan.value,freq:a?.osc.frequency.value});
   measure();const near=q.bots.find(a=>a.bot===b);
   const rollAnalyser=ac.createAnalyser(),driveAnalyser=ac.createAnalyser();
   near.roll.connect(rollAnalyser);near.engine.connect(driveAnalyser);
   function rms(a){const d=new Float32Array(a.fftSize);a.getFloatTimeDomainData(d);return Math.sqrt(d.reduce((n,x)=>n+x*x,0)/d.length)}
   await wait(380);measure();const joint=!!near.joint;await wait(170);
   const moving=snapshot(near),signal=[rms(rollAnalyser),rms(driveAnalyser)],first=near.osc.frequency.value;
   b.speed=22;measure();await wait(680);measure();const second=near.osc.frequency.value;
   b.z=f+360;measure();await wait(620);const far=snapshot(near);
   setAudioVolume155('traction',0);await wait(160);const off=audioVolumeBus155('traction').gain.value;
   const left=trainSpatial155({x:0,y:0,z:0,rx:1,rz:0},-12,0,20,600,115);
   const right=trainSpatial155({x:0,y:0,z:0,rx:1,rz:0},12,0,20,600,115);
   trainSoundUpdate155(false);await wait(520);
   const silent=snapshot(near);
   return {joint,signal,moving,far,first,second,off,left:left.pan,right:right.pan,silent,size:q.bots.length,gl:GL.getError()};
  });
  assert(result.joint&&result.signal.every(x=>x>.001),JSON.stringify(result));assert(result.size<=3);
  assert(result.moving.railGain>.4&&result.moving.motorGain>.4);
  assert(result.far.railGain<result.moving.railGain*.55&&result.far.motorGain<result.moving.motorGain*.37);
  assert(result.second>result.first+1);assert(result.left<0&&result.right>0);
  assert(result.off<.006&&result.silent.railGain<.004&&result.silent.motorGain<.004);
  assert.equal(result.gl,0);assert.deepEqual(errors,[]);
  console.log('PASS real WebAudio in game: nearby audible with environment disabled; live rolling sample, rail joints and motor, distance, pan, independent mute',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

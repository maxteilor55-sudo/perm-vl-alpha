const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const results=[];
 for(const env of ['before','after']){
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:411,height:680},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto((env==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8522/perm-vl-train-budget/'+env+'/');
 const data=await p.evaluate(()=>{
  const st=stops.find(s=>s.name==='Ферма');restore({...S,job:{from:0,to:24,count:32,cargo:0,pay:3500},mode:'running',speed:0,throttle:0,pos:st.km});
  S.job.count=32;closeModal();S.paused=true;S.time=780;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';
  if(!GL&&!init3D())throw Error('Missing GL');
  const f=playerFront4();
  const botList=[];
  for(let i=0;i<18;i++){
   const off=-1100+i*164;
   botList.push({z:f+off,dir:i%2?1:-1,id:19000+i,count:i%7?32:6,loco:['ВЛ11','ВЛ8','ВЛ23','2ТЭ116','2ЭС10','2ЭС6'][i%6],cargo:i%7?i%8:passengerCargoId033,emu:i%7?'':'ed4m',from:0,to:24,routeMode:'main',routeState:'main',done:false});
  }
  traffic4.bots=botList;updateTraffic=()=>{};
  const gl=GL,has=typeof beginTrainBudget065==='function',ext=has?railInst065:null;
  if(has&&!ext)throw Error('No ANGLE for batched smoke');
  const eye=[playerTrackX4(f)-105,trackHeight(f)+27,42],target=[playerTrackX4(f)+26,trackHeight(f)+3,-178],
   view={eye,target,matrix:multiply(perspective(Math.PI/3,411/680,.34,5200),lookAt(eye,target))};
  cameraView3D=()=>view;camera3D.mode=3;
  const render=()=>{
   gl.useProgram(program3D);gl.uniformMatrix4fv(loc3D.uMatrix,false,view.matrix);gl.uniform3fv(loc3D.uOrigin,[0,0,f]);
   wagonEyeZ052=f+view.eye[2];
   if(has)beginTrainBudget065(f,view);renderTrain3D(f);renderTraffic3D(f,1);if(has)flushTrainBudget065();
  };
  render();gl.finish();
  let calls=0,instances=0,vertices=0,uploaded=0,repeatedSamples=[],buckets=[];
  const old=gl.drawArrays,data=gl.bufferData,inst=ext?.drawArraysInstancedANGLE;
  gl.drawArrays=function(type,start,size){calls++;vertices+=size;return old.call(this,type,start,size)};
  gl.bufferData=function(target,bytes,usage){uploaded+=typeof bytes==='number'?bytes:bytes.byteLength;return data.call(this,target,bytes,usage)};
  if(ext)ext.drawArraysInstancedANGLE=function(type,start,size,n){
   calls++;instances+=n;vertices+=size*n;buckets.push([size,n]);return inst.call(this,type,start,size,n)
  };
  for(let i=0;i<4;i++){const t=performance.now();render();gl.finish();repeatedSamples.push(performance.now()-t)}
  if(ext)ext.drawArraysInstancedANGLE=inst;gl.drawArrays=old;gl.bufferData=data;
  const observation={calls:calls/4,vertices:vertices/4,instances:instances/4,uploadBytes:uploaded/4,cacheBytes:[...modelCache3D.values()].reduce((s,m)=>s+m.mesh.data.byteLength,0),sample:repeatedSamples,gl:GL.getError(),traffic:traffic4.bots.length,playerCars:S.job.count};
  // Models for visible near player vehicles still carry live rolling wheel groups.
  if(has){
   const full=wagonModel052(0,f+view.eye[2],null,true);
   if(full.proxy065||!full.mesh.wheelRuns063?.length)throw Error('Lost close geometry/animation');
   if(buckets.some(([v,n])=>v>1000||n<1))throw Error('Proxy too complex');
  }
  lastRenderSignature='';draw();return observation;
 });
 assert.equal(data.gl,0);
 assert.equal(data.traffic,18);assert.equal(data.playerCars,32);assert.deepEqual(errors,[]);
 await p.screenshot({path:'/tmp/perm-budget-'+env+'.jpg',quality:81});
 console.log(env,data);results.push(data);
 }finally{await b.close()}
 }
 assert(results[1].calls<results[0].calls*.4);
 assert(results[1].vertices<results[0].vertices*.5);
 assert(results[1].cacheBytes<results[0].cacheBytes*.7);
 assert(results[1].instances>2);
})().catch(err=>{console.error(err);process.exit(1)});

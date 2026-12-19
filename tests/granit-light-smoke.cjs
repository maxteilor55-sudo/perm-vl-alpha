const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 for(const env of ['before','after']){
 const p=await b.newPage({viewport:{width:411,height:680},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto((env==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8524/perm-vl-granit-light/'+env+'/');
 await p.locator('#menuNew').tap();await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#startStation4').selectOption('5');await p.locator('#beginNewGame4').tap();assert.equal(await p.locator('#locoSelect').inputValue(),'2ЭС10');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&GL&&sceneryActive4,undefined,{timeout:35000});
 const data=await p.evaluate(()=>{
  S.paused=true;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';S.pos=20.96;S.visualTime=2;
  traffic4.bots=[];updateTraffic=()=>{};
  const gl=GL,model=model3D('front'),rear=model3D('back'),light=rgb('#f3edc8'),stripe=rgb('#cf4648');
  function countColor(target){
   let hits=0;for(let i=0;i<model.mesh.count;i+=9)if(target.every((n,k)=>Math.abs(n-model.mesh.data[i+6+k])<.00001))hits++;
   return hits;
  }
  window.renderGranite=(time)=>{
   S.time=time;
   const f=playerFront4(),z=f-8,x=playerTrackX4(z),y=trackHeight(z);
   camera3D.mode=0;
   cameraView3D=(_,aspect)=>{const eye=[x-10.5,y+4.40,z-f+10.9],target=[x+.06,y+2.55,z-f+2.0];return{eye,target,matrix:multiply(perspective(Math.PI/3.5,aspect,.34,5200),lookAt(eye,target))}};
   lastRenderSignature=''; const writes=[],set=gl.uniform1f;
   gl.uniform1f=function(loc,v){if(loc===loc3D.uMatteRedPaint066)writes.push(v);return set.call(this,loc,v)};
   try{draw()}finally{gl.uniform1f=set}
   return {writes,error:GL.getError(),paint:loc3D.uMatteRedPaint066?gl.getUniform(program3D,loc3D.uMatteRedPaint066):null};
  };
  return {name:S.loco,stripe:countColor(stripe),lamp:countColor(light),axles:model.mesh.wheelRuns063.length,scope:!!model.mesh.matteRedPaint066&&!!rear.mesh.matteRedPaint066};
 });
 assert.equal(data.name,'2ЭС10');assert.equal(data.axles,4);
 assert(data.stripe>12&&data.lamp>20);assert.equal(data.scope,env==='after');
 for(const [name,time] of [['day',780],['night',66]]){
   const r=await p.evaluate(time=>renderGranite(time),time);
   if(env==='after'){assert.deepEqual(r.writes,[1,0,1,0]);assert.equal(r.paint,0)}
   assert.equal(r.error,0);await p.screenshot({path:'/tmp/perm-granit-'+env+'-'+name+'.png'});
 }
 assert.deepEqual(errors,[]);
 console.log(env,data);await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:430,height:680},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8518/perm-vl-wheelspin/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4,undefined,{timeout:35000});
 const result=await p.evaluate(()=>{
  S.paused=true;S.season=1;S.weather=false;S.weatherMode='clear';S.time=780;
  let m=[],old=S.loco;
  for(const name of Object.keys(specs)){
   S.loco=name;
   m.push([name+' player',model3D('front')],[name+' AI',model3D('front',0,true)]);
  }
  S.loco=old;
  const prior=S.job.cargo,n=S.job.count; S.job.count=4;
  for(const [i,t] of cargoTypes.entries()){
   S.job.cargo=i;
   m.push([t.type+' near',model3D('wagon',0)],[t.type+' far',wagonModel052(0,wagonEyeZ052+1000)]);
  }
  S.job.cargo=prior;S.job.count=n;
  for(const quality of ['high','low'])for(const kind of ['head','motor','saloon','rear']){
   S.quality=quality;
   m.push(['EMU '+quality+' '+kind,emuModel040(kind,kind==='head')]);
  }
  S.quality='low';
  for(const [name,model] of m){
   const runs=model.mesh.wheelRuns063, expected=/ВЛ23|2ТЭ/.test(name)?6:4;
   if(!runs||runs.length!==expected)throw Error('Missing axles '+[name,runs?.length,expected]);
   for(const [first,last,pivot] of runs){
    if(!(first<last&&pivot>20&&pivot<43&&last<=model.mesh.count/9))throw Error('Bad wheel vertex range');
   }
  }
  let store=[],uploads=0,drawCalls=0,gl=GL,bufferData=gl.bufferData,drawArrays=gl.drawArrays,uniform2f=gl.uniform2f;
  gl.uniform2f=function(loc,x,y){if(loc===loc3D.uWheelSpin)store.push([x,y]);return uniform2f.call(this,loc,x,y)};
  gl.bufferData=function(...a){uploads++;return bufferData.apply(this,a)};
  gl.drawArrays=function(...a){drawCalls++;return drawArrays.apply(this,a)};
  const q=wheelCircumference063/4,z=wheelCircumference063*31;
  const obj=m[0][1],bot={...(traffic4.bots[0]||{}),z,id:513,dir:-1,count:4,from:0,to:10,destLane:0,routeMode:'main'};
  try{
   for(const [,model] of m)instance3DPose4(model,z,0,0);
   const warmed=uploads;store=[];drawCalls=0;
   instance3DPose4(obj,z,0,0);S.visualTime+=66;instance3DPose4(obj,z,0,0);
   instance3DPose4(obj,z+q,0,0);instance3DPose4(obj,z-q,0,0);
   instance3DPose4(obj,z+q,0,Math.PI);
   instanceBot4(obj,bot,z+q);instanceBot4(obj,bot,z+q,Math.PI);
   const attr=gl.getVertexAttrib(loc3D.aWheelPivot,gl.VERTEX_ATTRIB_ARRAY_ENABLED);
   return {count:m.length,newBufferEachUnique:warmed,extraUploads:uploads-warmed,drawCalls,store,attr,error:gl.getError()}
  }finally{gl.bufferData=bufferData;gl.drawArrays=drawArrays;gl.uniform2f=uniform2f}
 });
 assert(result.count>=25);
 assert.equal(result.extraUploads,0);
 assert.equal(result.drawCalls,7);
 assert.equal(result.attr,false);
 assert.equal(result.error,0);
 assert.deepEqual(errors,[]);
 for(const [i,[c,s]] of result.store.entries()){
  const expected=[[1,0],[1,0],[0,1],[0,-1],[0,-1],[0,-1],[0,1]][i];
  assert(Math.abs(c-expected[0])<1e-10&&Math.abs(s-expected[1])<1e-10,[i,c,s]);
 }
 console.log(result);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

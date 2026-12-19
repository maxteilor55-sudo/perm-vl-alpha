const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:670,height:415},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8530/perm-vl-loco-glass/');
 await p.locator('#menuNew').tap();await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#startStation4').selectOption('5');
 await p.locator('#beginNewGame4').tap();assert.equal(await p.locator('#locoSelect').inputValue(),'2ЭС10');
 await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&GL,undefined,{timeout:35000});
 const models=await p.evaluate(()=>{
  S.paused=true;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';
  traffic4.bots=[];updateTraffic=()=>{};
  const gl=GL,old=S.loco,report=[];
  for(const name of Object.keys(specs)){
   S.loco=name;
   for(const kind of ['front','back'])for(const ai of [false,true]){
    const record=model3D(kind,0,ai),m=record.mesh,c=m.locoCab071;
    if(!c||c.face[0]>=c.face[1]||c.face[2]>=c.face[3]||c.side[1]<=0||c.crews.length!==2)throw Error('Missing crew/window '+name);
    if(c.panes.count/9!==(name==='ВЛ23'?48:24))throw Error('Expected 2 front + 2 side panes per cab');
    if(!m.data.subarray(0,m.count).every(Number.isFinite)||m.wheelRuns063.length<4)throw Error('Geometry error');
    let crewVertices=0,equipment=0;
    for(let i=8;i<m.count;i+=9){if(m.data[i]<-2)crewVertices++;else if(m.data[i]<0)equipment++}
    if(crewVertices<200||equipment<160)throw Error('Invalid crew/interior');
    if(!ai&&kind==='front')report.push([name,c.panes.count/9,crewVertices,equipment]);
   }
  }
  S.loco=old;
  const st=stops.find(s=>s.name==='Ферма');if(!st)throw Error('missing Ferma');
  window.showCab071=(time,atStation,ai=false,reverse=false)=>{
   const center=st.km*WORLD_PER_KM*S.job.dir;
   S.pos=st.km+(atStation?21:465)*S.job.dir/WORLD_PER_KM;
   const f=playerFront4();
   const bot={id:1005,z:f+6,dir:1,loco:'2ЭС10',cargo:0,count:4,from:5,to:24,
     departStation:5,arriveStation:24,departLane:5,arriveLane:5,routeMode:'siding',done:false};
   traffic4.bots=ai?[bot]:[];
   S.time=time;S.locoFacing=reverse?-1:1;
   const z=ai?bot.z-8:f-8,x=ai?trackX(z)+laneAt4(bot,z):playerTrackX4(z),y=trackHeight(z),
    eye=[x-2.6,y+4.11,z-f+16.2],target=[x,y+3.56,z-f+6.9];
   cameraView3D=()=>({eye,target,matrix:multiply(perspective(Math.PI/4.15,670/415,.34,5200),lookAt(eye,target))});
   camera3D.mode=0;lastRenderSignature='';
   const writes=[],set=gl.uniform4fv;
   gl.uniform4fv=function(loc,value){if(loc===loc3D.uCabRender071)writes.push([...value]);return set.call(this,loc,value)};
   try{draw()}finally{gl.uniform4fv=set}
   return {writes,physical:locoCabStation071(z),lamp:locoCabLit071(z),state:[...gl.getUniform(program3D,loc3D.uCabRender071)],
    blend:gl.isEnabled(gl.BLEND),depth:gl.getParameter(gl.DEPTH_WRITEMASK),error:gl.getError(),center,z};
  };
  return report;
 });
 assert.equal(models.length,8);
 await p.addStyleTag({content:'.world > :not(canvas),.controls3d,header,#permFlashCard165,#pauseBadge{visibility:hidden!important}'});
 for(const [name,time,station,ai,reverse] of [['day',780,true,false,false],['station',60,true,false,false],['line',60,false,false,false],['npc',60,true,true,false],['reverse',780,true,false,true]]){
  const res=await p.evaluate(a=>showCab071(...a),[time,station,ai,reverse]);
  assert.equal(res.error,0);assert.equal(res.lamp,time<390&&station);assert.equal(res.physical>=0,station);
  assert.deepEqual(res.state,[0,0,0,0]);assert.equal(res.blend,false);assert.equal(res.depth,true);
  const crew=res.writes.filter(x=>x[0]&&x[1]&&x[3]===0);
  assert.equal(crew.length,ai?2:1,JSON.stringify(res));
  assert(crew.every(x=>!!x[2]===res.lamp),name+JSON.stringify(res));
  if(!ai)await p.screenshot({path:'/tmp/perm-loco-cab-'+name+'.jpg',quality:92});
 }
 for(const [name] of models){
   const basic=await p.evaluate(name=>{S.loco=name;return showCab071(780,true);},name);
   assert.equal(basic.error,0);assert.equal(basic.writes.filter(x=>x[0]&&x[1]&&!x[3]).length,1);
   if(!process.env.SKIP_MATRIX)await p.screenshot({path:'/tmp/perm-loco-cab-model-'+name+'.jpg',quality:90});
 }
 await p.evaluate(()=>mainMenu4());
 await p.locator('#menuNew').tap();if(await p.locator('#confirmReset4').count())await p.locator('#confirmReset4').check();
 await p.locator('#startStation4').selectOption('5');await p.locator('#beginNewGame4').tap();
 await p.locator('#cargoSelect').selectOption('local044');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&GL,undefined,{timeout:35000});
 const emu=await p.evaluate(()=>{
  if(!localPax044(S.job))throw Error('Missing local train');
  S.paused=true;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';
  L:{const head=emuModel040('head',true),rear=emuModel040('rear',false),saloon=emuModel040('saloon',false);
    if(!head.mesh.locoCab071||!rear.mesh.locoCab071||saloon.mesh.locoCab071)throw Error('wrong cab vs saloon');
  }
  return showCab071(780,true);
 });
 assert.equal(emu.error,0);assert.equal(emu.writes.filter(x=>x[0]&&x[1]&&!x[3]).length,1);
 await p.screenshot({path:'/tmp/perm-loco-cab-emu.jpg',quality:92});
 const emuNight=await p.evaluate(()=>showCab071(58,true));
 assert.equal(emuNight.error,0);assert(emuNight.writes.some(x=>x[0]&&x[1]&&x[2]&&!x[3]));
 assert.deepEqual(errors,[]);
 console.log({models,emu:emu.writes,emuNight:emuNight.writes});
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

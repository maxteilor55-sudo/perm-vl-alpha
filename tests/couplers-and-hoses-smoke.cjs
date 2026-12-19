const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:670,height:415},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8529/perm-vl-coupler-work/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();
 await p.locator('#cargoSelect').selectOption('local044');
 await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&GL,undefined,{timeout:35000});
 const data=await p.evaluate(()=>{
  if(!localPax044(S.job))throw Error('not a local electric run');
  S.pos=10.60;S.speed=0;S.paused=true;S.season=1;S.time=780;S.weather=false;S.weatherMode='clear';S.quality='low';
  traffic4.bots=[];updateTraffic=()=>{};
  const gl=GL,front=playerFront4();
  const slots=emuCouplerSlots070({loco:S.loco,count:S.job.count});
  const m=new Mesh3D(),sizes={},gaps=[];
  const observed=[],probe=new Mesh3D(),drawBeam=probe.beam.bind(probe);
  probe.beam=(a,b,w,shade)=>{observed.push({a,b,w,shade});drawBeam(a,b,w,shade)};
  flexibleHose070(probe,[0,1.30,0],[.17,1.40,1.15],.22,'#344247');
  if(observed.filter(x=>x.w===.072).length!==5||observed.filter(x=>x.w===.106).length!==2||
   Math.min(...observed.flatMap(x=>[x.a[1],x.b[1]]))>1.16)throw Error('brake hose must sag, dark segments and ferrules missing');
  for(const [name,slotType] of [['emu',slots],['electric',conventionalCouplerSlots070('2ЭС10',6)],['diesel',conventionalCouplerSlots070('2ТЭ116',6)],['single',conventionalCouplerSlots070('ВЛ23',6)]]){
   for(const dir of [-1,1]){
    const bot={id:1001,z:front,dir,loco:'ВЛ10',count:6,cargo:0,from:0,to:5,departStation:2,arriveStation:5,departLane:dir===1?-5:5,arriveLane:dir===1?-5:5,routeMode:'siding',done:false};
    m.clear();const count=appendCouplers070(m,front,dir,slotType,bot);
    if(count!==slotType.length-1)throw Error('Not every adjacent pair joined: '+[name,dir,count,slotType.length]);
    if(!m.data.subarray(0,m.count).every(Number.isFinite))throw Error('malformed vertices');
    sizes[name+dir]=m.count/9;
    for(let i=1;i<slotType.length;i++){
     const a=couplerAnchor070(front,dir,slotType[i-1],false,bot),b=couplerAnchor070(front,dir,slotType[i],true,bot),dist=Math.hypot(...a.map((v,k)=>v-b[k]));
     if(!(dist>.065&&dist<2.18))throw Error('Incorrect hinge gap '+[name,dir,i,dist]);
     gaps.push(dist);
    }
   }
  }
  const whole=conventionalCouplerSlots070('ВЛ10',4),disconnected=conventionalCouplerSlots070('ВЛ10',4,8);
  m.clear();
  if(appendCouplers070(m,front,1,disconnected)!==whole.length-2)throw Error('Visual connection created across uncoupled gap');
  const st=stops.find(s=>s.name==='Бахаревка');if(!st)throw Error('missing Bakharevka');
  const a=couplerAnchor070(front,1,slots[2],false),d=couplerAnchor070(front,1,slots[3],true);
  const x=(a[0]+d[0])*.5,y=(a[1]+d[1])*.5,z=(a[2]+d[2])*.5-front;
  const eye=[x-7,y+1.9,z+1.52],target=[x,y+.32,z];
  const v={eye,target,matrix:multiply(perspective(Math.PI/3,670/415,.34,5200),lookAt(eye,target))};
  cameraView3D=()=>v;
  camera3D.mode=0;lastRenderSignature='';draw();
  const count=couplerCount070,meshVerts=couplerMesh070.count/9;
  let pushes=0,calls=0,bytes=0;const upload=gl.bufferData,drawArrays=gl.drawArrays;
  gl.bufferData=function(...a){pushes++;bytes+=a[1].byteLength||0;return upload.apply(this,a)};
  gl.drawArrays=function(...a){calls++;return drawArrays.apply(this,a)};
  try{
   beginTrainBudget065(front,v);drawTrainCouplers070(front);
   beginTrainBudget065(front,v);drawTrainCouplers070(front);
   if(pushes!==0||calls!==2)throw Error('Steady-state batch should reuse one draw with no uploads');
   S.pos+=.002;
   beginTrainBudget065(playerFront4(),v);drawTrainCouplers070(playerFront4());
   if(pushes!==1||calls!==3)throw Error('Expected only one upload when physical pose changes');
  }finally{gl.bufferData=upload;gl.drawArrays=drawArrays;S.pos=10.60;}
  lastRenderSignature='';draw();
  return {sizes,count,meshVerts,bytes,minGap:Math.min(...gaps),maxGap:Math.max(...gaps),n:slots.length,error:GL.getError()}
 });
 assert.equal(data.n,6);assert(data.count>=1&&data.count<=5);assert(data.meshVerts<=5*456);
 assert(data.minGap>0&&data.maxGap<2.18);
 assert.equal(data.error,0);assert.deepEqual(errors,[]);
 await p.addStyleTag({content:'.world > :not(canvas),.controls3d,header,#permFlashCard165,#pauseBadge{visibility:hidden!important}'});
 await p.evaluate(()=>{lastRenderSignature='';draw()});
 await p.screenshot({path:'/tmp/perm-couplers-ed4m.jpg',quality:92});
 await p.evaluate(()=>{drawTrainCouplers070=()=>{};lastRenderSignature='';draw()});
 await p.screenshot({path:'/tmp/perm-couplers-ed4m-before.jpg',quality:92});
 console.log(data);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default; const b=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:670,height:415},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8540/perm-loco200/');
 await p.locator('#menuNew').tap();await p.locator('#workshopLoco032').selectOption('ВЛ23');await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&GL,undefined,{timeout:35000});
 const models=await p.evaluate(()=>{
  S.paused=true;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';
  traffic4.bots=[];updateTraffic=()=>{};
  const gl=GL,old=S.loco,report=[];
  for(const name of Object.keys(specs)){
   S.loco=name;
   for(const kind of ['front','back'])for(const ai of [false,true]){
    const record=model3D(kind,0,ai),m=record.mesh,c=m.locoCab071;
    if(!c||!m.data.subarray(0,m.count).every(Number.isFinite)||m.wheelRuns063.length!==(['ВЛ23','2ТЭ10В','2ТЭ116'].includes(name)?6:4))
      throw Error('Bad mesh/cab/axles '+[name,kind,ai]);
    if(m.count/9>14000)throw Error('budget exceeded '+name+' '+m.count/9);
    if(kind==='front')report.push([name,m.count/9,c.panes.count/9,m.wheelRuns063.length,ai]);
   }
  }
  S.loco=old;
  for(const name of ["head","rear","motor","trailer"]){const m=emuModel040(name,name==="head").mesh;if(!m?.count||!m.data.subarray(0,m.count).every(Number.isFinite)||m.wheelRuns063.length!==4)throw Error("Invalid EMU "+name);}
  const proxy=proxyTrainEngine065('ВЛ23').mesh,ends=[0,0];
  const tint=rgb('#59737c');
  for(let i=0;i<proxy.count;i+=9)if(tint.every((n,j)=>Math.abs(n-proxy.data[i+6+j])<.00001)){
   if(Math.abs(proxy.data[i+2])<7)throw Error('proxy windows are not at an actual end');
   ends[proxy.data[i+2]<0?0:1]++;
  }
  if(typeof decorateLoco164==='function'&&(ends[0]!==ends[1]||ends[0]<50))throw Error('Missing far rear windows');
  const st=stops.find(s=>s.name==='Бахаревка');if(!st)throw Error('missing Bakharevka');
  window.show164=(name,rear,side)=>{
   S.loco=name;S.job.count=0;S.time=780;S.pos=st.km+1.40;S.locoFacing=1;camera3D.mode=0;
   const f=playerFront4(),z=f-8,x=playerTrackX4(z),y=trackHeight(z),d=rear?-1:1;
   const project=v=>trainView065;
   const eye=[x+(rear?2.8:-(side?8.3:2.5)),y+4.5,z-f+d*15.3],target=[x,y+3.00,z-f+d*5.2];
   cameraView3D=()=>({eye,target,matrix:multiply(perspective(Math.PI/4.15,670/415,.34,5200),lookAt(eye,target))});
   lastRenderSignature='';draw();
   return GL.getError();
  };
  return {report,ends,proxy:proxy.count/9};
 });
 assert.equal(models.report.length,16);
 assert(models.proxy<750);
 await p.addStyleTag({content:'.world > :not(canvas),.controls3d,header,#toast,#pauseBadge{visibility:hidden!important}'});
 for(const [name] of models.report.filter(x=>!x[4]&&(!process.env.BASELINE||x[0]==='ВЛ23'))){
  assert.equal(await p.evaluate(name=>show164(name,false,true),name),0);
  await p.screenshot({path:'/tmp/perm-loco200-'+(process.env.BASELINE?'before':'after')+'-'+name+'-head.jpg',quality:90});
  assert.equal(await p.evaluate(name=>show164(name,true,false),name),0);
  await p.screenshot({path:'/tmp/perm-loco200-'+(process.env.BASELINE?'before':'after')+'-'+name+'-tail.jpg',quality:90});
 }
 assert.equal(await p.evaluate(()=>show164('ВЛ23',true,false)),0);
 await p.screenshot({path:'/tmp/perm-loco200-'+(process.env.BASELINE?'before':'after')+'-ВЛ23-tail.jpg',quality:91});
 assert.deepEqual(errors,[]);
 console.log(models);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

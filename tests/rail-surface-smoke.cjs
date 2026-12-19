const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const renderDir=process.env.PERM_RAIL_SHOTS;
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:720,height:700},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8515/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  const stats=await p.evaluate(()=>{
   restore({...S,station:0,pos:1.6,speed:14,brake:0,throttle:0,season:3,time:780,weatherMode:'clear',quality:'low',audio:false,job:{from:0,to:24,cargo:2,count:4,pay:3500},mode:'running'});
   menuReturn4=false;closeModal();S.paused=true;camera3D.mode=1;camera3D.azimuth=.86;camera3D.elevation=.45;camera3D.zoom=.76;
   const body=(mesh)=>{
    const tally={};
    for(let i=0;i<mesh.count;i+=9){
     if(!Number.isFinite(mesh.data[i]+mesh.data[i+1]+mesh.data[i+2]))throw Error('non-finite sample');
     const c=[...mesh.data.slice(i+6,i+9)].map(x=>Math.round(x*255)).join(',');
     tally[c]=(tally[c]||0)+1;
    }return tally;
   };
   const front=playerFront4();
   const make=new Function('dynamicState','head','dir',sceneryWorkerSource4()+'\nS=dynamicState;buildEnvironment3D(head,dir);return environment3D;');
   const built=make({...S},front,1), worker=body(built), wc=built.count;
   buildBootstrapEnvironment4(front,1);const boot=body(environment3D),bc=environment3D.count;
   const colors=['#a7aeab','#4d5855',...railFinish152(S.season)].map(c=>rgb(c).map(x=>Math.round(x*255)).join(','));
   if(colors.some(c=>!boot[c]||!worker[c]))throw Error('rail color layer missing at bootstrap or worker');
   const main=new Mesh3D(),yard=new Mesh3D(),spur=new Mesh3D(),z=stops[5].km*WORLD_PER_KM,y=trackHeight(z);
   drawMainRail152(main,PLAYER_LANE4,z-25,z+24);
   const v=stationOffsetsFor4(5).at(-1);drawStationYardTrack4(yard,z,v,5);
   const st=stops.find(st=>serviceSpurs039(st).length),zc=st.km*WORLD_PER_KM;drawServiceSpurs039(spur,st,zc,1);
   const head=colors[0], verify=(m)=>{if(!body(m)[head])throw Error('no shared rail head')};
   [main,yard,spur].forEach(verify);
   const wheel=new Mesh3D();wheelSet3D(wheel,0);let floor=Infinity;
   for(let i=1;i<wheel.count;i+=9)floor=Math.min(floor,wheel.data[i]);
   if(Math.abs(floor-(.30+.118/2))>.006)throw Error('rail tread datum changed '+floor);
   envCell=null;draw();return {colors,bootFloats:bc,workerFloats:wc,workerCapacity:built.data.length,wheelMinY:floor}
  });
  assert.equal(stats.colors.length,5);
  console.log('rail layer audit',stats);console.log(await p.evaluate(()=>({broken:contextBroken,worker:sceneryWorkerFailed4,errorMsg:document.getElementById('renderError').textContent,sceneryBusy4}))); 
  await p.evaluate(()=>{menuReturn4=false;closeModal();S.paused=true;for(let i=0;i<5;i++){lastRenderSignature='';envCell=null;draw()}});
  await p.waitForFunction(()=>{lastRenderSignature='';draw();return Boolean(window.WebGLRenderingContext&&GL&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-playerFront4())<190)},null,{timeout:45000});
  assert.deepEqual(errors,[]);
  if(renderDir)await p.screenshot({path:renderDir+'/full-station.png'});
  await p.evaluate(()=>{S.pos=9.6;camera3D.mode=1;envCell=null;draw()});
  await p.waitForFunction(()=>{lastRenderSignature='';draw();return Math.abs((sceneryActive4?.cell||0)*180-playerFront4())<190},null,{timeout:45000});
  if(renderDir)await p.screenshot({path:renderDir+'/mainline.png'});
  console.log(JSON.stringify(stats));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

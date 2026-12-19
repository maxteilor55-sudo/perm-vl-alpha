const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 for(const stId of [65,68]){
  const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
  try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.stack||String(e)));p.on('console',m=>{if(/\[PERM-VL render\]/.test(m.text()))errors.push(m.text())});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8564/');
  await p.evaluate(({stId,keepLane})=>{
   const geo=-1;
   S.station=68;S.pos=stops[stId].km;S.loco='ВЛ10';S.mode='running';S.audio=false;S.music=false;S.careerStarted=true;
   S.time=780;S.season=3;S.weather=true;S.weatherMode='snow';S.paused=true;S.quality='auto';
   S.job={from:68,to:0,cargo:passengerCargoId033,count:8,dir:geo,km:380.3,pay:54123,demand:1.04,yardSeed158:218092,route036:{stationId:stId,lane:keepLane}};
   playerRoute11={stationId:stId,lane:keepLane,trackNo:routeTrackNumber11(stops[stId],keepLane),assigned:true,reason:'fixture'};
   save();
  },{stId,keepLane:stId===65?-35:-25});
  await p.reload({waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>typeof S!=='undefined'&&!!S.job&&typeof continueFromMenu4==='function');
  await p.locator('#menuContinue').click();
  await p.waitForFunction(()=>!prepShift144&&sceneryActive4?.platforms?.length&&S.job?.dir===-1,undefined,{timeout:65000});
  const result=await p.evaluate(stId=>{
   loop=()=>{};S.paused=true;
   const st=stops[stId],dir=S.job.dir,center=st.km*WORLD_PER_KM*dir,outs=stationOffsetsFor4(stId);
   restorePlayerRoute036();const resumeLane=playerRoute11.lane;
   const city=new Mesh3D(31000);drawEastTown206(city,st,center,dir);
   let max=-Infinity,minDist=Infinity;
   for(let i=0;i<city.count;i+=9){const x=city.data[i],y=city.data[i+1],z=city.data[i+2];max=Math.max(max,y-terrainHeight(x,z));minDist=Math.min(minDist,Math.abs(x-trackX(z)));}
   // Inspect the view players actually have, then take an elevated shot on the same station.
   lastRenderSignature='';draw();
   const origin=playerFront4();
   cameraView3D=(_,aspect)=>{
    const y=trackHeight(center),eye=[trackX(center)-188,y+73,center+181-origin],target=[trackX(center)+51,y+12,center-13-origin];
    return {eye,target,matrix:multiply(perspective(Math.PI/3,aspect,.34,5200),lookAt(eye,target))};
   };
   lastRenderSignature='';draw();
   const r={station:st.name,resumeLane,expected:stId===65?-35:-25,permitted:[...outs],build:PERM_VL_ALPHA_BUILD,
     footprint:minDist,height:max,vertices:city.count/9,platforms:sceneryActive4.platforms.length,gl:GL.getError(),workerFailed:!!sceneryWorkerFailed4};
   return r
  },stId);
  console.log(result);
  assert.equal(result.permitted.length,stId===65?11:9);assert.equal(result.resumeLane,result.expected);
  assert(result.height>20&&result.footprint>75&&result.vertices>2000&&result.platforms>0);
  assert.equal(result.workerFailed,false);assert.equal(result.gl,0);assert.deepEqual(errors,[]);
  await p.screenshot({path:'/tmp/perm206-city-'+stId+'.png'});
  }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)});

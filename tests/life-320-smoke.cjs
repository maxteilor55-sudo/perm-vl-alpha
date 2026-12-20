const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch({executablePath:portable?await portable.executablePath():(process.env.CHROMIUM||'/usr/bin/chromium'),args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8320/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#garageContract').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length&&linesideDraw320.mesh?.count,undefined,{timeout:65000});
 const stats=await p.evaluate(()=>{
  S.paused=true;const bad=[],miss=[];let paths=0,poses=0,birds=0,crowd=0,stations=0;
  for(const dir of [-1,1])for(const st of stops){
   S.job.dir=dir;
   const front=st.km*WORLD_PER_KM*dir;let present=false;
   for(const kind of [0,1]){
    const path=makeCrewPath320(st,dir,kind);if(!path)continue;present=true;paths++;
    const seen=new Set();
    for(let i=0;i<130;i++){
     const a=crewPose320(path,i*.39);seen.add(a.z.toFixed(2));poses++;
     if(!groundCrewClear320(a.x,a.z,dir,st))bad.push(['clear',st.id,dir,kind,a]);
    }
    if(seen.size<30)bad.push(['still',st.id,dir,kind]);
   }
   if(!present)miss.push([st.id,st.name,dir]);else stations++;
   const mesh={transform(x,y,z,yaw=0){Object.assign(this,{tx:x,ty:y,tz:z,cs:Math.cos(yaw),sn:Math.sin(yaw)})},box(){},beam(){},cylinder(){},cone(){},quad(){},tri(){},platforms334:[]};
   if(st.op)stationExtras11(mesh,st,front);else drawPaxSlabs061(mesh,st,dir,false);
   const p=selectAmbientPeople062(mesh.platforms334,12,220,front,trackX(front),[]);
   if(p.length>12)bad.push(['crowd',st.id,dir]);crowd+=p.length;
   S.season=1;S.time=780;S.weather=false;
   for(let t=0;t<60;t+=3){
    const flock=birdFlock320(front,dir,t,false);
    if(flock){birds++;if(flock.length>5||!flock.every(x=>Number.isFinite(x.y)&&x.y>trackHeight(x.z)+30))bad.push(['bird',st.id,dir]);}
   }
   S.time=180;if(birdFlock320(front,dir,5,false))bad.push(['night',st.id,dir]);
   S.time=780;S.season=3;if(birdFlock320(front,dir,5,false))bad.push(['winter',st.id,dir]);
  }
  return {paths,poses,birds,crowd,stations,miss,bad:bad.slice(0,20)};
 });
 assert.deepEqual(errors,[]);assert.deepEqual(stats.bad,[],JSON.stringify(stats));assert.equal(stats.stations,138);assert(stats.birds>0);console.log(JSON.stringify(stats));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

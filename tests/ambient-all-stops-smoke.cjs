const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8452/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
 const stats=await p.evaluate(()=>{
  S.paused=true;const bad=[],countByMode={},qualities=['low','mid','high'],wx=['clear','clouds','rain','fog','snow'];let combos=0,max=0,minHub=999,halts=0,pose=0,forced=0;
  const mesh={transform(x,y,z,yaw=0){Object.assign(this,{tx:x,ty:y,tz:z,cs:Math.cos(yaw),sn:Math.sin(yaw)})},box(){},beam(){},cylinder(){},cone(){},quad(){},tri(){}};
  for(const quality of qualities)for(const dir of [-1,1])for(const st of stops){
   const z=st.km*WORLD_PER_KM*dir;S.quality=quality;S.job.dir=dir;
   mesh.platforms334=[];if(st.op){halts++;stationExtras11(mesh,st,z)}else drawPaxSlabs061(mesh,st,dir,false);
   const budget=quality==='low'?12:quality==='high'?24:18,r=quality==='low'?235:315;
   for(const time of [180,780])for(const weatherMode of wx){
    S.time=time;S.weatherMode=weatherMode;S.season=weatherMode==='snow'?3:1;
    const people=selectAmbientPeople062(mesh.platforms334,budget,r,z,trackX(z),[]);
    if(!people.length||people.length>budget||!people.some(({p,i})=>!p.population[i].walker))bad.push([st.id,quality,dir,time,weatherMode,people.length]);
    if(st.id===0||st.id===68)minHub=Math.min(minHub,people.length);
    max=Math.max(max,people.length);
    for(const {p,i} of people){const a=p.population[i];if(Math.abs(a.lateral)+.35>p.width*.5||Math.abs(a.along)+a.half+1>=p.length*.5)bad.push(['clearance',st.id,p.width,a]);pose++}
    combos++;
   }
   const mockDoors=mesh.platforms334.flatMap(s=>s.population.slice(0,1).map(a=>({slab:{stationId:s.stationId,x:s.x,z:s.z},along:a.along})));
   const redirected=selectAmbientPeople062(mesh.platforms334,budget,r,z,trackX(z),mockDoors);
   if(!redirected.length||!redirected.every(({p,i})=>ambientAvoidsDoors062(p,p.population[i],mockDoors)))bad.push(['doors',st.id,quality,dir]);
   forced+=redirected.length>0;
  }
  S.quality='low';S.job.dir=1;S.time=180;S.season=3;S.weatherMode='snow';S.paused=false;envCell=null;lastRenderSignature='';return {combos,max,minHub,halts,pose,forced,bad:bad.slice(0,10),fail:bad.length};
 });
 assert.equal(stats.fail,0,JSON.stringify(stats));assert.equal(stats.combos,4140);assert(stats.minHub>5);assert(stats.max<=24);
 await p.waitForFunction(()=>sceneryActive4?.season===3&&platformFigureMesh334?.count&&!sceneryWorkerFailed4,undefined,{timeout:60000});
 assert.deepEqual(errors,[]);await p.screenshot({path:'/tmp/perm-vl-ambient-winter.png'});console.log(JSON.stringify(stats));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

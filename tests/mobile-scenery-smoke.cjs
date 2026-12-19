const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const results=[];
 for(const test of ['before','after']){
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.addInitScript(()=>{window.mobileBuilds143=[];const native=window.Worker;window.Worker=class extends native{constructor(...a){super(...a);this.t=0;this.addEventListener('message',e=>{const d=e.data,bytes=d.parts?.reduce((n,p)=>n+p.vertex.byteLength+p.indices.byteLength,0)??(d.packed?d.data?.byteLength:0);if(bytes)mobileBuilds143.push({bytes,ms:performance.now()-this.t,cell:e.data.cell,target:e.data.target,dir:e.data.dir,season:e.data.season,quality:e.data.quality});})}postMessage(...a){this.t=performance.now();super.postMessage(...a)}}});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8453/'+test+'/index.html',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length&&mobileBuilds143.length,undefined,{timeout:60000});
  const all=[];
  for(const [id,dir,season] of [[0,1,3],[16,1,1],[9,-1,2],[68,-1,3]]){
   await p.evaluate(([id,dir,season])=>{
     const st=stops[id];S.quality='low';S.speed=0;S.auto=false;S.throttle=0;S.weather=false;S.season=season;S.time=710;S.pos=st.km;S.job.dir=dir;
     S.job.to=(id+1)%stops.length;S.paused=false;traffic4.bots=[];lastRenderSignature='';envCell=null;draw();
   },[id,dir,season]);
   await p.waitForFunction(()=>sceneryActive4&&sceneryActive4.season===S.season&&sceneryActive4.dir===S.job.dir&&sceneryActive4.target===S.job.to&&sceneryChunkClose4(sceneryActive4,playerFront4(),S.job.dir),undefined,{timeout:60000});
   const q=await p.evaluate((stationId)=>{
     const source=mobileBuilds143.findLast(w=>w.cell===sceneryActive4.cell&&w.target===sceneryActive4.target&&w.dir===sceneryActive4.dir&&w.season===sceneryActive4.season),count=sceneryActive4.platforms.length,failed=sceneryWorkerFailed4;
     if(!source||failed)throw Error('missing scenery platform');
     return {...source,vertices:source.bytes/24,platforms:count,physicalPlatforms:paxSlabs061(stops[stationId],S.job.dir).length,p:sceneryActive4.sections.length,upload:sceneryUploadMaxBytes4}
   },id);
   all.push({id,...q});console.log(test,id,JSON.stringify(q));if(id===0)await p.screenshot({path:'/tmp/perm-geometry-'+test+'.png'})
  }
  assert.deepEqual(errors,[]);results.push(all);
 }finally{await b.close()}
 }
 for(let i=0;i<results[0].length;i++){const a=results[0][i],d=results[1][i];assert.equal(a.physicalPlatforms,d.physicalPlatforms);assert(d.platforms>=a.platforms);assert(d.upload<=a.upload);assert(d.bytes<a.bytes*.85,[a,d]);}
 console.log(JSON.stringify(results));
})().catch(e=>{console.error(e);process.exit(1)});

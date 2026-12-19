const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
  await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.PERM_URL||'http://127.0.0.1:8422/');
  await page.locator('#menuNew').click();await page.locator('#beginNewGame4').click();await page.locator('#acceptBtn').click();
  await page.waitForFunction(()=>S.mode==='running'&&envCell!==null,undefined,{timeout:35000});
  if(process.env.PERM_SCENERY_WORKER_DEBUG)require('node:fs').writeFileSync(process.env.PERM_SCENERY_WORKER_DEBUG,await page.evaluate(()=>sceneryWorkerSource4()));
  const result=await page.evaluate(async()=>{
    S.paused=true;const original={...S};const outdoor=[];
    const mesh=new Mesh3D(50000), finite=m=>Array.prototype.every.call(m.data.subarray(0,m.count),Number.isFinite);
    try {
      let stopsChecked=0;
      for(const season of [1,3])for(const dir of [-1,1])for(const st of stops){
        S.season=season; S.job={...original.job,dir}; S.quality=st.id%2?'low':'high';
        const z=st.km*WORLD_PER_KM*dir;mesh.clear();
        stationExtras11(mesh,st,z);stationGreenery032(mesh,st,z);
        if(!finite(mesh)||mesh.count===0)throw Error('Non-finite or empty scenery at '+st.name);
        stopsChecked++;
      }
      const cityProfiles=[];
      for(const id of [0,24,57,68]){
       const st=stops[id];mesh.clear();
       townBuilding4(mesh,120,st.km*WORLD_PER_KM,21,true,routeZone4(st.km),id,true);
       let peak=0;for(let i=1;i<mesh.count;i+=9)peak=Math.max(peak,mesh.data[i]-terrainHeight(120,st.km*WORLD_PER_KM));
       cityProfiles.push([st.name,mesh.count,Math.round(peak*100)]);
      }
      S.quality='low';
      const worker= new Worker(URL.createObjectURL(new Blob([sceneryWorkerSource4()],{type:'text/javascript'})));
      try{
       for(const [id,dir] of [[0,1],[1,-1],[24,1],[45,-1],[57,1],[68,-1]]){
        const st=stops[id],front=st.km*WORLD_PER_KM*dir;
        const out=await new Promise((ok,no)=>{const timeout=setTimeout(()=>no(Error('Scenery worker timeout')),16000);worker.onmessage=e=>{clearTimeout(timeout);ok(e.data)};worker.onerror=e=>{clearTimeout(timeout);no(Error(e.message))};
          worker.postMessage({front,dir,state:{season:3,quality:'low',time:760,job:{to:id===68?0:68,dir}},junction:null});});
        if(!out.data?.length||!Array.prototype.every.call(out.data,Number.isFinite))throw Error('Invalid worker mesh near '+st.name);
        outdoor.push([st.name,out.data.length,dir]);
       }
      }finally{worker.terminate()}
      S.pos=3.5;S.job={...original.job};S.season=3;S.weather=true;S.time=500;
      for(const weather of ['clear','rain','fog','snow']){
       S.weatherMode=weather;S.visualTime+=.25;lastRenderSignature='';draw();
       if(!GL||GL.getError()!==0||renderFaultCount4||contextBroken)throw Error('WebGL error in '+weather);
      }
      return {stopsChecked,cityProfiles,outdoor};
    }finally{S=original;}
  });
  assert.equal(result.stopsChecked,276);
  assert.equal(new Set(result.cityProfiles.map(x=>JSON.stringify(x.slice(1)))).size,4);
  assert.deepEqual(errors,[]);
  console.log('PASS scenery',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

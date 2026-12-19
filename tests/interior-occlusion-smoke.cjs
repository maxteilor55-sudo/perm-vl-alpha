const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,results=[];
 for(const test of (process.argv[2]?[process.argv[2]]:['before','after'])){
  const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
  try{
   const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:2});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/\[PERM-VL render\]/.test(m.text()))errors.push(m.text())});
   await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8468/'+test+'/index.html',{waitUntil:'domcontentloaded'});
   await p.locator('#menuSettings').click();await p.locator('#settings151-image').click();
   await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').click();
   await p.locator('#menuNew').click();
   if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').click()}
   await p.locator('#startStation4').selectOption('68');await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();
   await p.locator('#garageContract').click();await p.locator('#destSelect').selectOption('0');
   await p.locator('#cargoSelect').selectOption(await p.evaluate(()=>String(passengerCargoId033)));
   await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').click();
   await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&S.job?.from===68&&S.job?.to===0&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   const result=await p.evaluate(async()=>{
    loop=()=>{};S.paused=true;const gl=GL,spin=()=>new Promise(requestAnimationFrame),out=[];
    S.quality='high';S.season=3;S.time=975;S.weatherMode='snow';S.weather=true;S.speed=0;S.throttle=0;S.brake=100;S.air=100;
    traffic4.bots=[];traffic4.interlocks={};playerRoute11={stationId:-1,lane:null,trackNo:0,assigned:false};
    for(const id of [68,stops.find(st=>st.name.includes('Иренск')).id]){
     S.pos=stops[id].km;const dir=S.job.dir,front=playerFront4();
     lastRenderSignature='';envCell=null;draw();
     for(const deadline=performance.now()+24000;performance.now()<deadline&&!sceneryChunkClose4(sceneryActive4,front,dir);){
      await spin();drainScenery4(front,dir);
     }
     if(!sceneryChunkClose4(sceneryActive4,front,dir))throw Error('wrong geometry chunk near '+id);
     for(const view of [0,2,COACH_CAM074]){
      camera3D.mode=view;camera3D.zoom=view===0?.81:1.04;camera3D.azimuth=1.02;camera3D.elevation=.29;
      // Frozen simulation state and time, so two browser runs show the same glints and snow.
      const times=[];let layers=0;
      for(let i=0;i<8;i++){
       await spin();S.visualTime=1.95;weatherTick11='';lastRenderSignature='';
       const t=performance.now();draw();
       const pix=new Uint8Array(4);gl.readPixels(c.width*.49|0,c.height*.52|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix);
       times.push(performance.now()-t);
      }
      lastRenderSignature='';draw();
      const p=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,p);
      let h=2166136261,j=29043841;
      for(const x of p){h=Math.imul(h^x,16777619)>>>0;j=Math.imul(j^x,2246822507)>>>0}
      const sorted=times.slice(2).sort((a,b)=>a-b);
      out.push({id,view,hash:[h,j],median:sorted[sorted.length>>>1],times,w:c.width,h:c.height,gl:gl.getError(),native:gl.getContextAttributes().antialias,quality:S.quality});
     }
    }
    return out;
   });
   assert.deepEqual(errors,[]);results.push(result);console.log(test,JSON.stringify(result))
  }finally{await b.close()}
 }
 if(results.length===2){
  for(let i=0;i<results[0].length;i++){
   const a=results[0][i],b=results[1][i];assert.deepEqual([a.id,a.view,a.w,a.h,a.gl,a.native,a.quality],[b.id,b.view,b.w,b.h,b.gl,b.native,b.quality]);assert.deepEqual(a.hash,b.hash,JSON.stringify({a,b}));
  }
 }
})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 for(const folder of ['before','after']){
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto((process.env.PERM_URL||'http://127.0.0.1:8436/').replace(/\/$/,'')+'/'+folder+'/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
  const tab=await p.evaluate(()=>{
   const el=$('snow3d'),members=Array.from({length:4},(_,i)=>$('label3d'+i));
   const records=new MutationObserver(()=>{});
   for(const node of[el,...members])records.observe(node,{attributes:true,childList:true});
   const uploads=[],wake=[],times=[],layout=[];
   const gl=GL,bufferData=gl.bufferData,drawArrays=gl.drawArrays,laneCalc=stationSignalAspect031;
   let draws=0,red=false;
   gl.bufferData=function(...a){uploads.push(a[1]?.byteLength||a[1]);return bufferData.apply(this,a)};
   gl.drawArrays=function(...a){draws++;return drawArrays.apply(this,a)};
   stationSignalAspect031=(...a)=>red?'red':laneCalc(...a);
   const front=playerFront4(),dir=S.job.dir;
   traffic4.bots=[];S.weather=false;
   const series=(n,arr)=>{const a=uploads.length,d=draws,t=performance.now();for(let i=0;i<n;i++)renderTraffic3D(front+i*.003,dir);
    arr.push({uploads:uploads.length-a,bytes:uploads.slice(a).reduce((a,b)=>a+b,0),ms:+(performance.now()-t).toFixed(2),draws:draws-d});
   };
   try{
    renderTraffic3D(front,dir);
    for(let i=0;i<5;i++)series(24,times);
    red=true;series(1,wake);series(5,wake);red=false;series(1,wake);
    const pos=S.pos,cam={...camera3D};camera3D.mode=3;
    const view=cameraView3D(front,.7),initial=S.visualTime||0;
    updateWorldLabels3D(front,dir,view.matrix);if(typeof drawWeather3D==='function')drawWeather3D(.8);records.takeRecords();
    for(let i=0;i<100;i++){S.visualTime=initial+i*.031;updateWorldLabels3D(front,dir,view.matrix);if(typeof drawWeather3D==='function')drawWeather3D(.8)}
    const r=records.takeRecords();layout.push({snow:r.filter(a=>a.target===el).length,labels:r.filter(a=>a.target!==el).length});
    S.visualTime=initial+.375;S.weather=true;S.weatherMode='snow';S.season=3;
    const before=draws;renderWeatherParticles11(front);
    layout.push({webGLSnowDraw:draws===before+1,hiddenLegacy:el.hidden});
    Object.assign(camera3D,cam);
   }finally{gl.bufferData=bufferData;gl.drawArrays=drawArrays;stationSignalAspect031=laneCalc;records.disconnect()}
   return {times,wake,layout,gl:GL.getError(),worker:!sceneryWorkerFailed4};
  });
  console.log(JSON.stringify({folder,tab}));
  assert.deepEqual(errors,[]);assert(tab.gl===0&&tab.worker);assert(tab.layout[1].webGLSnowDraw&&tab.layout[1].hiddenLegacy);
  if(folder==='after'){
   assert(tab.times.every(a=>a.uploads===0&&a.draws===24));
   assert.deepEqual(tab.wake.map(a=>[a.uploads,a.draws]),[[1,1],[0,5],[1,1]]);
   assert.deepEqual(tab.layout[0],{snow:0,labels:0});
  }else assert(tab.times.every(a=>a.uploads===24&&a.draws===24)&&tab.layout[0].snow>0&&tab.layout[0].labels>0);
  await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

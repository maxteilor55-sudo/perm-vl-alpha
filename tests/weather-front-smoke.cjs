const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8650/',{waitUntil:'domcontentloaded'});
  const boot=()=>p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await boot();await p.evaluate(()=>newGameSetup4());
  await p.locator('#startStation4').selectOption('24');
  await p.locator('#startLoco4').selectOption('ВЛ10');
  await p.locator('#startSeason4').selectOption('3');
  await p.locator('#beginNewGame4').tap();
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Цемент'});
  await p.locator('#destSelect').selectOption(String(await p.evaluate(()=>stops.find(st=>st.name==='Мулянка').id)));
  await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  const profile=await p.evaluate(()=>{
   loop=()=>{};S.time=1380;S.audio=false;S.music=false;S.weather=true;S.weatherMode='auto';S.quality='low';
   const sample=t=>{S.visualTime=t;return {w:weather4(),cloud:cloudCover4(),fog:weatherFog(),sky:skyColor4(0)}};
   let maxFogJump=0,maxCloudJump=0;
   for(let season=0;season<4;season++){
    S.season=season;
    for(let n=1;n<40;n++){
     const a=sample(n*210-.01),b=sample(n*210+.01);
     maxFogJump=Math.max(maxFogJump,Math.abs(a.fog-b.fog));maxCloudJump=Math.max(maxCloudJump,Math.abs(a.cloud-b.cloud));
     if(season!==3&&(['snow','blizzard'].includes(a.w)||['snow','blizzard'].includes(b.w)))throw Error('Snow outside winter');
     if(season===3&&(a.w==='rain'||b.w==='rain'))throw Error('Rain on automatic winter front');
    }
   }
   if(maxFogJump>.02||maxCloudJump>.0001)throw Error('Abrupt weather front '+maxFogJump+' '+maxCloudJump);
   S.season=3;
   let t=-1;for(let n=1;n<40;n++){
    S.visualTime=n*210-14;
    const k=weatherProfile312();if(k.blend===.5&&k.from!==k.to&&[k.from,k.to].some(w=>w==='snow'||w==='blizzard')){t=S.visualTime;break}
   }
   if(t<0)throw Error('No partial snow front tested');
   const front=playerFront4();
   const rendered=[t-12,t,t+12].map(time=>{
    S.visualTime=time;const w={...weatherProfile312()};draw();
    if(!GL||contextBroken||GL.getError()!==GL.NO_ERROR||!weatherBuffer11)throw Error('WebGL weather render failed');
    return {snow:w.snow,fog:weatherFog(),cloud:w.cloud,points:!!snowGpu320?.program,front:playerFront4()};
   });
   const before=sample(t);S.dayNumber++;const after=sample(t);
   if(JSON.stringify(before)!==JSON.stringify(after))throw Error('Midnight rolled the weather');
   if(rendered.some(e=>e.front!==front))throw Error('Weather changed train position');
   S.visualTime=t;save();return {t,maxFogJump,maxCloudJump,rendered,before};
  });
  assert.ok(profile.rendered[1].snow>=.66);
  assert.notEqual(profile.rendered[0].fog,profile.rendered[2].fog);
  assert.ok(profile.rendered.some(e=>e.points),'GPU snow failed to link or draw');
  const weatherGpu=await p.evaluate(()=>{
   const gl=GL,existingDraw=gl.drawArrays,existingUpload=gl.bufferData,orig={...S};
   const front=playerFront4(),view=cameraView3D(front,renderAspect),solar=railSolar032(S.time,3,S.pos,S.job.dir);
   S.season=3;S.weatherMode='snow';const ordinary=weatherFog();S.weatherMode='blizzard';const blizzard=weatherFog();
   drawSoftSnow320(front,view,solar);let uploads=0,draws=0,n=0;camera3D.mode=2;
   gl.drawArrays=function(type,start,count){if(type!==gl.POINTS)throw Error('Snow must use a single point batch');draws++;n=Math.max(n,count);return existingDraw.call(this,type,start,count)};
   gl.bufferData=function(...a){uploads++;return existingUpload.apply(this,a)};
   try{
    const pv=cameraView3D(front,renderAspect);
    for(let i=0;i<30;i++){S.visualTime+=.02;drawSoftSnow320(front,pv,solar)}
    const phase=Array.from(snowGpu320.phase);S.weatherMode='snow';S.visualTime+=.02;drawSoftSnow320(front,pv,solar);
    const dist=Math.hypot(...Array.from(snowGpu320.phase, (s,i)=>{const a=Math.abs(s-phase[i]),period=[48,24,66][i];return Math.min(a,period-a)}));
    const motions=[],u3=gl.uniform3f;gl.uniform3f=function(at,x,y,z){if(at===snowGpu320.u.motion)motions.push([x,y,z]);return u3.call(this,at,x,y,z)};
    try{S.speed=90;S.reverse=1;drawSoftSnow320(front,pv,solar);S.reverse=-1;drawSoftSnow320(front,pv,solar)}finally{gl.uniform3f=u3}
    return {draws,uploads,n,blizzard,ordinary,dist,motions,e:gl.getError(),summer:((S.season=1),weatherProfile312().snow)};
   }finally{gl.drawArrays=existingDraw;gl.bufferData=existingUpload;Object.assign(S,orig);camera3D.mode=0;}
  });
  assert.equal(weatherGpu.draws,33);assert.equal(weatherGpu.uploads,0);
  assert(weatherGpu.n<=560&&weatherGpu.n>=100&&weatherGpu.blizzard<weatherGpu.ordinary&&weatherGpu.dist<.6&&weatherGpu.e===0&&weatherGpu.summer===0,JSON.stringify(weatherGpu));
  assert.equal(weatherGpu.motions.length,2);
  assert.ok(Math.abs(Math.hypot(...weatherGpu.motions[0])-25)<.001);
  assert.ok(Math.hypot(...weatherGpu.motions[0].map((v,i)=>v+weatherGpu.motions[1][i]))<.001);
  await p.reload({waitUntil:'domcontentloaded'});await boot();
  const resumed=await p.evaluate(t=>{
   const liveTime=S.visualTime;S.visualTime=t;
   const exact={w:weather4(),cloud:cloudCover4(),fog:weatherFog(),sky:skyColor4(0)};S.visualTime=liveTime;
   return {liveTime,exact};
  },profile.t);
  assert.ok(Math.abs(resumed.liveTime-profile.t)<.5,'weather clock reset on load');
  assert.deepEqual(resumed.exact,profile.before);
  await p.locator('#menuContinue').tap();
  await p.evaluate(()=>settings());if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();
  await p.locator('#weatherSelect4').selectOption('blizzard');
  await p.reload({waitUntil:'domcontentloaded'});await boot();
  assert.deepEqual(await p.evaluate(()=>({mode:S.weatherMode,w:weather4(),fog:weatherFog()})),{mode:'blizzard',w:'blizzard',fog:245});
  await p.locator('#menuContinue').tap();
  await p.evaluate(()=>settings());if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();
  await p.locator('#weatherSelect4').selectOption('clear');
  await p.reload({waitUntil:'domcontentloaded'});await boot();
  assert.deepEqual(await p.evaluate(()=>({mode:S.weatherMode,w:weather4(),fog:weatherFog()})),{mode:'clear',w:'clear',fog:2850});
  assert.deepEqual(errors,[]);console.log(JSON.stringify({profile,weatherGpu}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

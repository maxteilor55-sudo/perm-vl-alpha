const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8558/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuSettings').tap();if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  await p.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:14500});
  const data=await p.evaluate(()=>{
   const result={quality:S.quality,bootstrapped:!Number.isNaN(bootstrapFront4),cache:modelCache3D.size,gl:GL.getError(),passes:[]};
   const fr=playerFront4(),dir=S.job.dir;
   result.startCell=sceneryActive4?.cell;result.camera=camera3D.mode;result.tiles=sceneryActive4?.tiles?.length;
   result.packed=sceneryActive4?.sections.reduce((n,s)=>n+s.count,0);
   result.serialized=sceneryActive4?.tiles?.reduce((n,t)=>n+t.count,0);
   result.wheel=[...modelCache3D.values()].filter(m=>m.mesh.wheelBuffer063).length;
   const source=GL.drawElements.bind(GL),prev=camera3D.mode;
   for(const mode of [0,1,2,3]){
    camera3D.mode=mode;const mat=cameraView3D(fr,renderAspect).matrix;
    // The full shader uniforms are already initialized by the preceding real frame.
    let count=0,calls=0;
    GL.drawElements=(...args)=>{count+=args[1];calls++;return source(...args)};
    drawSceneryStream4(fr,dir,mat);
    GL.drawElements=source;
    result.passes.push({mode,count,calls});
   }
   camera3D.mode=prev;
   // Any clip-space point in the box is enough to make discarding it illegal.
   let checked=0;
   for(const t of sceneryActive4.tiles){
    const m=cameraView3D(fr,renderAspect).matrix,culling=sceneryTileVisible147(t.b,m,fr);
    for(let i=0;i<27;i++){
     const xyz=t.b.slice(0,3).map((lo,n)=>lo+(t.b[n+3]-lo)*(Math.floor(i/3**n)%3)*.5);
     xyz[2]-=fr;
     const q=project(xyz,m);
     if(!culling&&q.w>0&&Math.abs(q.x)<=1&&Math.abs(q.y)<=1&&Math.abs(q.z)<=1)throw Error('Visible world corner was culled');
     checked++;
    }
   }
   result.checked=checked;result.glAfter=GL.getError();
   return result;
  });
  assert.equal(data.quality,'high');assert.equal(data.bootstrapped,false);assert(data.cache>27);assert(data.wheel>8);assert.equal(data.gl,0);assert.equal(data.glAfter,0);
  assert.equal(data.serialized,data.packed);assert(data.tiles>4);
  assert(data.passes.every(x=>x.count>0&&x.count<data.packed&&x.calls<72),JSON.stringify(data));
  // Existing game transition is untouched; after the first window ask the same worker for another.
  await p.evaluate(()=>{S.paused=true;S.pos=2.52;lastRenderSignature='';draw()});
  await p.waitForFunction(()=>sceneryActive4?.cell>1&&sceneryActive4?.tiles?.length,undefined,{timeout:12000});
  const downstream=await p.evaluate(()=>({quality:sceneryActive4.quality,active:sceneryChunkClose4(sceneryActive4,playerFront4(),S.job.dir),gl:GL.getError()}));
  assert.deepEqual(downstream,{quality:'high',active:true,gl:0});assert.deepEqual(errors,[]);
  const along=[];
  for(const [km,dir] of [[113,1],[212,1],[376,1],[213,-1],[112,-1],[6,-1]]){
   await p.evaluate(([km,dir])=>{S.pos=km;S.job.dir=dir;S.job.to=dir>0?68:0;envCell=null;lastRenderSignature='';draw()},[km,dir]);
   await p.waitForFunction(([km,dir])=>sceneryActive4?.tiles?.length&&sceneryChunkClose4(sceneryActive4,km*WORLD_PER_KM*dir,dir),[km,dir],{timeout:16000});
   along.push(await p.evaluate(()=>{
    const dir=S.job.dir,front=S.pos*WORLD_PER_KM*dir,mat=cameraView3D(front,renderAspect).matrix,s=sceneryActive4;
    const total=s.tiles.reduce((n,t)=>n+t.count,0),eligible=s.tiles.filter(t=>sceneryTileVisible147(t.b,mat,front)).reduce((n,t)=>n+t.count,0);
    return {km:S.pos,dir,center:s.cell,quality:s.quality,total,eligible,gl:GL.getError()};
   }));
  }
  assert(along.every(a=>a.quality==='high'&&a.gl===0&&a.eligible>0&&a.eligible<a.total));
  console.log('PASS',JSON.stringify(data),JSON.stringify(downstream),JSON.stringify(along));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

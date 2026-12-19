const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,results=[],native=process.argv.includes('--native');
 for(const test of ['before','after']){
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:2});
  if(!native)await p.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(n,a){return get.call(this,n,n==='webgl'&&this.id==='world'?{...a,antialias:false}:a)}});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.addInitScript(seed=>{let i=seed>>>0;Math.random=()=>{i=(Math.imul(i,1664525)+1013904223)>>>0;return i/4294967296}},54108);
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));p.on('console',m=>{if(/\[PERM-VL render\]/.test(m.text()))errors.push(m.text())});
  await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8467/'+test+'/index.html',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').click();
  if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').tap()}
  await p.locator('#startStation4').selectOption('68');await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();
  await p.locator('#garageContract').click();await p.locator('#destSelect').selectOption('0');
  await p.locator('#cargoSelect').selectOption(await p.evaluate(()=>String(passengerCargoId033)));
  await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&S.job?.from===68&&S.job?.to===0&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
  const result=await p.evaluate(async()=>{
    loop=()=>{};S.paused=true;const gl=GL,depth=[],query=gl.getParameter.bind(gl),isBuffer=gl.isBuffer.bind(gl);
    let count=0,bufferQueries=0;
    gl.isBuffer=x=>{bufferQueries++;return isBuffer(x)};
    gl.getParameter=name=>{if([gl.DEPTH_WRITEMASK,gl.BLEND_SRC_RGB,gl.BLEND_DST_RGB,gl.BLEND_SRC_ALPHA,gl.BLEND_DST_ALPHA].includes(name))count++;return query(name)};
    const scenery=drawSceneryStream4;
    drawSceneryStream4=(...args)=>{depth.push(gl.isEnabled(gl.DEPTH_TEST));return scenery(...args)};
    S.time=21;S.weatherMode='clear';S.weather=true;
    async function mode(view,samples=12){
     camera3D.mode=view;const frames=[],queries=[],pixels=[];
     for(let i=0;i<samples;i++){
      await new Promise(requestAnimationFrame);lastRenderSignature='';S.visualTime=i*.05;
      const t=performance.now();count=0;draw();
      const pix=new Uint8Array(4);gl.readPixels(c.width*.49|0,c.height*.52|0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pix);
      pixels.push(pix.join(','));frames.push(performance.now()-t);queries.push(count);
     }
     const sorted=frames.slice(3).sort((a,b)=>a-b);
     return {median:sorted[sorted.length>>>1],p95:sorted[Math.floor(sorted.length*.95)],min:sorted[0],queries:Math.max(...queries),totalQueries:queries.reduce((a,b)=>a+b,0),pixels:[...new Set(pixels)]};
    }
    const overview=await mode(0),driver=await mode(2),coach=await mode(COACH_CAM074,8);
    return {from:S.job.from,to:S.job.to,dir:S.job.dir,depth,overview,driver,coach,bufferQueries,passes:worldEdges164?.passes||0,gl:gl.getError(),native:gl.getContextAttributes().antialias,size:[c.width,c.height],wantedQuality:S.quality};
  });
  assert.equal(result.from,68);assert.equal(result.to,0);assert.equal(result.dir,-1);assert.equal(result.gl,0);
  assert.deepEqual(errors,[]);results.push(result);await p.screenshot({path:'/tmp/perm-gpu200-'+test+(native?'-native':'')+'.png'});console.log(test,JSON.stringify(result))
 }finally{await b.close()}
 }
 assert.equal(results[0].native,native);assert.equal(results[1].native,native);
 assert(results[0].depth.every(x=>x===native)&&results[1].depth.every(Boolean));
 assert(results[0].bufferQueries>0&&results[1].bufferQueries===0);
 assert.equal(results[0].coach.queries,5);assert.equal(results[1].coach.queries,0);assert.equal(results[1].overview.queries,0);assert.deepEqual(results[0].size,results[1].size);assert.equal(results[0].wantedQuality,results[1].wantedQuality)
})().catch(e=>{console.error(e);process.exit(1)});

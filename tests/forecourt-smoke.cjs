const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,results=[];
 for(const test of ['before','after']){
  const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
  try {
   const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8455/'+test+'/index.html',{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
   await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   await p.locator('#settingsBtn').click();if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();await p.locator('#qualitySelect4').selectOption('low');await p.locator('#weatherSelect4').selectOption('clouds');await p.locator('#closeSettings').click();
   const q=await p.evaluate(()=>{
     S.season=3;S.time=921;S.paused=true;lastRenderSignature='';envCell=null;
     const y=trackHeight(0);
     cameraView3D=(_,aspect)=>{
       const eye=[trackX(-85)-78,y+34,-89-playerFront4()],target=[trackX(55)+20,y+4,55-playerFront4()];
       return {eye,target,matrix:multiply(perspective(Math.PI/3.05,aspect,.34,5200),lookAt(eye,target))};
     };
     const lib=typeof permForecourt144==='function',out=[];
     if(lib)for(const dir of [-1,1])for(const quality of ['low','auto','high']){
      const mesh=new Mesh3D(130000),st=stops[0];S.quality=quality;S.job.dir=dir;
      permForecourt144(mesh,st,0,dir);
      let min=999,bad=0;
      for(let i=0;i<mesh.count;i+=9){
       const x=mesh.data[i],z=mesh.data[i+2];
       for(const wx of clearanceRails034(z,dir,st)){
         const d=Math.abs(x-wx);min=Math.min(d,min);if(d<1.99)bad++;
       }
      }
      out.push({dir,quality,verts:mesh.count/9,min,bad});
     }
     S.quality='low';S.job.dir=1;draw();return {lib,out};
   });
   await p.waitForFunction(()=>sceneryActive4?.season===3&&sceneryActive4?.quality==='low'&&!sceneryWorkerFailed4,undefined,{timeout:60000});
   await p.screenshot({path:'/tmp/perm-vl-forecourt-'+test+'.png'});
   assert.deepEqual(errors,[]);results.push(q);console.log(test,JSON.stringify(q));
  } finally {await b.close()}
 }
 assert(!results[0].lib&&results[1].lib);
 for(const q of results[1].out){assert.equal(q.bad,0);assert(q.verts>2000&&q.verts<12500);assert(q.min>=2.1)}
})().catch(e=>{console.error(e);process.exit(1)});

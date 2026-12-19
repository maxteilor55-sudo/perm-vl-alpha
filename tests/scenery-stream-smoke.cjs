const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const baseline=process.argv.includes('--baseline');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  window.glUploads=[];const proto=WebGLRenderingContext.prototype;
  for(const name of ['bufferData','bufferSubData']){
   const original=proto[name];
   proto[name]=function(...args){
    const len=name==='bufferData'?(typeof args[1]==='number'?args[1]:args[1]?.byteLength):args[2]?.byteLength;
    if(len<1024*1024)return original.apply(this,args);
    const t=performance.now();try{return original.apply(this,args)}finally{glUploads.push({name,len,ms:performance.now()-t,data: name==='bufferSubData'||typeof args[1]!=='number'})}
   };
  }
 });
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8427/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click({timeout:15000});
 await p.locator('#beginNewGame4').click();
 await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&envCell!==null&&!sceneryWorkerFailed4,undefined,{timeout:65000});
 const state=await p.evaluate(async baseline=>{
  const result={mode:S.mode,worker:!sceneryWorkerFailed4,gl:GL.getError(),renderFaultCount4,uploads:glUploads.slice()};
  if(!baseline){
   result.active=sceneryActive4.sections.map(x=>x.count);
   result.frames=sceneryUploadFrames4;result.peakFrameBytes=sceneryUploadMaxBytes4;
   if(sceneryPending4)throw Error('fresh complete scene should swap atomically');
   const old=sceneryActive4;S.pos=1.2;envCell=null;lastRenderSignature='';draw();
   await new Promise((ok,no)=>{
    const start=performance.now();function watch(){
     if(performance.now()-start>45000)return no(Error('next scene timeout'));
     if(sceneryPending4?.offset>0){if(sceneryActive4!==old)return no(Error('partial scene became visible'));return ok()}
     requestAnimationFrame(watch);
    }watch();
   });
   result.keptOld=true;
   // Check a few exact packed positions plus emissive legal color data.
   const src=new Float32Array([19321.735,-5.437,52902.433,-.71,.13,.98,3.8,.0085,1.52,0,0,1,1,-1,0,1,1,1,2,2,2,-1,1,1,0,.50,2]);
   const out=packScenery4({data:src,count:27}),f=new Float32Array(out.buffer),n=new Int8Array(out.buffer),c=new Uint16Array(out.buffer);
   result.packedBytes=out.byteLength;result.position=[f[0],f[1],f[2]].every((v,i)=>v===src[i]);
   result.normalError=Math.abs(n[12]/127-src[3]);result.emissiveError=Math.abs(c[8]*4/65535-src[6]);
 }
 return result;
 },baseline);
 console.log(JSON.stringify({state,errors}));
 assert.deepEqual(errors,[]);assert.equal(state.gl,0);assert.equal(state.renderFaultCount4,0);
 const maxUpload=Math.max(...state.uploads.filter(x=>x.data).map(x=>x.len));
 if(baseline)assert.ok(maxUpload>20*1024*1024);
 else{
  assert.ok(state.frames>5&&state.active.length>1&&state.keptOld);
  assert.ok(maxUpload<=1536*1024);
  assert.equal(state.packedBytes,72);assert.ok(state.position&&state.normalError<.005&&state.emissiveError<.00005);
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

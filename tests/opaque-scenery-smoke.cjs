const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL);
 await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,null,{timeout:35000});
 await p.locator('#menuNew').click();await p.locator('#garageMenu').click();await p.locator('#menuNew').click();await p.locator('#startStation4').selectOption('68');await p.locator('#startTime4').selectOption('780');await p.locator('#startSeason4').selectOption('1');await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();await p.locator('#garageContract').click();await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#destSelect').selectOption('0');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>!prepShift144&&S.mode==='running'&&!!GL&&sceneryActive4?.sections?.length,null,{timeout:55000});
 const data=await p.evaluate(()=>{
  S.paused=true;loop=()=>{};S.audio=false;S.music=false;
  const gl=GL,opt=drawOpaqueScenery201;const ops=[];
  function render(fn){gl.finish();const t=performance.now();drawOpaqueScenery201=fn;lastRenderSignature='';draw();const out=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,out);return {out,ms:performance.now()-t};}
  const legacy=(f,d,v)=>drawSceneryStream4(f,d,v.matrix);
  for(const time of [780,1380])for(const mode of [0,2]){
   S.time=time;camera3D.mode=mode;render(opt);render(legacy);
   const times=[[],[]];let different=0,peak=0,total=0;
   for(let i=0;i<5;i++){
    let a,b;if(i%2){b=render(opt);a=render(legacy)}else{a=render(legacy);b=render(opt)}
    times[0].push(a.ms);times[1].push(b.ms);
    for(let n=0;n<a.out.length;n++){const d=Math.abs(a.out[n]-b.out[n]);if(d){different++;peak=Math.max(peak,d);total+=d}}
   }
   ops.push({time,mode,times,different,peak,total,gl:gl.getError(),native:gl.getContextAttributes().antialias,active:!!opaqueScenery201?.program,pixels:c.width*c.height*20});
  }
  drawOpaqueScenery201=opt;return ops
 });
 console.log(JSON.stringify({data,errors}));assert.deepEqual(errors,[]);assert(data.every(e=>e.active&&e.gl===0));assert(data.every(e=>e.peak<=1&&e.different<e.pixels*.012));
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

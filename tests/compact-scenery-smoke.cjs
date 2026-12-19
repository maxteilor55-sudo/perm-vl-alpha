const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(()=>{const W=Worker;window.Worker=class extends W{
  constructor(...a){super(...a);this.addEventListener('message',e=>{if(e.data?.parts?.[0]?.layout)window.sceneryCapture202={...e.data,parts:e.data.parts.slice()}})}
 }});
 await p.goto(process.env.PERM_URL);
 await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,null,{timeout:35000});
 await p.locator('#menuSettings').click();await p.locator('#settings151-image').click();await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').click();
 await p.locator('#menuNew').click();await p.locator('#garageMenu').click();await p.locator('#menuNew').click();
 const irensky=await p.locator('#startStation4').locator('option').filter({hasText:'Иренский'}).getAttribute('value');
 await p.locator('#startStation4').selectOption(irensky);await p.locator('#startSeason4').selectOption('3');await p.locator('#startTime4').selectOption('780');await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();await p.locator('#garageContract').click();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('68');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>!prepShift144&&!!sceneryActive4?.sections?.[0]?.layout,null,{timeout:55000});
 const q=await p.evaluate(()=>{
  S.paused=true;loop=()=>{};S.audio=false;S.music=false;
  const src=sceneryCapture202,world=sceneryActive4,gl=GL,parts=world.sections,metrics=[];
  if(world.cell!==src.cell||parts.length!==src.parts.length)throw Error('Mismatched streamed capture');
  const useOld=src.parts.map((a,i)=>{
   const n=a.unique,buf=new Uint8Array(n*24),f=gl.createBuffer();
   for(let j=0;j<n;j++){
    const xyz=j*12,no=a.layout.normal+j*3,co=a.layout.color+j*6,at=j*24;
    buf.set(a.vertex.subarray(xyz,xyz+12),at);buf.set(a.vertex.subarray(no,no+3),at+12);buf.set(a.vertex.subarray(co,co+6),at+16);
   }
   const next=planarScenery202({unique:n,vertex:buf}).vertex;
   if(next.some((v,i)=>v!==a.vertex[i]))throw Error('Attribute position, normal, or color changed');
   gl.bindBuffer(gl.ARRAY_BUFFER,f);gl.bufferData(gl.ARRAY_BUFFER,buf,gl.STATIC_DRAW);
   return {...parts[i],buffer:f,layout:undefined};
  });
  const image=()=>{lastRenderSignature='';draw();const a=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,a);return a};
  for(const time of [870,1380])for(const mode of [0,2]){
   S.time=time;camera3D.mode=mode;world.sections=parts;const first=image();world.sections=useOld;const second=image();
   let different=0;for(let i=0;i<first.length;i++)if(first[i]!==second[i])different++;
   metrics.push({time,mode,different,pixels:first.length/4});
  }
  world.sections=parts;for(const old of useOld)gl.deleteBuffer(old.buffer);
  const old=src.parts.reduce((n,x)=>n+x.unique*24+x.indices.byteLength,0),now=src.parts.reduce((n,x)=>n+x.vertex.byteLength+x.indices.byteLength,0);
  return {bytesBefore:old,bytesAfter:now,quality:S.quality,location:stops[S.job.from].name,width:c.width,height:c.height,upload:sceneryUploadMaxBytes4,metrics,gl:gl.getError()};
 });
 assert.equal(q.location,'Иренский');assert.equal(q.quality,'high');assert(q.bytesAfter<q.bytesBefore*.91&&q.metrics.every(x=>x.different===0));assert.equal(q.gl,0);assert.deepEqual(errors,[]);
 console.log('PASS less streamed geometry, identical High pixels in Irensky',JSON.stringify(q));
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

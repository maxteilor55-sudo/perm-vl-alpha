const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.addInitScript(()=>{
   const Old=Worker;window.Worker=class extends Old{
    constructor(...args){super(...args);this.addEventListener('message',e=>{
     if(e.data?.parts?.[0]?.indices)window.lastIndexed=Object.assign({},e.data,{parts:e.data.parts.slice()})
    })}
   };
  });
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuSettings').tap();await p.locator('#settings151-image').tap();
  await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!prepShift144&&sceneryActive4?.quality==='high',null,{timeout:35000});
  const result=await p.evaluate(async()=>{
   S.paused=true;loop=()=>{};traffic4.bots=[];S.mode='running';
   const gl=GL,checks=[],raf=()=>new Promise(requestAnimationFrame);
   const source=new Uint32Array(24*6);for(let i=0;i<source.length;i++)source[i]=(i%48)+((i%19===0)?0x80000000:0);
   const packed=new Uint8Array(source.buffer),blocks=indexScenery159(packed,12);
   for(let b=0;b<blocks.length;b++){
    const block=blocks[b],words=new Uint32Array(block.vertex.buffer);
    for(let i=0;i<block.indices.length;i++)for(let j=0;j<6;j++){
     if(words[block.indices[i]*6+j]!==source[(b*12+i)*6+j])throw Error('Packed round trip changed vertex bits');
    }
   }
   for(const [km,season,time] of [[0,3,382],[36,1,680],[213,2,780]]){
    S.pos=km;S.season=season;S.time=time;S.weatherMode=season===3?'snow':'clear';S.visualTime=10;
    camera3D.mode=0;lastRenderSignature='';envCell=null;draw();
    const f=playerFront4(),dir=S.job.dir,deadline=performance.now()+14000;
    while((sceneryBusy4||sceneryPending4||!sceneryChunkClose4(sceneryActive4,f,dir))&&performance.now()<deadline){
     await raf();drainScenery4(f,dir);if(!sceneryBusy4&&!sceneryPending4&&!sceneryChunkClose4(sceneryActive4,f,dir))refreshScenery4(f,dir);
    }
    const scene=sceneryActive4,src=window.lastIndexed;
    if(!scene||scene.cell!==src?.cell||scene.season!==season)throw Error('Indexed scenery never uploaded '+km);
    const oldBytes=scene.sections.reduce((n,x)=>n+x.count*24,0),
     newBytes=src.parts.reduce((n,x)=>n+x.vertex.byteLength+x.indices.byteLength,0),map=new Map(),orig4=gl.drawElements.bind(gl),origArray=gl.drawArrays.bind(gl);
    let differing=0,samples=0,distinct=0,elements=0,calls=0,maxDelta=0;
    for(let j=0;j<src.parts.length;j++){
     const a=src.parts[j],refs=a.indices,raw=new Uint32Array(a.count*6);
     let bytes=a.vertex;
     if(a.layout){
      bytes=new Uint8Array(a.unique*24);
      for(let i=0;i<a.unique;i++){
       const v=i*24,x=i*12,n=a.layout.normal+i*3,c=a.layout.color+i*6;
       bytes.set(a.vertex.subarray(x,x+12),v);bytes.set(a.vertex.subarray(n,n+3),v+12);bytes.set(a.vertex.subarray(c,c+6),v+16);
      }
     }
     const words=new Uint32Array(bytes.buffer);
     for(let i=0;i<a.count;i++){const start=refs[i]*6,end=i*6;for(let k=0;k<6;k++)raw[end+k]=words[start+k]}
     const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,raw,gl.STATIC_DRAW);
     map.set(scene.sections[j].elements,{buffer:buf,packed:scene.sections[j].buffer,layout:a.layout,refs});
    }
    const bind=(b,layout)=>{
     gl.bindBuffer(gl.ARRAY_BUFFER,b);
     gl.vertexAttribPointer(loc3D.aPosition,3,gl.FLOAT,false,layout?0:24,0);
     gl.vertexAttribPointer(loc3D.aNormal,3,gl.BYTE,true,layout?0:24,layout?.normal??12);
     gl.vertexAttribPointer(loc3D.aColor,3,gl.UNSIGNED_SHORT,true,layout?0:24,layout?.color??16);
    };
    const read=()=>{const out=new Uint8Array(c.width*c.height*4);gl.readPixels(0,0,c.width,c.height,gl.RGBA,gl.UNSIGNED_BYTE,out);return out};
    for(const angle of [0,.9,2.1,3.8]){
     camera3D.azimuth=angle;
     gl.drawElements=(mode,count,type,off)=>{
      const q=map.get(gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING));
      if(q){
       calls++;elements+=count;const i=off/2;
       distinct+=new Set(q.refs.subarray(i,i+count)).size;
      }
      return orig4(mode,count,type,off)
     };
     lastRenderSignature='';draw();const indexed=read();
     gl.drawElements=(mode,count,type,off)=>{
      const q=map.get(gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING));
      if(!q)return orig4(mode,count,type,off);
      bind(q.buffer);origArray(mode,off/2,count);bind(q.packed,q.layout);
     };
     lastRenderSignature='';draw();const legacy=read();
     for(let i=0;i<indexed.length;i+=4){
      const diff=Math.max(Math.abs(indexed[i]-legacy[i]),Math.abs(indexed[i+1]-legacy[i+1]),Math.abs(indexed[i+2]-legacy[i+2]));
      if(diff)differing++;maxDelta=Math.max(maxDelta,diff);samples++;
     }
    }
    gl.drawElements=orig4;for(const m of map.values())gl.deleteBuffer(m.buffer);
    checks.push({km,oldBytes,newBytes,differing,samples,maxDelta,calls,distinct,elements,gl:gl.getError(),width:c.width,height:c.height,quality:S.quality});
   }
   return {checks,workerFailed:sceneryWorkerFailed4,upload:sceneryUploadMaxBytes4};
  });
  for(const a of result.checks){
   assert(a.newBytes<a.oldBytes*.79&&a.distinct<a.elements*.67&&a.calls<140&&a.differing===0&&a.gl===0&&a.quality==='high',JSON.stringify(a));
  }
  assert(!result.workerFailed&&result.upload<=850000);assert.deepEqual(errors,[]);console.log('PASS pixel-identical scenery on camera sweep at High, indexed data and unchanged output resolution',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

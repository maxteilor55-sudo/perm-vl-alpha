const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8502/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  const stats=await p.evaluate(()=>{
   const initial=S.job;let measurements=[];
   for(let id=0;id<cargoTypes.length;id++){
    for(let n=0;n<4;n++){
     S.job={...initial,count:4,cargo:id};
     const m=new Mesh3D(180000);wagon3D(m,0,n%2,true,n>1);const x=[],y=[],z=[];
     for(let i=0;i<m.count;i+=9){x.push(m.data[i]);y.push(m.data[i+1]);z.push(m.data[i+2]);}
     if(m.data.subarray(0,m.count).some(v=>!Number.isFinite(v)))throw Error('non-finite mesh');
     const bounds=[Math.min(...x),Math.max(...x),Math.min(...y),Math.max(...y),Math.min(...z),Math.max(...z)];
     if(bounds[0]<-1.6||bounds[1]>1.6||bounds[2]<.35||bounds[2]>.37||bounds[3]>4.55||bounds[4]<-7.25||bounds[5]>7.25)throw Error(cargoTypes[id].type+' geometry outside envelope: '+bounds);
     if(m.count/9>6000||m.data.length>180000)throw Error(cargoTypes[id].type+' over vertex budget: '+m.count/9);
     measurements.push([cargoTypes[id].type,n,m.count/9]);
    }
   }
   S.job=initial;
   return measurements;
  });
  const lod=await p.evaluate(()=>{
   if(typeof wagonFar052!=='function')return null;
   const initial=S.job;let max=0,min=Infinity;const full=[],reduced=[];
   for(let id=0;id<cargoTypes.length;id++)for(let n=0;n<4;n++){
    S.job={...initial,count:4,cargo:id};
    const m=new Mesh3D(18000);wagonFar052(m,n%2,n>1);const x=[],y=[],z=[];
    for(let i=0;i<m.count;i+=9){x.push(m.data[i]);y.push(m.data[i+1]);z.push(m.data[i+2]);}
    if(m.data.subarray(0,m.count).some(v=>!Number.isFinite(v)))throw Error('non-finite far mesh');
    if(Math.max(...x)>1.6||Math.min(...x)<-1.6||Math.max(...y)>4.55||Math.min(...y)>.37||Math.min(...z)<-7.25||Math.max(...z)>7.25)throw Error('far envelope');
    max=Math.max(max,m.count/9);min=Math.min(min,m.count/9);if(m.data.length>18000)throw Error('far allocated above cap');
   }
   for(let d=0;d<32;d++){S.job={...initial,count:32,cargo:0};S.quality='low';wagonEyeZ052=0;const m=model3D('wagon',d),z=-(39+d*13.8),q=wagonModel052(d,z);full.push(m.mesh.count/9);reduced.push(q.mesh.count/9)}
   S.job=initial;
   return {min,max,full:full.reduce((a,b)=>a+b),reduced:reduced.reduce((a,b)=>a+b)};
  });
  if(lod){assert.ok(lod.max<1700);assert.ok(lod.reduced<lod.full*.65);}
  await p.waitForFunction(()=>window.WebGLRenderingContext&&GL&&!renderFaultCount4);
  const scene=await p.evaluate(()=>{
   const gl=GL,initial=S.job;const w=1200,h=990;c.width=w;c.height=h;
   gl.useProgram(program3D);gl.enable(gl.DEPTH_TEST);gl.disable(gl.SCISSOR_TEST);gl.clearColor(.17,.22,.25,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.uniform3fv(loc3D.uOrigin,[0,0,0]);gl.uniform3fv(loc3D.uTranslate,[0,0,0]);gl.uniform2fv(loc3D.uRotation,[1,0]);
   gl.uniform3fv(loc3D.uSky,[.17,.22,.25]);gl.uniform3fv(loc3D.uLamp,[0,0,-5000]);gl.uniform1f(loc3D.uDay,.97);gl.uniform1f(loc3D.uFog,3000);gl.uniform1f(loc3D.uTwilight,0);gl.uniform1f(loc3D.uColorScale,1);gl.uniform4fv(loc3D.uSun,[.7,.75,.22,1]);gl.uniform4fv(loc3D.uLights,new Float32Array(64));
   const b=gl.createBuffer(),m=new Mesh3D(180000),eye=[14,9,13];
   gl.uniform3fv(loc3D.uEye,eye);
   gl.uniformMatrix4fv(loc3D.uMatrix,false,multiply(perspective(.65,400/247,.3,80),lookAt(eye,[0,2.1,0])));
   for(let id=0;id<cargoTypes.length;id++){
    const col=id%3,row=Math.floor(id/3);gl.viewport(col*400,h-(row+1)*247,400,247);
    S.job={...initial,count:4,cargo:id};m.clear();wagon3D(m,0,0,true,true);upload3D(b,m);renderMesh3D(b,m);
   }
   gl.deleteBuffer(b);S.job=initial;
   return {png:c.toDataURL('image/png'),error:gl.getError(),renderFault:renderFaultCount4};
  });
  assert.equal(scene.error,0);assert.equal(scene.renderFault,0);assert.deepEqual(errors,[]);
  if(process.env.PERM_WAGON_CONTACT_SHEET)fs.writeFileSync(process.env.PERM_WAGON_CONTACT_SHEET,Buffer.from(scene.png.split(',')[1],'base64'));
  console.log(JSON.stringify({species:11,models:stats.length,lod,minVertices:Math.min(...stats.map(x=>x[2])),maxVertices:Math.max(...stats.map(x=>x[2])),stats}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

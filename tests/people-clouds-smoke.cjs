const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8429/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length&&typeof livingSky334==='object'&&!!livingSky334?.program,undefined,{timeout:60000});
 const state=await p.evaluate(()=>{
  const result={platforms:sceneryActive4.platforms.length,quality:S.quality,worker:!sceneryWorkerFailed4,files:[],beforeGL:GL.getError()};
  let positionChanged=false,stationaryFound=false,poses=0;
  for(const p of sceneryActive4.platforms){
   for(const i of [0,1,2])for(let t=0;t<42;t+=.25){
    const pose=platformPose334(p,i,t),next=platformPose334(p,i,t+1);
    if(Math.abs(pose.lateral)+.49>p.width/2+.0001||Math.abs(pose.along)>p.length/2-2)throw Error('animation escaped slab');
    if(i===0&&Math.abs(next.along-pose.along)>.05)positionChanged=true;
    if(i===1&&next.along===pose.along&&next.yaw!==pose.yaw)stationaryFound=true;
    poses++;
   }
  }
  const front=playerFront4(),dir=S.job?.dir||1;
  let bytes=0,original=GL.bufferData;
  try{GL.bufferData=function(...a){bytes=Math.max(bytes,a[1]?.byteLength||0);return original.apply(this,a)};
   platformFigureFrame334=null;drawPlatformPeople334(front,dir);
  }finally{GL.bufferData=original}
  result.motion={positionChanged,stationaryFound,poses,bytes,vertices:platformFigureMesh334.count/9};
  const get=()=>{
   const p=new Uint8Array(4),data=[];
   for(let j=2;j<9;j++)for(let i=1;i<13;i++){
    GL.readPixels(Math.floor(c.width*i/13),Math.floor(c.height*j/9),1,1,GL.RGBA,GL.UNSIGNED_BYTE,p);data.push([...p]);
   }
   return data;
  };
  const time=S.visualTime,mode=S.weatherMode,enabled=S.weather,Sclock=S.time;
  S.weatherMode='clouds';S.weather=true;S.time=820;
  const near=railSolar032(S.time,S.season,S.pos,dir),sky=skyColor4(near.day,near.twilight);
  const a={eye:[0,0,0],target:[0,.60,1]};
  function scene(t){
   S.visualTime=t;GL.clearColor(...sky,1);GL.clear(GL.COLOR_BUFFER_BIT|GL.DEPTH_BUFFER_BIT);
   drawLivingSky334(a,sky,near);return get();
  }
  const a1=scene(0),a2=scene(44);
  result.clouds={sampled:a1.length,colours:new Set(a1.map(x=>x.join(','))).size,changed:a1.filter((r,i)=>r.some((v,j)=>v!==a2[i][j])).length,error:GL.getError()};
  S.visualTime=time;S.weatherMode=mode;S.weather=enabled;S.time=Sclock;
  return result;
 });
 console.log(state,errors);
 assert.deepEqual(errors,[]);assert.ok(state.platforms>=6&&state.worker);assert.equal(state.beforeGL,0);
 assert.ok(state.motion.positionChanged&&state.motion.stationaryFound&&state.motion.poses>1000);
 assert.ok(state.motion.bytes>0&&state.motion.bytes<180*1024);
 assert.ok(state.clouds.colours>6&&state.clouds.changed>12);assert.equal(state.clouds.error,0);
 await p.evaluate(()=>{S.time=810;S.weatherMode='clouds';S.weather=true;lastRenderSignature='';draw()});
 await p.locator('#world').screenshot({path:'/tmp/perm-living-sky.png'});
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

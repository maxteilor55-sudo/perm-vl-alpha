const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{const p0=(await import(process.env.PERM_CHROMIUM_MODULE)).default;const b=await chromium.launch({executablePath:await p0.executablePath(),args:p0.args});try{
const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
const faults=[];p.on('pageerror',e=>faults.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());await p.goto(process.env.PERM_URL||'http://127.0.0.1:8323/',{waitUntil:'domcontentloaded'});
await p.locator('#menuNew').click();await p.locator('#garageContract').click();await p.locator('#acceptBtn').click();await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&stationSigns321.shader,undefined,{timeout:60000});
for(const [id,dir,angle] of [[0,1,.62],[0,1,1.12],[0,1,3.04],[0,-1,.62],[68,1,.62],[68,-1,.62]]){
const a=await p.evaluate(({id,dir,angle})=>{
 const st=stops[id];S.paused=true;loop=()=>{};S.pos=st.km;S.station=id;S.job.dir=dir;S.job.count=8;S.season=3;S.time=17*60+40;S.speed=0;S.auto=false;
 Object.assign(camera3D,{mode:0,azimuth:angle,elevation:.42,zoom:1});
 const z=st.km*WORLD_PER_KM*dir;const lanes=stationOffsetsFor4(id);
 traffic4.bots=[
 {id:921,serviceNo:'7302',serviceKey040:'express',serviceOrigin:24,count:8,cargo:passengerCargoId033,dir:1,z:z-220,speed:14,serviceStart040:0,arriveStation:id,arriveLane:lanes[0],to:id,servicePlan040:[{id,arrive:160}],serviceIndex040:0},
 // Behind the camera and outside the station's immediate view; the service unit test covers live departures.
 ];
 lastRenderSignature='';refreshScenery4(z,dir);draw();
 const wh=[c.clientWidth,c.clientHeight],v=cameraView3D(z,wh[0]/wh[1]);
 const boxes=terminalBoardStructures323(st,dir);
 return {wh,eye:v.eye,boards:stationSignPlaces321(st,dir).filter(q=>q.led).map(f=>{
 const pts=[-.5,.5].map(k=>project([f.x+f.ax*f.w*k,f.y,f.z+f.az*f.w*k-z],v.matrix));
 const mid=project([f.x,f.y,f.z-z],v.matrix);
 const samples=[-.46,-.25,0,.25,.46].map(k=>[f.x+f.ax*f.w*k,f.y,f.z+f.az*f.w*k]);
 const clear=samples.every(g=>Array.from({length:99},(_,i)=>(i+1)/100).every(t=>{
   const x=lerp(v.eye[0],g[0],t),y=lerp(v.eye[1],g[1],t),Z=lerp(v.eye[2]+z,g[2],t);
   return !boxes.some(b=>x>b[0]&&y>b[1]&&Z>b[2]&&x<b[3]&&y<b[4]&&Z<b[5]);
 }));
 return {size:Math.abs(pts[0].x-pts[1].x)*wh[0]*.5,mid,clear};
 })};
},{id,dir,angle});
console.log(JSON.stringify({id,dir,angle,...a}));
assert(a.boards.some(x=>x.clear&&x.size>(angle===1.12?42:65)&&x.mid.w>0&&Math.abs(x.mid.x)+x.size/a.wh[0]<.95&&Math.abs(x.mid.y)<.8));
await p.waitForTimeout(500);await p.evaluate(()=>{S.paused=false;$('pauseBadge').hidden=true;for(let i=0;i<30;i++)drainScenery4(S.pos*WORLD_PER_KM*S.job.dir,S.job.dir);lastRenderSignature='';draw()});
if(process.env.PERM_BOARD_SCREENSHOTS)await p.screenshot({path:process.env.PERM_BOARD_SCREENSHOTS+'/perm323-board-'+id+'-'+dir+'-'+angle+'.png',timeout:30000});
}
assert.deepEqual(faults,[]);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=process.env.PERM_URL||'http://127.0.0.1:8436/';
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(url);await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running'&&!!sceneryActive4,undefined,{timeout:65000});
  const result=await p.evaluate(()=>{
   const results={branches:0,samples:0,masts:0},initial=S.job;
   try{
    for(const dir of [-1,1]){
     S.job={...initial,dir};
     for(const st of stops.filter(st=>!st.op)){
      const center=st.km*WORLD_PER_KM*dir;const groups=[new Set(),new Set()];
      for(const lane of stationOffsetsFor4(st.id)){
       const q=stationTurnoutPlan034(lane,st.id),inner=lane-q.sign*q.pitch;
       const far=stationBlendOffset4(center+q.half,center,lane,st.id);
       if(far!==q.base||Math.abs(stationBlendOffset4(center,center,lane,st.id)-lane)>1e-6)throw Error('Disconnected branch #'+st.id+' '+lane);
       if(q.rank){
        const point=q.half-q.offset-(q.rank-1)*q.step;
        if(groups[q.sign>0?1:0].has(point))throw Error('Branches share the same starting point');
        groups[q.sign>0?1:0].add(point);
        for(const side of [-1,1]){
         for(let d=-10;d<25;d+=2){
          const z=center+side*(point+d);
          const v=stationBlendOffset4(z,center,lane,st.id),w=stationBlendOffset4(z,center,inner,st.id);
          if(d>=0&&Math.abs(v-w)>1e-6)throw Error('Lead duplicate before turnout');
          if(d<-5&&Math.abs(v-w)<.02)throw Error('Branch never separates');
          if(!railCandidatesAt1212(z).some(x=>Math.abs(x-v)<1e-5))throw Error('Branch missing from routing reference');
          results.samples++;
         }
         const z=center+side*(point-q.step*.83-9),base=stationBlendOffset4(z,center,lane,st.id),placed=signalMastOffset034(z,base,side,true);
         if(railCandidatesAt1212(z).some(x=>Math.abs(x-placed)<2.0399))throw Error('Mast obstructs lane');
         results.masts++;
        }
        results.branches++;
       }
      }
     }
    }
    const mesh=new Mesh3D(10000);drawRouteMarkers034(mesh,900,1);
    if(!mesh.count||!Array.prototype.every.call(mesh.data.subarray(0,mesh.count),Number.isFinite))throw Error('No finite chainage markers');
    results.markerVertices=mesh.count/9;results.worker=!sceneryWorkerFailed4;results.gl=GL.getError();
    return results;
   }finally{S.job=initial;}
  });
  assert.ok(result.branches>100&&result.samples>6000&&result.masts>200&&result.markerVertices>0&&result.worker);
  assert.equal(result.gl,0);assert.deepEqual(errors,[]);
  console.log('PASS staggered railroad ladders all 28 stations both orientations, shared route fit, masts clear, km posts',result);
  if(process.env.PERM_TURNOUT_SCREENSHOT){await p.evaluate(()=>{S.pos=1.56;S.speed=0;S.time=745;S.paused=true;camera3D.azimuth=1.34;camera3D.elevation=.51;lastRenderSignature=''});await p.waitForTimeout(1000);await p.screenshot({path:process.env.PERM_TURNOUT_SCREENSHOT});}
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-yard-test.html'),{waitUntil:'domcontentloaded'});
 const result=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  check(!eaSelfTestErrors4.length,'startup routing / safe placement / track geometry audit: '+eaSelfTestErrors4.join(','));
  const ready=restore({...S,job:{from:0,to:68,cargo:2,count:4,pay:3500},station:0,pos:0,speed:0,mode:'running'});
  check(ready,'test setup');closeModal();S.paused=false;
  check(!routeAudit127().length,'all station signal shapes');
  const stopsFull=stops.filter(st=>!st.op),profs=new Set(),lengths=new Set();let tested=0,spurs=0,maxStep=0,minCore=Infinity;
  for(const geoDir of [1,-1]){
   S.job.dir=geoDir;
   for(const st of stopsFull){
    const c=st.km*WORLD_PER_KM*geoDir,off=stationOffsetsFor4(st.id).sort((a,b)=>a-b),p=yardProfile039(st.id);
    profs.add(JSON.stringify(p));lengths.add(p.half);minCore=Math.min(minCore,p.core);
    for(const lane of off){
     check(Math.abs(stationBlendOffset4(c,c,lane,st.id)-lane)<.015,'missing parallel yard road '+st.id+'/'+lane);
     let last=stationBlendOffset4(c-p.half-3,c,lane,st.id),lastDelta=0;
     for(let dz=-p.half-2;dz<=p.half+2;dz+=.65){
      const offset=stationBlendOffset4(c+dz,c,lane,st.id),delta=offset-last;
      check(Number.isFinite(offset)&&Math.abs(delta)<.77,'lane discontinuity '+st.id+'/'+lane+' '+delta);
      check(Math.abs(delta-lastDelta)<.12,'turnout tangent discontinuity '+st.id+'/'+lane);
      maxStep=Math.max(maxStep,Math.abs(delta));last=offset;lastDelta=delta;tested++;
     }
    }
    for(let dz=-p.half;dz<p.half;dz+=2.9){
     const x=off.map(l=>stationBlendOffset4(c+dz,c,l,st.id));
     check(x.every((o,i)=>!i||o>=x[i-1]-.02),'ordered parallel roads never cross '+st.id);
    }
    for(const spur of serviceSpurs039(st)){
     const end=c+(spur.start+spur.travel*spur.length)*geoDir,
      x=spurOffset039(st,end,geoDir,spur),after=spurOffset039(st,end+spur.travel*geoDir,geoDir,spur);
     check(Number.isFinite(x)&&!Number.isFinite(after),'service buffer cap '+st.id);
     check(!railCandidatesAt1212(end).some(v=>Math.abs(v-x)<.7),'decorative spur leaked into operational routing '+st.id);
     const ranges=clearanceRanges034(end,geoDir,0,st);
     check(ranges.some(([lo,hi])=>trackX(end)+x>=lo&&trackX(end)+x<=hi),'spur clearance not reserved '+st.id);
     const floor=terrainHeight(trackX(end)+x,end);
     check(floor<=trackHeight(end)-.36,'spur buried in terrain '+st.id);
     spurs++;
    }
   }
  }
  S.job.dir=1;
  check(lengths.size>=12&&profs.size===stopsFull.length,'route-wide station distinctiveness');
  check(stationYardLength4(0)>1.5*stationYardLength4(36),'rural loop shorter than terminal');
  const pos=400,mainX=trackX(pos)+stationBlendOffset4(pos,0,PERM2_OPPOSITE_MAIN4,0);
  check(terrainHeight(mainX,pos)<trackHeight(pos)-.37,'yard bed clearance');
  check(terrainHeight(trackX(pos)+49,pos)>trackHeight(pos)+.35,'terrain not flat across Perm rail groups');
  const worker=sceneryWorkerSource4();
  const compiled=new Function(worker+'\nreturn stationBlendOffset4(400,0,PERM2_OPPOSITE_MAIN4,0);');
  const fromWorker=compiled.call({});check(Math.abs(fromWorker-(mainX-trackX(pos)))<1e-8,'worker and physics use identical track coordinates');
  return {stations:stopsFull.length,profiles:profs.size,lengths:lengths.size,spurs:spurs/2,tested,maxDelta:maxStep};
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log(result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

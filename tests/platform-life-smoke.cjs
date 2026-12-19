const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 try{
 await page.goto(process.argv[2]?.startsWith('http')?process.argv[2]:'file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-platform-life-test.html'),{waitUntil:'domcontentloaded'});
 const output=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  const fixtures=[[-24,-22],[-10,-7],[4,6],[24,26]], simulated=Array.from({length:601},(_,i)=>i/15);
  let distinct=0,maxVelocity=0,walkers=0,samples=0;
  const real={cold:0,hub:0,rural:0,halt:0};
  for(const q of ['low','auto','high']){
   for(const direction of [1,-1]){
    for(const st of stops){
     const slabs=paxSlabs061(st,direction);
     let stationCount=0;
     for(const slab of slabs){
      const pop=platformLayout041(st.id,slab.index,slab.width,slab.length,q,st.op,fixtures);
      stationCount+=pop.length;distinct+=pop.length;
      const again=platformLayout041(st.id,slab.index,slab.width,slab.length,q,st.op,fixtures);
      check(JSON.stringify(again)===JSON.stringify(pop),'population changed at chunk reload '+st.id);
      for(const row of pop){
       let last=null;if(row.walker)walkers++;
       for(const t of simulated){
        const p=platformMotion062(row,t);
        check(Math.abs(row.lateral)+.38<=slab.width*.5+.002,'body overlaps platform edge '+st.id);
        check(Math.abs(p.along)<=slab.length*.5-1.6,'crossed end of slab '+st.id);
        check(!fixtures.some(([a,b])=>p.along>a-.42&&p.along<b+.42),'crossed fixture '+st.id);
        if(last!==null){const v=Math.abs(p.along-last)*15;maxVelocity=Math.max(maxVelocity,v);check(v<1.6,'walker leaps '+v);}
        last=p.along;samples++;
       }
      }
      for(let i=0;i<pop.length;i++)for(let j=i+1;j<pop.length;j++){
       const a=pop[i],b=pop[j];
       check(a.group===b.group||Math.abs(a.along-b.along)>a.half+b.half+.53,'walk routes cross waiting pocket '+st.id);
      }
     }
     if(st.op){check(stationCount<=1,'minor stop too crowded');if(q==='high'&&direction>0)real.halt+=stationCount;}
     if(q==='high'&&direction>0){if(st.id===0)real.hub=stationCount;if(st.id===36)real.rural=stationCount;}
    }
   }
  }
  check(real.hub>real.rural*3&&walkers>20&&real.halt>0,'station crowd character poor');
  const possible=paxSlabs061(stops[0],1).map(s=>({...s,platformNo:s.index,population:platformLayout041(0,s.index,s.width,s.length,'high',false,fixtures)}));
  const picks=selectAmbientPeople062(possible,12,260,0,playerTrackX4(0),[]);
  check(picks.length<=12&&new Set(picks.map(x=>x.p.x)).size>=3,'mobile budget / several slabs visible');
  let loaded=restore({...S,job:{from:0,to:5,cargo:passengerCargoId033,count:4,pay:3500,passengerAll044:true},station:0,pos:3.64,speed:0,throttle:0,brake:0,air:0,elapsed:12,mode:'running',audio:false,paused:false});
  check(loaded,'boarding setup');closeModal();S.paused=false;
  const st=stops[1];
  for(let dx=-.04;dx<=.10;dx+=.01){S.pos=localGoal044(st)+dx;if(playerBoardingDoors061(st).length)break;}
  const doors=playerBoardingDoors061(st);
  check(doors.length>0,'actual fitted doors at measured platform'); 
  unload();check(S.passengerStopId===1&&S.passengerAlight>0,'real dwell started');
  const previous=JSON.stringify({dwell:S.passengerAlight,stop:S.passengerStopId,totals:paxTotals038(S.job),cross:paxVisibleCrossings061()});
  const realDoors=activeAmbientDoors062(playerFront4());check(realDoors.length>0,'boarding no exclusion zones');
  const d=realDoors[0],p={...d.slab,platformNo:d.slab.index,population:[
   {along:d.along,group:0,side:1,lateral:0,seed:1,walker:false,half:0,speed:.7,yaw:0},
   {along:d.along>0?d.along-6:d.along+6,group:1,side:1,lateral:0,seed:2,walker:false,half:0,speed:.7,yaw:0},
  ]};
  const moved=selectAmbientPeople062([p],12,300,playerFront4(),playerTrackX4(playerFront4()),realDoors);
  check(moved.length===1&&moved[0].i===1,'crowd not cleared around real running door');
  const mesh=new Mesh3D(84000);
  for(const {p,i} of picks)drawPlatformFigure334(mesh,p,i,31,i>4);
  check(mesh.count>0&&mesh.count<=84000,'mobile actor mesh limit');
  check(previous===JSON.stringify({dwell:S.passengerAlight,stop:S.passengerStopId,totals:paxTotals038(S.job),cross:paxVisibleCrossings061()}),'ambience figures changed tracked boarding');
  const worker=sceneryWorkerSource4();
  const workerCount=new Function(worker+'\nreturn platformLayout041(0,0,1.8,120,\'high\',false,[]).length')();
  check(workerCount===platformLayout041(0,0,1.8,120,'high',false,[]).length,'scene worker parity');
  return {real,distinct,walkers,samples,maxVelocity,mobileActors:picks.length,mobileMeshFloats:mesh.count,realDoorCount:realDoors.length,workerCount};
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log(output);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

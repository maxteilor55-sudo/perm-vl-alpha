const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-continuity-test.html'),{waitUntil:'domcontentloaded'});
 const output=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  function setup(){
   const from=0,to=24;
   closeModal();check(restore({...S,job:{from,to,cargo:2,count:32,pay:3500},station:from,pos:0,speed:0,throttle:0,brake:0,air:0,elapsed:0,mode:'running',audio:false,paused:false}),'restore fixture');
   closeModal();S.paused=false;
   traffic4.bots=[];traffic4.interlocks={};traffic4.key=from+':'+to+':'+S.completed;
   traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));
   playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
   dispatcher12={stationId:-1,lane:null,trackNo:0,reason:'',issuedAt:-1,serial:0};
  }
  setup();
  const st=stops[5],next=stops.slice(6).find(x=>!x.op),center=st.km*WORLD_PER_KM,
    main=PLAYER_LANE4,side=stationPlayerLanes12(st).find(x=>x<main-.2),half=stationYardLength4(st.id);
  const at=z=>{S.pos=z/WORLD_PER_KM};
  function poses(front,n=S.job.count){return Array.from({length:n},(_,i)=>playerRouteLane11(front-39-i*13.8))}
  function identical(a,b){return a.every((x,i)=>Math.abs(x-b[i])<1e-7)}
  const blocker={id:83,z:center+72,dir:1,speed:0,wait:50,count:4,loco:'ВЛ10',cargo:0,from:5,to:24,
   departStation:5,arriveStation:24,departLane:side,arriveLane:main,routeState:'parked',routeMode:'siding'};
  at(center-half-30);setPlayerRoute14(st,side,'Test side');at(center);
  traffic4.bots=[blocker];const start=poses(center);
  manageBlockedRoute14();
  check(playerRoute11.lane===side&&identical(start,poses(center)),'dispatcher jumped occupied side road');
  at(center+half+48);
  const was=poses(playerFront4());check(was.some(x=>x<main-.1),'visible tail still on points');
  setPlayerRoute14(next,main,'Test next');
  check(playerRoute11.stationId===st.id&&identical(was,poses(playerFront4())),'next station incorrectly moved tail');
  S.reverse=-1;setPlayerRoute14(next,main,'Test reverse');
  check(playerRoute11.stationId===st.id&&identical(was,poses(playerFront4())),'reverse signal orientation incorrectly released visible tail');
  at(center+half+length4(S.job.count,S.loco)+35);setPlayerRoute14(next,main,'Test clear');
  check(playerRoute11.stationId===next.id,'next road remains blocked after entire consist cleared');
  at(center-half-20);setPlayerRoute14(st,side,'Test save');at(center+30);capturePlayerRoute036();
  const snap=JSON.parse(JSON.stringify(S));check(restore(snap),'restore saved yard');
  playerRoute11={stationId:-1,lane:null};restorePlayerRoute036();
  check(playerRoute11.stationId===st.id&&playerRoute11.lane===side,'side path not rehydrated');setup();

  const ai={id:77,cargo:passengerCargoId033,count:8,loco:'ВЛ10',dir:1,from:0,to:st.id,z:center-5,speed:.2,wait:0,done:false};
  configureBotRoute4(ai);
  const different=stationSideLane4(ai.dir,ai.id+3,st.id);
  ai.arriveLane=stationPlayerLanes12(st).find(l=>Math.abs(l-different)>.4);
  check(ai.arriveLane!=null,'AI fixture alternate yard road');
  at(center-900);traffic4.bots=[ai];commitVisibleTraffic036(playerFront4());
  const points=Array.from({length:12},(_,i)=>ai.z-i*9),before=points.map(z=>laneAt4(ai,z));
  updateTraffic(.025);
  check(ai.routeState==='passenger_stop'&&ai.departLane!==different,'commuter replatformed at arrival');
  check(identical(before,points.map(z=>laneAt4(ai,z))),'AI offset changed while standing');
  ai.spawned129=S.visualTime;ai.spawnGuardUntil1211=S.visualTime+12;ai.spawnGuardUntil1212=S.visualTime+60;
  const rival={...ai,id:ai.id-1,committedPath036:false};
  traffic4.bots=[rival,ai];const z=ai.z,lane=ai.departLane;
  sanitizeTraffic14(false);clearFreshSpawnConflicts129();resolveSpawnConflicts1211();resolveStrictRailAndSpawn1212();
  check(traffic4.bots.includes(ai)&&ai.z===z&&ai.departLane===lane,'already-visible AI relocated by a spawn guard');
  check(traffic4.bots.filter(b=>!b.done).every((a,i,all)=>all.every((b,j)=>i===j||!overlapOnTrack1211(a,b,0))),'new overlap remains');
  return 'pinned sidings, 32-wagon tail, reverse, clear, saved road, AI held lane at platform and in all spawn safety passes';
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log('PASS: '+output);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

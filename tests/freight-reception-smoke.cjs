const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-freight-test.html'),{waitUntil:'domcontentloaded'});
 const output=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  function setup(from,to,cargo=2,q={}){
   const j={from,to,cargo,count:4,pay:3500,demand:1,...q};
   closeModal();check(restore({...S,job:j,station:from,pos:stops[from].km,speed:0,throttle:0,brake:0,air:0,elapsed:0,mode:'running',audio:false,paused:false}),'restore fixture');
   closeModal();S.paused=false;
   traffic4.bots=[];traffic4.interlocks={};traffic4.key=from+':'+to+':'+S.completed;
   traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));
   playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
   dispatcher12={stationId:-1,lane:null,trackNo:0,reason:'',issuedAt:-1,serial:0};
  }
  setup(0,5,2,{reception035:{}});
  const st=stops[5],entry=stationSignalDescriptor031(st,1,'entry'),center=st.km*WORLD_PER_KM;
  check(!st.op,'station fixture');
  const world=z=>{S.pos=z/(WORLD_PER_KM*S.job.dir)};
  world(entry.z-160);updatePlayerRoute11();updateUI();
  check(stationSignalAspect031(entry,true)==='red'&&$('unloadBtn').textContent==='Запросить путь приёма','request prompt + actual red');
  const lanes=stationPlayerLanes12(st);
  traffic4.bots=lanes.map((lane,i)=>({id:100+i,z:center,count:4,loco:'ВЛ10',dir:1,from:st.id,to:st.id,departStation:st.id,arriveStation:st.id,departLane:lane,arriveLane:lane,lane:PLAYER_LANE4,routeMode:'siding',routeState:'parked',wait:120,speed:0}));
  check(lanes.every(lane=>!freightTrackClear035(st,lane)),'moving/standing bot occupancy');
  $('unloadBtn').click();
  check(S.job.reception035.requested&&!S.job.reception035.lane&&stationSignalAspect031(entry,true)==='red','no clearance when all roads blocked');
  traffic4.bots=[];freightReceptionUpdate035();
  check(freightReceptionTrack035(st,S.job.reception035.lane)&&stationSignalAspect031(entry,true)!=='red','free road assigned and signal cleared');
  traffic4.interlocks={[throatKey4(st.id,-1)]:{owner:900}};
  check(stationSignalAspect031(entry,true)==='red','bot interlock veto');
  S.auto=false;S.throttle=3;S.brake=0;trafficProtection(.025);
  check(S.throttle===3&&S.brake===0,'manual controller never forced');
  S.job.reception035.requested=false;traffic4.interlocks={};S.auto=true;world(entry.z-9);S.speed=26;S.throttle=0;S.brake=0;S.air=0;
  for(let i=0;i<800;i++)update(.025);
  check(playerFront4()<entry.z&&S.speed<.15,'autopilot stopped short at red');
  S.auto=false;world(entry.z-1);S.speed=16;S.throttle=0;S.brake=0;S.air=0;update(.7);
  check(playerFront4()>entry.z&&!S.job.reception035.entered&&S.speed>0,'manual red ignored physically but won no reception');
  world(center);S.speed=0;unload();check(S.job!==null,'shortcut cannot settle');
  world(entry.z-2);S.speed=0;freightRequest035();S.speed=13;S.air=0;S.brake=0;
  update(.9);check(S.job.reception035.entered,'green/yellow authorize actual crossing');
  world(center);S.speed=11;check(!freightReceptionReady035(),'rolling cannot settle');
  S.speed=0;check(freightReceptionReady035(),'authorized stopped reception');
  const assigned=playerRoute11.lane;
  playerRoute11.lane=assigned+5;
  check(!freightReceptionReady035(),'wrong road does not settle');
  playerRoute11.lane=assigned;
  const snapshot=JSON.parse(JSON.stringify(S));check(restore(snapshot),'restore authorized');
  closeModal();S.paused=false;playerRoute11={stationId:-1};freightReceptionUpdate035();
  check(freightReceptionReady035(),'rebuild previous assigned road before settlement');
  const completed=S.completed;unload();check(!S.job&&S.completed===completed+1&&modalKind==='result','normal freight contract settles once');
  setup(5,0,9);world(0);freightReceptionUpdate035();
  check(freightReceptionReady035(),'legacy stopped freight receives main-track grandfathering at Perm II');
  setup(0,5,passengerCargoId033);world(entry.z-5);check(freightReceptionSignal035(entry),'passenger signal rules unchanged');
  const stationAudits=[];
  const stationList=stops.filter(st=>!st.op);
  for(const end of stationList){
   for(const direction of [-1,1]){
    const origin=stationList.find(st=>Math.sign(end.km-st.km)===direction);
    if(!origin)continue;
    setup(origin.id,end.id,end.id%passengerCargoId033,{reception035:{requested:true}});
    const marker=stationSignalDescriptor031(end,1,'entry');
    world(marker.z-20);freightReceptionUpdate035();
    check(stationSignalAspect031(marker,true)!=='red','free station entry '+end.id+'/'+direction);
    check(stationPlayerLanes12(end).length>0,'legal geometry '+end.id);
    S.job.reception035.entered=true;world(end.km*S.job.dir*WORLD_PER_KM);
    check(freightReceptionReady035(),'station reception geometry '+end.id+'/'+direction);
    stationAudits.push(end.id+':'+direction);
   }
  }
  setup(0,5,8,{reception035:{}});
  world(entry.z-425);S.auto=true;S.speed=66;
  let minGap=Infinity;
  for(let i=0;i<3200;i++){
   update(.05); minGap=Math.min(minGap,entry.z-playerFront4());
   if(S.speed<.15&&entry.z-playerFront4()<75)break;
  }
  check(minGap>0&&minGap<80&&S.speed<.15,'autopilot longer red approach '+minGap+' '+S.speed);
  return 'request, full yard, interlock, manual, auto stop, authorized entry, wrong road rejected, saved yard, legacy Perm II, passenger; station/direction geometry '+stationAudits.length+'; red approach stop '+Math.round(minGap)+'m';
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log('PASS: '+output);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

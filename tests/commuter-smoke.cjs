const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-commuter-test.html'),{waitUntil:'domcontentloaded'});
 const output=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  function setup(from,to,pos){
   closeModal();check(restore({...S,job:{from,to,cargo:2,count:4,pay:3500},station:from,pos,speed:0,throttle:0,brake:0,air:0,elapsed:0,mode:'running',audio:false,paused:false}),'restore fixture');
   closeModal();S.paused=false;
   resetTraffic4();traffic4.bots=[];traffic4.interlocks={};traffic4.nextPortal037=Infinity;
   traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));
   playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
   dispatcher12={stationId:-1,lane:null,trackNo:0,reason:'',issuedAt:-1,serial:0};
  }
  const born=[];
  for(const [from,to,pos] of [[0,68,31.7],[68,0,85],[0,68,205],[0,68,317],[68,0,370]]){
   setup(from,to,pos);
   const f=playerFront4();
   for(const dir of [-1,1]){
    const b=addCommuter040(f-dir*(AI_VIEW4+170),dir);
    if(!b)continue;
    check(trafficPortalAllowed037(b)&&botConsistOnPhysicalRail1212(b),'valid portal placement');
    check(b.emu==='ed4m'&&b.loco==='ВЛ10'&&b.servicePlan040.length>=2,'actual commuter template');
    const slots=b.servicePlan040;
    check(slots[0].id===b.serviceOrigin&&slots.at(-1).id===b.serviceDestination&&slots.every((s,i)=>!i||s.arrive>slots[i-1].depart),'proper fixed stop order');
    check(new Set(traffic4.bots.map(o=>o.serviceKey040)).size===traffic4.bots.length,'same service simultaneous duplicate');
    born.push(b.serviceNo);
   }
  }
  setup(0,68,8);
  const mid=stops[2],center=mid.km*WORLD_PER_KM,
   bot={id:77,cargo:passengerCargoId033,count:4,loco:'ВЛ10',dir:1,z:center-5,speed:.2,wait:0,done:false};
  const plan=commuterPlan040(bot.z/WORLD_PER_KM,bot.dir);
  check(plan.route[plan.upcoming].id===mid.id,'nearest actual stop selected');
  configureCommuter040(bot,plan);traffic4.bots=[bot];updateTraffic(.025);
  const arrived=commuterEvents040();
  check(arrived.length===1&&arrived[0].kind==='arrival'&&arrived[0].stationId===mid.id&&!arrived[0].terminal,'actual platform arrival event');
  check(traffic4.bots.includes(bot)&&bot.routeState==='passenger_stop'&&bot.speed===0&&bot.wait>=14,'minimum passenger dwell');
  const scheduled=arrived[0].plannedDeparture;
  const previousZ=bot.z,release=bot.readyVisual040;
  S.visualTime=release-1;S.time=(S.time+360)%1440;updateTraffic(.025);
  check(bot.z===previousZ&&commuterEvents040().length===1,'no early departure after clock preset');
  const blocker={id:78,z:center+163,dir:1,count:4,loco:'ВЛ10',cargo:0,from:mid.id,to:stops[bot.to].id,
   departStation:mid.id,arriveStation:bot.to,departLane:bot.departLane,arriveLane:bot.arriveLane,routeState:'parked',routeMode:'siding',speed:0,wait:300,done:false,committedPath036:true};
  traffic4.bots.push(blocker);S.visualTime=release+6;
  for(let i=0;i<20;i++){updateTraffic(.05);S.visualTime+=.05}
  check(bot.z===previousZ&&bot.routeState==='awaiting_slot'&&commuterEvents040().length===1,'occupied departure track delays train without announcement');
  check(!overlapOnTrack1211(bot,blocker,0),'no conflicting physical occupancy while queue held');
  trafficPanel4();check($('modal').textContent.includes('Отправление задержано')&&$('modal').textContent.includes('план'),'visible dispatcher timetable/delay');closeModal();S.paused=false;
  traffic4.bots=[bot];updateTraffic(.05);S.visualTime+=.05;
  const r=traffic4.commuterThroats040[throatKey4(mid.id,1)];
  check(r?.id===bot.id&&commuterEvents040().length===1,'one route reserved; motion threshold still pending');
  const rival={...bot,id:79};check(!commuterDeparturePermit040(rival,mid),'conflicting throat reservation refused');
  for(let i=0;i<160;i++){S.visualTime+=.05;S.time=(S.time+.09)%1440;updateTraffic(.05)}
  const departed=commuterEvents040().filter(e=>e.kind==='departure');
  check(departed.length===1&&departed[0].stationId===mid.id&&departed[0].plannedDeparture===scheduled&&departed[0].lateMinutes>0&&bot.z>previousZ+3,'actual delayed departure once');
  const oldSerial=departed[0].serial;

  setup(0,68,stops[24].km-2);
  const terminus=stops[24],tail={id:84,cargo:passengerCargoId033,count:4,loco:'ВЛ10',dir:1,z:terminus.km*WORLD_PER_KM-5,speed:.2,wait:0,done:false};
  const endPlan=commuterPlan040(tail.z/WORLD_PER_KM,tail.dir);
  configureCommuter040(tail,endPlan);traffic4.bots=[tail];updateTraffic(.025);
  const finalEvents=commuterEvents040();
  check(finalEvents.length===1&&finalEvents[0].terminal&&finalEvents[0].stationId===24&&finalEvents[0].plannedDeparture===null&&finalEvents[0].serial>oldSerial,'terminal event, no artificial onward schedule, monotonic serial');
  const endZ=tail.z;S.visualTime=tail.readyVisual040+9;updateTraffic(.2);
  check(tail.routeState==='terminus'&&tail.z===endZ&&!tail.done&&commuterEvents040().length===1,'visible terminal train remains without phantom departure');
  const arrival=stops[5],realZ=arrival.km*WORLD_PER_KM;
  setup(0,68,arrival.km-4.1);
  const approach={id:89,cargo:passengerCargoId033,count:4,loco:'ВЛ10',dir:1,z:realZ-800,speed:17,wait:0,done:false};
  const approachPlan=commuterPlan040(approach.z/WORLD_PER_KM,approach.dir);
  check(approachPlan.route[approachPlan.upcoming].id===arrival.id,'approach template next stop');
  configureCommuter040(approach,approachPlan);traffic4.bots=[approach];
  let maxAdvance=0;
  for(let i=0;i<6200&&!commuterEvents040().length;i++){
   const oldZ=approach.z;S.visualTime+=.05;S.time=(S.time+.09)%1440;updateTraffic(.05);
   maxAdvance=Math.max(maxAdvance,Math.abs(approach.z-oldZ));
  }
  check(commuterEvents040().length===1&&commuterEvents040()[0].stationId===arrival.id&&approach.speed===0&&maxAdvance<1.6,'800m continuous AI approach, real gentle stop without a position jump');
  return {born:[...new Set(born)],testDeparted:departed[0],terminal:finalEvents[0]};
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log(output);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

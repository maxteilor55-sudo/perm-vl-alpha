const fs=require('fs'),vm=require('vm'),{performance}=require('perf_hooks'),assert=require('node:assert/strict');
function run(file,from,seed) {
 let s=fs.readFileSync(file,'utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
 const els=new Map();let el;const none=()=>{};
 el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||none}});
 const c={Option:function(){},URLSearchParams,location:{search:''},performance,document:{body:el,documentElement:el,getElementById:(id)=>{if(!els.has(id))els.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return els.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:none,createElement:()=>el},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:none},innerWidth:390,innerHeight:844,matchMedia:()=>el,addEventListener:none,clearTimeout:none,setTimeout:none,requestAnimationFrame:none,fetch:()=>new Promise(()=>{})};
 c.window=c;c.globalThis=c;
 return vm.runInNewContext(s+'\n'+fixture,c);
}

const fixture=`
const rows=[];
for(const name of ['Кордон','Иренский','Кунгур'])for(const geo of [1,-1])for(const count of [8,32]){
 const st=stops.find(x=>x.name===name),c=st.km*WORLD_PER_KM*geo,h=stationYardLength4(st.id);
 Object.assign(S,{job:{from:geo>0?0:68,to:geo>0?68:0,count,cargo:passengerCargoId033,dir:geo,passengerAll044:true},loco:'ВЛ10',mode:'running',pos:st.km,speed:0,reverse:1,visualTime:0});
 S.pos=localGoal044(st);
 const lanes=stationThroughRoads318(st,1),lane=lanes[1];
 playerRoute11={stationId:st.id,lane,assigned:true,trackNo:2};
 traffic4.bots=[];traffic4.interlocks={};
 const b={id:123,z:c-h+4,dir:1,arriveStation:st.id,to:st.id,arriveLane:lane,count:8,cargo:0,loco:'ВЛ10',speed:0,wait:0};
 traffic4.bots=[b];traffic4.interlocks[throatKey4(st.id,-1)]={owner:b.id};
 const fit=lanes.map(l=>[l,incomingRoadFits318(st,b,l,lane,c,geo,true)]);
 // Player routing is restored from one authoritative save of that consist.
 capturePlayerRoute036();playerRoute11={stationId:-1,lane:null};restorePlayerRoute036();if(playerRoute11.lane!==lane)throw Error('player track did not restore');
 offerIncomingPassing204();
 if(count===32&&b.arriveLane!==lane)throw Error('routed across fouled entry '+name+geo);
 if(count===8&&name==='Кордон'&&b.arriveLane!==lanes[0])throw Error('missed safe adjacent road');
 if(count===8&&name==='Кордон'){
  const dest=b.to,berth=b.passingBerth318.front,exit=stationExitSignalZ4(st,1);
  if(berth>=exit-5)throw Error('berth exceeds exit');
  b.departStation=st.id;b.departLane=b.arriveLane;b.arriveStation=b.to=geo>0?68:0;b.z=berth;
  const block={id:124,z:exit+180,dir:1,count:4,loco:'ВЛ10',done:false};
  traffic4.bots=[b,block];
  if(!Number.isFinite(passingExitDistance318(b)))throw Error('occupied exit permitted');
  traffic4.bots=[b];
  if(Number.isFinite(passingExitDistance318(b)))throw Error('cleared exit did not release');
  b.departStation=undefined;b.departLane=undefined;b.to=b.arriveStation=geo>0?68:0;b.z=c-h+4;b.arriveLane=lanes[0];
  const throughTo=b.to;playerRoute11.lane=lanes[0];offerIncomingPassing204();
  if(b.to!==throughTo||b.throughStation318!==st.id||b.throughLane318!==lane)throw Error('through destination/parallel path invalid');
  b.z=c;if(!botRailInvariant4(b))throw Error('through bot invariants failed');
  playerRoute11.lane=lane;
  const incoming={id:123,z:c-h+4,dir:1,arriveStation:st.id,to:st.id,arriveLane:lane,count:8,cargo:0,loco:'ВЛ10',speed:0,wait:0};
  traffic4.bots=[incoming];traffic4.interlocks={};traffic4.key=S.job.from+':'+S.job.to+':'+S.completed;
  traffic4.nextPortal037=9999;traffic4.nextPassing204=0;
  let admitted=false,arrived=false;
  for(let i=0;i<12000;i++){
   S.visualTime=i/120;updateTraffic(1/120);
   if(incoming.arriveLane===lanes[0])admitted=true;
   if(!traffic4.bots.includes(incoming))throw Error('integrated train vanished');
   if(botConflictsPlayer14(incoming,0))throw Error('contact during integrated motion');
   if(incoming.delivered){arrived=true;break;}
  }
  if(!admitted||!arrived)throw Error('integrated arrival stalled '+JSON.stringify({geo,admitted,arrived,z:incoming.z-c,speed:incoming.speed,state:incoming.routeState}));
  const transit={id:123,z:c-h+4,dir:1,arriveStation:throughTo,to:throughTo,arriveLane:lanes[0],count:8,cargo:0,loco:'ВЛ10',speed:0,wait:0};
  playerRoute11.lane=lanes[0];traffic4.bots=[transit];traffic4.interlocks={};traffic4.nextPassing204=0;
  let passed=false;
  for(let i=0;i<18000;i++){
   S.visualTime=i/120;updateTraffic(1/120);
   if(botConflictsPlayer14(transit,0)||transit.to!==throughTo)throw Error('through movement became unsafe');
   if(transit.z>c+h+30){passed=true;break;}
  }
  if(!passed)throw Error('through stall '+JSON.stringify({geo,z:transit.z-c,slot:transit.throughLane318,state:transit.routeState}));
  b.arriveLane=lanes[0];rows.push({release:true,dest,throughTo,integrated:true,passed});
  // Freight has stopped on the physically occupied main, without request, no special mode.
  playerRoute11={stationId:-1,lane:null,assigned:false};
  S.job.cargo=0;S.job.reception035=undefined;S.speed=0;
  const found=passingOccupiedYard318();
  const freightTransit={id:177,z:c-h+4,dir:1,arriveStation:throughTo,to:throughTo,arriveLane:lanes[0],count:4,cargo:0,loco:'ВЛ10',speed:0,wait:0};
  traffic4.bots=[freightTransit];traffic4.interlocks={};traffic4.nextPassing204=0;
  if(found?.st.id!==st.id||found.lane!==lanes[0])throw Error('manual freight stop not recognized');
  let manualPassed=false;
  for(let i=0;i<18000;i++){
   S.visualTime=i/120;updateTraffic(1/120);
   if(botConflictsPlayer14(freightTransit,0)||freightTransit.to!==throughTo)throw Error('manual freight passing conflict');
   if(freightTransit.z>c+h+30){manualPassed=true;break;}
  }
  if(!manualPassed)throw Error('could not pass manually stopped freight '+JSON.stringify({geo,state:freightTransit.routeState,z:freightTransit.z-c,slot:freightTransit.throughLane318}));
  rows.push({manualFreight:true,geo,manualPassed});
 }

 rows.push({name,geo,count,h,lanes,lane,pr:playerRange4().map(x=>x-c),fit,selected:b.arriveLane});
}
rows
`;
console.log(JSON.stringify(run(process.argv[2],0,0),null,2));

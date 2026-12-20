const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg);}
 let tested=0,bypassed=0,held=0,aiOnly=0,express=0,real=0,handed=0;
 for(const geo of [1,-1])for(const st of stops.filter(s=>!s.op)){
  const origin=geo>0?0:68,dest=geo>0?68:0,center=st.km*WORLD_PER_KM*geo,half=stationYardLength4(st.id);
  if(st.id===origin||st.id===dest)continue;
  const setup=(occupied=true)=>{S={...freshGameState4(),station:st.id,pos:(center+(occupied?45:half+520))*geo/WORLD_PER_KM,loco:'ВЛ10',mode:'running',audio:false,time:780,
    reverse:1,speed:0,throttle:0,brake:100,auto:false,
    job:{from:origin,to:dest,dir:geo,count:4,cargo:0}};
   setControls(0,100);traffic4.bots=[];traffic4.interlocks={};traffic4.commuterThroats040={};traffic4.key=origin+':'+dest+':'+S.completed;
   traffic4.nextPortal037=traffic4.nextCommuter040=Infinity;
   playerRoute11={stationId:occupied?st.id:-1,lane:occupied?PLAYER_LANE4:null,assigned:occupied};
  };
  const bot=(d=1,meters=half+190)=>({id:923,z:center-d*meters,dir:d,arriveStation:st.id,to:st.id,from:d>0?origin:dest,
   arriveLane:stationThroughRoads318(st,d)[0],count:4,cargo:0,loco:'ВЛ10',speed:0,wait:0});
  setup();let b=bot();traffic4.bots=[b];
  const old=b.arriveLane,front=b.z,key=throatKey4(st.id,-1),possible=stationThroughRoads318(st,1).filter(l=>Math.abs(l-old)>3.35);
  offerIncomingPassing204();tested++;
  need(b.z===front&&playerRoute11.lane===PLAYER_LANE4,'Existing stock moved');
  if(b.arriveLane!==old){need(possible.includes(b.arriveLane)&&incomingBerth329(st,b,b.arriveLane,center,geo,true)!=null,'Phantom road or short berth');bypassed++;}
  else if(possible.length===0)held++;
  if(st.id===24||st.id===37){
   setup();const entry=stationSignalDescriptor031(st,1,'entry').z,locked={owner:923,tc:throatCenter4(st,-1),stationId:st.id,side:-1};
   b=bot();b.z=entry-.8;traffic4.bots=[b];traffic4.interlocks[key]=locked;
   const before=b.z;offerIncomingPassing204();
   need(b.arriveLane!==old&&b.z===before&&traffic4.interlocks[key]===locked,'Late reserved but unoccupied approach did not hand off '+st.name);handed++;
   if(typeof assignedArrivalSignal329==='function'){
    b.z=entry-4.1;
    const descriptor=stationSignalDescriptor031(st,1,'entry','player');
    need(assignedArrivalSignal329(b)?.aspect==='yellow'&&renderedArrivalAspect329(st,1,descriptor,false)==='yellow',
      'Actual and visible assigned approach differ');
    need(renderedArrivalAspect329(st,1,descriptor,true)===null,'Painted over active driver approach');
    const blocking={...b,id:938,z:center-12,speed:0,wait:200,departStation:st.id,departLane:b.arriveLane};
    traffic4.bots.push(blocking);
    need(assignedArrivalSignal329(b)?.aspect==='red'&&renderedArrivalAspect329(st,1,descriptor,false)==='red',
      'Permissive indication across assigned-road obstacle');
    traffic4.bots.pop();
    delete traffic4.interlocks[key];
    need(assignedArrivalSignal329(b)?.aspect==='red','Permissive without owner');
    traffic4.interlocks[key]=locked;
   }
   b=bot();b.z=entry+.8;traffic4.bots=[b];offerIncomingPassing204();need(b.arriveLane===old,'Reassigned after entry');
   const points={...bot(-1),id:928,z:throatCenter4(st,-1),wait:90,departStation:st.id,departLane:stationThroughRoads318(st,-1)[0]};
   b=bot();b.z=entry-.8;traffic4.bots=[b,points];offerIncomingPassing204();need(b.arriveLane===old,'Reassigned with throat physically occupied');
   traffic4.bots=[b];traffic4.interlocks[key]={owner:928};offerIncomingPassing204();need(b.arriveLane===old,'Overrode another owner');
   traffic4.interlocks[key]=locked;traffic4.commuterThroats040[key]={id:923};offerIncomingPassing204();need(b.arriveLane===old,'Overrode commuter slot');
   setup(false);
   const otherLane=stationThroughRoads318(st,-1)[0],standing={...bot(-1),id:924,z:center-32,departStation:st.id,departLane:otherLane,arriveLane:otherLane,wait:120};
   b=bot(-1);traffic4.bots=[standing,b];offerIncomingPassing204();
   need(b.arriveLane!==otherLane&&stationThroughRoads318(st,-1).includes(b.arriveLane)&&playerRoute11.stationId<0,'AI-only occupancy not rerouted');aiOnly++;
   setup();b=bot();traffic4.bots=[b];offerIncomingPassing204();
   need(b.arriveLane!==old,'No integrated freight route '+st.name);
   let done=false;
   for(let i=0;i<18000;i++){
    S.visualTime=i/120;
    const before=b.z,read=typeof assignedArrivalSignal329==='function'?assignedArrivalSignal329(b):null;
    updateTraffic(1/120);
    if(read&&before<read.z&&b.z>=read.z)need(read.aspect!=='red','AI passed an actually red assigned entrance');
    need(traffic4.bots.includes(b)&&!botConflictsPlayer14(b,0),'Integrated freight collision/disappearance');
    if(b.delivered){done=true;break;}
   }
   need(done,'Routed freight did not actually arrive '+JSON.stringify([st.name,geo,b.routeState,b.speed,b.z-center]));real++;
  }
  if([24,45,51].includes(st.id)){
   setup();b=bot();Object.assign(b,{count:8,cargo:passengerCargoId033,speed:15});
   const plan=expressService318(b,b.z/(WORLD_PER_KM*geo));if(plan?.route[plan.upcoming]?.id!==st.id)continue;
   configureCommuter040(b,plan);const before=b.arriveLane;
   playerRoute11.lane=before;traffic4.bots=[b];offerIncomingPassing204();
   need(b.arriveLane!==before,'Express missed real open berth '+st.name);
   const p=b.passingBerth318.front,doors=physicalDoorMatches318(st,p-5,false,b.arriveLane,b);
   need([-1,1].some(side=>new Set(doors.filter(q=>q.physicalSide===side).map(q=>q.slot)).size===b.count),'Express doors do not reach same platform');express++;
  }
 }
 let terminals=0,allOccupied=0;
 for(const geo of [1,-1])for(const st of [stops[0],stops[68]]){
  const center=st.km*WORLD_PER_KM*geo,half=stationYardLength4(st.id),d=st.id===0?-geo:geo,roads=stationThroughRoads318(st,d),old=roads[0];
  S={...freshGameState4(),station:st.id,pos:st.km+(st.id===0?6.7:-6.7),loco:'ВЛ10',mode:'running',audio:false,time:780,
   reverse:1,speed:5,throttle:0,brake:40,auto:false,
   job:{from:geo>0?0:68,to:geo>0?68:0,dir:geo,count:4,cargo:0}};
  playerRoute11={stationId:-1,lane:null,assigned:false};
  const b={id:923,z:center-d*(half+190),dir:d,arriveStation:st.id,to:st.id,from:st.id===0?2:65,
   arriveLane:old,count:4,cargo:0,loco:'ВЛ10',speed:0,wait:0};
  const stock=lane=>({...b,id:927+roads.indexOf(lane),z:center+d*35,departStation:st.id,departLane:lane,arriveLane:lane,wait:100});
  traffic4.bots=[b,stock(old)];traffic4.interlocks={};traffic4.commuterThroats040={};
  const player=playerFront4();
  offerIncomingPassing204();
  need(b.arriveLane!==old&&roads.includes(b.arriveLane)&&playerFront4()===player&&playerRoute11.stationId<0,'Terminal AI-only bypass '+st.name+geo);terminals++;
  const full={...b,arriveLane:old,passingBerth318:null,passingRoute204:null};
  traffic4.bots=[full,...roads.map(stock)];
  offerIncomingPassing204();
  need(full.arriveLane===old,'Ghosted into opposite family or occupied berth '+st.name);allOccupied++;
 }
 if(!bypassed||aiOnly!==4||handed!==4||real!==4||express<6||terminals!==4||allOccupied!==4)throw Error('Insufficient coverage '+JSON.stringify({tested,bypassed,held,aiOnly,express,real,handed,terminals,allOccupied}));
 ({tested,bypassed,held,aiOnly,express,real,handed,terminals,allOccupied})
`,c,{timeout:170000});
console.log(JSON.stringify(result));

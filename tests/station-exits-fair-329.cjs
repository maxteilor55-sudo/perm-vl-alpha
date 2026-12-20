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
const results=[];
for(const dir of [1,-1])for(const st of stops.filter(st=>!st.op&&st.id!==(dir>0?68:0)))for(const manual of [true,false]){
 const sid=st.id,job={from:dir>0?0:68,to:dir>0?68:0,count:8,cargo:0,dir};
 Object.assign(S,{job,loco:'ВЛ10',mode:'running',speed:0,reverse:1,auto:!manual,throttle:0,brake:100,air:100,visualTime:0});
 Object.assign(playerRoute11,{stationId:-1,lane:null});
 const tc=throatCenter4(st,1),exit=stationExitSignalZ4(st,1),f=exit-12;
 S.pos=f/WORLD_PER_KM*dir;
 const make=(id,z,lane)=>({id,z,loco:'ВЛ10',dir:1,count:8,speed:14,wait:0,from:sid,to:job.to,arriveStation:job.to,departStation:sid,arriveLane:PLAYER_LANE4,departLane:lane});
 const main=sid===0?PERM2_PLAYER_MAIN4:PLAYER_LANE4,side=stationThroughRoads318(st,1)[1]??main;
 const lead=make(605,tc+14,main),fresh=make(606,tc-155,side);
 traffic4.bots=[lead,fresh];traffic4.interlocks={};traffic4.commuterThroats040={};traffic4.playerExitFair328=null;
 const click=(seconds)=>{S.visualTime=seconds;refreshInterlocks4()};
 click(0);
 if(nextSignal4().aspect!=='red')throw Error('seed must be red');
 const wait=manual?7:3;
 click(wait);
 let q=traffic4.playerExitFair328;
 if(q.phase!=='drain'||routeInterlockOwner4(sid,1)!==lead.id)throw Error('physically occupied lock was released');
 if(!playerExitFairGate328(st,1,fresh)||playerExitFairGate328(st,1,lead)||playerExitFairGate328(st,-1,fresh)||playerExitFairGate328(stops.find(p=>p.id!==sid&&!p.op),1,fresh))throw Error('priority leak');
 if(commuterDeparturePermit040(fresh,st))throw Error('new service stole throat');
 // A genuine occupied next block holds red even after points are clear.
 lead.z=Math.min(tc+230,sectionEnd156(stationSignalDescriptor031(st,1,'exit'))-2);click(wait+.4);
 if(q.phase!=='drain'||nextSignal4().aspect!=='red')throw Error('block incorrectly cleared');
 lead.z=sectionEnd156(stationSignalDescriptor031(st,1,'exit'))+1600;click(wait+.8);
 if(q.phase!=='window'||routeInterlockOwner4(sid,1)!=='player'||nextSignal4().aspect!=='green')throw Error('no safe green opportunity');
 const t=q.expires;click(t-.08);if(routeInterlockOwner4(sid,1)!=='player')throw Error('window not stable');
 // Put the front through the exit, but not yet over the points: retain.
 S.speed=5;S.pos=(exit+8)/WORLD_PER_KM*dir;click(t-.04);
 if(routeInterlockOwner4(sid,1)!=='player')throw Error('lost moving player prior to occupation');
 S.speed=0;S.auto=false;S.pos=f/WORLD_PER_KM*dir;click(q.expires+.15);
 if(q.phase!=='watch'||playerExitFairGate328(st,1,fresh))throw Error('unused window failed to release');
 if(S.brake!==100||S.throttle!==0)throw Error('scheduler changed driving controls');
 const held={manual,dir,st:st.name,wait,activeGreen:true,idleReleased:q.phase==='watch',afterExpiry:routeInterlockOwner4(sid,1)};
 S.pos=(st.km*WORLD_PER_KM*dir-stationYardLength4(st.id)-70)/WORLD_PER_KM*dir;traffic4.playerExitFair328=null;click(t+1);
 if(traffic4.playerExitFair328)throw Error('inbound grant '+st.name);
 S.pos=f/WORLD_PER_KM*dir;S.reverse=-1;click(t+2);
 if(traffic4.playerExitFair328)throw Error('reverse grant '+st.name);
 S.reverse=1;S.job={...job,to:sid};click(t+3);
 if(traffic4.playerExitFair328)throw Error('destination grant '+st.name);
 results.push(held);
}
results
`;
const rows=run(process.argv[2]||'index.html');console.log(JSON.stringify({scenarios:rows.length,stations:[...new Set(rows.map(r=>r.st))],bothDirs:[...new Set(rows.map(r=>r.dir))],allGreen:rows.every(r=>r.activeGreen&&r.idleReleased)}));

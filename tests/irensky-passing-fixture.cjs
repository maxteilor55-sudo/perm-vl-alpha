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
const st=stops.find(x=>x.name==='Иренский'),rows=[];
for(const dir of [1,-1]){
 S.job={from:dir>0?0:68,to:dir>0?68:0,count:8,cargo:passengerCargoId033,dir,passengerAll044:true};
 S.loco='ВЛ10';S.mode='running';S.pos=st.km-dir*3;
 traffic4.bots=[];traffic4.interlocks={};
 const center=st.km*WORLD_PER_KM*dir,half=stationYardLength4(st.id),main=PLAYER_LANE4;
 const next={id:123,z:center-half-140,dir:1,arriveStation:st.id,arriveLane:main,count:8,loco:'ВЛ10',speed:22,wait:0};
 traffic4.bots=[next];
 for(let n=1;n<100;n++){traffic4.seed=n;if(rnd(n+st.id*991+31)<.70)break}
 const current=choosePlayerRoute12(st);
 if(typeof passingRoadOccupied203!=='function') {
  rows.push({dir,selected:current.lane,aiReservation:next.arriveLane,observedBlocked:approachingBotOnLane12(st,main)||routeLaneOccupied11(st,main)});
  continue
 }
 const laneOptions=stationPlayerLanes12(st).map(lane=>[lane,passingBerth203(st,lane),passingRoadOccupied203(st,lane),new Set(playerDoorMatches150(st,localGoal044(st)*WORLD_PER_KM*dir,false,lane).map(d=>d.slot)).size]);
 const expected=laneOptions.filter(r=>r[0]!==main&&r[1]&&!r[2]);
 if(!expected.length)throw Error('fixture has no platform '+JSON.stringify(laneOptions));
 if(current.lane===main||!expected.some(l=>l[0]===current.lane))throw Error('did not dispatch off bot reserved lane');
 playerRoute11={stationId:st.id,lane:main,assigned:true};manageBlockedRoute14();if(playerRoute11.lane===main)throw Error('failed adaptive choice before throat');
 S.pos=localGoal044(st);const fixed=playerRoute11.lane;next.arriveLane=fixed;manageBlockedRoute14();if(playerRoute11.lane!==fixed)throw Error('retargeted pinned player');
 const x=playerFront4();
 const signal=mastAhead156(x,1,'player');
 traffic4.bots=[{...next,id:125,z:signal.z+60,wait:50,departStation:st.id,departLane:fixed,arriveLane:fixed}];
 if(signal.kind==='exit'&&signalReading156(signal,true).aspect==='green')throw Error('green over occupied route');
 rows.push({dir,half,lanes:laneOptions,selected:current.lane,pin:playerRoute11.lane,ai:next.z, protected:signalReading156(signal,true).aspect});
}
rows
`;
console.log(JSON.stringify(run(process.argv[2],0,0),null,2));

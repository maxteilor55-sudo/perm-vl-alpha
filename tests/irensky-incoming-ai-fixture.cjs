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
 S.loco='ВЛ10';S.mode='running';S.pos=localGoal044(st);S.passengerAlight=5;
 const center=st.km*WORLD_PER_KM*dir,half=stationYardLength4(st.id),main=PLAYER_LANE4;
 const next={id:123,z:center-half-190,dir:1,arriveStation:st.id,to:st.id,arriveLane:main,count:6,loco:'ВЛ10',speed:22,wait:0,cargo:passengerCargoId033};
 const near={...next,id:125,z:stationSignalDescriptor031(st,1,'entry').z+.8},already={...next,id:126},long={...next,id:127,count:32};
 playerRoute11={stationId:st.id,lane:main,assigned:true};traffic4.bots=[next];traffic4.interlocks={};
 const x=next.z,lane=laneAt4(next,x),tail=x-length4(next.count,next.loco),tailLane=laneAt4(next,tail);
 offerIncomingPassing204();
 if(next.arriveLane===main||next.z!==x||laneAt4(next,x)!==lane||laneAt4(next,tail)!==tailLane||playerRoute11.lane!==main)throw Error('reroute');
 const chosen=next.arriveLane;
 traffic4.bots=[near];offerIncomingPassing204();if(near.arriveLane!==main)throw Error('rethrow near turnout');
 traffic4.bots=[already];traffic4.interlocks[throatKey4(st.id,-1)]={owner:already.id};offerIncomingPassing204();if(already.arriveLane!==main)throw Error('rethrow locked');
 traffic4.bots=[long];traffic4.interlocks={};offerIncomingPassing204();if(long.arriveLane!==main)throw Error('32 cars insufficient');
 const blocked={...next,arriveLane:chosen,id:124,z:center,wait:60,current:1,departStation:st.id,departLane:chosen};
 const full={...next,arriveLane:main,id:128};traffic4.bots=[blocked,full];offerIncomingPassing204();if(full.arriveLane!==main)throw Error('reroute to occupied berth');
 rows.push({dir,chosen,unchangedPhysical:[x,tail,lane,tailLane],fixedPlayer:playerRoute11.lane,blocked:full.arriveLane});
}
rows
`;
console.log(JSON.stringify(run(process.argv[2],0,0),null,2));

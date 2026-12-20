const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
const fixture=`
const cargo=cargoTypes.findIndex(x=>x.type==='box'),t=DT/.1;
S={...freshGameState4(),station:0,pos:lerp(103.89638269534169,103.89789813221556,t),loco:'2ЭС6',speed:13.096702062119064,time:359.865,visualTime:1299.775,season:1,audio:false,music:false,paused:false,mode:'running',auto:true,reverse:1,careerStarted:true};
S.job={from:0,to:68,count:16,cargo,km:380.3,dir:1,route036:{stationId:24,lane:-10},yardSeed158:282229748};playerRoute11={stationId:24,lane:-10,trackNo:4,assigned:true};closeModal();menuReturn4=false;
const a={id:54,z:lerp(26214.07459927325,26216.37361345995,t),dir:1,count:6,loco:'ВЛ10',cargo:10,speed:22.9901,wait:0,done:false,emu:'ed4m',departStation:14,arriveStation:19,departLane:-10,arriveLane:-10,routeState:'line',previousStation036:11,previousLane036:-10};
const b={id:88,z:26145.081999999988+9.992*DT,dir:1,speed:9.992,wait:0,count:8,cargo:8,loco:'ВЛ23',from:24,to:28,done:false,lane:-5,departStation:24,arriveStation:28,departLane:-10,arriveLane:-5,routeStation:28,routeMode:'siding',routeLane:-5,routeState:'departing',serviceNo:'3860',forcedClear14:true,forcedClearStation14:24};
traffic4.bots=[a,b];const physicalAI=()=>trainPose037(a.z,a.dir,a.loco,a.count,a,true).some(p=>trainPose037(b.z,b.dir,b.loco,b.count,b,false).some(q=>bodyContacts037(p,q)));
const z=b.z;if(collisionBot14()||physicalAI())throw Error('fixture starts unsafe');enforceTrafficSeparation4();hardTrafficSeparation14();const hit=collisionBot14()?.id??null;
if(DT===.1&&typeof mayCorrectForcedDeparture320!=='function'){if(hit!==88||z-b.z<69)throw Error('historical impact absent')}else if(hit||physicalAI()||b.z!==z)throw Error('unsafe spacing correction');
JSON.stringify({DT,z,after:b.z,hit,physicalAI:physicalAI(),speed:b.speed});
`;
for(const dt of [.1,1/120]){const context={...c};context.window=context;context.globalThis=context;console.log(vm.runInNewContext(script+'\nconst DT='+dt+';\n'+fixture,context,{timeout:20000}));}

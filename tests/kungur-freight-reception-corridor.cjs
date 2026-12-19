const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
c.structuredClone=structuredClone;
c.fixture={"S":{"pos":102.93441668179383,"station":0,"money":5000,"completed":0,"logs":[],"speed":0,"throttle":0,"brake":100,"air":99.99999999999989,"loco":"2ТЭ10В","job":{"to":24,"cargo":3,"count":8,"km":103.1,"demand":1.15,"pay":23540,"from":0,"dir":1,"reception035":{"requested":true,"lane":-5,"entered":true,"legacy":false},"yardSeed158":282229748,"route036":{"stationId":24,"lane":-5}},"mode":"running","couple":3.5,"integrity":91.19612765766404,"energy":1647.6269502514435,"time":627.0199999997736,"dayNumber":2,"weatherMode":"auto","railSound":true,"ambientSound":true,"quality":"low","season":1,"seasonAuto":true,"seasonTimer":350.1333333334253,"reverse":1,"auto":true,"paused":false,"audio":false,"music":false,"weather":true,"simRate":4.2,"limit":40,"lastStop":23,"elapsed":1741.5249999995112,"visualTime":1745.033333332841,"condition":98.3530493330912,"reputation":50,"upgrades":{"motor":0,"brakes":0},"vl11":false,"jobDistance":102.93441668179383,"tractionPower":0,"tractionForce":0,"slip":false,"autoPhase":0,"lastArrivalDir":0,"locoFacing":1,"turnaround":0,"turnaroundFromDir":0,"turnaroundToDir":0,"careerStarted":true,"passengerAlight":0,"passengerStopId":-1},"route":{"stationId":24,"lane":-5,"trackNo":2,"reason":"Путь свободен, горловина занята — ожидайте у входного","assigned":true},"bot":{"id":94,"z":25543.206710714465,"dir":1,"speed":0,"wait":0,"count":6,"cargo":5,"loco":"ВЛ8","from":14,"to":19,"done":false,"delivered":false,"lane":-5,"departStation":14,"arriveStation":19,"departLane":-5,"arriveLane":-5,"routeStation":19,"routeMode":"main","routeLane":-5,"routeState":"departing","serviceNo":"3723","serviceType":"балластный","priority":"обычный","dwellTarget":143,"scheduleOffset":-4,"spawned129":533.7333333333854,"spawnGuardUntil1211":545.7333333333854,"spawnGuardUntil1212":593.7333333333854}};
const out=vm.runInNewContext(script+`
 function init(){
  S=structuredClone(fixture.S);
  traffic4={...traffic4,key:[S.job.from,S.job.to,S.completed].join(':'),seed:S.job.yardSeed158,bots:[structuredClone(fixture.bot)],
   seen:new Set(),interlocks:{},commuterThroats040:{},serial:200,stationSeed:0,stationMovements300:[],
   nextPortal037:Infinity,nextPassing204:Infinity,yardNext045:Infinity};
  playerRoute11=structuredClone(fixture.route);closeModal();
  return stops[S.job.to];
 }
 let st=init(),behind=traffic4.bots[0],ticket=S.job.reception035;
 if(freightTrackClear035(st,ticket.lane)||nextSignal4().aspect!=='green'||behind.z>=playerRange4()[0]-12)throw Error('not the captured scenario');
 const authorized=freightAutoRoute043(st,true),fullYard=freightAutoRoute043(st);
 freightAutopilot043();
 const first=[S.throttle,S.brake];let ticks=0,settled=false;
 if(authorized)for(;ticks<1900;ticks++){
  if(freightReceptionReady035()){settled=true;break}
  update(.10);
  if(S.mode==='crashed')throw Error('unexpected contact');
 }
 const final={pos:S.pos,speed:S.speed,settled,ticks};
 st=init();traffic4.bots[0].z=st.km*WORLD_PER_KM-1;
 const blocked=!freightAutoRoute043(st,true);
 freightAutopilot043();
 const holds=S.throttle===0&&S.brake===100;
 st=init();S.reverse=-1;const reverseStillBlocks=!freightAutoRoute043(st,true);
 st=init();S.job.reception035.entered=false;const unenteredBlocks=!freightAutoRoute043(st,true);
 ({authorized,fullYard,first,final,blocked,holds,reverseStillBlocks,unenteredBlocks});
`,c);
console.log(out);
assert(!out.fullYard&&out.blocked&&out.holds&&out.reverseStillBlocks&&out.unenteredBlocks);
if(process.env.PERM_RECEPTION_BASELINE)assert(!out.authorized&&out.first[1]===100&&!out.final.settled);
else assert(out.authorized&&out.first[0]>0&&out.first[1]===0&&out.final.settled);

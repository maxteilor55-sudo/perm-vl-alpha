const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const mode=process.env.PERM_MODE||'freight',terminals=process.env.PERM_TERMINALS==='1',expectGuard=process.env.PERM_OLD!=='1';
assert(['freight','express'].includes(mode));
const answer=JSON.parse(vm.runInNewContext(script+'\nconst mode='+JSON.stringify(mode)+', terminals='+terminals+';\n'+`
const open=stops.filter(s=>!s.op);
function run(st,i,dir,auto,occupied){
 const from=dir>0?open[0]:open.at(-1),to=dir>0?open.at(-1):open[0];
 S={...freshGameState4(),station:from.id,mode:'running',paused:false,workStarted:true,careerStarted:true,loco:'2ЭС10',job:{from:from.id,to:to.id,count:mode==='express'?16:32,dir,cargo:mode==='express'?passengerCargoId033:2,km:380.3,demand:1,pay:3500,yardSeed158:282229748,reception035:{requested:false,lane:null,entered:false,legacy:false}},visualTime:200,auto,speed:26,brake:0,air:0,reverse:1,throttle:0,audio:false,music:false};
 const mast=stationExitSignalZ4(st,1),start=mast-4.25;
 S.pos=start/(WORLD_PER_KM*dir);
 if(mode==='express')S.job.passengerStops=passengerPlan038(S.job).filter(p=>(stops[p.id].km-S.pos)*dir<=0).map(p=>p.id);
 const lane=PLAYER_LANE4;
 playerRoute11={stationId:st.id,lane,trackNo:routeTrackNumber11(st,lane),assigned:true,reason:'fixture'};
 S.job.route036={stationId:st.id,lane};
 const next=open[i+dir];
 const template={id:1000,dir:1,z:mast+145,loco:'ВЛ10',count:4,cargo:2,wait:48000,speed:0,done:false,from:st.id,to:next.id,departStation:st.id,arriveStation:next.id,departLane:lane,arriveLane:lane,lane,routeLane:lane,routeMode:'main',routeState:'parked',committedPath036:true};
 traffic4={...traffic4,key:from.id+":"+to.id+":0",bots:occupied?[template]:[],serial:1001,stationSeed:0,seen:new Set(stops.map(s=>'ops12:'+s.id)),yardSeen045:new Set(stops.map(s=>s.id)),yardRetry076:new Map(),interlocks:{},commuterThroats040:{},nextPortal037:Infinity,nextPassing204:Infinity,seed:808};
 closeModal();menuReturn4=false;refreshInterlocks4();
 const initial=stationSignalReading041(stationSignalDescriptor031(st,1,'exit'),true).aspect;
 let furthest=playerFront4();
 for(let k=0;k<115&&S.mode==='running';k++){update(1/120);furthest=Math.max(furthest,playerFront4())}
 return {st:st.id,dir,auto,occupied,initial,offset:+(furthest-mast).toFixed(4),mode:S.mode,brake:S.brake};
}
const rows=[];
for(let i=terminals?0:1;i<open.length-(terminals?0:1);i++)for(const dir of [1,-1].filter(d=>open[i+d]))for(const [a,b] of [[true,true],[false,true],[true,false]])rows.push(run(open[i],i,dir,a,b));
JSON.stringify(rows)
`,c));
const fail=answer.filter(r=>r.mode!=='running'||r.initial!==(r.occupied?'red':'green')||(r.auto&&r.occupied&&expectGuard?(r.offset> -3.99||r.brake!==100):r.offset<=0));
console.log(JSON.stringify({mode,terminals,expectGuard,scenarios:answer.length,pass:answer.length-fail.length,fail,rows:answer}));
assert.equal(fail.length,0);

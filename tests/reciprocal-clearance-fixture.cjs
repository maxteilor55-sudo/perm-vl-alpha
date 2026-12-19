const fs=require('fs'),vm=require('vm'),{performance}=require('perf_hooks'),assert=require('node:assert/strict');
function run(file,rows) {
 let s=fs.readFileSync(file,'utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
 const els=new Map();let el;const none=()=>{};
 el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||none}});
 const c={Option:function(){},URLSearchParams,location:{search:''},performance,document:{body:el,documentElement:el,getElementById:(id)=>{if(!els.has(id))els.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return els.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:none,createElement:()=>el},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:none},innerWidth:390,innerHeight:844,matchMedia:()=>el,addEventListener:none,clearTimeout:none,setTimeout:none,requestAnimationFrame:none,fetch:()=>new Promise(()=>{})};
 c.window=c;c.globalThis=c;
 return vm.runInNewContext(s+'\nconst captured='+JSON.stringify(rows)+';\n'+fixture,c);
}
const fixture=`
const st=stops[36],dir=-1,side=1,far=0;
function reset(){
 S.job={from:68,to:0,count:32,dir,cargo:cargoTypes.findIndex(x=>x.type==='tank')};
 S.loco='2ЭС10';S.mode='running';S.pos=163.20513127630116;S.reverse=1;
 S.auto=true;S.throttle=0;S.speed=0;S.air=92;S.brake=92;S.visualTime=3570;
 const a=throatCenter4(st,side),z=throatCenter4(st,-side);
 const bots=captured.map(b=>({...b}));
 traffic4={bots,interlocks:{'36:1':{owner:414,tc:a,stationId:36,side:1},'36:-1':{owner:268,tc:z,stationId:36,side:-1}},commuterThroats040:{}};
 playerRoute11={stationId:36,lane:-5,trackNo:2,assigned:true,reason:''};
 const mover=bots.find(b=>b.id===268),held=bots.find(b=>b.id===414);
 return {mover,held,near:z,far:a,entry:nearestThroatForBot4(mover)};
}
const options=[
 ['front stationary but other moving',({held})=>held.speed=.4],
 ['mover not stationary',({mover})=>mover.speed=.35],
 ['commuter clock not reached',({held})=>held.readyVisual040=S.visualTime+10],
 ['commuter already authorized',({held})=>held.departureArmed040=true],
 ['not reciprocal',()=>traffic4.interlocks['36:-1'].owner=232],
 ['only unoccupied reservation',({held})=>held.z-=122],
 ['unsafe common road',({held})=>held.departLane=-10],
 ['another commuter reservation',()=>traffic4.commuterThroats040['36:1']={id:283}],
 ['player projected on same road',({mover})=>{S.pos=(mover.z+1)/(WORLD_PER_KM*dir);playerRoute11.lane=-10}],
 ['third uses short swept berth',({mover})=>traffic4.bots.push({...mover,id:901,z:mover.z+3})],
 ['third uses opposing sweep',({held})=>traffic4.bots.push({...held,id:902,z:held.z-100})],
 ['tail cannot clear before protected exit',({mover})=>mover.count+=1],
 ['mover could approach the occupied throat',({mover})=>mover.z+=21]
];
const blocked=[];
for(const [name,mutate] of options){
 const q=reset();mutate(q);
 const t=nearestThroatForBot4(q.mover),owner=routeInterlockOwner4(t.st.id,t.side);
 if(reciprocalClearanceDistance301(q.mover,t,owner,null)>0)throw Error('unsafe permission: '+name);
 blocked.push(name);
}
let q=reset(),m=q.mover,old=m.z;
const initial=nextSignal4();
if(initial.aspect!=='red'||initial.holder!=='6642')throw Error('missing genuine original stop');
const allowance=reciprocalClearanceDistance301(m,q.entry,q.held.id,null);
if(!(allowance>2&&allowance<3))throw Error('expected tiny in-berth clearance '+JSON.stringify({allowance,entry:q.entry}));
let max=0,steps=0,stopped=true,clear=false;
for(let i=0;i<2000;i++){
 const dt=1/120,d=botInterlockLimit4(m,8.2);
 m.speed+=clamp(d-m.speed,-.78*dt,.62*dt);
 m.speed=reciprocalClearanceStep301(m,m.speed,dt);
 m.z+=m.speed*dt;m.dir=1;steps++;
 max=Math.max(max,m.speed);
 if(m.z>q.far-70+1e-8||routeInterlockOwner4(36,1)!==q.held.id)throw Error('locomotive entered occupied points or ownership changed');
 if(nextSignal4().aspect!=='red')stopped=false;
 clear=botRange4(m)[0]>=q.near+62-1e-8;
 if(clear)break;
}
if(!clear||!stopped||!(m.z-old>2&&m.z-old<3)||max>1.6)throw Error('failed exact narrow crawl');
refreshInterlocks4();
const normalOwner=routeInterlockOwner4(36,-1);
if(normalOwner!==271)throw Error('The released throat should go to approaching train 271');
if(commuterDeparturePermit040(q.held,st))throw Error('Commuter bypassed a new valid throat owner');
// Remove the unrelated approach in the fixture, standing in for its actual
// clearance as exercised by the full-route regression. The road is now free.
traffic4.bots=traffic4.bots.filter(b=>b.id!==normalOwner);
refreshInterlocks4();
const outbound=commuterDeparturePermit040(q.held,st);
if(!outbound)throw Error('waiting commuter cannot leave after both clearances: '+JSON.stringify(traffic4.interlocks));
q=reset();m=q.mover;
botInterlockLimit4(m,8.2);m.speed=.5;
traffic4.bots.push({...m,id:901,z:m.z+3});
botInterlockLimit4(m,8.2);
if(reciprocalClearanceStep301(m,.4,1/120)!==0)throw Error('a newly occupied route did not immediately cancel the crawl');
({station:st.name,allowance,steps,blocked,protectedPlayerSignal:initial.reason,opposingDepartureAuthorizedAfterPhysicalClearance:outbound})
`;
const data=run(process.argv[2]||'index.html',JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'reciprocal-clearance-fixture-data.json'))));
assert.equal(data.station,'Лёк');
assert.equal(data.blocked.length,13);
console.log('PASS',JSON.stringify(data));

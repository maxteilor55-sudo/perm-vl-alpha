const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
c.structuredClone=structuredClone;c.baseline=process.argv.includes('--baseline');
const q=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'night-heavy-r65-stall-fixture.json')));
const out=JSON.parse(vm.runInNewContext(script+'\nconst q='+JSON.stringify(q)+';\n'+`
function setup(){
 S=structuredClone(q.S);traffic4={...traffic4,...structuredClone(q.traffic)};playerRoute11={...q.route};
 traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=traffic4.nextPassing204=Infinity;
 traffic4.yardSeen045=new Set(stops.map(st=>st.id));traffic4.yardRetry076=new Map();
 closeModal();menuReturn4=false;refreshInterlocks4();
 return [traffic4.bots.find(b=>b.id===88),traffic4.bots.find(b=>b.id===194)];
}
const has=typeof independentArrivalRoad314==='function';
if(!baseline){
 const probes=[
  ['player reservation',(b,o,t)=>'player'],
  ['moving opposite owner',(b,o,t)=>{o.speed=.25;return o.id}],
  ['opposite owner not on points',(b,o,t)=>{o.z-=400;return o.id}],
  ['same direction owner',(b,o,t)=>{o.dir=b.dir;return o.id}],
  ['commuter is still dwelling',(b,o,t)=>{o.readyVisual040=S.visualTime+10;return o.id}],
  ['commuter already authorized',(b,o,t)=>{o.departureArmed040=true;return o.id}],
  ['starter does not hold opposite throat',(b,o,t)=>{delete traffic4.interlocks[throatKey4(t.st.id,-b.dir)];return o.id}],
  ['wrong departure side',(b,o,t)=>{t.side=-b.dir; b.arriveStation=52;return o.id}],
  ['wrong station destination',(b,o,t)=>{b.departStation=56;return o.id}],
  ['not physically independent',(b,o,t)=>{o.departLane=-5;return o.id}],
  ['third train in swept path',(b,o,t)=>{const third={...b,id:910,z:b.z+112};traffic4.bots.push(third);return o.id}],
  ['player in swept path',(b,o,t)=>{S.pos=(b.z+30)/(WORLD_PER_KM*S.job.dir);playerRoute11.stationId=53;playerRoute11.lane=-10;return o.id}]
 ];
 for(const [name,mutate] of probes){
  const [b,o]=setup(),t=nearestThroatForBot4(b),owner=mutate(b,o,t);
  if(independentArrivalRoad314(b,t,owner))throw Error('wrongly cleared '+name);
 }
 const [b,o]=setup(),t=nearestThroatForBot4(b),locks=JSON.stringify(traffic4.interlocks);
 if(routeInterlockOwner4(t.st.id,t.side)!==o.id||!independentArrivalRoad314(b,t,o.id)||botInterlockLimit4(b,20)!==5.5||
    JSON.stringify(traffic4.interlocks)!==locks)throw Error('station authority changed or independent road not found');
 const original=botLineSignalLimit127;botLineSignalLimit127=()=>0;
 if(botInterlockLimit4(b,20)!==0)throw Error('overrode red line signal');
 botLineSignalLimit127=original;
}
const [train,other]=setup(),before=nextSignal4(),start=S.pos,startBot=train.z;
let cleared=null,crossed=null,contact=null;
for(let i=0;i<14400;i++){
 const previous=playerFront4();
 const aspect=previous>=before.z-2&&previous<before.z?nextSignal4().aspect:null;
 update(1/120);
 if(S.mode==='crashed'){contact=i;break}
 if(!cleared&&nextSignal4().aspect!=='red')cleared=i+1;
 if(previous<before.z&&playerFront4()>=before.z){
  if(aspect==='red')throw Error('player crossed on red');
  crossed=i+1;break;
 }
}
JSON.stringify({has,before,after:nextSignal4(),start,pos:S.pos,startBot,bot:train.z,other:other.z,cleared,crossed,contact});
`,c,{timeout:110000}));
assert.equal(out.before.aspect,'red');
if(process.argv.includes('--baseline')){
 assert.equal(out.crossed,null);assert.equal(out.pos,out.start);
}else{
 assert.ok(out.has&&out.cleared&&out.crossed&&out.bot>out.startBot+50);assert.equal(out.contact,null);
}
console.log(JSON.stringify(out));

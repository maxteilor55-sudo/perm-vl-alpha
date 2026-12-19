const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const q=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'night-ergach-native-stall-fixture.json')));
const answer=JSON.parse(vm.runInNewContext(script+'\nconst q='+JSON.stringify(q.snapshot)+';\n'+`
function setup(){
 S=structuredClone(q.S);traffic4={...traffic4,...structuredClone(q.traffic)};playerRoute11={...q.route};
 traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=traffic4.nextPassing204=Infinity;
 traffic4.yardSeen045=new Set(stops.map(st=>st.id));traffic4.yardRetry076=new Map();
 closeModal();menuReturn4=false;
 return traffic4.bots.find(b=>b.serviceNo==='6112');
}
const passed=typeof retirePassedCommuterDwell309==='function';
const results=[];
if(passed){
 const cases=[
  ['normal dwell',(b,st)=>{b.z=st.km*WORLD_PER_KM*S.job.dir}],
  ['head within points',(b,st)=>{b.z=throatCenter4(st,b.dir)+30*b.dir}],
  ['some cars remain in points',(b,st)=>{b.z=throatCenter4(st,b.dir)+90*b.dir}],
  ['tail exactly at 75 m boundary',(b,st)=>{b.z=throatCenter4(st,b.dir)+b.dir*(length4(b.count,b.loco)+75)}],
  ['not due',b=>{b.readyVisual040=S.visualTime+10}],
  ['belongs to different departure station',b=>{b.departStation=14}],
  ['stale slot not at advertised station',b=>{b.serviceSlot040.id=14}],
  ['invalid next stop',b=>{b.to=9}],
  ['beyond next stop',b=>{b.z=stops[b.to].km*WORLD_PER_KM*S.job.dir+2*b.dir}],
  ['terminal',b=>{b.terminal040=true}],
  ['already armed',b=>{b.departureArmed040=true}],
  ['vanished train',b=>{b.done=true}]
 ];
 for(const [name,mutate] of cases){
  const b=setup(),st=stops[b.serviceStop040];
  mutate(b,st);
  const old=JSON.stringify([b,traffic4.interlocks,traffic4.commuterThroats040]);
  if(retirePassedCommuterDwell309(b,st,S.visualTime)||old!==JSON.stringify([b,traffic4.interlocks,traffic4.commuterThroats040]))throw Error('wrongly changed '+name);
  results.push(name)
 }
 function pureGuard(mirror,own){
  const b=setup(),st=stops[b.serviceStop040];if(mirror){S.job.dir*=-1;b.dir*=-1;b.z*=-1;}
  const oldZ=b.z,oldSpeed=b.speed,key=throatKey4(st.id,b.dir),slots=traffic4.commuterThroats040;
  slots[key]={id:own?b.id:777,stationId:st.id,side:b.dir,tc:throatCenter4(st,b.dir)};
  traffic4.interlocks[key]={...slots[key],owner:777};
  const locks=JSON.stringify(traffic4.interlocks),events=JSON.stringify(traffic4.commuterEvents040);
  if(!retirePassedCommuterDwell309(b,st,S.visualTime)||b.z!==oldZ||b.speed!==oldSpeed||b.serviceStop040!=null||b.serviceSlot040!=null||
     b.routeState!=='line'||JSON.stringify(traffic4.interlocks)!==locks||JSON.stringify(traffic4.commuterEvents040)!==events)throw Error('unsafe reconciliation '+[mirror,own]);
  if(own&&slots[key]||!own&&slots[key]?.id!==777)throw Error('mutated another train slot '+[mirror,own]);
 }
 pureGuard(false,true);pureGuard(true,true);pureGuard(false,false);pureGuard(true,false);
}
const b=setup(),oldPos=S.pos,oldZ=b.z,before=nextSignal4();
let maxTravel=0,passedExit=false,readAtPass=null,trainMove=0,steps=0;
for(let i=0;i<21600;i++){
 const under=stationSignalReading041(stationSignalDescriptor031(stops[19],1,'exit'),true);
 update(1/120);steps++;
 if(S.mode==='crashed')throw Error('physical collision');
 maxTravel=Math.max(maxTravel,(S.pos-oldPos)*S.job.dir*WORLD_PER_KM);
 trainMove=Math.max(trainMove,(b.z-oldZ)*b.dir);
 if(!passedExit&&playerFront4()>=before.z){passedExit=true;readAtPass=under.aspect}
 if(passedExit&&maxTravel>=170)break;
}
const outcome={patched:passed,before:before.aspect,initialHolder:before.holder,serviceStop:b.serviceStop040,trainMove,maxTravel,passedExit,readAtPass,steps,negatives:results.length};
JSON.stringify(outcome)
`,{...c,structuredClone}));
console.log(JSON.stringify(answer));
assert.equal(answer.before,'red');assert.equal(answer.initialHolder,'6751');
if(answer.patched){
 assert.equal(answer.negatives,12);assert(answer.trainMove>100&&answer.maxTravel>100&&answer.passedExit);
 assert(['yellow','green'].includes(answer.readAtPass));
}else assert(answer.trainMove<.01&&answer.maxTravel<.01&&!answer.passedExit);

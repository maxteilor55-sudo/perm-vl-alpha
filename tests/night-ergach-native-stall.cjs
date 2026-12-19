const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const q=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'night-ergach-native-stall-fixture.json')));
const answer=JSON.parse(vm.runInNewContext(script+'\nconst q='+JSON.stringify(q.snapshot)+';\n'+`
S=structuredClone(q.S);traffic4={...traffic4,...structuredClone(q.traffic)};playerRoute11={...q.route};
traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=traffic4.nextPassing204=Infinity;
traffic4.yardSeen045=new Set(stops.map(st=>st.id));traffic4.yardRetry076=new Map();
closeModal();menuReturn4=false;
const sig=nextSignal4(),owner=routeInterlockOwner4(sig.stationId,sig.side),b=traffic4.bots.find(b=>b.id===owner);
const st=stops[sig.stationId],tc=throatCenter4(st,sig.side),zone=[tc-62,tc+62],range=botRange4(b),prior=playerRange4();
const roadConflict=throatConflict156(sig,z=>laneAt4(b,z),Math.max(zone[0],range[0]),Math.min(zone[1],range[1]));
const occupied=overlaps4(range,zone),playerInZone=overlaps4(prior,zone),front=playerFront4();
function describe(b){
 const t=nearestThroatForBot4(b),lead=traffic4.bots.filter(o=>o!==b&&!o.done&&o.dir===b.dir&&safeGapAhead4(b,o)>=0).sort((a,o)=>safeGapAhead4(b,a)-safeGapAhead4(b,o))[0],
  lineZ=lineSignalAhead127(b.z,b.dir),route=b.dir>0?'main':'opposing';
 const ss=signalReading156({z:lineZ,direction:b.dir,route,kind:'block',lateral:signalPathLane031(route,lineZ)},false,b);
 return {id:b.id,no:b.serviceNo,head:b.z,tail:botRange4(b)[b.dir>0?0:1],headFromB:b.z-front,speed:b.speed,dir:b.dir,count:b.count,
   headLane:laneAt4(b,b.z),tailLane:laneAt4(b,botRange4(b)[b.dir>0?0:1]),t:t&&[t.st.name,t.side,t.tc,t.ahead],owner:t&&routeInterlockOwner4(t.st.id,t.side),
   nextBlock:[lineZ,ss.aspect,ss.reason],limits:[botLineSignalLimit127(b,20),botInterlockLimit4(b,20),aiFullTrainLimit205(b,20)],
   lead:lead&&[lead.serviceNo,safeGapAhead4(b,lead)]};
}
const queue=traffic4.bots.filter(v=>Math.abs(v.z-front)<1800).map(describe);
const terminalQueue=traffic4.bots.find(b=>b.serviceNo==='6112'),
 queueThroat=throatCenter4(stops[terminalQueue.serviceStop040],terminalQueue.dir),
 queueDetails={...describe(terminalQueue),stopStation:terminalQueue.serviceStop040,armed:terminalQueue.departureArmed040,routeState:terminalQueue.routeState,
    travelBeyondDepartureThroat:(terminalQueue.z-queueThroat)*terminalQueue.dir,
    tailBeyondDepartureThroat:(botRange4(terminalQueue)[0]-queueThroat)*terminalQueue.dir,
    permit:commuterDeparturePermit040(terminalQueue,stops[terminalQueue.serviceStop040]),
    permitOwner:routeInterlockOwner4(terminalQueue.serviceStop040,terminalQueue.dir),
    pathClear:commuterPathClear040(terminalQueue,terminalQueue.z+terminalQueue.dir*3,queueThroat+terminalQueue.dir*130)};
const contact=collisionBot14()?.id??null;
JSON.stringify({name:st.name,front,sig,owner,holder:b.serviceNo,zone,range,prior,occupied,playerInZone,roadConflict,contact,queue,queueDetails})
`,{...c,structuredClone}));
console.log(JSON.stringify(answer));
assert.equal(answer.name,'Ергач');
assert.equal(answer.sig.aspect,'red');assert.equal(answer.sig.reasonKind,'points');
assert.equal(answer.owner,474);assert.equal(answer.holder,'6751');
assert(answer.roadConflict&&answer.occupied&&!answer.playerInZone&&answer.contact===null);
assert(answer.queueDetails.tailBeyondDepartureThroat>900&&answer.queueDetails.armed===false&&!answer.queueDetails.permit&&!answer.queueDetails.pathClear&&answer.queueDetails.nextBlock[1]==='green');

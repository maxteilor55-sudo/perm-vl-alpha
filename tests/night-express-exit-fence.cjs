const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const q=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'night-mulyanka-merge-fixture.json')));
const answer=JSON.parse(vm.runInNewContext(script+'\nconst q='+JSON.stringify(q)+';\n'+`
function run(auto,occupied,geo){
 S=structuredClone(q.S);traffic4={...traffic4,...structuredClone(q.traffic)};playerRoute11={...q.route};
 traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=traffic4.nextPassing204=Infinity;
 traffic4.yardSeen045=new Set(stops.map(st=>st.id));traffic4.yardRetry076=new Map();
 traffic4.bots=traffic4.bots.filter(b=>occupied&&b.serviceNo==='4237');
 S.job={...S.job,count:16,cargo:passengerCargoId033,passengerAll044:false,passengerStops:[]};
 if(geo>0){
  const shift=2*stops[9].km*WORLD_PER_KM;
  S.job={...S.job,from:0,to:68,dir:1};
  for(const b of traffic4.bots)b.z+=shift;
 }

 const st=stops[9],mast=stationExitSignalZ4(st,1),start=mast-4.25;
 S.pos=start/(WORLD_PER_KM*S.job.dir);S.paused=false; S.auto=auto;S.speed=26;S.brake=S.air=0;S.throttle=0; S.audio=false; S.music=false;
 closeModal();menuReturn4=false;refreshInterlocks4();
 const initial=stationSignalReading041(stationSignalDescriptor031(st,1,'exit'),true).aspect;
 let max=playerFront4(),firstCross=null;
 for(let i=0;i<115;i++){
  const pre=playerFront4(),lights=stationSignalReading041(stationSignalDescriptor031(st,1,'exit'),true).aspect;
  update(1/120);max=Math.max(max,playerFront4());if(pre<mast&&playerFront4()>=mast)firstCross=lights;
  if(S.mode==='crashed')break;
 }
 const afterRed={aspect:stationSignalReading041(stationSignalDescriptor031(st,1,'exit'),true).aspect,
  throttle:S.throttle,brake:S.brake,mode:S.mode},release={crossed:false,aspect:null};
 if(auto&&occupied&&max<mast)for(let i=0;i<7200;i++){
  const sig=stationSignalReading041(stationSignalDescriptor031(st,1,'exit'),true);
  update(1/120);
  if(S.mode==='crashed')throw Error('contact while the leading train cleared');
  if(playerFront4()>=mast){release.crossed=true;release.aspect=sig.aspect;break}
 }
 return {geo,auto,occupied,initial,mast,offset:max-mast,mode:S.mode,afterRed,release,firstCross};
}
JSON.stringify([-1,1].flatMap(geo=>[run(true,true,geo),run(false,true,geo),run(true,false,geo)])) 
`,{...c,structuredClone}));
console.log(JSON.stringify(answer));
assert(answer.every(x=>x.mode==='running'));
for(const outcome of [answer.slice(0,3),answer.slice(3)]){
const answer=outcome;
if(answer[0].geo===1){
 assert.equal(answer[0].initial,'red');assert.ok(['yellow','green'].includes(answer[0].firstCross));
 assert.equal(answer[2].initial,'green');assert.equal(answer[2].firstCross,'green');continue;
}
assert.equal(answer[0].initial,'red');
assert.equal(answer[1].initial,'red');
assert.equal(answer[2].initial,'green');
assert(answer[1].offset>0);assert(answer[2].offset>0);
if(process.env.PERM_EXIT_FENCE_BASELINE)assert(answer[0].offset>0);
else{
 assert(answer[0].offset< -3.99);
 assert.deepEqual(answer[0].afterRed,{aspect:'red',throttle:0,brake:100,mode:'running'});
 assert(answer[0].release.crossed&&['yellow','green'].includes(answer[0].release.aspect));
}
}

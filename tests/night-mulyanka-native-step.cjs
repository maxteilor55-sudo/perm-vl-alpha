const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const q=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'night-mulyanka-merge-fixture.json')));
const answer=JSON.parse(vm.runInNewContext(script+'\nconst q='+JSON.stringify(q)+';\n'+`
function run(back){
 S=structuredClone(q.S);traffic4={...traffic4,...structuredClone(q.traffic)};playerRoute11={...q.route};
 traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;traffic4.nextPassing204=Infinity;
 traffic4.yardSeen045=new Set(stops.map(st=>st.id));traffic4.yardRetry076=new Map();
 const a=traffic4.bots.find(b=>b.serviceNo==='4237'),start=a.z;
 S.pos+=back/WORLD_PER_KM;S.paused=false; S.auto=false; S.brake=S.air=100; S.throttle=0; S.audio=false; S.music=false;
 const initial=S.pos;closeModal();menuReturn4=false;
 let moved=0;for(let i=0;i<2400;i++){
  update(1/120);moved=Math.max(moved,a.z-start);
  if(S.mode==='crashed')break;
 }
 return {back,moved,posDelta:S.pos-initial,mode:S.mode,aspect:nextSignal4().aspect};
}
JSON.stringify([run(0),run(1)])
`,{...c,structuredClone}));
console.log(JSON.stringify(answer));
assert(answer[0].moved<.01);assert(answer[1].moved>100);
assert(answer.every(x=>x.posDelta===0&&x.mode==='running'));

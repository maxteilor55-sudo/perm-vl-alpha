const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
c.structuredClone=structuredClone;

const q=JSON.parse(fs.readFileSync(__dirname+'/night-st47-stall-fixture.json'));
const out=vm.runInNewContext(script+'\nconst q='+JSON.stringify(q)+';\n'+`
S=structuredClone(q.S);traffic4={...traffic4,...structuredClone(q.traffic)};playerRoute11={...q.route};
traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=traffic4.nextPassing204=Infinity;
traffic4.yardSeen045=new Set(stops.map(st=>st.id));traffic4.yardRetry076=new Map();closeModal();menuReturn4=false;refreshInterlocks4();
const initial=nextSignal4(),p0=playerFront4(), z0=traffic4.bots.map(b=>[b.id,b.z]),locks=JSON.stringify(traffic4.interlocks);
const blocked=[];
const a=traffic4.bots.find(b=>b.id===128),b=traffic4.bots.find(b=>b.id===169);
for (const [name,mut] of [
 ['station',()=>{b.departStation=45}],
 ['opposite-family',()=>{b.departLane=-5}],
 ['real-swept-conflict',()=>{traffic4.bots.push({...a,id:90001,z:a.z+100,count:4})}],
 ['route-state',()=>{b.routeState='loading'}],
 ['moving-owner',()=>{b.speed=.25}],
 ['real-line-red',()=>{botLineSignalLimit127=()=>0}]
]){
 const savedA={...a},savedB={...b},orig=botLineSignalLimit127;
 mut();const limit=botInterlockLimit4(a,20);
 Object.assign(a,savedA);Object.assign(b,savedB);traffic4.bots=traffic4.bots.filter(v=>v.id!==90001);botLineSignalLimit127=orig;
 if(limit!==0)throw Error(name+' yielded '+limit);blocked.push(name);
}
let changed=null,crossed=null,contact=null;
for(let i=0;i<28800;i++){
 const before=playerFront4(),asp=nextSignal4().aspect;
 update(1/120);
 if(S.mode==='crashed'){contact=i;break}
 if(!changed&&nextSignal4().aspect!=='red')changed=i+1;
 if(before<initial.z&&playerFront4()>=initial.z){if(asp==='red')throw Error('player crossed on red');crossed=i+1;break}
}
JSON.stringify({initial,after:nextSignal4(),p0,pos:playerFront4(),changed,crossed,contact,bots:z0.map(([id,z])=>[id,(traffic4.bots.find(b=>b.id===id)?.z||z)-z]),blocked,locks,afterLocks:traffic4.interlocks});
`,c,{timeout:110000});const r=JSON.parse(out);
assert.equal(r.initial.aspect,'red');assert.equal(r.contact,null);
if(process.argv.includes('--baseline'))assert.equal(r.crossed,null);else assert.ok(r.crossed&&r.changed);
console.log(out);

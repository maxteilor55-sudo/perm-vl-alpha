const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};

const context={...c};context.window=context;context.globalThis=context;
console.log(vm.runInNewContext(script+'\n'+`
let seen=new Set(),groups=new Set(),zones=new Set(),haltes=new Map(),big=new Map(),props=0,n=0,maxLow=0,maxDensity=0;
for(const geo of [1,-1])for(const q of ['low','auto','high']){
 S.quality=q;S.job={dir:geo};S.season=geo===1?3:1;
 const cross=crossings11.map(k=>k*WORLD_PER_KM*geo);
 for(let center=0;center<=stops.at(-1).km*WORLD_PER_KM;center+=180){
  const cell=center*geo,p=tracksideProps322(cell,geo,1050,1450);
  n++;props+=p.length;if(q==='low')maxLow=Math.max(maxLow,p.length);maxDensity=Math.max(maxDensity,p.length);
  for(const a of p){
   const st=stops[a.station],regs=clearanceRanges034(a.z,geo,4.2,st||null);
   if(regs.some(([p,q])=>a.x+5.25>p&&a.x-5.25<q))throw Error('item on rail '+a.station);
   if(nearCrossingRoad122(cross,a.x,a.z,9))throw Error('item on approach '+a.station);
   if(!Number.isFinite(a.ground))throw Error('invalid ground');
   groups.add(a.kind);seen.add(a.key);zones.add(routeZone4(Math.abs(a.z)/WORLD_PER_KM));
   if(st?.op)haltes.set(st.id,(haltes.get(st.id)||new Set()).add(a.key));
   if(st&&(st.id===0||st.id===68))big.set(st.id,(big.get(st.id)||new Set()).add(a.key))
  }
 }
}
if(maxLow>11||maxDensity>25||[...haltes.values()].some(s=>s.size>1)||big.size!==2||zones.size!==6||groups.size<7||seen.size<85)throw Error('not enough variety or station budget lost');
const one=new Mesh3D(12);drawTracksideProps322(one,180,-1,1050,1450);
if(one.count<100||![...one.data.slice(0,one.count)].every(Number.isFinite))throw Error('empty/non-finite mesh');
JSON.stringify({windows:n,props,unique:seen.size,kinds:[...groups],zones:[...zones],terminals:[...big].map(([id,q])=>[id,q.size]),maxLow,maxDensity,localVertices:one.count/9});
`,context,{timeout:85000}));

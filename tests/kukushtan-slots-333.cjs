const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
c.structuredClone=structuredClone;

const q=JSON.parse(fs.readFileSync(__dirname+'/kukushtan-slots-333-fixture.json'));
const out=vm.runInNewContext(script+'\nconst q='+JSON.stringify(q)+';\n'+`
const seed=q, key='14:1', o=bot=>traffic4.bots.find(b=>b.id===bot), accepted=247,rejected=69;
function reset(){
 S=structuredClone(seed.S);traffic4={...traffic4,...structuredClone(seed.traffic)};playerRoute11={...seed.route};
 closeModal();menuReturn4=false;refreshInterlocks4();traffic4.interlocks[key]=structuredClone(seed.interlocks[key]);
}
function run(set,choice){
 reset();set();const before=routeInterlockOwner4(14,1);refreshCommuterSlots040();
 const after=routeInterlockOwner4(14,1);if(after!==choice)throw Error('expected '+choice+' from '+before+', found '+after);
 return {before,after};
}
const r={reassign:run(()=>{},accepted),
 retainPlayer:run(()=>{traffic4.interlocks[key].owner='player'},'player'),
 retainMoving:run(()=>{o(rejected).speed=6},rejected),
 occupied:run(()=>{o(rejected).z=-13140},rejected),
 opposite:run(()=>{o(rejected).dir=-1},rejected),
 physicallyBlocked:run(()=>{const x=o(accepted);traffic4.bots.push({...x,id:8799,z:x.z+160,speed:0})},rejected),
 differentDeparture:run(()=>{o(accepted).departStation=12},rejected),
 metadataMismatch:run(()=>{traffic4.interlocks[key].tc+=18},rejected)};
reset();refreshCommuterSlots040();if(nextSignal4().aspect!=='red')throw Error('player got green before slot clears');
JSON.stringify(r);
`,c,{timeout:10000});console.log(out);

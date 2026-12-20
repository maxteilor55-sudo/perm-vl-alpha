const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 let routes=0,all=0,gaps=[],spurs=0;
 for(const st of stops.filter(s=>!s.op)){
  const a=stationOffsetsFor4(st.id), b=new Set([...stationThroughRoads318(st,-1),...stationThroughRoads318(st,1)]);
  const missing=a.filter(l=>!b.has(l));
  if(missing.length)gaps.push([st.id,st.name,missing]);
  // The actual turnout fan and the dispatcher's direction eligibility agree
  // at both ends of each through road. No value may be just a second label.
  for(const geo of [-1,1])for(const d of [-1,1]){
   const center=st.km*WORLD_PER_KM*geo,half=stationYardLength4(st.id);
   for(const lane of stationThroughRoads318(st,d)){
    const plan=stationTurnoutPlan034(lane,st.id),span=half+15;
    if(Math.abs(stationBlendOffset4(center,center,lane,st.id,geo)-lane)>.04||
       Math.abs(stationBlendOffset4(center+span,center,lane,st.id,geo)-plan.base)>.04||
       Math.abs(stationBlendOffset4(center-span,center,lane,st.id,geo)-plan.base)>.04)
       gaps.push([st.id,st.name,geo,d,lane]);
   }
  }
  all+=a.length;routes+=b.size;spurs+=serviceSpurs039(st).length;
 }
 ({staffed:stops.filter(s=>!s.op).length,all,routes,gaps,spurs})
`,c);
console.log(JSON.stringify(result))

assert.equal(result.gaps.length,0);assert.equal(result.staffed,28);assert.equal(result.all,186);assert.equal(result.routes,result.all);

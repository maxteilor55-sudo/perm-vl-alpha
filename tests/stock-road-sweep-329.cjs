const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg)}
 const freight=[4,6,8,16,32],passenger=[4,6,8,16],electric=[4,6,8];
 const packs=Object.keys(specs).flatMap(loco=>[
  ...freight.map(count=>({loco,count,cargo:0})),
  ...passenger.map(count=>({loco,count,cargo:passengerCargoId033}))
 ]).concat(electric.map(count=>({loco:'ВЛ10',count,cargo:passengerCargoId033,emu:'ed4m'})));
 let probes=0,roads=0,recheck=0;const covered=new Set();
 for(const geo of [1,-1]){
  S={...freshGameState4(),mode:'running',job:{dir:geo,from:geo===1?0:68,to:geo===1?68:0,count:8,cargo:5}};
  for(const st of stops.filter(o=>!o.op))for(const d of [1,-1]){
   const center=st.km*WORLD_PER_KM*geo,half=stationYardLength4(st.id);
   for(const lane of stationThroughRoads318(st,d)){
    roads++;covered.add(st.id+':'+lane);
    for(const stock of packs){
     const b={id:123,dir:d,throughStation318:st.id,throughLane318:lane,...stock};
     for(const mul of [-1.12,-.91,-.64,-.25,0,.25,.64,.91,1.12]){
      b.z=center+d*half*mul;
      need(botConsistOnPhysicalRail1212(b),'Off-rail '+JSON.stringify([st.id,geo,d,lane,stock,mul]));
      probes++;
     }
    }
   }
  }
 }
 const b={id:456,z:stops[24].km*WORLD_PER_KM*S.job.dir,dir:1,loco:'ВЛ10',count:8,cargo:0,throughStation318:24,throughLane318:-5};
 const orig=botOnPhysicalRail1212;
 try{
  botOnPhysicalRail1212=(...a)=>{recheck++;return orig(...a)};
  need(botConsistOnPhysicalRail1212(b),'initial road');
  need(recheck===13,'cold memo '+recheck);
  need(botConsistOnPhysicalRail1212(b)&&recheck===13,'memo reuse');
  b.throughLane318=-10;
  need(botConsistOnPhysicalRail1212(b)&&recheck===26,'through road changes must invalidate memo');
 }finally{botOnPhysicalRail1212=orig}
 ({probes,roads,distinct:covered.size,packs:packs.length,recheck})
`,c,{timeout:160000});
assert.equal(result.distinct,186);
assert.equal(result.probes,251100);
console.log(JSON.stringify(result));

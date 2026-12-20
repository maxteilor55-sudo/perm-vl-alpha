const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 const routes=[];
 for(const dir of [-1,1])for(const quality of ['low','auto','high']){
   S={...freshGameState4(),mode:'running',quality,job:{from:dir>0?0:68,to:dir>0?68:0,count:8,cargo:passengerCargoId033,dir,km:380.3}};
   const keep={chainage:new Set(),station:new Set()},bad=[];
   for(let km=0;km<=380.3;km+=.25)for(const m of routeMarkerPlan321(km*WORLD_PER_KM*dir,dir)){
     if(!keep[m.type]){bad.push(m);continue}
     keep[m.type].add([m.km.toFixed(5),m.label,m.station].join('|'));
   }
   routes.push({quality,dir,bad:bad.length,km:keep.chainage.size,approach:keep.station.size,
      screenshot:routeMarkerPlan321(68.9*WORLD_PER_KM*dir,dir).map(m=>m.type)});
 }
 routes
`,c);
for(const r of result){
 assert.equal(r.bad,0);
 assert(r.km>=370,r.km);
 assert.equal(r.approach,108);
 assert.equal(r.screenshot.filter(x=>x==='chainage').length,r.quality==='low'?8:14);
}
console.log('PASS route marker density, retained station approaches and kilometre plates',JSON.stringify(result.map(({screenshot,...r})=>({...r,screenshot:screenshot.length}))));

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 let tested=0,bad=0,next=[];const routes=[];
 const open=stops.filter(s=>!s.op);
 for(const dir of [-1,1])for(const st of open){
  const to=dir>0?open.at(-1):open[0];if(st===to)continue;
  S={...freshGameState4(),station:st.id,pos:st.km,loco:'ВЛ10',mode:'running',audio:false,
   job:{from:st.id,to:to.id,dir,count:8,cargo:2}};
  for(const geo of [-1,1])for(const end of open){
   if((end.km-st.km)*geo*dir<=0)continue;
   for(let id=1;id<=20;id++){
    const b={id,z:end.km*WORLD_PER_KM*dir+geo*80,dir:geo,count:4,loco:'ВЛ10',cargo:2,from:st.id,to:end.id,committedPath036:true};
    configureBotRoute4(b);tested++;
    if(!isLaneValidAtStation4(st.id,b.departLane)||!isLaneValidAtStation4(end.id,b.arriveLane)||!botConsistOnPhysicalRail1212(b)){
     bad++;if(next.length<8)next.push([st.id,end.id,dir,geo,id,b.departLane,b.arriveLane])
    }
    if(end.id===5&&geo===1&&dir===1&&st.id===2)routes.push(b.arriveLane);
   }
  }
 }
 ({tested,bad,next,fermaArrivals:[...new Set(routes)]})
`,c);
console.log(JSON.stringify(result));
assert.equal(result.bad,0);
assert.deepEqual(Array.from(result.fermaArrivals),[-10]);

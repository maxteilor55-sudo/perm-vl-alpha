const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const answer=vm.runInNewContext(script+`
 let q=247209304;Math.random=()=>{q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296};
 const runs=[[8,'tank'],[90,'cement'],[160,'logs'],[235,'rubble'],[310,'steel'],[370,'box']],
  stats=[];
 for(const [km,type] of runs){
  const n=512,found={};
  for(let i=0;i<n;i++){
   const k=regionalFreightCargo304(km,i),c=cargoTypes[k];
   if(!c||k===passengerCargoId033||regionalFreightCargo304(km,i)!==k)throw Error('unstable cargo');
   found[c.type]=(found[c.type]||0)+1;
   if(freightServiceType304({cargo:k})!==freightService304[c.type])throw Error('label does not match cargo');
  }
  if(Object.keys(found).length!==passengerCargoId033||found[type]<n*.18)throw Error('bad regional mix '+km);
  stats.push([km,type,found[type]]);
 }
 const watched=new Map(),fixedCargo=new Map();let loading=0,departures=0;
 const from=stops[24],to=stops[9],s=freshGameState4(),dir=-1;
 S={...s,station:from.id,pos:from.km,loco:'ВЛ10',time:1380,season:3,quality:'low',audio:false,music:false,paused:false,mode:'running',auto:false,reverse:1,careerStarted:true};
 S.job={from:from.id,to:to.id,dir,count:16,cargo:cargoTypes.findIndex(x=>x.type==='cement'),pay:82000,demand:1.04,yardSeed158:51504,km:Math.abs(to.km-from.km)};
 closeModal();setControls(0,100);resetTraffic4();
 for(let i=0;i<2200;i++){
  update(.10);
  if(S.mode==='crashed')throw Error('crash');
  for(const b of traffic4.bots){
   if(b.done||passengerJob033(b))continue;
   if(fixedCargo.has(b.id)&&fixedCargo.get(b.id)!==b.cargo)throw Error('cargo changed while in motion');
   fixedCargo.set(b.id,b.cargo);
   if(b.serviceType!==freightServiceType304(b))throw Error('freight type does not match actual cargo');
   if(b.delivered&&b.wait>0){
    loading++;
    if(b.speed!==0||b.routeState!=='loading')throw Error('loading state was overwritten');
    watched.set(b.id,b.wait);
   }else if(watched.delete(b.id))departures++;
  }
 }
 if(!loading||!departures)throw Error('fixture did not observe loading and departure '+loading+'/'+departures);
 ({stats,freightTrains:fixedCargo.size,loadingTicks:loading,departures})
`,c);
console.log(JSON.stringify(answer));

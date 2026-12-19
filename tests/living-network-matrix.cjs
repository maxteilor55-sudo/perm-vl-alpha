const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const answer=vm.runInNewContext(script+`
 let q=247209304;Math.random=()=>{q=(Math.imul(q,1664525)+1013904223)>>>0;return q/4294967296};
 const open=stops.filter(s=>!s.op),locos=Object.keys(specs),lengths=[4,6,8,16,32],counts=new Set(),engines=new Set(),cargos=new Set(),seenIds=new Set(),fail=[],cases=[],silent=[];
 let contracts=0;
 for(const st of open){
  for(const d of [1,-1]){
   const to=d>0?open.at(-1):open[0];if(st===to)continue;
   S.station=st.id;const cargoTypesActual=cargoTypes.length;
   for(const engine of locos)for(let cargo=0;cargo<cargoTypesActual;cargo++)for(const n of lengths){
    S.loco=engine;
    const j=quote(to.id,cargo,n);
    if(!(j.pay>0&&Number.isFinite(j.pay)&&length4(j.count,engine)>0&&(!passengerJob033(j)||j.count<=16)))throw Error('Unsupported wagon/locomotive contract');
    if(!passengerJob033(j)&&j.count!==n)throw Error('Freight count unexpectedly changed');
    contracts++
   }
  }
 }
 for(const [index,st] of open.entries()){
  for(const dir of [1,-1]){
   const to=dir>0?open.at(-1):open[0];if(st===to)continue;
   const i=index+(dir>0?0:71),loco=locos[i%locos.length],count=lengths[(i*3)%lengths.length],cargo=i%passengerCargoId033;
   const s=freshGameState4(),resuming=i%5===0;
   S={...s,station:st.id,pos:st.km,loco,time:i%2?1380:780,season:i%4,quality:['low','auto','high'][i%3],audio:false,music:false,paused:false,mode:'running',auto:false,reverse:1,careerStarted:true};
   S.job={from:st.id,to:to.id,dir,count,cargo,pay:82000,demand:1.04,yardSeed158:1+i*271,km:Math.abs(to.km-st.km)};
   if(resuming&&st.id!==0){const lane=stationPlayerLanes12(st).at(-1);if(lane!=null)S.job.route036={stationId:st.id,lane}}
   closeModal();setControls(0,100);resetTraffic4();
   const pos=S.pos,staged=yardStockLive045().filter(b=>b.departStation===st.id),inbound=traffic4.bots.find(b=>b.stationInbound300===st.id||b.stationPassing300===st.id);
   if(traffic4.bots.some(b=>overlapPlayer1211(b,0)))fail.push([st.id,dir,'initial overlap']);
   if(staged.some(b=>!botConsistOnPhysicalRail1212(b)))fail.push([st.id,dir,'station stock off rail']);
   if(!staged.length&&!inbound)silent.push([st.id,dir,'no staged or approach']);
   const initial=new Map(traffic4.bots.map(b=>[b.id,b.z]));
   let live=false,t=0;
   for(let k=0;k<700&&!live;k++){
    update(.15);t+=.15;
    if(S.mode==='crashed'||Math.abs(S.pos-pos)>1e-8||k%8===0&&traffic4.bots.some(b=>overlapPlayer1211(b,0))){fail.push([st.id,dir,'player disturbed']);break;}
    if(traffic4.bots.some(b=>!b.done&&initial.has(b.id)&&Math.abs(b.z-initial.get(b.id))>15&&Math.abs(b.z-playerFront4())<1300))live=true
   }
   if(!live)silent.push([st.id,dir,'no nearby movement',traffic4.bots.length]);
   counts.add(count);engines.add(loco);cargos.add(cargo);seenIds.add(st.id);
   cases.push([st.id,dir,count,staged.length,!!inbound,live,Math.round(t)]);
  }
 }
 const halts=[];
 for(const st of stops.filter(st=>st.op))for(const dir of [1,-1]){
   const from=dir>0?open[0]:open.at(-1),to=dir>0?open.at(-1):open[0],resume=freshGameState4();
   S={...resume,station:from.id,pos:st.km,loco:'ВЛ10',time:1380,season:3,audio:false,music:false,paused:false,mode:'running',auto:false,reverse:1,careerStarted:true};
   S.job={from:from.id,to:to.id,dir,count:[4,6,8][st.id%3],cargo:passengerCargoId033,passengerAll044:true,pay:65000,demand:1.04,yardSeed158:307+st.id*23,km:380.3};
   closeModal();setControls(0,100);resetTraffic4();
   const before=new Map(traffic4.bots.map(b=>[b.id,b.z]));
   if(yardStockLive045().some(b=>b.departStation===st.id))fail.push([st.id,dir,'platform was treated as a siding']);
   let live=false,t=0;
   for(let i=0;i<1100&&!live;i++){
    update(.15);t+=.15;
    if(S.mode==='crashed'||Math.abs(S.pos-st.km)>1e-8||i%8===0&&traffic4.bots.some(b=>overlapPlayer1211(b,0))){fail.push([st.id,dir,'halt player disturbed']);break;}
    if(traffic4.bots.some(b=>!b.done&&before.has(b.id)&&Math.abs(b.z-before.get(b.id))>15&&Math.abs(b.z-playerFront4())<1300))live=true
   }
   if(!live)silent.push([st.id,dir,'halt no passing motion']);
   halts.push([st.id,dir,live,Math.round(t)]);
 }
 ({contracts,stations:seenIds.size,directions:cases.length,haltDirections:halts.length,locos:[...engines],counts:[...counts],freightTypes:cargos.size,fail,silent,cases,halts})
`,c);
console.log(JSON.stringify(answer));
assert.equal(answer.fail.length,0);assert.equal(answer.silent.length,0);

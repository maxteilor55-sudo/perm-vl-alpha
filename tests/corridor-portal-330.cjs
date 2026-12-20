const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(q,msg){if(!q)throw Error(msg)}
 const station=stops.find(st=>st.name==='Бахаревка'),halt=stops.find(st=>st.name==='1436 км');
 const checks=[];
 for(const geo of [1,-1]){
   const from=geo>0?0:68,to=geo>0?24:0;
   S={...freshGameState4(),station:from,pos:6.848,loco:'ВЛ10',mode:'running',audio:false,time:890,dayNumber:1,visualTime:100,
    quality:'low',reverse:1,speed:0,throttle:0,brake:100,auto:false,
    job:{from,to,dir:geo,count:8,cargo:passengerCargoId033,passengerAll044:true,yardSeed158:282229748}};
   traffic4={...traffic4,key:from+':'+to+':0',bots:[],interlocks:{},commuterThroats040:{}};
   need(!!corridorPortalBudget330(),'Wrong view context at the repro position');
   const c=station.km*WORLD_PER_KM*geo,half=stationYardLength4(station.id),f=playerFront4();
   const train=(id,dir,z)=>({id,dir,z,loco:'ВЛ10',count:4,cargo:0,speed:0,wait:50,from:station.id,to,departStation:station.id,arriveStation:to});
   const yard=train(1,1,c+100),out=train(2,1,f+geo*150),op=train(3,-1,f+geo*150),lost={...out,id:5,done:true};
   traffic4.bots=[yard,out,op,lost];
   const q=corridorPortalBudget330();
   need(q[1]===1&&q[-1]===1,'Only live trains outside yards should count '+JSON.stringify(q));
   traffic4.bots=[train(7,1,c+half+7)];
   need(corridorPortalBudget330()[1]===1,'Straddling stock must count');
   S.pos=station.km;need(corridorPortalBudget330()===null,'Station approach should retain its prior traffic budgets');
   checks.push({geo,full:q,stationException:true});
 }
 JSON.stringify(checks)
`,c);
console.log(result);

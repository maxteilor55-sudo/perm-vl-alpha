const fs=require('fs'),vm=require('vm'),{performance}=require('perf_hooks'),assert=require('node:assert/strict');
function run(file,from,seed) {
 let s=fs.readFileSync(file,'utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
 const els=new Map();let el;const none=()=>{};
 el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||none}});
 const c={Option:function(){},URLSearchParams,location:{search:''},performance,document:{body:el,documentElement:el,getElementById:(id)=>{if(!els.has(id))els.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return els.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:none,createElement:()=>el},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:none},innerWidth:390,innerHeight:844,matchMedia:()=>el,addEventListener:none,clearTimeout:none,setTimeout:none,requestAnimationFrame:none,fetch:()=>new Promise(()=>{})};
 c.window=c;c.globalThis=c;
 return vm.runInNewContext(s+'\n'+fixture,c);
}

const fixture=`
const rows=[];
for(const geo of [1,-1]){
 for(const type of ['express','local','freight']){
  let caseCount=0;
  for(const st of stops.filter(st=>!st.op&&st.id!==0&&st.id!==68)){
   const dir=1,c=st.km*WORLD_PER_KM*geo,h=stationYardLength4(st.id);
   const from=geo>0?0:68,dest=type==='freight'?st.id:geo>0?68:0,count=type==='local'?4:8;
   S={...freshGameState4(),job:{from,to:dest,dir:geo,count,cargo:type==='freight'?0:passengerCargoId033,pay:3500,passengerAll044:type==='local'},loco:'ВЛ10',mode:'running',pos:(c-h-54)/WORLD_PER_KM*geo,speed:0,reverse:1,visualTime:0};
   traffic4.bots=[];traffic4.interlocks={};
   const lanes=stationPlayerLanes12(st),main=lanes[0];
   if(lanes.length<2||!lanes.slice(1).some(l=>passingBerth203(st,l)))continue;
   if(type==='express'&&!passengerPlan038(S.job).some(x=>x.id===st.id))continue;
   playerRoute11={stationId:st.id,lane:main,assigned:true,trackNo:routeTrackNumber11(st,main)};
   if(playerTouchesPoints036(st))throw Error('test train already committed');
   const occupying={id:771,z:c+24,dir:1,arriveStation:st.id,to:st.id,arriveLane:main,cargo:0,loco:'ВЛ10',wait:40,speed:0,count:4};
   traffic4.bots=[occupying];
   if(type==='freight'){const q=freightReceptionState035(S.job);q.requested=true;q.lane=main;freightReceptionUpdate035()}
   else manageBlockedRoute14();
   const chosen=playerRoute11.lane;
   if(chosen==null||chosen===main||!passingBerth203(st,chosen))throw Error('available route not assigned '+JSON.stringify({name:st.name,type,geo,chosen,lanes}));
   const entryBefore=stationSignalDescriptor031(st,1,'entry','player');
   if(signalReading156(entryBefore,true).aspect==='red')throw Error('independent approach stayed red '+st.name);
   S.pos=c/WORLD_PER_KM*geo;const same=playerRoute11.lane;
   if(setPlayerRoute14(st,main,'not authorized')!==false||playerRoute11.lane!==same)throw Error('moved a train after commitment');
   caseCount++;
  }
  if(caseCount<3)throw Error('insufficient fixture coverage '+type+' '+geo+' '+caseCount);
  rows.push({geo,type,caseCount});
 }
}
rows
`;
console.log(JSON.stringify(run(process.argv[2]||'index.html',0,0)));

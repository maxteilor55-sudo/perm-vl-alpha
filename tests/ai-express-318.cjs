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
for(const geo of [1,-1])for(const dir of [1,-1]){
 Object.assign(S,{job:{from:geo>0?0:68,to:geo>0?68:0,count:8,cargo:0,dir:geo},loco:'ВЛ10',mode:'running',pos:stops[24].km,speed:0,reverse:1,visualTime:0});
 traffic4.bots=[];traffic4.interlocks={};
 const b={id:123,z:playerFront4(),dir,count:8,cargo:passengerCargoId033,loco:'ВЛ10',speed:0,wait:0};
 const berths=expressStops318.map(id=>[id,expressBerths318(stops[id],b)]);
 const p=expressService318(b,(stops[24].km+stops[45].km)/2);
 traffic4.key=S.job.from+':'+S.job.to+':'+S.completed;
 traffic4.commuterPhase040=dir<0?2:5;traffic4.nextPortal037=traffic4.nextCommuter040=0;
 updateTraffic(1/120);
 const portal=traffic4.bots.find(b=>b.express318);
 traffic4.bots=portal?[portal]:[];
 if(!portal||portal.count!==8||portal.emu||!portal.express318)throw Error('portal failed');
 const current=stops[portal.to],next=portal.servicePlan040[portal.serviceIndex040+1];
 S.pos=current.km-geo*dir*.6;setPlayerRoute14(current,dir>0?-15:-5,'test');
 const center=current.km*WORLD_PER_KM*geo;
 // Player is stationary on its own road, out of the express arrival path.
 S.pos=current.km+geo*dir*1.1;
 portal.z=center-dir*(stationYardLength4(current.id)+40);
 traffic4.key=S.job.from+':'+S.job.to+':'+S.completed;
 traffic4.nextPortal037=9999;traffic4.nextPassing204=9999;
 let berth=false,opened=false;
 for(let i=0;i<13000;i++){
  S.visualTime=i/120;updateTraffic(1/120);
  if(!traffic4.bots.includes(portal))throw Error('express despawn before stop');
  if(portal.serviceStop040===current.id&&portal.expressDoors318){
   berth=true;if(expressDoorsFrame318(portal,portal.z)){opened=true;break;}
  }
 }
 if(!opened||!berth)throw Error(JSON.stringify({msg:'express failed to open actual doors',geo,dir,to:current.id,z:portal.z-center,speed:portal.speed,why:portal.routeState,door:portal.expressDoors318?.doors?.length}));
 const frame=expressDoorsFrame318(portal,portal.z);
 if(new Set(frame.chosen.map(d=>d.slot)).size!==8)throw Error('missing doors');
 const m=new Mesh3D(9);for(const d of frame.chosen)drawRealDoor064(m,d,frame.motion);
 if(!m.count||!m.data.slice(0,m.count).every(Number.isFinite))throw Error('invalid express door mesh');
 let departed=!next;
 if(next){
  S.pos=current.km-geo*dir*1.1;traffic4.interlocks={};traffic4.commuterThroats040={};
  const first=portal.readyVisual040+0.001;
  for(let i=0;i<4200;i++){
   S.visualTime=first+i/120;updateTraffic(1/120);
   if(traffic4.commuterEvents040.some(e=>e.serviceNo===portal.serviceNo&&e.stationId===current.id&&e.kind==='departure')){departed=true;break;}
  }
  if(!departed||expressDoorsFrame318(portal,portal.z))throw Error('express departure/door state incorrect '+JSON.stringify({geo,dir,z:portal.z-center,state:portal.routeState,speed:portal.speed,station:portal.serviceStop040}));
 }
 rows.push({geo,dir,at:current.name,plan:p.route.map(x=>x.id),conventional:!portal.emu,opening:frame.chosen.length,meshVertices:m.count/9,departed});
}
rows
`;
console.log(JSON.stringify(run(process.argv[2]||'index.html',0,0),null,2));

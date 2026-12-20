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
const results=[];
for(const dir of [1,-1]){
 S.job={dir,from:dir===1?0:68,to:dir===1?68:0,count:8,cargo:0};S.loco='ВЛ10';S.mode='running';S.quality='low';
 playerRoute11.stationId=-1;traffic4.bots=[];
 let crossed=0,steps=0,walls=0,nearStock=0;
 for(const id of [0,1,24,37,68]){
  const st=stops[id];S.pos=st.km;const w=stationWalkPlan325(st);if(!w)throw Error('no spawn '+id+':'+dir);
  const base=playerFront4();
  for(let dz=8;dz<104;dz+=7){
   const z=base+dz,rail=playerTrackX4(z),from=rail-2.8,to=rail+2.8;
   if(!stationWalkGround326(w,from,z)||!stationWalkGround326(w,to,z))continue;
   w.x=from;w.z=z;w.floor=stationWalkGround326(w,from,z).y;w.yaw=Math.PI/2;
   let rise=0;
   for(let i=0;i<42;i++){moveStationWalk325(w,.14,0);rise=Math.max(rise,w.floor-trackHeight(z));}
   if(w.x>to-.16&&rise>=.31){crossed++;break;}
  }
  for(const slab of w.slabs){
   let ok=false;
   for(let dz=-Math.min(14,slab.length*.35);dz<Math.min(14,slab.length*.35)&&!ok;dz+=1.3)for(const side of [-1,1]){
    const z=slab.z+dz,x=paxDeckX150(slab,z),outside=x+side*(slab.width*.5+.52),
     ground=stationWalkGround326(w,outside,z);
    if(!ground||stationWalkDeck325(w,outside,z)!=null)continue;
    w.x=outside;w.z=z;w.floor=ground.y;w.hop=0;w.yaw=-side*Math.PI/2;
    for(let i=0;i<12;i++){
     moveStationWalk325(w,.09,0);
     if(stationWalkDeck325(w,w.x,w.z)!=null&&w.hop>.02){steps++;ok=true;break;}
    }
    if(ok)break;
   }
   if(ok)break;
  }
  for(const q of new Set([...w.solids.cells.values()].flat())){
   if(q.hh<.8||q.hw<1.6||q.hl<1.6||!stationWalkLimit326(w,q.x,q.z)||stationWalkTrains326(w,q.x,q.z))continue;
   if(q.y-q.hh>stationWalkFloor325(w,q.x,q.z)+.4)continue;
   if(stationWalkGround326(w,q.x,q.z)!==null)throw Error('wall admitted '+id+':'+dir);
   walls++;break;
  }
  const b={id:1,z:base+90,dir:-1,loco:'ВЛ10',count:32,cargo:0,done:false};
  traffic4.bots=[b];w.x=trackX(b.z)+laneAt4(b,b.z);w.z=b.z+10;w.otherTrains=null;
  const x=trackX(w.z)+laneAt4(b,w.z);
  if(stationWalkTrains326(w,x,w.z)!=='moving'||w.otherTrains.length>3)throw Error('AI footprint or narrow phase '+id+':'+dir+':'+w.otherTrains.length);
  nearStock+=w.otherTrains.length;traffic4.bots=[];
 }
 if(!crossed||!steps||!walls)throw Error(JSON.stringify({dir,crossed,steps,walls,nearStock}));
 results.push({dir,crossed,steps,walls,nearStock});
}
results
`;
console.log(JSON.stringify(run(process.argv[2]||'index.html')));

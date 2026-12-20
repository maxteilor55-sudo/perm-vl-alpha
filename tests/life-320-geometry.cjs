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
  S.job={dir:1,count:8};S.mode="running";S.paused=true;const bad=[],miss=[];let paths=0,poses=0,birds=0,crowd=0,stations=0;
  for(const dir of [-1,1])for(const st of stops){
   S.job.dir=dir;
   const front=st.km*WORLD_PER_KM*dir;let present=false;
   for(const kind of typeof makeCrewPath320==='function'?[0,1]:[]){
    const path=makeCrewPath320(st,dir,kind);if(!path)continue;present=true;paths++;
    const seen=new Set();
    for(let i=0;i<130;i++){
     const a=crewPose320(path,i*.39);seen.add(a.z.toFixed(2));poses++;
     if(!groundCrewClear320(a.x,a.z,dir,st))bad.push(['clear',st.id,dir,kind,a]);
    }
    if(seen.size<30)bad.push(['still',st.id,dir,kind]);
   }
   if(!present)miss.push([st.id,st.name,dir]);else stations++;
   const mesh={transform(x,y,z,yaw=0){Object.assign(this,{tx:x,ty:y,tz:z,cs:Math.cos(yaw),sn:Math.sin(yaw)})},box(){},beam(){},cylinder(){},cone(){},quad(){},tri(){},platforms334:[]};
   if(st.op)stationExtras11(mesh,st,front);else drawPaxSlabs061(mesh,st,dir,false);
   const p=selectAmbientPeople062(mesh.platforms334,12,220,front,trackX(front),[]);
   if(p.length>12)bad.push(['crowd',st.id,dir]);crowd+=p.length;
   if(typeof birdFlock320!=='function')continue;
  S.season=1;S.time=780;S.weather=false;
   for(let t=0;t<60;t+=3){
    const flock=birdFlock320(front,dir,t,false);
    if(flock){birds++;if(flock.length>5||!flock.every(x=>Number.isFinite(x.y)&&x.y>trackHeight(x.z)+30))bad.push(['bird',st.id,dir]);}
   }
   S.time=180;if(birdFlock320(front,dir,5,false))bad.push(['night',st.id,dir]);
   S.time=780;S.season=3;if(birdFlock320(front,dir,5,false))bad.push(['winter',st.id,dir]);
  }
  ({paths,poses,birds,crowd,stations,miss,bad:bad.slice(0,20)});
`;
const stats=run(process.argv[2]||"index.html"),base=process.argv[3]?run(process.argv[3]):null;
assert.deepEqual([...stats.bad],[],JSON.stringify(stats));
assert.equal(stats.stations,138,JSON.stringify(stats));assert(stats.birds>0,JSON.stringify(stats));
if(base)assert.equal(stats.crowd,base.crowd);
console.log(JSON.stringify({...stats,baselineCrowd:base?.crowd}));

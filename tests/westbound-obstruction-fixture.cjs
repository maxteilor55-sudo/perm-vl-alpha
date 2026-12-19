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
for(const dir of [1,-1]){
 const st=stops[68],main=PLAYER_LANE4,cargo=cargoTypes.findIndex(x=>x.type==='tank');
 S.job={from:dir>0?0:68,to:dir>0?68:0,count:32,cargo,dir};
 S.mode='running';S.loco='ВЛ10';S.pos=380.1;S.station=68;S.reverse=1;
 traffic4.bots=[];traffic4.interlocks={};playerRoute11={stationId:st.id,lane:main,assigned:true};
 const f=playerFront4(),mast=mastAhead156(f,1,'player');
 const tanker={id:123,z:f+101,dir:1,arriveStation:st.id,departStation:st.id,to:st.id,arriveLane:main,departLane:main,count:7,cargo,loco:'ВЛ10',speed:0,wait:60};
 traffic4.bots=[tanker];S.speed=19;S.auto=true;S.throttle=3;S.brake=0;
 const raw=signalReading156(mast,true), effective=nextSignal4();trafficProtection(1/120);
 if(raw.aspect!=='green'||effective.aspect!=='red'||effective.reasonKind!=='obstruction'||effective.distance!==0||S.brake!==100||S.throttle)throw Error('same rail '+JSON.stringify({f,mast,raw,effective,brake:S.brake}));
 tanker.arriveLane=tanker.departLane=main-5;S.brake=0;S.throttle=3;
 const adjacent=nextSignal4();trafficProtection(1/120);
 if(adjacent.aspect!=='green'||adjacent.reasonKind||S.brake||S.throttle!==3)throw Error('adjacent '+JSON.stringify({adjacent,brake:S.brake}));
 tanker.arriveLane=tanker.departLane=main; S.auto=false; S.brake=0; S.throttle=2;trafficProtection(1/120);
 if(S.brake||S.throttle!==2||nextSignal4().aspect!=='red')throw Error('manual control overridden');
 const len=length4(tanker.count,tanker.loco);tanker.z=f+len+90;
 S.auto=true;S.brake=0;S.throttle=3;S.air=0;S.paused=false;
 updateTraffic=()=>{};updatePlayerRoute11=()=>{};document.hidden=false;
 let farthest=playerFront4();
 for(let i=0;i<4000&&S.mode==='running';i++){update(1/120);farthest=Math.max(farthest,playerFront4())}
 const remaining=f+90-farthest;
 if(S.mode!=='running'||S.speed!==0||remaining<1)throw Error('approach failed '+JSON.stringify({remaining,speed:S.speed,mode:S.mode,brake:S.brake,air:S.air, dec:brakingDecel()}));
 rows.push({dir,raw:raw.aspect,mast:Math.round((mast.z-f)),effective:effective.aspect,adjacent:adjacent.aspect,manual:true,remaining});
}
rows
`;
console.log(JSON.stringify(run(process.argv[2],0,0),null,2));

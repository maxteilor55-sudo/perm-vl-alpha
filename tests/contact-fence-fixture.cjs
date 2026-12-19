const fs=require('fs'),vm=require('vm'),{performance}=require('perf_hooks'),assert=require('node:assert/strict');
function run(file,from,seed) {
 let s=fs.readFileSync(file,'utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','').replace('const updateBase14=update;','const updateBase14=()=>{if(globalThis.fixtureBotMove){traffic4.bots[0].z+=.80*traffic4.bots[0].dir}else S.pos+=.80*S.reverse/(WORLD_PER_KM*S.job.dir);};');
 const els=new Map();let el;const none=()=>{};
 el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||none}});
 const c={Option:function(){},URLSearchParams,location:{search:''},performance,document:{body:el,documentElement:el,getElementById:(id)=>{if(!els.has(id))els.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return els.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:none,createElement:()=>el},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:none},innerWidth:390,innerHeight:844,matchMedia:()=>el,addEventListener:none,clearTimeout:none,setTimeout:none,requestAnimationFrame:none,fetch:()=>new Promise(()=>{})};
 c.window=c;c.globalThis=c;
 return vm.runInNewContext(s+'\n'+fixture,c);
}
const fixture=`
const events=[],rows=[];
trackX=()=>0;trackHeight=()=>0;playerTrackX4=()=>-5;playerTrackYaw4=()=>0;
laneAt4=b=>b.departLane;routeYawForBot4=()=>0;
crashGame14=b=>{events.push(b.id);S.mode='crashed';S.speed=0};
for(const dir of [1,-1])for(const backing of [false,true])for(const mode of ['auto','manual','adjacent']){
 const cargo=cargoTypes.findIndex(x=>x.type==='tank'),loco='2ЭС10';
 S.job={from:dir>0?0:68,to:dir>0?68:0,count:32,cargo,dir};
 S.mode='running';S.loco=loco;S.pos=380.1;S.station=68;S.reverse=backing?-1:1;
 S.auto=mode!=='manual';S.throttle=4;S.brake=0;S.air=0;S.speed=19;
 const before=S.pos,front=playerFront4(),len=length4(1,'ВЛ10');
 const z=backing?front-length4(32,loco)-.4-len:front+.4+len;
 const other={id:123,z,dir:backing?-1:1,departLane:mode==='adjacent'?-10:-5,arriveLane:-5,count:1,cargo,loco:'ВЛ10',speed:0,wait:60};
 traffic4.bots=[other];events.length=0;
 if(collisionBot14())throw Error('unexpected preexisting contact '+JSON.stringify({dir,backing,mode,z,front}));
 update(1/120);
 if(mode==='auto'&&(!(S.pos===before&&S.brake===100&&S.speed===0&&S.mode==='running')||events.length||collisionBot14()))throw Error('missed safe stop '+JSON.stringify({dir,backing,mode,pos:S.pos,before,brake:S.brake,events}));
 if(mode==='manual'&&(S.mode!=='crashed'||events.length!==1))throw Error('manual contact not detected '+JSON.stringify({dir,backing,mode,state:S.mode,events}));
 if(mode==='adjacent'&&(S.pos===before||events.length||S.brake!==0))throw Error('false adjacent contact');
 rows.push({dir,backing,mode,result:S.mode,beforePosition:before});
}
for(const dir of [1,-1]){
 S.job={from:dir>0?0:68,to:dir>0?68:0,count:32,cargo:4,dir};
 S.mode='running';S.loco='2ЭС10';S.pos=380.1;S.station=68;S.reverse=1;
 S.auto=true;S.throttle=0;S.brake=100;S.air=100;S.speed=0;document.hidden=false;modalKind='';
 const player=playerFront4(),tail=player-length4(32,S.loco);
 const other={id:245,z:tail-.4,dir:1,departLane:-5,arriveLane:-5,count:4,cargo:4,loco:'ВЛ8',speed:9.7,wait:0};
 traffic4.bots=[other];events.length=0;globalThis.fixtureBotMove=true;
 const prior=other.z;
 if(collisionBot14())throw Error('AI should start clear');
 update(1/120);
 if(events.length||S.mode!=='running'||other.z!==prior||other.speed!==0||collisionBot14())throw Error('merging AI crossed the tail '+JSON.stringify({dir,z:other.z,prior,events}));
 rows.push({dir,mode:'AI follows occupied tail',result:S.mode});
}
const local=trainPose037(1000,1,'ВЛ10',8,null,true);
if(local.length!==10||Math.abs(local.at(-1).z-(1000-38.9-7*13.8))>1e-8)throw Error('EMU rear differs from rendered placement');
rows
`;
console.log('PASS physical contact fence at nominal tick, reverse tail, manual impact, adjacent clearance',JSON.stringify(run(process.argv[2],0,0)));

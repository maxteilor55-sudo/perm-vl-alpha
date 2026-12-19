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
const st=stops[28],rows=[];
for(const geo of [1,-1]){
 S.job={from:geo>0?0:68,to:geo>0?68:0,count:32,cargo:cargoTypes.findIndex(x=>x.type==='tank'),dir:geo};
 S.loco='2ЭС10';S.mode='running';S.reverse=1;S.speed=0;S.auto=true;
 const tc=throatCenter4(st,1),lane=PLAYER_LANE4;
 S.pos=(tc+7.97)/(WORLD_PER_KM*geo);playerRoute11={stationId:st.id,lane,assigned:true};
 const bot={id:174,z:tc+54.09,dir:1,count:6,cargo:4,loco:'ВЛ10',speed:0,wait:0,departStation:st.id,departLane:lane-5,arriveStation:32,arriveLane:lane-5};
 const throat={tc,side:1,st};traffic4.bots=[bot];traffic4.interlocks={[throatKey4(st.id,1)]:{owner:'player',tc,stationId:st.id,side:1}};
 if(!canClearOccupiedExit206(bot,throat,'player'))throw Error('Leading train cannot clear');
 const ahead={...bot,id:888,z:bot.z+100,departLane:lane,arriveLane:lane};
 const orig=laneAt4;laneAt4=(b,z)=>b.id===888?orig(bot,z):orig(b,z);
 traffic4.bots.push(ahead);if(canClearOccupiedExit206(bot,throat,'player'))throw Error('Allowed movement into another train');
 traffic4.bots=[bot];laneAt4=orig;
 if(canClearOccupiedExit206({...bot,z:tc-120},throat,'player'))throw Error('Allowed unauthorized entrance');
 if(canClearOccupiedExit206(bot,throat,999))throw Error('Ignored other interlock owner');
 rows.push({geo,onlyClearAhead:true});
}
rows
`;
console.log('PASS an already-leading AI may only leave an occupied throat towards a clear road',JSON.stringify(run(process.argv[2],0,0)));

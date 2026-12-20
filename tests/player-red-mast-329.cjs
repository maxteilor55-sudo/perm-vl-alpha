const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const answer=JSON.parse(vm.runInNewContext(script+'\n'+`
const rows=[];
for(const [loco,count,cargo] of [['2ЭС10',32,2],['2ЭС10',16,passengerCargoId033],['ЭД4М',8,passengerCargoId033]])
 for(const geo of [1,-1])for(const direction of [1,-1])for(const kind of ['entry','exit','block'])
 for(const [occupied,auto] of [[true,true],[false,true],[true,false]]){
  const from=geo>0?0:68,to=geo>0?68:0;
  S={...freshGameState4(),mode:'running',workStarted:true,job:{from,to,dir:geo,count,cargo},loco,auto,reverse:direction,speed:30,brake:0,throttle:50};
  traffic4={...traffic4,bots:[],interlocks:{},commuterThroats040:{}};
  playerRoute11={stationId:-1,lane:null};
  const st=stops[24],center=st.km*WORLD_PER_KM*geo;
  const sig=kind==='block'?orderedSignals156(direction).find(x=>x.kind===kind&&Math.abs(center-x.z)>800&&Math.abs(center-x.z)<5000):stationSignalDescriptor031(st,direction,kind);
  const target=sig.z-direction*4.25;
  S.pos=(target+(direction<0?length4(count,loco):0))/(WORLD_PER_KM*geo);
  const lead=()=>direction>0?playerFront4():playerRange4()[0];
  const nearest=mastAhead156(lead(),direction,'player'),end=sectionEnd156(nearest);
  if(occupied){
   const z=sig.z+direction*Math.min(140,Math.abs(end-sig.z)*.65),lane=signalPathLane031('player',z);
   traffic4.bots=[{id:101,dir:1,z,loco:'ВЛ10',count:4,cargo:2,lane,routeLane:lane,routeMode:'fixed',routeState:'parked',speed:0,done:false}];
  }
  const reading=signalReading156(nearest,true),fence=localSignalFence044(),old=S.pos;
  S.pos+=direction*6/(geo*WORLD_PER_KM);
  applyLocalSignalFence044(fence,old);
  rows.push({loco,count,geo,direction,kind,occupied,auto,nearest:nearest.kind,nearestMatch:nearest.z===sig.z,aspect:reading.aspect,reason:reading.reason,blocked:!!fence,offset:(lead()-sig.z)*direction,brake:S.brake});
 }
JSON.stringify(rows)
`,c));
const fail=answer.filter(r=>!r.nearestMatch||r.nearest!==r.kind||(r.aspect==='red')!==r.occupied||r.blocked!==(r.auto&&r.occupied)||(r.blocked?Math.abs(r.offset+4)>1e-6||r.brake!==100:r.offset<=0));
console.log(JSON.stringify({scenarios:answer.length,pass:answer.length-fail.length,fail}));
assert.equal(fail.length,0);

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
const seed=73163,origin=freshGameState4(),seenPhases=new Set(),routes=new Set(),directions=new Set(),cargo=new Set();
let total=0,maxRows=0,maxBook=0,changed=false;
function chk(v,s){if(!v)throw Error(s)}
function prepare(dir=1){
 const from=dir>0?0:68,to=dir>0?68:0;
 S={...origin,mode:'running',station:from,pos:200,reverse:1,visualTime:0,paused:false,audio:false,music:false,loco:'ВЛ10',job:{from,to,dir,count:8,cargo:2,pay:3500,km:380.3,demand:1,yardSeed158:seed}};
 traffic4={...traffic4,seed,key:from+':'+to+':0',bots:[],serial:0,interlocks:{},commuterThroats040:{},alifeRetry318:{},alifeNextPhysical318:0};
 playerRoute11={stationId:-1,lane:null,trackNo:0,assigned:false};closeModal();menuReturn4=false;
}
prepare();const t0=performance.now(),first=JSON.stringify(alifeRows318(0,seed));
for(let t=0;t<=10800;t+=4){
 const rows=alifeRows318(t,seed);maxRows=Math.max(maxRows,rows.length);
 for(const r of rows){
  total++;seenPhases.add(r.phase);routes.add(r.from+':'+r.to);directions.add(r.dir);
  if(r.kind==='f')cargo.add(r.cargo);
  chk(!stops[r.from].op&&!stops[r.to].op&&r.from!==r.to&&r.dir===Math.sign(stops[r.to].km-stops[r.from].km),'invalid route');
  chk((r.km-stops[r.from].km)*r.dir>=-1e-8&&(stops[r.to].km-r.km)*r.dir>=-1e-8&&r.inSeconds>0,'invalid time or position');
 }
}
const scheduleMs=performance.now()-t0;
const admitted=[],negative=[],aspects=[];
for(const o of [1,-1])for(const kind of ['p','f']){
 let chosen=null;
 for(let t=10;t<=7200&&!chosen;t+=9){
  for(const row of alifeRows318(t,seed)){
   if(row.phase!=='transit'||row.kind!==kind||row.dir*o!==-1)continue;
   prepare(o);S.visualTime=t;
   // Position the observer 3030 scene metres away from the nearer endpoint.
   const z=row.km*WORLD_PER_KM*o,dir=row.dir*o,n=length4(row.count,'ВЛ10');
   const front=z+dir*(AI_VIEW4+TRAFFIC_PORTAL_PAD037+85);
   S.pos=front/(WORLD_PER_KM*o);
   if(S.pos<.4||S.pos>379.9)continue;
   const start=rngDummy318(traffic4);chk(!alifeTryPortal318(1,kind),'same-direction guard failed');
   const b=alifeTryPortal318(dir,kind);
   if(!b){chk(traffic4.serial===start.serial&&traffic4.bots.length===0&&!S.job.alifeAdmitted318,'failed gate mutated physical traffic');continue}
   chk(b.from===row.from&&b.to===row.to||b.alifeRun318!==row.key+':'+row.cycle,'lifted route mismatch');
   chk(trafficPortalAllowed037(b)&&botConsistOnPhysicalRail1212(b)&&!overlapPlayer1211(b,0),'admitted physical overlap/teleport');
   chk(kind==='p'?isCommuterEmu040(b):!passengerJob033(b),'wrong class');
   const distance=trafficDistance037(b),run=b.alifeRun318,book=S.job.alifeAdmitted318,expected=Object.keys(book)[0];
   chk(distance>AI_VIEW4+TRAFFIC_PORTAL_PAD037&&distance<AI_VIEW4+TRAFFIC_DESPAWN_PAD037,'out of portal annulus');
   maxBook=Math.max(maxBook,Object.keys(book).length);
   const payload=JSON.parse(JSON.stringify(S)),before=JSON.stringify(alifeRows318());
   chk(!alifeTryPortal318(dir,kind),'one-live cap ignored');negative.push('one live / opposite only '+[o,kind]);
   // Continue should preserve planning and the already admitted cycle, even though
   // physical stock (like before) is rebuilt by the actual game.
   restore(payload);chk(JSON.stringify(alifeRows318())===before&&S.job.alifeAdmitted318[expected]===book[expected],'restore changed clock or booking');
   traffic4.bots=[];traffic4.alifeRetry318={};
   const again=alifeTryPortal318(dir,kind);chk(!again||again.alifeRun318!==run,'duplicate after Continue');
   chosen={o,kind,distance,run};admitted.push(chosen);break;
  }
 }
 chk(chosen,'no promotion from a real existing portal '+[o,kind]);
}
function rngDummy318(t){return {serial:t.serial}}
for(const o of [1,-1]){
 prepare(o);const frontier=playerFront4();
 // A row that is actually in view can never force a physical bot through the shared portal.
 const kind='f',row=alifeRows318(213,seed).find(x=>x.kind===kind&&x.phase==='transit'),b={id:1,z:frontier,dir:row.dir*o,count:4,loco:'ВЛ10',cargo:row.cargo};
 chk(!trafficPortalFind037(b,frontier,row),'inside visible area admitted');negative.push('visible '+o);
 // Occupancy at the same out-of-sight position also vetoes the exact branch.
 for(let t=0;t<900;t+=8){
  const r=alifeRows318(t,seed).find(x=>x.kind==='f'&&x.phase==='transit'&&x.km>25&&x.km<350);
  if(!r)continue;
  const z=r.km*WORLD_PER_KM*o;
  S.pos=(z-(AI_VIEW4+TRAFFIC_PORTAL_PAD037+280)*r.dir*o)/WORLD_PER_KM*o;
  const b={id:2,z,dir:r.dir*o,count:4,loco:'ВЛ10',cargo:r.cargo,wait:0,speed:0};
  if(!trafficPortalFind037(b,z,r))continue;
  traffic4.bots=[b];
  const duplicate={...b,id:3};chk(!trafficPortalFind037(duplicate,z,r),'blocked portal accepted duplicate');
  negative.push('occupied '+o);break;
 }
 // Occupied feed still cannot exceed the existing bot cap.
 traffic4.bots=Array.from({length:15},()=>({done:false,dir:1}));chk(alifeTryPortal318(1,'f')===null,'cap bypass');
 negative.push('cap '+o);
}
prepare();
const f=playerFront4(),lookX=trackX(f),lookY=trackHeight(f)+5,mock={id:1,z:f+3020,dir:1,count:4,loco:'ВЛ10',cargo:2};
const oldGL=GL,oldCamera=cameraView3D,oldView=trainView065;
GL={};cameraView3D=()=>({eye:[lookX,lookY,0],matrix:multiply(perspective(Math.PI/3,1,.4,5200),lookAt([lookX,lookY,0],[lookX,lookY,42]))});
chk(!alifeHiddenAtPortal318(mock,f),'camera-visible portal was accepted');negative.push('camera visible');
cameraView3D=()=>({eye:[lookX,lookY,0],matrix:multiply(perspective(Math.PI/3,1,.4,5200),lookAt([lookX,lookY,0],[lookX,lookY,-42]))});
chk(alifeHiddenAtPortal318(mock,f)&&trainView065===oldView,'camera rejection altered rendering state');
cameraView3D=oldCamera;GL=oldGL;
prepare();const valid=S.job;restore({...S,job:{...valid,alifeAdmitted318:{f0:4,p0:-1,p1:7,f2:Infinity,p5:2,garbage:12}}});
chk(JSON.stringify(S.job.alifeAdmitted318)==='{"f0":4,"p5":2}','unsafe save keys leaked');
chk(alifeDispatchHTML318().includes('Фоновый график всей линии · 56'),'missing dispatch readout');
({rows:maxRows,total,routes:routes.size,phases:[...seenPhases],directions:[...directions],cargo:cargo.size,scheduleMs,admitted,negative})
`,c);
console.log(JSON.stringify(result));
assert.equal(result.rows,56);assert.equal(result.routes,54);assert.equal(result.phases.length,7);assert.equal(result.cargo,10);
assert.equal(result.admitted.length,4);assert.equal(result.negative.length,11);

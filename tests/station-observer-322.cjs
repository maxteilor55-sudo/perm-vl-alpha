const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
const which=(process.env.PERM_STATION_MATRIX==='all'?null:[0,1,2,6,16,24,47,63,68]);
const frustum=process.env.PERM_STATION_FRUSTUM==='1';
c.window=c;c.globalThis=c;
const answer=vm.runInNewContext(script+'\nconst selected='+JSON.stringify(which)+'; const frustum='+JSON.stringify(frustum)+';\n'+`
const rows=[],errors=[];if(frustum){GL={};renderAspect=411/914;camera3D.mode=0}let seed=247209304;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
for(const st of stops.filter(st=>!selected||selected.includes(st.id))){
 const dir=st.id>34?-1:1,from=dir>0?0:68,to=dir>0?68:0,q=freshGameState4(),cargo=st.op?passengerCargoId033:4;
 S={...q,station:from,pos:st.km,loco:'ВЛ10',time:825,season:3,quality:'low',audio:false,music:false,paused:false,mode:'running',auto:false,reverse:1,careerStarted:true};
 S.job={...quote(to,cargo,8),from,to,dir,count:8,cargo,km:380.3,yardSeed158:282229748+17*st.id};closeModal();setControls(0,100);resetTraffic4();
 const add=new Set(),passed=new Set();let lateMove=false,maxCount=0,nearAdmitted=0;
 for(let tick=0;tick<(frustum?1600:1200);tick++){
  const priorZ=new Map(traffic4.bots.map(b=>[b.id,b.z]));update(.15);const now=S.visualTime,center=st.km*WORLD_PER_KM*dir;
  if(!S.job||S.mode!=='running'||Math.abs(S.pos-st.km)>1e-8||tick%8===0&&collisionBot14()){errors.push([st.id,'player',tick,S.pos,S.mode]);break;}
  maxCount=Math.max(maxCount,traffic4.bots.length);
  const added=traffic4.bots.filter(b=>!b.done&&b.idleService322!=null);if(added.length>1)errors.push([st.id,'observer cap',tick,added.length]);
  for(const b of traffic4.bots){
   if(b.done)continue;const before=priorZ.get(b.id),d=Math.abs(b.z-center);
   if(b.idleService322===st.id&&!add.has(b.id)){
    add.add(b.id);const outer=trafficPortalAllowed037(b);
    if(!outer)nearAdmitted++;
    const allowed=outer||frustum&&!st.op&&b.dir<0&&typeof idlePortalFits324==='function'&&idlePortalFits324(b,playerFront4(),false);
    if(before===undefined&&(!allowed||!alifeHiddenAtPortal318(b,playerFront4())||!botConsistOnPhysicalRail1212(b)||b.id<1000001))errors.push([st.id,'unsafe new',b.id])
   }
   if(before!==undefined&&(before-center)*(b.z-center)<0)passed.add(b.id);
   if(d<700&&b.speed>2&&before!==undefined&&Math.abs(before-b.z)>.1&&now>=90)lateMove=true;
  }
 }
 const events=[...(traffic4.stationMovements300||[]),...(traffic4.commuterEvents040||[])].filter(x=>x.stationId===st.id);
 rows.push({id:st.id,name:st.name,halt:st.op,dir,lateMove,passed:passed.size,arr:events.filter(e=>e.kind==='arrival').length,dep:events.filter(e=>e.kind==='departure').length,admitted:add.size,nearAdmitted,maxCount});
}
if(typeof idleStation322==='function'){
 S.auto=true;if(idleStation322())errors.push(['autopilot classified idle']);
 S.auto=false;S.speed=3;if(idleStation322())errors.push(['moving train classified idle']);
 S.speed=0;S.throttle=1;if(idleStation322())errors.push(['traction request classified idle']);
}
({rows,errors})
`,c,{timeout:270000});
assert.equal(answer.errors.length,0,JSON.stringify(answer.errors.slice(0,12)));
assert.equal(answer.rows.length,which?which.length:69);
console.log(JSON.stringify({n:answer.rows.length,late:answer.rows.filter(r=>r.lateMove).length,admitted:answer.rows.reduce((x,r)=>x+r.admitted,0),rows:answer.rows}));

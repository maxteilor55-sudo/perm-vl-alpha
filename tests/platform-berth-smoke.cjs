const {chromium}=require('playwright');const {strict:assert}=require('node:assert');const {resolve}=require('path');
(async()=>{let b=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});let p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});try{
const errors=[];p.on('pageerror',e=>errors.push(e.message));
await p.goto(process.env.PERM_URL||('file://'+resolve(process.argv[2]||'/tmp/perm-berth-test.html')));
await p.locator('#menuFullRoute').tap();await p.locator('#cargoSelect').selectOption(await p.evaluate(()=>String(passengerCargoId033)));
await p.locator('#destSelect').selectOption('24');await p.locator('#locoSelect').selectOption('2ЭС10');await p.locator('#countSelect').selectOption('8');await p.locator('#acceptBtn').tap();
await p.evaluate(()=>{S.time=669;S.paused=false;S.speed=0;S.audio=false;for(let i=0;S.mode==='coupling'&&i<120;i++)update(.1);updateUI()});
const initial=await p.evaluate(()=>({p:S.pos,f:playerFront4(),loco:S.loco,count:S.job.count,sig:nextSignal4()}));
assert.equal(initial.p,0);assert.equal(initial.count,8);assert.equal(initial.loco,'2ЭС10');
await p.locator('#unloadBtn').tap();
const r=await p.evaluate(()=>{
 const front=playerFront4(),perm=stops[0],tx=S.job.boarding061;
 const m=framePlayerDoors064(front),p=paxSlabs061(perm,1).find(p=>p.berth150);
 if(!tx||tx.visitKind063!=='origin'||tx.on||tx.off)throw Error('origin recycled boarding money');
 if(m.visual.length!==16||m.bySlot.size!==8||Array.from(m.bySlot.values()).some(g=>g.length!==2))throw Error('Not all eight physical paired coach doors: '+m.visual.length);
 for(const d of m.visual){
  if(d.slab.index!==p.index||!(d.gap>.16&&d.gap<.8)||Math.abs(d.px-paxDeckX150(p,d.pz))>p.width/2)throw Error('Cross-track / off-platform actor doorway');
 }
 return {platform:p.length,neighborPosition:p.z,visual:m.visual.length,doorSides:[...new Set(m.visual.map(a=>a.physicalSide))],sig:nextSignal4(),f:front,p:S.pos};
});
assert.equal(r.f,initial.f);assert.equal(r.p,initial.p);assert.equal(r.sig.distance,initial.sig.distance);assert.equal(r.sig.aspect,initial.sig.aspect);
await p.waitForFunction(()=>sceneryActive4?.platforms?.some(p=>p.stationId===0&&p.berth150),{}, {timeout:30000});
const pop=await p.evaluate(()=>{
 const f=playerFront4(),all=sceneryActive4.platforms,doors=activeAmbientDoors062(f),people=selectAmbientPeople062(all,24,315,f,playerTrackX4(f),doors);
 return {all:people.length,onBerth:people.filter(r=>r.p.stationId===0&&r.p.berth150).length};
});
assert(pop.onBerth>=7&&pop.all<=24,JSON.stringify(pop));
await p.screenshot({path:'/tmp/perm-berth-granit.png'});
await p.evaluate(()=>save());await p.reload();
await p.locator('#menuContinue').tap();
const rr=await p.evaluate(()=>({p:S.pos,armed:!!S.job?.boarding061,slots:framePlayerDoors064(playerFront4())?.bySlot.size}));
assert.deepEqual(rr,{p:0,armed:true,slots:8});
const matrix=await p.evaluate(()=>{
 const original={job:S.job,loco:S.loco,pos:S.pos},table=[];
 for(const st of stops.filter(st=>!st.op))for(const dir of [-1,1]){
  const berth=paxSlabs061(st,dir).find(s=>s.berth150);
  if(!berth)throw Error('missing berth '+st.name+dir);
  S.loco='2ЭС10';S.job={from:st.id,to:dir===1?68:0,count:8,cargo:passengerCargoId033,dir};S.pos=st.km;
  const front=st.km*WORLD_PER_KM*dir,raw=playerDoorMatches150(st,front,true),sides=[-1,1].map(s=>raw.filter(d=>d.physicalSide===s&&d.slab.index===90));
  if(!sides.some(s=>s.length===16))throw Error('missing full passenger coverage at '+st.name+' '+dir+' '+sides.map(x=>x.length));
  let min=Infinity;
  for(let dz=-berth.length*.5;dz<=berth.length*.5;dz+=.51){
   const z=berth.z+dz,x=paxDeckX150(berth,z),rails=clearanceRails034(z,dir,st);
   for(const sp of serviceSpurs039(st))rails.push(trackX(z)+spurOffset039(st,z,dir,sp));
   min=Math.min(min,...rails.filter(Number.isFinite).map(r=>Math.abs(r-x)-berth.width*.5));
  }
  if(!Number.isFinite(min)||min<2.025)throw Error('intrudes rail envelope at '+st.name+' '+dir+': '+min);
  table.push({id:st.id,dir,clearance:min});
 }
 Object.assign(S,original);
 return {scenarios:table.length,railClearance:Math.min(...table.map(q=>q.clearance))};
});
assert.deepEqual(errors,[]);
console.log({visible:r,pop,reloaded:rr,matrix});
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
const crypto=require('node:crypto');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:411,height:680},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8519/perm-vl-open-doors/');
 for(const emu of [true,false]){
 const test=await p.evaluate(emu=>{
  const st=stops.find(s=>s.name==='Ферма');restore({...S,job:{from:0,to:24,count:4,cargo:passengerCargoId033,pay:3500,passengerAll044:emu},mode:'running',speed:0,throttle:0,pos:st.km});
  S.pos=localGoal044(st);closeModal();S.paused=true;traffic4.bots=[];updateTraffic=()=>{};updateUI();
  S.time=780;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';
  const target=S.pos;
  let front=playerFront4(),doors=playerBoardingDoors061(st,front);
  for(let i=1;i<=80&&!doors.length;i++){S.pos=target+(i%2?1:-1)*Math.ceil(i*.5)/WORLD_PER_KM;front=playerFront4();doors=playerBoardingDoors061(st,front)}

  if(!doors.length||doors.some(d=>d.emu!==emu||d.gap>1.10))throw Error('wrong side/gap '+JSON.stringify({want:emu,is:localPax044(S.job),doors,lanes:stationOffsetsFor4(st.id),platforms:paxSlabs061(st,1).length}));
  const d=doors[0],j=S.job;
  j.boarding061=paxVisitPlan061(j,st.id,doors.length,3514);S.passengerStopId=st.id;S.passengerAlight=.2;S.speed=0;
  const frame=framePlayerDoors064(front),slot=d.slot;
  if(frame.bySlot.get(slot)[0].dx!==d.dx)throw Error('wrong door mapped');
  if(emu){
   const parts=emuConsist040({loco:S.loco,count:j.count}),part=parts[slot];
   if(emuDoorOffsets061(part.kind,part.lead)[d.index]!==d.localZ)throw Error('offset changed');
  }else if(d.localZ!==[-5.39,5.39][d.index])throw Error('wrong coach offset');
  S.speed=1;if(framePlayerDoors064(front))throw Error('moving open');S.speed=0;
  const far=framePlayerDoors064(front+500);if(far?.doors.length)throw Error('wrong platform open');
  const localStart=S.passengerAlight,phase={short:doorMotion064(localStart,10,emu),open:doorMotion064(1,10,emu),close:doorMotion064(9.8,10,emu),shut:doorMotion064(10,10,emu)};
  const normal=paxTxnEvents061(j.boarding061),end=normal.doneAt;
  camera3D.mode=0;
  document.head.insertAdjacentHTML('beforeend','<style>header,#hud,.routebar,.dispatch,#permFlashCard165,#pauseBadge,.control-dock,.cab-quick,.route-strip,.perm-cockpit,.hud{visibility:hidden!important}</style>');
  cameraView3D=(_,aspect)=>{
   const eye=[d.x+d.dx*6,d.y+1.98,d.z-front+d.dz*6+2.55],target=[d.x-d.dx*.08,d.y+1.03,d.z-front];
   return {eye,target,matrix:multiply(perspective(Math.PI/4.0,aspect,.34,5200),lookAt(eye,target))};
  };
  window.showDoor=(time)=>{
   S.passengerAlight=time;lastRenderSignature=''; const writes=[],gl=GL,set=gl.uniform4fv;
   gl.uniform4fv=function(loc,values){if(loc===loc3D['uDoorAperture[0]'])writes.push(Array.from(values));return set.call(this,loc,values)};
   try{draw()}finally{gl.uniform4fv=set}
   return {gl:GL.getError(),writes,verts:boardingMesh061?.count/9||0};
  };
  return {emu,phase,end,d:{slot,x:d.localZ,side:d.side,doors:doors.length}};
 },emu);
 assert(test.phase.short>0&&test.phase.short<1);
 assert.equal(test.phase.open,1);
 assert(test.phase.close>0&&test.phase.close<1);
 assert.equal(test.phase.shut,0);
 const images=[];
 for(const [label,t] of [['closed',0],['half',.4],['open',1],['closing',test.end-.18]]){
  const res=await p.evaluate(t=>showDoor(t),t);assert.equal(res.gl,0);
  assert.equal(res.writes.length,label==='closed'?0:test.d.doors*2);
  if(label!=='closed'){
   assert.deepEqual(res.writes.at(-1),new Array(16).fill(0));assert(res.verts>100);
   assert(res.writes.some(row=>row[0]===test.d.side&&Math.abs(row[1]-test.d.x)<.001));
  }
  const cap=await p.screenshot({path:'/tmp/perm-door-'+(emu?'ed4m':'coach')+'-'+label+'.png'});
  images.push(crypto.createHash('sha256').update(cap).digest('hex'));
 }
 assert.equal(new Set(images).size,4);
 const same=await p.evaluate(emu=>{
   const d=framePlayerDoors064(playerFront4()).doors[0],uniform=loc3D['uDoorAperture[0]'],draws=[];
   const gl=GL,old=gl.uniform4fv;
   gl.uniform4fv=function(loc,data){if(loc===uniform)draws.push([...data]);return old.call(this,loc,data)};
   try{
    const p=emu?emuConsist040({loco:S.loco,count:S.job.count})[d.slot]:null;
    const model=p?emuModel040(p.kind,p.lead):model3D('wagon',0);
    const opposite={...d,localZ:-d.localZ,side:-d.side};
    instance3DPose4(model,playerFront4(),0,p?.flip||0,[d,opposite]);
    return [draws,GL.getError()]
   }finally{gl.uniform4fv=old}
 },emu);
 assert.equal(same[1],0);
 assert.equal(same[0][0][0],test.d.side);
 assert.equal(same[0][0][4],-test.d.side);
 assert(Math.abs(same[0][0][5]+test.d.x)<.001);
 assert(same[0][1].every(v=>v===0));
 console.log(test);
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

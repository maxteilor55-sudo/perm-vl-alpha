const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:670,height:415},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8525/perm-vl-all-doors/');
 for(const emu of [true,false]){
 const test=await p.evaluate(emu=>{
   const st=stops.find(s=>s.name==='Ферма');restore({...S,job:{from:0,to:24,count:4,cargo:passengerCargoId033,pay:3500,passengerAll044:emu},mode:'running',speed:0,throttle:0,pos:st.km});
   S.pos=localGoal044(st);closeModal();S.paused=true;traffic4.bots=[];updateTraffic=()=>{};updateUI();
   S.time=780;S.season=1;S.weather=false;S.weatherMode='clear';S.quality='low';
   if(!GL&&!init3D())throw Error('Missing GL');
   const target=S.pos,j=S.job;let front=playerFront4(),doors=playerBoardingDoors061(st,front);
   for(let i=1;i<=80&&!doors.length;i++){S.pos=target+(i%2?1:-1)*Math.ceil(i*.5)/WORLD_PER_KM;front=playerFront4();doors=playerBoardingDoors061(st,front)}
   if(!doors.length||doors.some(d=>d.emu!==emu||d.gap>1.10))throw Error('fixture has no platform-safe apertures');
   j.boarding061=paxVisitPlan061(j,st.id,doors.length,3514);S.passengerStopId=st.id;S.passengerAlight=.2;S.speed=0;
   const frame=framePlayerDoors064(front),slots=emu?emuConsist040({loco:S.loco,count:j.count}):Array.from({length:j.count},()=>({flip:0}));
   const expected=slots.length;
   if(frame.bySlot.size!==expected||frame.visual.length!==expected*2)throw Error('missing car doors');
   for(const [i,group] of frame.bySlot.entries()){
    if(group.length!==2||group[0].localZ===group[1].localZ)throw Error('not both entrances in car '+i);
    for(const d of group)if(d.side*(Math.cos(slots[i].flip||0)<0?-1:1)!==frame.platformSide)throw Error('opposite side opened at '+i);
   }
   if(frame.doors.length!==doors.length||frame.doors.some((d,i)=>d.slot!==doors[i].slot||d.localZ!==doors[i].localZ||d.px!==doors[i].px))throw Error('actor aperture changed');
   if(allDoorsForSide068(front,[]).visual.length)throw Error('opening without platform');
   const back=frame.bySlot.get(expected-1);
   const cx=(doors[0].x+back[0].x)*.5,cz=(doors[0].z+back[0].z)*.5,y=trackHeight(cz),side=frame.platformSide;
   S.speed=1;if(framePlayerDoors064(front))throw Error('doors opened while moving');S.speed=0;
   const normal=paxTxnEvents061(j.boarding061),end=normal.doneAt;
   camera3D.mode=0;
   const cam=()=>{const eye=[cx+side*58,y+6.6,cz-front+9],target=[cx,y+2.60,cz-front];
    return {eye,target,matrix:multiply(perspective(Math.PI/3,670/415,.34,5200),lookAt(eye,target))};};
   cameraView3D=cam;
   window.showAllDoors=(time)=>{
    S.passengerAlight=time;lastRenderSignature=''; const writes=[],gl=GL,set=gl.uniform4fv;
    gl.uniform4fv=function(loc,values){if(loc===loc3D['uDoorAperture[0]'])writes.push(Array.from(values));return set.call(this,loc,values)};
    try{draw()}finally{gl.uniform4fv=set}
    return {error:GL.getError(),writes,verts:boardingMesh061?.count/9||0};
   };
   return {emu,expected,end,actorDoors:doors.length,globalSide:side,tailLocalSide:back[0].side};
 },emu);
 assert(test.expected>=4);assert(test.actorDoors<=4);
 if(emu)assert.equal(test.tailLocalSide,-test.globalSide);
 for(const [label,t] of [['closed',0],['open',1],['closing',test.end-.18]]){
  const res=await p.evaluate(t=>showAllDoors(t),t);assert.equal(res.error,0);assert.equal(res.writes.length,label==='closed'?0:test.expected*2);
  if(label!=='closed'){
   const shown=res.writes.filter(a=>a[0]);
   assert.equal(shown.length,test.expected);
   assert(shown.every(a=>a[0]===a[4]&&a[1]!==a[5]&&a[8]===0&&a[12]===0));
  }
  await p.screenshot({path:'/tmp/perm-all-doors-'+(emu?'ed4m':'coach')+'-'+label+'.png'});
 }
 console.log(test);
 }
 assert.deepEqual(errors,[]);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

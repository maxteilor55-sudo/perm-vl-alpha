const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 const check=(v,m)=>{if(!v)throw Error(m)};
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-local-test.html'),{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>{S.job=null;S.mode='depot';S.station=0;S.pos=0;S.speed=0;S.audio=false;depot()});
 const paxId=await page.evaluate(()=>passengerCargoId033);
 await page.locator('#cargoSelect').selectOption({label:'Электричка со всеми остановками'});
 await page.locator('#destSelect').selectOption('24');
 check(await page.locator('#locoSelect').isDisabled(),'local contract fixes EMU traction base');
 await page.locator('#acceptBtn').click();
 const expect=await page.evaluate(()=>({ids:passengerPlan038(S.job).map(x=>x.id),platforms:passengerPlan038(S.job).filter(x=>stops[x.id].op).length,flag:localPax044(S.job),dir:S.job.dir}));
 check(expect.flag&&expect.ids.length===24&&expect.ids.every((id,i)=>id===i+1)&&expect.platforms>0,'every Perm→Kungur station and platform in physical order');
 await page.evaluate(()=>{update(9);resetTraffic4();traffic4.bots=[];S.audio=false;S.music=false;S.ambientSound=false;S.railSound=false;updateUI()});
 await page.locator('#paxSchedule038').click();
 check((await page.locator('#modal').innerText()).includes('1436 км')&&await page.locator('#paxSkip038').count()===0,'real schedule lists platform, skipping deliberately unavailable');
 await page.locator('#paxScheduleClose038').click();
 const motion=await page.evaluate(()=>{
  function check(v,m){if(!v)throw Error(m)}
  const stop=stops[1],goal=localGoal044(stop),oldMoney=S.money;
  check(!passengerPlatform036(stop),'cannot open before actual platform');
  S.pos=goal-.62;S.speed=63;S.auto=true;S.throttle=0;
  traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;
  let max=0,steps=0;
  for(let i=0;i<2200&&S.passengerAlight===0;i++){
   const x=S.pos;update(.09);max=Math.max(max,Math.abs(S.pos-x));steps++;
   if(!S.job)break;
  }
  check(S.job&&S.passengerStopId===1&&S.passengerAlight>0&&S.speed===0&&localDoorsAligned044(stop),'physical autovod stop at first minor platform');
  check(S.money===oldMoney&&S.completed===0&&max<.012,'no teleport or payout on approach');
  update(3);S.paused=true;save();
  return {stop:S.passengerStopId,timer:S.passengerAlight,steps,money:S.money,onboard:paxTotals038(S.job).onboard,hasVoice:paxVoiceTokens041(localPlayerEvents044()[0],0).includes('s1')};
 });
 check(motion.hasVoice,'PA token matches actually reached minor platform');
 await page.reload({waitUntil:'domcontentloaded'});
 const after=await page.evaluate(()=>({stop:S.passengerStopId,timer:S.passengerAlight,money:S.money,flag:localPax044(S.job)}));
 check(after.stop===motion.stop&&after.timer===motion.timer&&after.flag&&after.money===motion.money,'reload mid platform dwell');
 const reverse=await page.evaluate(()=>{
  function check(v,m){if(!v)throw Error(m)}
  menuReturn4=false;closeModal();S.paused=false;S.throttle=0;S.auto=false;for(let i=0;i<6000&&S.passengerAlight;i++)update(.05);
  check(S.job.passengerStops[0]===1&&paxTotals038(S.job).total>motionFallback(),'small platform boards riders');
  function motionFallback(){return passengers033(S.job.count,S.job.demand)}
  S.pos=stops[24].km;S.speed=0;unload();check(S.completed===0&&S.job,'cannot skip to terminal and collect');
  const j={from:5,to:0,cargo:passengerCargoId033,count:4,pay:3500,demand:1,passengerAll044:true};
  restore({...S,reverse:1,station:5,pos:stops[5].km,job:j,mode:'running',speed:0,throttle:0,brake:0,air:0,elapsed:0,passengerAlight:0,passengerStopId:-1});
  closeModal();S.paused=false;S.auto=true;S.throttle=0;
  const order=passengerPlan038(S.job).map(p=>p.id);check(order.join()==='4,3,2,1,0','reverse route all stops');
  const next=stops[4],goal=localGoal044(next);
  S.pos=goal+.58;S.speed=54;resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;
  for(let i=0;i<2200&&S.passengerAlight===0;i++)update(.09);
  check(S.passengerAlight>0&&S.passengerStopId===4&&S.speed===0,'reverse physical autovod stop '+JSON.stringify({pos:S.pos,goal,speed:S.speed,reverse:S.reverse,id:S.passengerStopId,stop:nextPassengerStop038()?.id,dir:S.job?.dir,signal:nextSignal4()}));
  return {order,stopped:S.passengerStopId,selections:localPlatformSpan044(next)};
 });
 const extra=await page.evaluate(()=>{
  function check(v,m){if(!v)throw Error(m)}
  const j={from:0,to:24,cargo:passengerCargoId033,count:4,pay:4800,demand:1,passengerAll044:true};
  restore({...S,station:0,pos:0,job:j,mode:'running',speed:0,throttle:0,brake:0,air:0,elapsed:0,passengerAlight:0,passengerStopId:-1});
  closeModal();S.paused=false;S.auto=true;S.throttle=0;S.audio=false;resetTraffic4();traffic4.bots=[];
  traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;
  const before=S.completed;let elapsed=0,trace=[];
  for(let i=0;i<44000&&S.job;i++){
   const id=S.passengerStopId;update(.10);elapsed+=.1;
   if(S.passengerStopId>=0&&id!==S.passengerStopId)trace.push(S.passengerStopId);
  }
  check(trace.join()===Array.from({length:24},(_,i)=>i+1).join(),'continuous full Perm→Kungur stops in order '+trace.join()+' at '+S.pos+' next '+nextPassengerStop038()?.id);
  check(S.completed===before+1&&!S.job,'continuous local job paid exactly once');
  restore({...S,station:0,pos:0,job:{from:0,to:24,cargo:passengerCargoId033,count:4,pay:3500},mode:'running',speed:0,throttle:0});
  check(!localPax044(S.job)&&passengerPlan038(S.job).every(p=>!stops[p.id].op)&&passengerPlan038(S.job).length<24,'express unchanged, legacy not converted');
  return {trace,elapsed:Math.round(elapsed)};
 });
 const red=await page.evaluate(()=>{
  function check(v,m){if(!v)throw Error(m)}
  const job={from:0,to:5,cargo:passengerCargoId033,count:4,pay:3500,passengerAll044:true};
  restore({...S,station:0,pos:2.55,job,reverse:1,mode:'running',speed:0,throttle:0,air:0,brake:0});
  closeModal();S.paused=false;S.auto=true;resetTraffic4();traffic4.bots=[];traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));traffic4.nextPortal037=Infinity;
  let sig=nextSignal4(),z=sig.z;
  check(sig.kind==='block','red fixture contains real line block '+sig.kind);
  S.pos=(z-14)/WORLD_PER_KM;
  traffic4.bots=[{id:403,z:z+179,dir:1,speed:0,wait:200,count:4,cargo:0,loco:'ВЛ10',from:0,to:5,departStation:0,arriveStation:5,departLane:PLAYER_LANE4,arriveLane:PLAYER_LANE4,routeMode:'main',routeState:'parked',committedPath036:true}];
  S.speed=65;
  check(nextSignal4().aspect==='red','actual occupied block shows red');
  let right=playerFront4();
  for(let i=0;i<200;i++){update(.07);right=Math.max(right,playerFront4());}
  check(right<z&&S.speed===0&&S.job,'local autovod respects actual red without collision or authority bypass '+(z-right));
  return Math.round(z-right);
 });
 check(red>=1,'real red gap remains');
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log({expect,motion,reverse,extra,red});
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

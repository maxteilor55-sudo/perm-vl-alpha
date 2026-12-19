const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 const check=(v,m)=>{if(!v)throw Error(m)};
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-yard-stock-test.html'),{waitUntil:'domcontentloaded'});
 await page.evaluate(()=>{S.job=null;S.mode='depot';S.station=0;S.pos=0;S.audio=false;depot()});
 await page.locator('#destSelect').selectOption('24');
 await page.locator('#acceptBtn').click();
 const cold=await page.evaluate(()=>{
  const parked=yardStockLive045().filter(b=>b.yardStock045.station===0);
  return {count:parked.length,real:parked.every(b=>botConsistOnPhysicalRail1212(b)&&!overlapPlayer1211(b,33)&&b.wait>0&&b.yardStock045.cold),
   tracks:parked.map(b=>b.departLane),startMode:S.mode,hit:!!collisionBot14()};
 });
 check(cold.count>=1&&cold.real&&!cold.hit&&cold.startMode==='coupling','actual cold start yard stock added before running draw');
 const out=await page.evaluate(()=>{
  function check(v,m){if(!v)throw Error(m)}
  const st=stops[24],center=st.km*WORLD_PER_KM;
  const setup=pos=>{
   closeModal();check(restore({...S,job:{from:0,to:68,cargo:2,count:4,pay:3500},station:0,pos,speed:0,throttle:0,brake:0,air:0,mode:'running',audio:false,paused:false}),'yard fixture');
   closeModal();S.paused=false;
   resetTraffic4();traffic4.bots=[];traffic4.interlocks={};traffic4.nextPortal037=Infinity;
   traffic4.seen=new Set(stops.map(st=>'ops12:'+st.id));
   playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
   dispatcher12={stationId:-1,lane:null,trackNo:0,reason:'',issuedAt:-1,serial:0};
  };
  setup(st.km-.38);
  check(stageYard045(st)===0&&yardStockLive045().length===0,'live nearby injection is forbidden');
  setup(st.km-17.4);S.quality='low';
  lookAheadYards045();
  let parked=yardStockLive045().filter(b=>b.yardStock045.station===st.id);
  check(parked.length===1&&parked.every(b=>!b.yardStock045.cold&&trafficPortalAllowed037(b)&&trafficDistance037(b)>AI_VIEW4+TRAFFIC_DESPAWN_PAD037),'pre-staged real stock outside visibility survives farther than normal despawn');
  check(stageYard045(st)===0&&yardStockLive045().length<=yardStockCap045(),'no duplicate staging, low quality budget');
  const bot=parked[0],bornZ=bot.z;
  for(let i=0;i<80;i++){S.visualTime+=.25;updateTraffic(.25);}
  check(traffic4.bots.includes(bot)&&bot.z===bornZ&&bot.speed===0&&bot.yardStock045.due==null,'yard retains offscreen and does not teleport');
  const reservedLane=bot.departLane;
  S.pos=st.km-2.6;S.visualTime+=.15;updateTraffic(.15);
  check(bot.z===bornZ&&bot.departLane===reservedLane&&bot.speed===0&&Number.isFinite(bot.yardStock045.due),'same stock, same physical berth, now visible on approach');
  check(stationPlayerLanes12(st).filter(l=>!routeBlockers14(st,l).length).length>=2,'two reception options remain');
  const blocker={id:bot.id+1,z:bot.z+bot.dir*184,dir:bot.dir,speed:0,wait:200,count:4,cargo:0,loco:'ВЛ10',
   from:st.id,to:bot.to,departStation:st.id,arriveStation:bot.to,departLane:bot.departLane,arriveLane:bot.arriveLane,routeState:'parked',routeMode:'siding',committedPath036:true};
  traffic4.bots.push(blocker);S.visualTime=Math.max(bot.yardStock045.due,bot.yardStock045.readyAt)+2;updateTraffic(.05);
  check(bot.z===bornZ&&bot.routeState==='awaiting_slot'&&!overlapOnTrack1211(bot,blocker,0),'held under occupied departure path');
  trafficPanel4();check($('modal').textContent.includes('Станционная очередь'),'real yard duty visible in dispatch panel');closeModal();S.paused=false;
  traffic4.bots=traffic4.bots.filter(b=>b!==blocker);
  let largest=0;
  for(let i=0;i<180;i++){
   const prev=bot.z;S.visualTime+=.08;updateTraffic(.08);largest=Math.max(largest,Math.abs(bot.z-prev));
  }
  check(bot.yardStock045.phase==='released'&&Math.abs(bot.z-bornZ)>12&&largest<2,'actual traction after release, no pop or warp');
  return {station:st.name,train:bot.id,departedMetres:Math.round(Math.abs(bot.z-bornZ)),largest};
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log({cold,out});
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

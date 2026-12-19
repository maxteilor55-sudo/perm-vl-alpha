const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8554/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').waitFor({state:'visible',timeout:14500});
  const result=await p.evaluate(()=>{
   const origin=stops[68],cargo=cargoTypes.findIndex(x=>x.type==='tank'),segments=[],cases=[],fail=[];
   const route=(seed,dir=-1,from=68,to=0)=>({from,to,dir,count:32,cargo,yardSeed158:seed,km:380.3});
   S.loco='2ЭС10';S.mode='running';S.paused=true;S.quality='high';S.season=3;
   const touching=(bot)=>{const a=trainPose037(playerFront4(),1,S.loco,32),b=trainPose037(bot.z,bot.dir,bot.loco,bot.count,bot);return a.some(x=>b.some(y=>bodyContacts037(x,y)))};
   for(const dir of [-1,1])for(let seed=1;seed<=180;seed++){
    const from=dir<0?68:0,to=dir<0?0:68;
    S.job=route(seed,dir,from,to);S.station=from;S.pos=stops[from].km;S.speed=0;S.visualTime=0;S.reverse=1;
    resetTraffic4();
    const local=traffic4.bots.filter(b=>!b.done&&b.departStation===from);
    const tankers=local.filter(b=>cargoTypes[b.cargo]?.type==='tank');
    if(tankers.length)cases.push([dir,seed,tankers[0].z,tankers[0].departLane]);
    for(const delta of [0,.02,.08,.14,.18,.20,.24,.31,.40,.55,.72,1.05,1.35,1.65,2.1,2.6,3.2]){
     S.pos=Math.min(380.3,Math.max(0,stops[from].km+delta*dir));S.speed=19;
     updatePlayerRoute11();
     for(const b of local){
      if(touching(b)||overlapPlayer1211(b,0))fail.push([dir,seed,delta,b.departLane,b.z,cargoTypes[b.cargo]?.type]);
     }
    }
   }
   // Explicitly check that mutating new stock into a longer consist preserves all original berth checks.
   const violations=[];
   for(const dir of [-1,1])for(const st of stops.filter(s=>!s.op)){
    if(st.km<15||st.km>365)continue;
    for(let i=1;i<=12;i++){
     S.job=route(i,dir,dir>0?0:68,dir>0?68:0);S.pos=st.km-11*dir;S.speed=19;S.visualTime=0;
     traffic4={key:'fixture',seed:i,bots:[],serial:i,seen:new Set(),interlocks:{}};
     ensureStationScenario11();
     for(const b of traffic4.bots)if(b.departStation===st.id&&!stationSpawnBerth165(b))violations.push([dir,st.id,i,b.id,b.count,b.z]);
    }
   }
   return {origin:[origin.id,origin.km],cases:cases.length,caseHead:cases.slice(0,8),failCount:fail.length,head:fail.slice(0,12),violations:violations.length,samples:violations.slice(0,12)};
  });
  assert.deepEqual(errors,[]);console.log(JSON.stringify(result));
  if(process.env.STRICT==='1')assert.equal(result.violations,0);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

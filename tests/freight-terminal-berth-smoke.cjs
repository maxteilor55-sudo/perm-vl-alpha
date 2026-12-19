const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const e=[];p.on('pageerror',err=>e.push(err.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8844');await p.locator('#programBoot146').waitFor({state:'hidden',timeout:45000});
 const m=await p.evaluate(()=>{
  window.requestAnimationFrame=()=>0;
  S.station=68;S.pos=stops[68].km;
  const cargo=cargoTypes.findIndex(x=>x.type==='tank');
  S.job={...quote(0,cargo<0?0:cargo,32),from:68,dir:-1};
  S.careerStarted=true;S.mode='running';S.pos=.009390099069802793;S.speed=0;S.auto=true;S.paused=false;
  menuReturn4=false;closeModal();
  const st=stops[0],lane=-48;
  S.job.reception035={requested:true,entered:true,lane};
  setPlayerRoute14(st,lane,'fixture');
  const bot=z=>({z,dir:1,count:4,loco:'ВЛ10',done:false,from:68,to:0,departStation:68,arriveStation:0,arriveLane:lane});
  traffic4.bots=[bot(490)];
  const all=freightTrackClear035(st,lane),safe=freightReceptionReady035();
  traffic4.bots=[bot(playerFront4()-10)];const blocked=freightReceptionReady035();
  traffic4.bots=[bot(490)];
  S.job.reception035.entered=false;const noTicket=freightReceptionReady035();S.job.reception035.entered=true;
  const authorizedBeforeSettlement=freightAutoRoute043(st);
  updateUI();
  return {all,safe,blocked,noTicket,authorizedBeforeSettlement,actualLane:playerRouteLane11(playerFront4()),balance:S.money};
 });
 assert.deepEqual({...m,balance:5000},{all:false,safe:true,blocked:false,noTicket:false,authorizedBeforeSettlement:false,actualLane:-48,balance:5000});
 await p.locator('#unloadBtn').tap();
 assert.equal(await p.evaluate(()=>S.completed),1);
 await p.locator('#nextJob').tap();assert.equal(await p.evaluate(()=>S.station),0);
 await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();assert.equal(await p.evaluate(()=>S.job?.from),0);
 assert.deepEqual(e,[]);console.log('PASS terminal same track, remote occupancy, blocked actual berth, missing ticket, real unload + depot + new job',m);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

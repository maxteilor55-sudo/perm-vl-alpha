const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
try {
await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-passenger/index.html'),{waitUntil:'domcontentloaded'});
const result=await page.evaluate(()=>{
 const check=(v,m)=>{if(!v)throw Error(m)};
 check(restore({...S,job:{from:0,to:5,count:4,cargo:2,pay:3500}}),'freight restore');
 check(!passengerJob033(S.job)&&S.job.cargo===2,'freight index');
 S.job=null;S.mode='depot';S.station=0;S.pos=0;S.speed=0;S.audio=false;depot();
 $('countSelect').value='32';$('cargoSelect').value=String(passengerCargoId033);contractPreview();
 check(+$('countSelect').value===8&&$('countSelect').options[4].disabled,'capacity cap');
 check($('contractTags').textContent.includes('ПАССАЖИРОВ'),'passenger preview tag');
 const j=contractQuote();check(j.pay>0&&j.count===8,'ticket quote');
 acceptJob();check(passengerJob033(S.job)&&S.mode==='coupling','passenger accept');
 const saveData=JSON.parse(JSON.stringify(S));check(restore(saveData)&&passengerJob033(S.job),'passenger restored');
 closeModal();S.paused=false;
 let bots=[],audit=[];
 for(let i=0;i<5;i++){resetTraffic4();bots.push(...traffic4.bots);audit.push(...audit1212());}
 check(bots.some(b=>passengerJob033(b)&&b.count<=6&&b.serviceType.includes('пассажирский')&&b.dwellTarget<=19),'passenger AI');
 check(bots.some(b=>!passengerJob033(b)),'freight AI');
 check(!audit.length,'track spawn audit '+audit.join(' | '));
 // Put one real commuter at braking threshold; keep it within the active world window.
 const near=stops.find(st=>st.id>2&&!st.op),start=stops[0],z=near.km*WORLD_PER_KM-5;
 S.pos=near.km-0.8;
 const commuter={id:77,cargo:passengerCargoId033,count:4,loco:'ВЛ10',dir:1,from:start.id,to:near.id,z,speed:.2,wait:0,done:false};
 configureBotRoute4(commuter);traffic4.bots=[commuter];
 const completedAI=traffic4.completed;
 updateTraffic(1/40);
 check(commuter.routeState==='passenger_stop'&&commuter.wait>=14&&commuter.speed===0&&traffic4.completed===completedAI+1,'AI reached boarding stop '+JSON.stringify(commuter));
 const at=commuter.z;updateTraffic(1);
 check(commuter.routeState==='passenger_stop'&&commuter.z===at&&commuter.wait>=13,'AI holds at platform');
 trafficPanel4();check($('modal').textContent.includes('Посадка / высадка'),'AI dispatcher lists boarding');closeModal();S.paused=false;
 for(let i=0;i<1000&&commuter.wait>0;i++)updateTraffic(1/40);
 check(commuter.routeState==='departing'&&commuter.wait===0,'AI dwell released');
 for(let i=0;i<160;i++)updateTraffic(1/40);
 check(commuter.z>at,'AI resumed movement');
 S.pos=stops[S.station].km;resetTraffic4();
 update(3.7);check(S.mode==='coupling','boarding short');
 update(3.4);check(S.mode==='running','boarding complete');
 const before=S.completed;S.pos=stops[j.to].km;S.speed=0;S.throttle=0;unload();
 check(S.job&&S.passengerAlight>0&&before===S.completed,'require alighting');
 update(5.1);check(S.completed===before+1&&!S.job,'alighting settled');
 check($('modal').textContent.includes('Пассажиры прибыли'),'passenger receipt');
 if(typeof stationGarage4==='function'){
  $('resultClose').click();check(modalKind==='garage','passenger terminal enters garage');
 }
 return {passengerBots:bots.filter(b=>passengerJob033(b)).length,freightBots:bots.filter(b=>!passengerJob033(b)).length,passengerCount:passengers033(j.count,j.demand),fare:j.pay};
});
const pending=await page.evaluate(()=>{
 closeModal();S.job=null;S.mode='depot';S.station=0;S.pos=0;S.speed=0;S.lastArrivalDir=0;
 depot();
 $('cargoSelect').value=String(passengerCargoId033);contractPreview();acceptJob();
 S.mode='running';S.pos=1.37;S.speed=26;S.integrity=93;S.paused=true;save();
 return {pos:S.pos,speed:S.speed,integrity:S.integrity,cargo:S.job.cargo,count:S.job.count,to:S.job.to};
});
await page.reload({waitUntil:'domcontentloaded'});
const restored=await page.evaluate(()=>({pos:S.pos,speed:S.speed,integrity:S.integrity,cargo:S.job?.cargo,count:S.job?.count,to:S.job?.to}));
assert.deepEqual(restored,pending);
assert.deepEqual(errors,[]);
console.log(result);
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

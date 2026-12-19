const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8454/');
 const b=p.locator('#endTrip035'), clean=p.locator('#endTripConfirm035');
 const cases=await p.evaluate(()=>{
  const to=stops.findLast(s=>!s.op).id;
  restore({...S,job:{from:0,to,count:6,cargo:0,pay:3500},mode:'running',speed:0,throttle:0,money:3210,completed:3,pos:0});
  closeModal();S.paused=false;
  for(const st of stops){S.pos=st.km;if(stopForTripEnd035()?.id!==st.id)throw Error('Missing stop '+st.name);}
  S.pos=stops.find(s=>s.name==='Ферма').km;S.speed=25;S.throttle=0;updateUI();
  return stops.length;
 });
 assert.equal(await b.isVisible(),false);
 await p.evaluate(()=>{S.speed=0;S.pos=stops[5].km+1;updateUI()});assert.equal(await b.isVisible(),false);
 await p.evaluate(()=>{S.pos=stops.find(s=>s.name==='Ферма').km;updateUI()});
 await b.tap();await p.locator('#endTripBack035').tap();
 assert.equal(await p.evaluate(()=>!!S.job&&S.money===3210&&S.completed===3),true);
 await b.tap();await clean.tap();
 assert.equal(await p.evaluate(()=>!S.job&&S.money===3210&&S.completed===3&&stops[S.station].name==='Ферма'&&modalKind==='depot'&&!traffic4.bots.length),true);
 await p.reload();assert.equal(await p.evaluate(()=>!S.job&&S.money===3210&&stops[S.station].name==='Ферма'),true);
 // Also abandon a passenger run at a minor halt and take another from this halt.
 await p.evaluate(()=>{
  const op=stops.find(s=>s.op&&s.km>5),to=stops.findLast(s=>!s.op).id;
  restore({...S,job:{from:0,to,count:6,cargo:passengerCargoId033,pay:3500},mode:'running',speed:0,throttle:0,pos:op.km});
  closeModal();S.paused=false;updateUI();
 });
 await b.tap();await clean.tap();
 await p.evaluate(()=>{document.getElementById('cargoSelect').value=String(passengerCargoId033);contractPreview()});
 await p.locator('#acceptBtn').tap();
 const at=await p.evaluate(()=>{save();return{from:S.job.from,cargo:S.job.cargo,passenger:passengerJob033(S.job),originIsHalt:stops[S.job.from].op}});
 assert.equal(at.passenger,true);assert.ok(at.originIsHalt);
 await p.reload();assert.equal(await p.evaluate(()=>S.job?.from),at.from);
 assert.deepEqual(errors,[]);console.log('PASS '+cases+' line points: mobile confirmation, moving/outside denied, Ferma saved, passenger restart from minor halt, no credit or contract count');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

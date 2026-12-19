const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8438/');
  await p.evaluate(()=>{
   const j={from:0,to:stops.find(s=>!s.op&&s.km>365).id,count:6,cargo:passengerCargoId033,pay:3500};
   const near=stops.find(s=>s.name==='Ферма');if(!near)throw Error('Ferma fixture missing');
   restore({...S,job:j,mode:'running',speed:0,throttle:0,pos:near.km+48/WORLD_PER_KM});
   closeModal();S.paused=false;traffic4.bots=[];updateUI();
  });
  const button=p.locator('#unloadBtn');assert.equal(await button.isEnabled(),true);
  await button.tap();
  assert.ok(await p.evaluate(()=>S.passengerAlight>0&&stops[S.passengerStopId].name==='Ферма'));
  await p.evaluate(()=>save());await p.reload();assert.ok(await p.evaluate(()=>S.passengerAlight>0));
  await p.evaluate(()=>{closeModal();S.paused=false;update(5.1);updateUI()});
  assert.equal(await p.evaluate(()=>S.job.passengerStops.length===1&&S.completed===0&&S.passengerAlight===0),true);
  assert.equal(await button.isEnabled(),false);
  await p.evaluate(()=>{S.pos=stops[S.job.to].km;S.speed=.8;updateUI()});assert.equal(await button.isEnabled(),false);
  await p.evaluate(()=>{S.speed=0;updateUI()});assert.equal(await button.isEnabled(),true);
  await button.tap();await p.evaluate(()=>update(5.1));
  assert.equal(await p.evaluate(()=>!S.job&&S.completed===1&&modalKind==='result'),true);
  assert.deepEqual(errors,[]);console.log('PASS real mobile taps, Ferma intermediate, resumed doors, terminal settlement once');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

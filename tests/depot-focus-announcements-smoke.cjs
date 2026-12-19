const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 for(const [width,height] of (process.argv.includes('--landscape')?[[873,393]]:[[393,873]])){
  const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8519/');
  await p.locator('#menuNew').tap();
  const ids=await p.evaluate(()=>modalFocusCandidates201($('modal')).map(n=>n.id||n.tagName));
  assert(ids.includes('SUMMARY')&&!ids.includes('acceptBtn'),ids.toString());
  await p.evaluate(()=>modalFocusCandidates201($('modal')).at(-1).focus());
  await p.keyboard.press('Tab');assert.equal(await p.evaluate(()=>document.activeElement===modalFocusCandidates201($('modal'))[0]),true);
  await p.keyboard.press('Shift+Tab');assert.equal(await p.evaluate(()=>document.activeElement===modalFocusCandidates201($('modal')).at(-1)),true);
  const stations=await p.evaluate(()=>{
   S.job={...quote(24,passengerCargoId033,4),from:0,dir:1,passengerAll044:true};S.mode='running';
   const some=stops.find(st=>st.op&&stops.some(r=>!r.op&&Math.abs(r.km-st.km)<5));
   S.pos=some.km;const selected=nearestPA034();
   return {op:some.name,venue:selected?.name,valid:!selected?.op&&stationPAEligible035(selected)};
  });
  assert(stations.valid&&stations.op!==stations.venue,JSON.stringify(stations));assert.deepEqual(errors,[]);
  console.log('PASS depot closed disclosure focus boundaries and platform PA context',ids,stations);
  await p.close();
 }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

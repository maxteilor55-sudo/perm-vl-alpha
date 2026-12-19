const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://local'),p=path.resolve('.'+(u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(process.cwd()+'/'))return res.writeHead(403).end(); const file=fs.createReadStream(p);res.setHeader('content-type',p.endsWith('.html')?'text/html':p.endsWith('.js')?'application/javascript':p.endsWith('.mp3')?'audio/mpeg':'application/octet-stream');file.on('error',()=>res.writeHead(404).end());file.pipe(res)});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try {
 const landscape=process.argv.includes('--landscape'),viewport=landscape?{width:873,height:393}:{width:346,height:750};
 const page=await browser.newPage({...devices['Pixel 7'],viewport});
 await page.addInitScript(()=>{window.Telegram={WebApp:{ready(){},expand(){},disableVerticalSwipes(){},onEvent(){},offEvent(){},viewportHeight:innerHeight,viewportStableHeight:innerHeight,safeAreaInset:{top:0,bottom:0},contentSafeAreaInset:{top:56,bottom:0}}}});
 const errors=[];page.on('pageerror', e=>errors.push(e.message));
 await page.goto(process.env.PERM_URL||'http://127.0.0.1:'+server.address().port,{waitUntil:'domcontentloaded'});
 await page.locator("#programBoot146").waitFor({state:"hidden"});
 await page.evaluate(()=>stationGarage4()); await page.locator('#garagePreview').waitFor();
 await page.evaluate(()=>{
  // Deterministically start right before the existing simulation triggers its passenger ready event.
  const j={...quote(24,passengerCargoId033,4),from:S.station,dir:1};
  setTimeout(()=>{},0);window.requestAnimationFrame=()=>0;menuReturn4=false;S.job=j;S.mode='coupling';S.paused=false;S.couple=passengerBoardTime033(j)-.005;closeModal();update(.02);updateUI();
 });
 const toast=page.locator('#permFlashCard165');
 await toast.waitFor();
 assert.equal(await toast.innerText(),'Посадка завершена. Двери закрыты.');
 const r=await page.evaluate(()=>{
 const n=$('permFlashCard165'),q=n.getBoundingClientRect(),cs=getComputedStyle(n),p=document.querySelector('.drive-actions').getBoundingClientRect();
 return {stale:$('modal').classList.contains('garage-modal'),closed:$('overlay').hidden,w:q.width,h:q.height,x:q.x,y:q.y,events:cs.pointerEvents,bottom:cs.bottom,doesOverlap:!(q.right<=p.left||q.left>=p.right||q.bottom<=p.top||q.top>=p.bottom)};
 });
 assert.equal(r.stale,true); assert.equal(r.closed,true);assert.equal(r.events,'none');
 assert.equal(r.doesOverlap,false);assert.ok(r.h<=48);assert.ok(r.w<=viewport.width-16);
 await page.locator('#emergencyBtn').tap({timeout:5000});
 assert.equal(await toast.innerText(),'Экстренное торможение');assert.equal(await toast.getAttribute('data-tone'),'warning');
 await page.evaluate(()=>toast('Низкий приоритет','brief'));assert.equal(await toast.innerText(),'Экстренное торможение');
 await page.locator('#autoBtn').tap();
 await page.evaluate(()=>updateUI()); assert.equal(await page.locator('#autoBtn').getAttribute('aria-pressed'),'true');
 await page.waitForFunction(()=>getComputedStyle(document.getElementById("autoBtn")).backgroundColor==="rgb(216, 239, 173)",undefined,{polling:50,timeout:4000});
 assert.deepEqual(await page.locator('#autoBtn').evaluate(n=>[getComputedStyle(n).backgroundColor,getComputedStyle(n).color]),['rgb(216, 239, 173)','rgb(32, 53, 40)']);
 assert.deepEqual(errors,[]);console.log('PASS',viewport,r);
 }finally{await browser.close();server.close()}
})().catch(err=>{console.error(err);process.exit(1)});

const {chromium,devices}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 const server=http.createServer((req,res)=>{const u=new URL(req.url,'http://local'),p=path.resolve('.'+(u.pathname==='/'?'/index.html':u.pathname));if(!p.startsWith(process.cwd()+'/'))return res.writeHead(403).end(); const file=fs.createReadStream(p);res.setHeader('content-type',p.endsWith('.html')?'text/html':p.endsWith('.js')?'application/javascript':p.endsWith('.mp3')?'audio/mpeg':'application/octet-stream');file.on('error',()=>res.writeHead(404).end());file.pipe(res)});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 try {
 const landscape=process.argv.includes('--landscape'),viewport=landscape?{width:873,height:393}:{width:320,height:750};
 const page=await browser.newPage({...devices['Pixel 7'],viewport});
 await page.addInitScript(()=>{const f={};const tg={platform:'android',ready(){},expand(){},disableVerticalSwipes(){},onEvent(k,v){f[k]=v},offEvent(){},requestFullscreen(){this.isFullscreen=true;this.contentSafeAreaInset.top=26;f.fullscreenChanged?.();},exitFullscreen(){this.isFullscreen=false;this.contentSafeAreaInset.top=56;f.fullscreenChanged?.();},viewportHeight:innerHeight,viewportStableHeight:innerHeight,safeAreaInset:{top:10,left:8,bottom:9,right:8},contentSafeAreaInset:{top:56,bottom:0}};window.Telegram={WebApp:tg};});
 const errors=[];page.on('pageerror', e=>errors.push(e.message));
 await page.goto(process.env.PERM_URL||'http://127.0.0.1:'+server.address().port,{waitUntil:'domcontentloaded'});
 await page.locator('#programBoot146').waitFor({state:'hidden',timeout:45000});
 async function check(name,shownText='Тест: состав готов. Двери закрыты.'){
  await page.evaluate(t=>{const flash=$('permFlashCard165');flash.hidden=true;toast(t)},shownText);
  let r=await page.locator('#permFlashCard165').evaluate(n=>{const q=n.getBoundingClientRect(),stack=n.parentElement;return{h:q.height,w:q.width,top:q.top, left:q.left,window:innerHeight,width:innerWidth,position:getComputedStyle(n).position,hits:(document.elementFromPoint(q.left+5,q.top+5)===n),stackBg:getComputedStyle(stack).backgroundColor,tg:parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--perm-tg-top'))||0}});
  assert.equal(r.position,'static');assert.equal(r.hits,false);assert.equal(r.stackBg,'rgba(0, 0, 0, 0)');
  assert.ok(r.h>0&&r.h<=96&&r.top>=r.tg&&r.top+r.h<r.window&&r.w<r.width&&r.left+r.w<=r.width);
  console.log(name,Math.round(r.w)+'×'+Math.round(r.h),'at',r.top);
 }
 await page.locator('.garage-home162').waitFor();
 await check('home menu');
 await page.evaluate(()=>{$('permFlashCard165').hidden=true});assert.equal(await page.locator('#permFlashStack165').evaluate(n=>getComputedStyle(n).display),'none');
 await page.evaluate(()=>Telegram.WebApp.platform='web');await page.locator('#garageViewport163').tap();assert.equal(await page.evaluate(()=>document.fullscreenElement===document.documentElement),true);await check('native full document');await page.locator('#garageViewport163').tap();await page.evaluate(()=>Telegram.WebApp.platform='android');
 await page.locator('#garageViewport163').tap();
 assert.equal(await page.evaluate(()=>Telegram.WebApp.isFullscreen),true);
 await check('home fullscreen');
 await page.locator('#menuSettings').tap();await check('settings fullscreen');
 await page.locator('#closeSettings').tap();await page.locator('#menuNew').tap();
 await page.locator('#garageContract').waitFor();await check('local depot fullscreen');
 // Test transitional gameplay behind the stale hidden garage and a long message.
 await page.evaluate(()=>{window.requestAnimationFrame=()=>0;S.job={...quote(24,passengerCargoId033,4),from:S.station,dir:1};S.mode='running';S.paused=false;menuReturn4=false;closeModal();});
 await check('gameplay fullscreen with stale garage','Посадка завершена. Двери закрыты.');
 await check('long diagnostic','Проверка длинного сообщения без растяжения. '.repeat(30));
 await page.evaluate(()=>{toast('Экстренное торможение','warning');toast('Сохранено');toast('Двери закрыты','brief')});
 assert.equal(await page.locator('#permFlashCard165').innerText(),'Экстренное торможение');
 assert.deepEqual(errors,[]);
 console.log('PASS',viewport);
 }finally{await browser.close();server.close()}
})().catch(err=>{console.error(err);process.exit(1)});

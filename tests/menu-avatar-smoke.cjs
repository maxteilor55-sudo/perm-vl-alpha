const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const out=[];
 for(const test of ['default','reduce','error']){
  const b=await chromium.launch({executablePath:process.env.PERM_CHROME_BINARY||await portable.executablePath(),args:portable.args});
  try {
   const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1,reducedMotion:test==='reduce'?'reduce':'no-preference'});
   const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/menu-perm-vl-avatar\./.test(r.url()))requests.push(r.url().split('/').pop())});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   if(test==='error')await p.route('**/menu-perm-vl-avatar.mp4',r=>r.abort());
   await p.goto((process.env.PERM_URL||'http://127.0.0.1:8458/'),{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').waitFor();
   await p.waitForFunction(()=>document.querySelector('#permMenuAvatarStill147')?.naturalWidth===512);
   if(test==='default'){
     await p.waitForFunction(()=>{const v=$('permMenuAvatar147');return v.videoWidth===512&&v.currentTime>.25&&v.classList.contains('is-playing147')},undefined,{timeout:12000});
   }else if(test==='error'){
     await p.waitForFunction(()=>permMenuAvatarBlocked147===$('permMenuAvatar147'),undefined,{timeout:12000});
   }
   const q=await p.evaluate(()=>{const v=$('permMenuAvatar147');window.videoForMenuTest147=v;return {src:v.hasAttribute('src'),playing:!v.paused,muted:v.muted,loop:v.loop,t:v.currentTime,can:v.canPlayType('video/mp4; codecs="avc1.42E01E"')}});
   if(test==='default')assert(q.src&&q.playing&&q.muted&&q.loop&&q.t>.25&&requests.some(n=>n.endsWith('.mp4')),JSON.stringify(q));
   else{assert(!q.src&&!q.playing,JSON.stringify(q));if(test==='reduce')assert(requests.every(n=>!n.endsWith('.mp4')));}
   await p.screenshot({path:'/tmp/perm-vl-avatar-menu-'+test+'.png'});
   await p.locator('#menuNew').click();
   await p.waitForFunction(()=>modalKind==='newgame_setup');
   await p.waitForFunction(()=>videoForMenuTest147.readyState===0&&videoForMenuTest147.networkState!==2,undefined,{timeout:3500});
   const left=await p.evaluate(()=>({exists:!!$('permMenuAvatar147'),paused:videoForMenuTest147.paused,src:videoForMenuTest147.getAttribute('src'),current:videoForMenuTest147.currentSrc,ready:videoForMenuTest147.readyState,network:videoForMenuTest147.networkState}));
   assert(!left.exists&&left.paused&&!left.src&&left.ready===0&&left.network!==2,JSON.stringify(left));
   if(test==='default'){
     await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
     await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
     const game=await p.evaluate(()=>({old:videoForMenuTest147.paused,video:document.querySelector('video#permMenuAvatar147'),worker:!sceneryWorkerFailed4,mode:S.mode}));
     assert(game.old&&!game.video&&game.worker&&game.mode==='running',JSON.stringify(game));
     await p.locator('#menuBtn').click();
     await p.waitForFunction(()=>{const v=$('permMenuAvatar147');return v?.currentTime>.25&&!v.paused},undefined,{timeout:12000});
     await p.locator('#menuContinue').click();
     await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!$('permMenuAvatar147'),undefined,{timeout:45000});
   }
   assert.deepEqual(errors,[]);out.push({test,q,left,requests});
  }finally{await b.close()}
 }
 console.log(JSON.stringify(out))
})().catch(e=>{console.error(e);process.exit(1)});

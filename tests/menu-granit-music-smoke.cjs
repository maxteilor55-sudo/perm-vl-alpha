const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuFullRoute').waitFor();
  await p.waitForFunction(()=>$('permMenuAvatar147')?.currentTime>.2);
  assert.match(await p.locator('#permMenuAvatar147').getAttribute('src'),/menu-granit-148\.mp4$/);
  assert.equal(await p.locator('#permMenuAvatar147').evaluate(v=>getComputedStyle(v).pointerEvents),'none');
  assert(await p.evaluate(()=>menuTheme148===null));
  await p.locator('#menuMusic148').tap();
  await p.waitForFunction(()=>menuTheme148?.currentTime>.1);
  const a=await p.evaluate(()=>({src:menuTheme148.src,volume:menuTheme148.volume,paused:menuTheme148.paused}));
  assert.match(a.src,/menu-winter-theme.m4a$/);assert.equal(a.paused,false);assert(a.volume>0&&a.volume<=.25);
  await p.locator('#menuFullRoute').tap();
  assert(await p.evaluate(()=>menuTheme148===null&&!$('permMenuAvatar147')));
  assert.deepEqual(errors,[]);
  console.log('PASS «Гранит» animation, tap-through, quiet opt-in menu soundtrack, cleanup');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

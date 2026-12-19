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
  await p.locator('#menuSettings').tap();
  const chooser=p.getByRole('navigation',{name:'Разделы настроек'}),mixer=p.locator('#audioMix-traction');
  assert.equal(await chooser.isVisible(),true);assert.equal(await mixer.isVisible(),false);assert.equal(await p.locator('#seasonSelect').isVisible(),false);
  await p.locator('#settings151-image').tap();
  assert.equal(await p.locator('#seasonSelect').isVisible(),true);assert.equal(await mixer.isVisible(),false);
  await p.locator('#qualitySelect4').selectOption('high');
  await p.keyboard.press('Escape');
  assert.equal(await chooser.isVisible(),true);assert.equal(await p.evaluate(()=>document.activeElement.id),'settings151-image');
  await p.locator('#settings151-sound').tap();
  assert.equal(await p.locator('[data-mix-155]:visible').count(),8);assert.equal(await p.locator('#weatherSelect4').isVisible(),false);
  await mixer.focus();await p.keyboard.press('Home');assert.equal(await mixer.inputValue(),'0');
  await p.locator('#settings151-back-sound').tap();
  assert.equal(await p.evaluate(()=>$('modal').scrollTop),0);
  assert.equal(await p.evaluate(()=>document.activeElement.id),'settings151-sound');
  await p.locator('#settings151-game').tap();
  assert.equal(await p.locator('#exportSave').isVisible(),true);await p.locator('#saveNow').tap();await p.locator('#settings151-back-game').tap();
  await p.locator('#closeSettings').tap();assert.equal(await p.locator('#menuNew').isVisible(),true);
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.locator('#settingsBtn').tap();assert.equal(await chooser.isVisible(),true);
  await p.locator('#settings151-sound').tap();assert.equal(await mixer.inputValue(),'0');
  await p.locator('#closeSettings').focus();await p.keyboard.press('Shift+Tab');
  const focus=await p.evaluate(()=>document.activeElement.closest('section')?.id);assert.equal(focus,'settings151-pane-sound');
  await p.locator('#closeSettings').tap();assert.equal(await p.evaluate(()=>modalKind),'');assert.equal(await p.evaluate(()=>!!S.job),true);
  await p.reload();assert.equal(await p.evaluate(()=>audioVolume155('traction')),0);
  assert.equal(await p.evaluate(()=>S.quality),'high');assert.deepEqual(errors,[]);
  console.log('PASS actual menu and in-game settings, escape/focus, persistence and save controls:',width+'x'+height);
  await p.close();
 }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

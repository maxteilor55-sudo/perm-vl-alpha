const assert = require('node:assert/strict');
const {chromium} = require('playwright');
(async () => {
 const pchrom = process.env.PERM_CHROMIUM_MODULE ? (await import(process.env.PERM_CHROMIUM_MODULE)).default : null;
 const browser = await chromium.launch(pchrom ? {executablePath:await pchrom.executablePath(),args:pchrom.args} : {});
 const url=process.env.PERM_URL||'http://127.0.0.1:8413/';
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 try {
  await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:`window.tgEvents={};window.Telegram={WebApp:{platform:'android',safeAreaInset:{top:0},contentSafeAreaInset:{top:0},ready(){},expand(){},disableVerticalSwipes(){},onEvent(e,fn){window.tgEvents[e]=fn;}}}`}));
  await page.goto(url);
  const el=id=>page.locator('#'+id);
  await el('menuNew').waitFor();
  assert.ok((await page.locator('.perm-cover__top').boundingBox()).y>=78);
  await el('menuNew').click();
  assert.ok((await el('modal').boundingBox()).y>=78);
  await el('beginNewGame4').click();await el('acceptBtn').click();
  await el('menuBtn').waitFor();
  const toolbar=()=>page.locator('body > header').boundingBox();
  assert.equal((await toolbar()).y,78);
  for(const id of ['menuBtn','mapBtn','settingsBtn','fullscreenBtn']) {
    const b=await el(id).boundingBox();assert.ok(b.y>=78 && b.x>=0 && b.x+b.width<=393 && b.height>=44,id+' playable');
  }
  assert.ok((await page.locator('.stats').boundingBox()).y>=(await toolbar()).y+(await toolbar()).height);
  assert.ok((await page.locator('.scene-label').first().boundingBox()).y>(await page.locator('.stats').boundingBox()).y);
  await page.evaluate(()=>{Telegram.WebApp.safeAreaInset.top=30;Telegram.WebApp.contentSafeAreaInset.top=65;tgEvents.contentSafeAreaChanged()});
  assert.equal((await toolbar()).y,95);
  if(process.env.PERM_SAFE_SCREENSHOT)await page.screenshot({path:process.env.PERM_SAFE_SCREENSHOT});
  await el('settingsBtn').click();assert.ok((await el('modal').boundingBox()).y>=95);
  await page.keyboard.press('Escape');
  await page.evaluate(()=>{Telegram.WebApp.safeAreaInset={top:24,left:18,right:16};Telegram.WebApp.contentSafeAreaInset={top:48};tgEvents.fullscreenChanged()});
  const bar=await toolbar();assert.equal(bar.y,72);assert.equal(bar.x,18);assert.ok(bar.x+bar.width<=377);
  const b=await el('menuBtn').boundingBox();assert.ok(await page.evaluate(({x,y})=>document.elementFromPoint(x,y)?.id==='menuBtn',{x:b.x+b.width/2,y:b.y+b.height/2}));
  console.log('PASS Android Telegram: zero-inset fallback, live native safe-area updates, reachable 44px game controls, protected main menu and dialogs');
 } finally {await browser.close();}
})().catch(err=>{console.error(err);process.exit(1)});

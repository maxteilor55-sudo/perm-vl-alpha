const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const key = 'permvl-3d-v1';
async function run() {
 const portable = process.env.PERM_CHROMIUM_MODULE ? (await import(process.env.PERM_CHROMIUM_MODULE)).default : null;
 const browser = await chromium.launch(portable ? { executablePath: await portable.executablePath(), args: portable.args } : {args:['--enable-unsafe-swiftshader']});
 const url = process.env.PERM_URL || 'http://127.0.0.1:8413/';
 const errors = [];
 const context = await browser.newContext({viewport:{width:393,height:873},deviceScaleFactor:1,isMobile:true,hasTouch:true});
 await context.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{ready(){window.tgReady=true},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
 const page = await context.newPage();
 page.setDefaultTimeout(9500);
 page.on('pageerror', e => errors.push(e.message));
 const ui = id => page.locator('#'+id);
 const save = () => page.evaluate(k=>JSON.parse(localStorage.getItem(k)),key);
 async function home() {
  await ui('menuNew').waitFor();
  await page.waitForFunction(()=>window.tgReady===true);
  assert.equal(await page.locator('.perm-cover img').evaluate(async img=>{await img.decode();return img.complete && img.naturalWidth>0}),true);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
 }
 try {
  await page.goto(url);await home();
  assert.equal(await ui('menuContinue').isDisabled(),true);
  if(process.env.PERM_SCREENSHOT)await page.screenshot({path:process.env.PERM_SCREENSHOT});
  await ui('menuMap').click();await page.keyboard.press('Escape');await home();
  await ui('menuNew').click();await ui('startLoco4').selectOption('ВЛ11');
  await ui('beginNewGame4').click();await ui('acceptBtn').waitFor();
  assert.equal((await save()).careerStarted,true);
  assert.equal(await ui('locoSelect').inputValue(),'ВЛ11');
  await ui('acceptBtn').click();await ui('menuBtn').waitFor();
  await page.waitForFunction(()=>{const s=JSON.parse(localStorage.getItem('permvl-3d-v1'));return !!s.job});
  const inFlight=await save();
  assert.equal(await page.evaluate(()=>contextBroken),false);
  assert.equal(await page.evaluate(()=>renderFaultCount4),0);
  assert.equal(await page.evaluate(()=>!!GL.getUniformLocation(program3D,'uSun')),true);
  await ui('menuBtn').click();await home();assert.equal(await ui('menuContinue').isEnabled(),true);
  await ui('menuNew').click();assert.equal(await ui('beginNewGame4').isDisabled(),true);
  await ui('cancelNewGame4').click();await home();assert.deepEqual((await save()).job,inFlight.job);
  // Reload as an older build's saved run: no new career flag.
  await page.evaluate(k=>{const s=JSON.parse(localStorage.getItem(k));delete s.careerStarted;localStorage.setItem(k,JSON.stringify(s));},key);
  await page.reload();await home();
  await ui('menuContinue').click();await ui('menuBtn').waitFor();assert.equal((await save()).paused,false);
  assert.equal((await save()).job.to,inFlight.job.to);
  await ui('menuBtn').click();await home();await ui('menuNew').click();await ui('confirmReset4').check();await ui('beginNewGame4').click();await ui('acceptBtn').waitFor();
  assert.equal((await save()).job,null);
  await page.reload();await home();assert.equal(await ui('menuContinue').isEnabled(),true);
  await ui('menuContinue').click();await ui('acceptBtn').waitFor();
  assert.deepEqual(errors,[]);
  console.log('PASS mobile Telegram-style WebView: launcher, fresh play, depot, WebGL, cancellation, legacy saved route reload/resume, explicit reset, saved depot resume');
  const desktop=await browser.newPage({viewport:{width:1440,height:900}});
  await desktop.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await desktop.goto(url);await desktop.locator('#menuNew').waitFor();
  assert.equal(await desktop.locator('.perm-cover img').evaluate(async img=>{await img.decode();return img.currentSrc.includes('perm-winter.webp')}),true);
  assert.equal(await desktop.evaluate(()=>document.documentElement.scrollWidth <= innerWidth),true);
  if(process.env.PERM_DESKTOP_SCREENSHOT)await desktop.screenshot({path:process.env.PERM_DESKTOP_SCREENSHOT});
  console.log('PASS desktop launcher without Telegram SDK');
 } finally {await browser.close();}
}
run().catch(e=>{console.error(e);process.exit(1)});

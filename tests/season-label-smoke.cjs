const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.PERM_URL||'file://'+path.resolve(process.argv[2]||'/tmp/perm-season-test.html'));
 await page.locator('#menuSettings').tap();if(await page.locator('#settings151-image').count())await page.locator('#settings151-image').tap();
 const labels=id=>page.locator(id+' option').allTextContents();
 const details=(id,season,km)=>page.evaluate(({id,season,km})=>{
  const names={380:'Рассвет',1110:'Закат',780:'День'};
  return [...document.querySelector(id).options].map(({value})=>{
   const t=visualTimePreset032(+value,season,km);
   const clock=[Math.floor(t/60),t%60].map(n=>String(n).padStart(2,'0')).join(':');
   return names[value]?names[value]+' · '+clock:clock+' · по часам';
  });
 },{id,season,km});
 const all=[];
 await page.locator('#timeSelect').selectOption('1110');
 for(const season of [3,0,1,2]){
  const old=await page.evaluate(()=>S.time);
  await page.locator('#seasonSelect').selectOption(String(season));
  assert.equal(await page.locator('#timeSelect').inputValue(),'1110');
  assert.equal(await page.evaluate(()=>S.time),old);
  const x=await labels('#timeSelect'); all.push(x[0]);
  assert.deepEqual(x,await details('#timeSelect',season,0));
  await page.locator('#timeSelect').selectOption('380');
  assert.equal(await page.evaluate(()=>S.time),await page.evaluate(()=>visualTimePreset032(380,S.season,S.pos)));
  await page.locator('#timeSelect').selectOption('1110');
  assert.equal(await page.evaluate(()=>S.time),await page.evaluate(()=>visualTimePreset032(1110,S.season,S.pos)));
 }
 assert.equal(new Set(all).size,4);
 await page.locator('#closeSettings').tap();
 await page.locator('#menuNew').tap();
 const startPresets=page.locator('#startTime4');
 assert.equal(await startPresets.inputValue(),'1020');
 const winter=await labels('#startTime4');
 await page.locator('#startSeason4').selectOption('1');
 assert.equal(await startPresets.inputValue(),'1020');
 assert.doesNotMatch((await labels('#startTime4')).join(' '),/зим/i);
 assert.notDeepEqual(await labels('#startTime4'),winter);
 await page.locator('#startStation4').selectOption('68');
 assert.deepEqual(await labels('#startTime4'),await details('#startTime4',1,await page.evaluate(()=>stops[68].km)));
 await startPresets.selectOption('380');
 await page.locator('#beginNewGame4').tap();
 assert.deepEqual(await page.evaluate(()=>[S.season,S.station,S.time]),[1,68,await page.evaluate(()=>visualTimePreset032(380,1,stops[68].km))]);
 assert.deepEqual(errors,[]);
 console.log('Mobile main menu → Settings: all 4 seasons, time labels and applied values; menu → New Game: winter/summer and start station/location, selected ID preserved; zero JS errors.');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

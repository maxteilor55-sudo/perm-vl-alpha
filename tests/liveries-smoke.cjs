const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
  const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
  await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  const b=id=>page.locator('#'+id);
  await page.goto(process.env.PERM_URL||'http://127.0.0.1:8431/');
  await b('menuNew').click();await b('beginNewGame4').click();await b('workshopBtn').click();
  await b('workshopLoco032').selectOption('ВЛ8');await b('workshopPaint032').selectOption('copper');
  await b('workshopLoco032').selectOption('2ТЭ116');assert.equal(await b('workshopPaint032').inputValue(),'factory');
  await b('workshopPaint032').selectOption('ice');await b('workshopLoco032').selectOption('ВЛ8');
  assert.equal(await b('workshopPaint032').inputValue(),'copper');
  await page.reload();await b('menuContinue').click();await b('workshopBtn').click();
  assert.equal(await b('workshopLoco032').inputValue(),'ВЛ8');
  assert.equal(await b('workshopPaint032').inputValue(),'copper');
  assert.ok(await b('workshopLoco032').locator('option[value="ВЛ11"]').isDisabled());
  const checked=await page.evaluate(()=>{
   const custom=new Mesh3D(),factory=new Mesh3D();
   loco3D(custom,0,true,true);loco3D(factory,0,true,true,'factory');
   const body=rgb(locomotivePaint032.copper.body);const present=m=>{for(let i=6;i<m.count;i+=9)if(body.every((x,j)=>Math.abs(x-m.data[i+j])<1e-5))return true;return false};
   const saved=JSON.parse(localStorage.getItem('permvl-3d-v1')).liveries;
   return {custom:present(custom),factoryNotPainted:!present(factory),saved};
  });
  assert.equal(checked.custom,true);assert.equal(checked.factoryNotPainted,true);
  assert.deepEqual(checked.saved,{'ВЛ8':'copper','2ТЭ116':'ice'});
  assert.deepEqual(errors,[]);
  console.log('PASS saved paint of different locomotives, rendered paint, factory AI paint, locomotive unlock gate');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

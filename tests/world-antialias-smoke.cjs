const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:2,isMobile:true,hasTouch:true});
  await p.addInitScript(()=>{const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(n,a){return get.call(this,n,n==='webgl'&&this.id==='world'?{...a,antialias:false}:a)}});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuSettings').tap();await p.locator('#settings151-image').tap();
  await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&worldEdges164?.passes>1,undefined,{timeout:35000});
  const summary=await p.evaluate(()=>{
   loop=()=>{};S.paused=true;camera3D.mode=2;lastRenderSignature='';draw();
   const g=GL,d=c.getBoundingClientRect();
   return {passes:worldEdges164.passes,native:g.getContextAttributes().antialias,cab:driverCabModelKey164,scale:c.width/d.width,gl:g.getError(),
    quality:S.quality,size:[c.width,c.height],caps:S.limit}
  });
  assert(!summary.native&&summary.passes>2&&summary.scale>1.3&&summary.gl===0&&summary.quality==='high'&&summary.cab==='ВЛ10',JSON.stringify(summary));
  assert.deepEqual(errors,[]);console.log('PASS real route edge-AA fallback without changing high resolution and cab',summary);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

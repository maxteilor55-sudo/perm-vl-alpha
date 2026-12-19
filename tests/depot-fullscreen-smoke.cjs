const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 for(const forceOff of [false,true]){
  const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
  try{
  const p=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:2.35,isMobile:true,hasTouch:true});
  await p.addInitScript(flag=>{
   window.fullCalls=0;
   if(flag){const get=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(name,attrs){
    if(name==='webgl'&&this.classList.contains('garage-canvas'))attrs={...attrs,antialias:false};
    return get.call(this,name,attrs)
   }}
  },forceOff);
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",viewportHeight:873,viewportStableHeight:873,contentSafeAreaInset:{top:76,bottom:9,left:0,right:0},safeAreaInset:{top:0,bottom:0,left:0,right:0},ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){},onEvent(){},requestFullscreen(){window.fullCalls++}}};'}));
  const failures=[];p.on('pageerror',e=>failures.push(String(e)));p.on('console',m=>{if(m.text().includes('[PERM-VL garage]'))failures.push(m.text())});
  await p.goto(process.env.PERM_URL);
  await p.waitForFunction(()=>garageScene4?.ready&&$('garageFallback')?.hidden,undefined,{timeout:16000});
  const first=await p.evaluate(()=>{
   const c=garageCanvas4,b=$('modal').getBoundingClientRect(),h=$('garagePreview').getBoundingClientRect(),caption=document.querySelector('.garage-caption').getBoundingClientRect();
   const dock=document.querySelector('.garage-body').getBoundingClientRect(),rail=document.querySelector('.garage-tool161').getBoundingClientRect(),g=garageScene4;
   return {b:[b.x,b.y,b.width,b.height],hero:[h.x,h.y,h.width,h.height],
    ratio:c.width/h.width,dockTop:dock.top,cameraBottom:rail.bottom,safe:caption.top,
    first:g.view.fov,AA:g.nativeAA,software:g.edgeAA?.passes||0,gl:g.gl.getError(),hint:$('menuNew')!==null};
  });
  assert.deepEqual(first.b,[0,0,393,873]);assert.deepEqual(first.hero,first.b);
  assert(first.ratio>1.3&&first.cameraBottom<first.dockTop&&first.safe>=83&&first.gl===0&&first.hint,JSON.stringify(first));
  assert(forceOff?!first.AA&&first.software>0:first.AA||first.software>0,JSON.stringify(first));
  await p.locator('#garageViewport163').tap();assert.equal(await p.evaluate(()=>window.fullCalls),1);
  await p.locator('[data-garage-view161=cab]').tap();
  await p.waitForFunction(()=>Math.abs(garageScene4.view.fov-1.48)<1e-5);
  await p.locator('#garageZoomIn161').tap();
  await p.waitForFunction(()=>garageScene4.view.fov<1.46);
  await p.locator('[data-garage-view161=orbit]').tap();await p.locator('[data-garage-view161=cab]').tap();
  await p.waitForFunction(()=>Math.abs(garageScene4.view.fov-1.48)<1e-5);
  if(!forceOff){
   await p.screenshot({path:'/tmp/perm-garage163-cab.png',scale:'css'});
   await p.locator('[data-garage-view161=orbit]').tap();
   await p.screenshot({path:'/tmp/perm-garage163-home.png',scale:'css'});
   await p.locator('[data-garage-view161=walk]').tap();
   await p.locator('#garageSticks163').waitFor({state:'visible'});
   await p.screenshot({path:'/tmp/perm-garage163-walk.png',scale:'css'});
   await p.locator('#menuNew').tap();await p.locator('#garageContract').tap();
   const geom=await p.evaluate(()=>[document.getElementById('garagePreview').offsetHeight,document.getElementById('modal').offsetHeight,$('garageOrders162').open]);
   assert.deepEqual(geom,[873,873,true]);await p.locator('#destSelect').selectOption('24');
   assert.equal(await p.evaluate(()=>+$('destSelect').value),24);
   await p.screenshot({path:'/tmp/perm-garage163-orders.png',scale:'css'});
  }
  assert.deepEqual(failures,[]);console.log('PASS',forceOff?'WebView denied AA → shader AA':'Full panel and native AA',first);await p.close();
  }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)});

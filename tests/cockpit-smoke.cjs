const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{});
 try {
  for(const [width,height] of [[320,680],[393,873],[1440,900]]){
   const page=await browser.newPage({viewport:{width,height},isMobile:width<600,hasTouch:width<600});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:`window.Telegram={WebApp:{platform:${width<600?"'android'":"'tdesktop'"},safeAreaInset:{top:28,bottom:9},contentSafeAreaInset:{top:50},onEvent(){}}}`}));
   await page.goto(process.env.PERM_URL||'http://127.0.0.1:8417/');
   await page.locator('#menuNew').click();
   await page.locator('#beginNewGame4').click();
   await page.locator('#acceptBtn').click();
   const top=await page.locator('body > header').evaluate(el=>({bg:getComputedStyle(el).backgroundImage,fill:getComputedStyle(el).backgroundColor,top:el.getBoundingClientRect().top}));
   assert.equal(top.bg,'none');assert.equal(top.fill,'rgba(0, 0, 0, 0)');assert.ok(top.top>=78);
   const get=s=>page.locator(s).first().boundingBox();
   const [dock,brief,speed,camera]=await Promise.all(['.controls3d','.dispatch','.speed-hud','.camera-controls'].map(get));
   if(width<600){
    assert.ok(brief.y+brief.height<=dock.y,'dispatch is above controls');
    assert.ok(speed.y+speed.height<=brief.y,'speed is above dispatch');
    assert.ok(camera.y+camera.height<=brief.y,'camera is above dispatch');
    assert.ok(speed.x+speed.width<camera.x,'speed and camera do not overlap');assert.ok(dock.y+dock.height<height);
    for(const id of ['menuBtn','settingsBtn','zoomOut3D','pauseBtn','brakePlus','emergencyBtn']){
     const box=await get('#'+id);assert.ok(box.x>=0&&box.x+box.width<=width&&box.y+box.height<=height,id);
     assert.equal(await page.evaluate(({x,y,id})=>document.elementFromPoint(x,y)?.closest('button')?.id===id,{x:box.x+box.width/2,y:box.y+box.height/2,id}),true,id+' hit target');
    }
   }
   assert.deepEqual(errors,[]);
   console.log('PASS cockpit',width,height);
   if(process.env.PERM_COCKPIT_SCREENSHOT)await page.screenshot({path:process.env.PERM_COCKPIT_SCREENSHOT+'-'+width+'.png'});
   await page.close();
  }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

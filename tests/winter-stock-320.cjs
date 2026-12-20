const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||await portable?.executablePath(),args:[...(portable?.args??[]),'--no-sandbox','--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();
  if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption('0');if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').tap()}
  await p.waitForFunction(()=>garageScene4?.ready&&$('garageFallback').hidden,null,{timeout:25000});
  const garage=await p.evaluate(()=>{
   const calls=[],g=garageScene4.gl,uniform=g.uniform1f;
   g.uniform1f=function(loc,x){if(loc===garageScene4.loc.stockSnow320)calls.push(x);return uniform.call(this,loc,x)};
   try{
    S.season=3;garageLast161=-Infinity;drawGarageCanvas4(performance.now());
    const winter=[...calls];calls.length=0;
    S.season=1;garageLast161=-Infinity;drawGarageCanvas4(performance.now());
    return {winter,summer:calls,e:g.getError()};
   }finally{g.uniform1f=uniform}
  });
  assert(garage.winter.some(x=>x>.40)&&garage.winter.some(x=>x===0)&&garage.summer.every(x=>x===0)&&garage.e===0);
  await p.locator('#garageContract').tap();
  await p.locator('#destSelect').selectOption('68');await p.locator('#cargoSelect').selectOption({label:'Нефтепродукты'});
  await p.locator('#countSelect').selectOption('32');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!!S.job&&S.mode==='running'&&!prepShift144&&GL,null,{timeout:50000});
  const stats=await p.evaluate(()=>{
   S.paused=true;S.season=3;S.weather=true;S.weatherMode='clear';S.time=735;S.quality='low';
   camera3D.mode=1;camera3D.zoom=.89;
   const g=GL,uniform=g.uniform1f,groups=[];
   function render(permit){
    g.uniform1f=function(loc,x){if(loc===loc3D.uStockSnow320){groups.push(x);return uniform.call(this,loc,permit?x:0)}return uniform.call(this,loc,x)};
    try{
     lastRenderSignature='';draw();
     const dims=[g.drawingBufferWidth,g.drawingBufferHeight],out=new Uint8Array(dims[0]*dims[1]*4);
     g.readPixels(0,0,...dims,g.RGBA,g.UNSIGNED_BYTE,out);return {out,dims};
    }finally{g.uniform1f=uniform;}
   }
   render(true);const a=render(false),b=render(true);
   let changed=0,brighter=0;
   for(let i=0;i<a.out.length;i+=4){let d=0;for(let j=0;j<3;j++)d+=b.out[i+j]-a.out[i+j];if(Math.abs(d)>13)changed++;if(d>13)brighter++;}
   const winter=[...groups];groups.length=0;S.season=1;render(true);
   return {changed,brighter,area:a.dims[0]*a.dims[1],winter,summer:groups,ice:[trainWinterCoat320(0,1),trainWinterCoat320(1,1),trainWinterCoat320(2,1),trainWinterCoat320(3,0),trainWinterCoat320(3,1)],err:g.getError()};
  });
  assert(stats.changed>100&&stats.changed<stats.area*.3&&stats.brighter>stats.changed*.82,JSON.stringify(stats));
  assert(stats.winter.filter(x=>x>0).length>=3&&stats.winter.at(-1)===0&&stats.summer.every(x=>x===0)&&stats.err===0);
  assert.deepEqual(stats.ice.slice(0,3),[0,0,0]);assert(stats.ice[4]>stats.ice[3]);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({garage,stats,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

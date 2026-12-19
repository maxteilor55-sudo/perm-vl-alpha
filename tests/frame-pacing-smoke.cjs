const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuSettings').tap();await p.locator('#settings151-image').tap();
  await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.quality==='high',null,{timeout:25000});
  const result=await p.evaluate(()=>{
   S.paused=true;loop=()=>{};S.season=3;
   function simulated(hz){let count=0,deadline=-Infinity;for(let frame=0;frame<hz*10;frame++){
    const t=1000*frame/hz;if(paintDue155(t,deadline)){count++;deadline=nextPaintTime155(t,deadline)}
   }return count}
   const nights=[];
   for(const time of [130,visualTimePreset032(380,3,0),780]){
    S.time=time;lastRenderSignature='';draw();
    const f=playerFront4(),lights=dynamicLights12(f),min=new Float32Array(3),max=new Float32Array(3),c=boundDynamicLights155(lights,min,max),gl=GL;
    let misses=0;
    for(let i=0;i<16;i++){
     const r=Math.abs(lights[i*4+3]);if(r<=.1)continue;
     for(let a=0;a<3;a++)if(min[a]>lights[i*4+a]-r||max[a]<lights[i*4+a]+r)misses++;
    }
    const l=gl.getUniform(program3D,loc3D.uLampCount155);
    nights.push({time,lights:c,shader:l,misses,gl:gl.getError(),quality:S.quality});
   }
   return {mobile:MOBILE_4,sixty:simulated(60),ninety:simulated(90),oneTwenty:simulated(120),reset:nextPaintTime155(2000,11)-2000,nights};
  });
  assert(result.mobile&&result.sixty===600&&Math.abs(result.ninety-600)<=1&&Math.abs(result.oneTwenty-600)<=1,JSON.stringify(result));
  assert(Math.abs(result.reset-1000/60)<1e-6);
  assert(result.nights[0].lights>0&&result.nights[2].lights===0);
  assert(result.nights.every(x=>x.shader===x.lights&&x.misses===0&&x.gl===0&&x.quality==='high'));
  assert.deepEqual(errors,[]);
  console.log('PASS 60 target at 60/90/120 Hz without catch-up after stalls, unchanged night/dawn/day light reach and High WebGL',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

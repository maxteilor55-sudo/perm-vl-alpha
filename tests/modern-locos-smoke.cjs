const assert=require('node:assert/strict'),{chromium}=require('playwright');
const path=require('node:path');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader','--disable-dev-shm-usage']});
const page=await browser.newPage({viewport:{width:430,height:680},isMobile:true,hasTouch:true,deviceScaleFactor:1});
let errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
const url=process.env.PERM_URL||'http://127.0.0.1:8513/perm-vl-modern-work/';
for(const loco of ['2ЭС10','2ЭС6']){
await page.goto(url,{waitUntil:'domcontentloaded'});
await page.locator('#menuNew').tap();
if(await page.locator('#confirmReset4').count())await page.locator('#confirmReset4').check();
await page.locator('#startLoco4').selectOption(loco);
await page.locator('#beginNewGame4').tap();
assert.equal(await page.locator('#locoSelect').inputValue(),loco);
await page.locator('#workshopBtn').tap();
assert.equal(await page.locator('#workshopLoco032').inputValue(),loco);
await page.evaluate(()=>stationGarage4());
await page.waitForFunction(()=>garageScene4?.ready&&garageScene4.counts[1]>5000&&garageScene4.counts[2]>5000);
await page.locator('#garageContract').tap();
await page.locator('#acceptBtn').tap();
await page.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:35000});
const result=await page.evaluate(name=>{
 S.paused=true;S.season=1;S.weather=false;S.weatherMode='clear';S.time=780;S.pos=.72;traffic4.bots=[];S.throttle=8;save();
 const section=playerFront4()-8,y=trackHeight(section),center=playerTrackX4(section);camera3D.mode=0;
 cameraView3D=(_,aspect)=>{const eye=[center-12,y+4.4,section-playerFront4()+24.0],target=[center,y+2.55,section-playerFront4()+3.4];return {eye,target,matrix:multiply(perspective(Math.PI/3.5,aspect,.08,5200),lookAt(eye,target))}};
 document.body.insertAdjacentHTML('beforeend','<style>header,#hud,.views,.telemetry,.throttle,.mobile-controls,.control-dock,#toast,.toast,#pauseBadge,.cockpit-hud,.controls3d{display:none!important}</style>');
 lastRenderSignature='';draw();
 const hi=model3D('front'),lo=model3D('front',0,true),treads=[],probe=new Mesh3D(),cy=probe.cylinder.bind(probe);
 probe.cylinder=(...v)=>{if(v[3]===.56)treads.push(v[1]-v[3]);return cy(...v)};
 loco3D(probe,0,false,true);
 return {loco:S.loco,force:forceFor(0),hi:hi.mesh.count/9,lo:lo.mesh.count/9,isFinite:hi.mesh.data.subarray(0,hi.mesh.count).every(Number.isFinite),treads,error:GL.getError(),press:JSON.parse(localStorage.getItem('permvl-3d-v1')).loco}
},loco);
assert.equal(result.loco,loco);assert.equal(result.press,loco);
assert.equal(result.error,0);assert(result.isFinite);assert.equal(result.treads.length,8);assert(result.treads.every(x=>Math.abs(x-.357)<.002));
assert(result.hi<10500&&result.lo<5500&&result.lo<result.hi);
assert.equal(result.force,loco==='2ЭС10'?784:464);
await page.screenshot({path:path.join('/tmp','perm-modern-'+loco+'.png')});
await page.reload({waitUntil:'domcontentloaded'});
await page.waitForFunction(name=>S.loco===name&&!!S.job,loco);
assert.equal(await page.evaluate(()=>S.pos),.72);
console.log(loco,result);
}
for(const [name,expected] of [['ВЛ11','ВЛ11'],['2ТЭ116','2ТЭ116'],['inexistent','ВЛ10']]){
await page.evaluate(name=>{S.loco=name;S.vl11=true;save()},name);
await page.reload({waitUntil:'domcontentloaded'});
assert.equal(await page.evaluate(()=>S.loco),expected);
}
assert.deepEqual(errors,[]);
await browser.close();
})().catch(err=>{console.error(err);process.exit(1)});

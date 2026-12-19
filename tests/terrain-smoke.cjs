const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const {chromium}=require('playwright');
const path=process.argv[2]||'/tmp/perm-terrain-work/index.html';
const src=fs.readFileSync(path,'utf8');
const x=src.indexOf('const routeProfile4='),y=src.indexOf('function routeSpeedLimit4(km)',x);
assert.ok(x>=0&&y>x);
const metrics=vm.runInNewContext(`
const WORLD_PER_KM=250;const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
${src.slice(x,y)}
let max=0;let lo=Infinity,hi=-Infinity;
for(let km=0;km<=380.3;km+=.01){
 const h=routeElevationM4(km),g=routeGrade4(km);
 if(!Number.isFinite(h)||!Number.isFinite(g))throw Error('Nonfinite at '+km);
 lo=Math.min(lo,h);hi=Math.max(hi,h);max=Math.max(max,Math.abs(g));
 if(km>.001&&km<380.299){
  const numeric=(routeElevationM4(km+.0001)-routeElevationM4(km-.0001))/.0002/1000;
  if(Math.abs(numeric-g)>1e-6)throw Error('Height/slope inconsistent at '+km);
 }
}
for(const [km] of routeProfile4){
 if(km>0&&km<380.3&&Math.abs(routeGrade4(km-.0000001)-routeGrade4(km+.0000001))>1e-6)throw Error('Grade discontinuity at '+km);
}
({lo,hi,max,points:routeProfile4.length,endpoints:[routeElevationM4(0),routeElevationM4(380.3)],named:[103.1,236.3,337.5].map(k=>routeElevationM4(k)),mirror:trackHeight(200)===trackHeight(-200)})`);
assert.ok(metrics.max<.014&&metrics.max>.004);
assert.deepEqual(Array.from(metrics.endpoints),[113,265]);
assert.equal(metrics.mirror,true); console.log('PASS profile numeric coverage, derivative, continuity, grade limit',metrics);
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8420/');
  await p.locator('#menuNew').click();
  await p.locator('#beginNewGame4').click();
  await p.locator('#acceptBtn').click();
  const result=await p.evaluate(()=>{
   new Function(sceneryWorkerSource4());
   return {terrain:routeElevationM4(0),hasJob:!!S.job,broken:contextBroken,faults:renderFaultCount4,workerSource:sceneryWorkerSource4().includes('function routeElevationSample031(')};
  });
  assert.equal(result.terrain,113);assert.equal(result.hasJob,true);assert.equal(result.broken,false);assert.equal(result.faults,0);assert.equal(result.workerSource,true);assert.deepEqual(errors,[]);
  console.log('PASS mobile Telegram-style Playwright: new game to operational WebGL, worker source parses with the same profile');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

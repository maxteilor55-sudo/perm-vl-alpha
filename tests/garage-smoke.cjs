const assert=require('node:assert/strict');
const {chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:portable.args}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8428/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running',undefined,{timeout:35000});
 const delivered=await p.evaluate(()=>{
  const destination=stops[S.job.to],lane=freightReceptionMain035(destination);traffic4.bots=[];setPlayerRoute14(destination,lane,'smoke');Object.assign(freightReceptionState035(S.job),{requested:true,lane,entered:true});S.pos=stops[S.job.to].km;S.speed=0;S.condition=94;
  return {station:stops[S.job.to].name,expectedMoney:S.money+settlement().earned,completed:S.completed+1};
 });
 await p.locator('#unloadBtn').click();
 await p.locator('#resultClose').click();
 await p.waitForFunction(()=>garageScene4?.ready&&garageCanvas4&&!garageCanvas4.hidden);
 const actual=await p.evaluate(()=>{
  const g=garageScene4.gl,pixels=new Uint8Array(4),colors=new Set();
  for(let ix=1;ix<8;ix++)for(let iy=1;iy<5;iy++){
   g.readPixels(Math.floor(garageCanvas4.width*ix/8),Math.floor(garageCanvas4.height*iy/5),1,1,g.RGBA,g.UNSIGNED_BYTE,pixels);
   colors.add([...pixels].join(','));
  }
  return{station:stops[S.station].name,money:S.money,completed:S.completed,job:S.job,mode:S.mode,vertices:garageScene4.counts,
   colours:colors.size,sceneError:g.getError(),width:garageCanvas4.width,height:garageCanvas4.height,scope:modalKind,ready:garageScene4.ready};
 });
 console.log({delivered,actual,errors});
 assert.equal(actual.station,delivered.station);assert.equal(actual.money,delivered.expectedMoney);assert.equal(actual.completed,delivered.completed);
 assert.equal(actual.job,null);assert.equal(actual.mode,'depot');assert.equal(actual.sceneError,0);assert.equal(actual.scope,'garage');
 assert.ok(actual.vertices[0]>1000&&actual.vertices[1]>100&&actual.vertices[2]>100);assert.ok(actual.colours>4);
 await p.locator('.garage-hero').screenshot({path:'/tmp/perm-garage-mobile.png'});
 await p.locator('#garageWorkshop').click();
 await p.locator('[data-buy="repair"]').click();
 await p.locator('#workshopClose').click();
 await p.waitForFunction(()=>modalKind==='garage'&&!garageCanvas4.hidden);
 assert.equal(await p.evaluate(()=>S.condition),100);
 await p.locator('#garageContract').click();await p.locator('#depotClose').click();
 await p.waitForFunction(()=>modalKind==='garage');
 await p.locator('#garageContract').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>!!S.job&&modalKind===''&&!garageVisit4,undefined,{timeout:35000});
 assert.deepEqual(errors,[]);
 console.log('PASS delivery → service bay → paid repair → service bay → contract → back → next departure');
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

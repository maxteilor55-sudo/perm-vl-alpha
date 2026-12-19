const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  for(const [width,height] of [[393,873],[873,393]]){
   const p=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   const errors=[];p.on('pageerror',e=>errors.push(String(e)));
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   await p.goto(process.env.PERM_URL);
   await p.locator('#menuNew').tap();if(await p.locator('#confirmReset4').count())await p.locator('#confirmReset4').check();await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
   await p.waitForFunction(()=>!prepShift144&&!!S.job,undefined,{timeout:15000});
   const r=await p.evaluate(()=>{
    loop=()=>{};S.paused=true;S.pos=0;S.mode='running';S.auto=false;traffic4.bots=[];
    const st=stops[0],tc=throatCenter4(st,1),k=throatKey4(st.id,1);
    const test=()=>{updateUI();const main=$('signalDistance'),why=$('signalReason150'),outer=$('signalHUD').getBoundingClientRect();
     const rs=why.getBoundingClientRect();return {main:main.textContent,why:why.textContent,shown:!why.hidden,w:rs.width,inside:rs.right<=outer.right+1&&rs.bottom<=outer.bottom+1}};
    const b={id:8894,serviceNo:8894,done:false,z:tc-170,dir:1,loco:'ВЛ10',count:4,departStation:st.id,departLane:-15,arriveStation:5,arriveLane:-15,routeLane:-15,routeMode:'siding',speed:0};
    traffic4.bots=[b];traffic4.interlocks={[k]:{owner:b.id,stationId:st.id,side:1,tc}};const reservation=test();
    b.z=tc+2;const physical=test();
    traffic4.bots=[];traffic4.interlocks={};const clear=test();
    return {reservation,physical,clear,gl:GL.getError()};
   });
   assert.match(r.reservation.main,/выходной · Пермь II/);assert.match(r.reservation.why,/Маршрут у поезда №8894/);
   assert.match(r.physical.why,/Поезд №8894 на стрелках/);
   assert(r.reservation.shown&&r.reservation.w>0&&r.reservation.inside&&r.physical.inside);
   assert.match(r.clear.main,/свободен/);assert(!r.clear.shown&&r.clear.why==='');
   assert.equal(r.gl,0);assert.deepEqual(errors,[]);console.log(width,height,r);
  }
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

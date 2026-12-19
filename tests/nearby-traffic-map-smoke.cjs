const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8665/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.evaluate(()=>newGameSetup4());
  await p.locator('#startStation4').selectOption('68');await p.locator('#startLoco4').selectOption('2ЭС10');
  if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
  await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});
  await p.locator('#destSelect').selectOption('0');await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  const state=await p.evaluate(()=>{
   loop=()=>{};closeModal();S.paused=false;S.audio=false;S.music=false;S.auto=false;setControls(0,100);
   const p=S.pos;for(let i=0;i<650;i++)update(.05);
   const q=nearbyTrafficSnapshot306(),same=q.bots.filter(b=>b.same).length,other=q.bots.length-same;
   if(!q.bots.length||!q.signal||p!==S.pos)throw Error('missing real traffic at rest');
   const oldS=S,oldT=traffic4;
   let cases=0;
   try{
    for(const dir of [1,-1])for(const st of stops){
     S={...oldS,pos:st.km,job:{...oldS.job,dir},reverse:1};const e=st.km>365?-1:1;
     const b={id:10001,z:(st.km+e)*WORLD_PER_KM*dir,speed:5,dir:1,done:false,loco:'ВЛ10',cargo:0,count:6};
     const c={...b,id:10002,z:(st.km+2*e)*WORLD_PER_KM*dir,dir:-1};
     traffic4={...oldT,bots:[b,c],interlocks:{},lastPhysicalHold306:null};
     const r=nearbyTrafficSnapshot306();
     if(r.center!==st.km||r.bots.length!==2||!r.bots[0].same||r.bots[1].same||!(r.lo>=0&&r.hi<=380.3))throw Error('bad direction/window at '+st.name+'/'+dir);
     cases++;
    }
   }finally{S=oldS;traffic4=oldT}
   return {same,other,cases,build:PERM_VL_ALPHA_BUILD};
  });
  assert.equal(state.cases,138);
  await p.locator('#trafficBtn').tap();await p.locator('#trafficMap306').tap();
  assert.match(await p.locator('#modal h2').innerText(),/Составы рядом/);
  const items=p.locator('#trafficMapList306 button');assert.equal(await items.count(),state.same+state.other);
  await items.last().tap();assert.match(await p.locator('#trafficMapDetails306').innerText(),/ваг/);
  const vp=await p.locator('#modal svg').boundingBox();assert.ok(vp&&vp.width<=411&&vp.height>65);
  await p.locator('#trafficMapBack306').tap();assert.ok(await p.locator('#closeTraffic').isVisible());
  assert.deepEqual(errors,[]);console.log(JSON.stringify({state,ui:'tap details, both directions, dispatch back, 411px viewport'}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

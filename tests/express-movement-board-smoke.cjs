const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 for(const [from,to,count,optional] of [[0,68,16,false],[68,0,16,false],[0,68,8,true]]){
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8650/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.evaluate(()=>newGameSetup4());await p.locator('#startStation4').selectOption(String(from));
  await p.locator('#beginNewGame4').tap();
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});
  await p.locator('#destSelect').selectOption(String(to));await p.locator('#countSelect').selectOption(String(count));await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  const data=await p.evaluate(optional=>{
   loop=()=>{};S.paused=false;S.audio=false;S.music=false;S.ambientSound=false;traffic4.bots=[];
   const j=S.job;S.speed=0;setControls(0,100);
   const align=st=>{
    const goal=localGoal044(st);
    for(let i=-16;i<=16;i++){S.pos=goal+i*.004;if(passengerHere036()?.id===st.id)return true}
    return false;
   };
   const st=optional?stops.find(st=>st.op&&paxStopKind063(j,st)==='optional'&&align(st)):stops[nextPassengerStop038().id];
   if(!st||!align(st))throw Error('Missing matching passenger platform');
   const get=(kind)=>trafficBoardRows304(st.id,kind).filter(e=>e.player);
   if(get('all').length)throw Error('Fabricated stop while waiting');
   unload();if(S.passengerStopId!==st.id||get('arrival').length!==1)throw Error('Missing express arrival: '+st.name);
   const time=get('arrival')[0].clock;
   S.passengerAlight=paxDwell038(j,st.id);advancePaxVisit061(j,S.passengerAlight);unload();
   for(let i=0;i<30&&S.passengerAlight>0;i++)update(.05);
   const pos=S.pos;localDepartureTick044();if(get('departure').length)throw Error('Departure while standing');
   S.reverse=-1;S.speed=3;S.pos=pos-.015*j.dir;localDepartureTick044();
   if(get('departure').length)throw Error('Wrong-way departure');
   S.reverse=1;S.pos=pos+.018*j.dir;localDepartureTick044();localDepartureTick044();
   if(get('departure').length!==1||get('all').length!==2)throw Error('Missing or duplicate express movements');
   return {id:st.id,name:st.name,time,count:j.count,rows:get('all')};
  },optional);
  assert.equal(data.count,count);assert.ok(Number.isFinite(data.time));
  await p.locator('#trafficBtn').tap();await p.locator('#trafficBoard304').tap();
  await p.locator('#boardStation304').selectOption(String(data.id));await p.locator('#boardKind304').selectOption('arrival');
  let visible=await p.locator('#boardRows304').innerText();assert.ok(visible.includes('Прибыл')&&visible.includes('Ваш поезд · Экспресс')&&visible.includes(data.name)&&!visible.includes('Отправился'));
  await p.locator('#boardKind304').selectOption('departure');visible=await p.locator('#boardRows304').innerText();
  assert.ok(visible.includes('Отправился')&&visible.includes('Ваш поезд · Экспресс')&&!visible.includes('Прибыл'));
  assert.deepEqual(errors,[]);console.log(JSON.stringify({from,to,...data}));
 }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)});

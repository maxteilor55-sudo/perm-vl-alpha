const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',err=>errors.push(String(err)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8656/');
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.locator('#menuNew').tap();if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').tap();await p.locator('#menuNew').tap()}
  if(await p.locator('#beginNewGame4').isVisible()){
   await p.locator('#startStation4').selectOption('24');await p.locator('#startLoco4').selectOption('ВЛ10');await p.locator('#startSeason4').selectOption('3');
   if(await p.locator('#confirmReset4').isVisible())await p.locator('#confirmReset4').check();
   await p.locator('#beginNewGame4').tap();
  }
  if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('68');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job&&stationSigns321.shader,undefined,{timeout:70000});
  await p.evaluate(()=>{
   loop=()=>{};traffic4.bots=[];traffic4.interlocks={};
   const st=stops[24];S.pos=st.km;S.speed=0;S.auto=false;S.music=false;S.audio=false;S.paused=false;
   S.time=740;S.visualTime=20;S.season=3;S.quality='low';S.weatherMode='clear';setControls(0,100);
   playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};updateUI();
  });
  await p.locator('#stationWalkExit325').tap();
  await p.locator('#stationWalkReturn325').waitFor({state:'visible',timeout:15000});
  const state=await p.evaluate(()=>{
   const st=stops[24],center=st.km*WORLD_PER_KM,
    w=stationWalkActive325(),board=stationSignPlaces321(st,1).find(q=>q.led),lanes=stationOffsetsFor4(24);
   if(!w||!board)throw Error('Station walk or real sign missing');
   let point;
   for(const side of [-1,1])for(const d of [23.5,24.5,25.5,26.5])for(const along of [0,.5,-.5,1.3,-1.3]){
    if(point)continue;
    const x=board.x+board.az*side*d+board.ax*along,z=board.z-board.ax*side*d+board.az*along;
    const floor=stationWalkGround326(w,x,z);
    if(floor)point={x,z,floor:floor.y};
   }
   if(!point)throw Error('No safe point next to actual board');
   // Place the already active on-foot camera at a verified safe point for
   // evidence. This does not alter production physics, mounts or textures.
   w.x=point.x;w.z=point.z;w.floor=w.eyeFeet=point.floor;
   w.yaw=Math.atan2(board.x-w.x,board.z-w.z);
   w.pitch=Math.atan2(board.y-w.floor-1.66,Math.hypot(board.x-w.x,board.z-w.z));
   const arrivals=[0,5,9],departures=[45,65,68];
   traffic4.bots=[
    ...arrivals.map((origin,i)=>({id:900+i,serviceNo:7300+i,serviceKey040:'express',loco:'ВЛ10',count:4,
     serviceOrigin:origin,serviceDestination:departures[i],cargo:passengerCargoId033,dir:1,z:center-480-i*150,
     speed:14,serviceStart040:0,arriveStation:24,arriveLane:lanes[i],to:24,servicePlan040:[{id:24,arrive:160}],serviceIndex040:0})),
    ...departures.map((dest,i)=>({id:910+i,serviceNo:7200+i,loco:'ВЛ10',count:4,cargo:passengerCargoId033,dir:1,
     z:center+200+i*50,speed:0,serviceOrigin:24,serviceStop040:24,departLane:lanes[i+3],serviceDestination:dest,
     readyVisual040:38+i*5,routeState:i===0?'awaiting_slot':'passenger_stop',servicePlan040:[{id:24,arrive:0}],serviceIndex040:0}))
   ];
   S.visualTime=21;lastRenderSignature='';envCell=null;draw();
   const texture=stationSigns321.textures.get('24:true'),view=cameraView3D(center,c.clientWidth/c.clientHeight),
    left=project([board.x-board.ax*board.w*.5,board.y,board.z-board.az*board.w*.5-center],view.matrix),
    right=project([board.x+board.ax*board.w*.5,board.y,board.z+board.az*board.w*.5-center],view.matrix);
   if(!texture?.display)throw Error('No real WebGL board texture');
   const data=texture.ctx.getImageData(0,0,512,256).data;
   return {center,display:texture.display,shape:[texture.c.width,texture.c.height],span:Math.abs(left.x-right.x)*c.clientWidth*.5,
    pixels:data.some((v,i)=>i%4===0&&v===255),camera:camera3D.mode,program:!!stationSigns321.shader};
  });
  assert.deepEqual(state.display.arrivals.map(r=>r.number),['7300','7301','7302']);
  assert.deepEqual(state.display.departures.map(r=>r.number),['7200','7201','7202']);
  assert.deepEqual(state.shape,[512,256]);assert(state.span>250&&state.span<410&&state.pixels&&state.program,JSON.stringify(state));
  await p.waitForFunction(({center})=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-center)<330)},state,{timeout:85000});
  assert.deepEqual(await p.evaluate(()=>[GL.getError(),S.mode,!!stationWalkActive325()]),[0,'running',true]);
  if(process.env.PERM_BOARD_SHOT)await p.screenshot({path:process.env.PERM_BOARD_SHOT,timeout:85000});
  assert.deepEqual(errors,[]);console.log(JSON.stringify(state));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

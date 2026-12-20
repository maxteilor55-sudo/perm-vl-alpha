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
  const out=[];
  for(const [id,dir,angle] of [[24,1,.28],[24,-1,2.88],[65,1,.38]]){
   const state=await p.evaluate(({id,dir,angle})=>{
    const st=stops[id],center=st.km*WORLD_PER_KM*dir,lane=stationOffsetsFor4(id)[0];
    loop=()=>{};traffic4.bots=[];traffic4.interlocks={};
    S.job.dir=dir;S.pos=st.km;S.speed=0;S.auto=false;S.music=false;S.audio=false;S.paused=false;
    S.time=740;S.visualTime=20;S.season=3;S.quality='low';S.weatherMode='clear';setControls(0,100);
    playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
    dispatcher12={stationId:-1,lane:null,trackNo:0,reason:'',issuedAt:-1,serial:dispatcher12.serial};updateUI();
    const board=stationSignPlaces321(st,dir).find(q=>q.led);
    traffic4.bots=[
     {id:921,serviceNo:7302,serviceKey040:'express',loco:'ВЛ10',count:4,serviceOrigin:0,cargo:passengerCargoId033,dir:1,z:center-480,speed:14,serviceStart040:0,arriveStation:id,arriveLane:lane,to:id,servicePlan040:[{id,arrive:160}],serviceIndex040:0},
     {id:922,serviceNo:7203,serviceOrigin:id,loco:'ВЛ10',count:4,cargo:passengerCargoId033,dir:1,z:center+208,speed:0,serviceStop040:id,departLane:lane,serviceDestination:68,readyVisual040:38,routeState:'passenger_stop',servicePlan040:[{id,arrive:0}],serviceIndex040:0}
    ];
    Object.assign(camera3D,{mode:0,azimuth:angle,elevation:.42,zoom:.56});
    lastRenderSignature='';envCell=null;draw();
    const texture=stationSigns321.textures.get(id+':true'),view=cameraView3D(center,c.clientWidth/c.clientHeight),
     px=project([board.x,board.y,board.z-center],view.matrix);
    if(!texture?.rows?.length||!texture?.departures?.length)throw Error('Live board texture was not populated');
    const data=texture.ctx.getImageData(0,0,512,256).data;
    if(!data.some((v,i)=>i%4===0&&v===255))throw Error('Table glyphs were not drawn');
    return {id,dir,center,label:st.name,arrival:texture.rows[0].serviceNo,departure:texture.departures[0].serviceNo,px};
   },{id,dir,angle});
   assert.deepEqual([state.arrival,state.departure],['7302','7203']);
   assert(state.px.w>0&&Math.abs(state.px.x)<1&&Math.abs(state.px.y)<.9,JSON.stringify(state));
   await p.waitForFunction(({center})=>{lastRenderSignature='';draw();return Boolean(GL&&!contextBroken&&!renderFaultCount4&&sceneryActive4?.sections?.length&&Math.abs(sceneryActive4.cell*180-center)<330)},state,{timeout:85000});
   const clip=await p.evaluate(({id,dir})=>{
    const f=playerFront4(),p=stationSignPlaces321(stops[id],dir).find(q=>q.led),
      eye=[p.x+18,p.y,p.z-f],pers=perspective(Math.PI/3,1,.075,5200);
    const count=toward=>{
     const v={eye,matrix:multiply(pers,lookAt(eye,[eye[0]+toward,eye[1],eye[2]]))};
     const orig=stationSignTexture321;let calls=0;
     try{
      stationSignTexture321=function(gl,b,st,led){if(st.id===id&&led)calls++;return orig(gl,b,st,led)};
      drawStationSigns321(f,dir,v);
     }finally{stationSignTexture321=orig}
     return calls;
    };
    return [count(-1),count(1),GL.getError(),S.mode];
   },{id,dir});
   assert.deepEqual(clip,[1,0,0,'running']);
   if(process.env.PERM_BOARD_SHOTS)await p.screenshot({path:process.env.PERM_BOARD_SHOTS+'-'+id+'-'+dir+'.png',timeout:85000});
   out.push(state);
  }
  assert.deepEqual(errors,[]);console.log(JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

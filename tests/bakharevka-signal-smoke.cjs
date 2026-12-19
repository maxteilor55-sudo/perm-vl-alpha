const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 for(const version of ['after']){
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8442/'+version+'/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
  await p.waitForFunction(()=>S.mode==='running',undefined,{timeout:35000});
  const state=await p.evaluate(version=>{
   S.paused=true;S.speed=0;S.throttle=0;S.auto=false;S.reverse=1;
   const result=[];
   for(const routeDir of [1,-1]){
    const st=stops[2],road=stationOffsetsFor4(2).filter(x=>x<PLAYER_LANE4-.2).at(-1),main=PLAYER_LANE4;
    S.job={...S.job,to:routeDir>0?5:0,from:routeDir>0?0:5,dir:routeDir,cargo:0,count:4};
    const tc=throatCenter4(st,1),exit=stationExitSignalZ4(st,1),front=exit-8,zKm=front/(WORLD_PER_KM*routeDir);
    playerRoute11={stationId:st.id,lane:road,trackNo:3,reason:'test siding',assigned:true};
    S.pos=zKm;
    const key=throatKey4(st.id,1),base={id:4122,dir:1,from:2,to:routeDir>0?5:0,departStation:2,arriveStation:routeDir>0?5:0,departLane:road,arriveLane:main,loco:'ВЛ10',count:4,speed:0,wait:.25,done:false,cargo:passengerCargoId033,emu:'ed4m',serviceStop040:2,departureArmed040:true,servicePlan040:[{id:2}],serviceNo:'6111'};
    const bot={...base,z:playerRange4()[0]-43};
    const set=(b,withSlot=true)=>Object.assign(traffic4,{bots:b?[b]:[],interlocks:{},commuterThroats040:withSlot?{[key]:{id:base.id,stationId:2,side:1,tc}}:{},playerYieldExit041:null});
    set(bot);
    const isBlockedByPlayer=!commuterPathClear040(bot,bot.z+3,tc+130);
    const occupiedNext=signalPathOccupied031(exit,exit+BLOCK4,'player',true,null);
    refreshInterlocks4();
    const first=nextSignal4();
    let world=[];
    const render=renderSignalBatch037;try{renderSignalBatch037=(plan)=>{world=plan.slice()};renderTraffic3D(playerFront4(),routeDir)}finally{renderSignalBatch037=render}
    const matching=[];for(let i=0;i<world.length;i+=5)if(world[i]===0&&Math.abs(world[i+1]-first.z)<.001&&Math.abs(world[i+2]-first.lateral)<.001&&world[i+3]===first.direction)matching.push(world[i+4]);
    const farther=nextSignal4(exit+16,1);
    for(let i=0;i<50;i++)refreshInterlocks4();
    const after=nextSignal4();
    traffic4.bots=[];refreshInterlocks4();const released=nextSignal4();
    const ahead={...base,z:tc+44,serviceStop040:null,wait:0};set(ahead,false);refreshInterlocks4();
    const trueRed=nextSignal4();traffic4.bots=[];refreshInterlocks4();const clearAfter=nextSignal4();
    const safeSide={...base,z:bot.z,departLane:main};set(safeSide);refreshInterlocks4();const alternate=nextSignal4();
    const alternateBlocked=!commuterPathClear040(safeSide,safeSide.z+3,tc+130);
    result.push({routeDir,exit,road,first,after,released,farther,matching,trueRed,clearAfter,alternate,alternateBlocked,isBlockedByPlayer,occupiedNext});
   }
   return {result,gl:GL.getError()}
  },version);
  console.log(JSON.stringify({version,state,errors}));assert.deepEqual(errors,[]);assert(state.gl===0);
  for(const x of state.result){
   assert(x.isBlockedByPlayer&&!x.occupiedNext);
   assert(x.first.kind==='exit'&&x.first.stationId===2&&x.matching.includes(x.first.aspect));
   assert(x.farther.aspect!=='red'&&x.released.aspect==='green'&&x.trueRed.aspect==='red'&&x.clearAfter.aspect==='green');
   if(version==='before')assert(x.first.aspect==='red'&&x.after.aspect==='red');
   else{
    assert(x.first.aspect==='green'&&x.after.aspect==='green'&&/стрелки заняты/.test(x.trueRed.reason));
    if(!x.alternateBlocked)assert(x.alternate.aspect==='red'&&/закреплён/.test(x.alternate.reason));
   }
  }
  await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

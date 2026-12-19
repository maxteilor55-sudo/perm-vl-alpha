const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']});
 try{
 for(const env of ['before','after']){
 const p=await b.newPage({viewport:{width:411,height:680},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(env==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL);
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>S.mode==='running'&&GL,undefined,{timeout:35000});
 const data=await p.evaluate(()=>{
  const st=stops.find(s=>s.name==='Бахаревка');if(!st)throw Error('Missing station');
  const stExit=stationExitSignalZ4(st,1),tc=throatCenter4(st,1),lane=stationOffsetsFor4(st.id)[1],other=stationOffsetsFor4(st.id).filter(x=>x<lane)[0]??lane;
  const makeBot=(z,speed=0,departLane=other,count=4)=>({id:5753,serviceNo:5753,z,dir:1,loco:'ВЛ10',count,cargo:0,from:st.id,to:5,departStation:st.id,arriveStation:5,departLane,arriveLane:PLAYER_LANE4,routeLane:departLane,routeMode:'siding',routeState:'signal_wait',speed,done:false,delivered:false,wait:0,forcedClear14:true,forcedClearStation14:st.id,committedPath036:true});
  // User's observed head 28 m before the actual station exit, auto braking while stationary.
  S.pos=(stExit-28)/WORLD_PER_KM;S.job.count=4;S.job.from=0;S.job.to=5;S.job.cargo=passengerCargoId033;S.job.passengerSkipped=stops.filter(s=>s.km<=10.6).map(s=>s.id);S.auto=true;S.brake=90;S.speed=0;S.throttle=0;S.reverse=1;S.paused=true;
  const rec=()=>{traffic4.playerFreightExit069=null;traffic4.interlocks={};traffic4.commuterThroats040={};traffic4.bots=[makeBot(stExit-58)];S.pos=(stExit-28)/WORLD_PER_KM;S.throttle=0;S.brake=90;S.speed=0;return traffic4.bots[0]};
  setPlayerRoute14(st,lane,'путь занят поездом №5753 — ДСП отправляет его, ожидайте красный');
  const b=rec(),prior={z:b.z,lane:laneAt4(b,b.z)};
  refreshInterlocks4();const freeze=nextSignal4();updateUI();
  const hud=document.getElementById('routeOrder12').textContent;
  const lease=traffic4.playerFreightExit069;
  const preserved=b.z===prior.z&&laneAt4(b,b.z)===prior.lane&&!b.done;
  autopilot();trafficProtection(.05);
  const auto={brake:S.brake,throttle:S.throttle};
  S.pos=(stExit+7)/WORLD_PER_KM;refreshInterlocks4();const retained=routeInterlockOwner4(st.id,1);
  // Safety regressions: another train physically in throat; next block occupied; original owner moving.
  rec();traffic4.bots.push({...makeBot(tc+15,0,lane,2),id:6920,forcedClear14:false});refreshInterlocks4();const throat=nextSignal4();
  rec();traffic4.bots.push({...makeBot(tc+140,0,lane,2),id:6921,forcedClear14:false});refreshInterlocks4();const block=nextSignal4();
  const moving=rec();moving.speed=1.1;refreshInterlocks4();const legitimate=nextSignal4();
  const ahead=rec();ahead.z=stExit-9;refreshInterlocks4();const approaching=nextSignal4();
  rec();refreshInterlocks4();updateUI();lastRenderSignature='';draw();
  return {position:(stExit-28)/WORLD_PER_KM,station:st.name,lane,other,freeze,throat,block,legitimate,approaching,hud,lease:!!lease,auto,preserved,retained,gl:GL.getError()};
 });
 assert.equal(data.station,'Бахаревка');assert.equal(data.freeze.kind,'exit');assert(Math.abs(data.freeze.distance-28)<.01);
 assert(data.preserved);assert.equal(data.gl,0);
 for(const key of ['throat','block','legitimate','approaching'])assert.equal(data[key].aspect,'red',key+': '+JSON.stringify(data[key]));
 if(env==='after'){
  assert.notEqual(data.freeze.aspect,'red');assert(data.lease);assert.equal(data.retained,'player');assert.equal(data.freeze.aspect,"green");assert.equal(data.auto.brake,0);assert(data.auto.throttle>0);
  assert.match(data.hud,/выходной открыт|выезд разрешён/);
 }else{
  assert.equal(data.freeze.aspect,'red');assert.match(data.freeze.reason,/5753/);assert(!data.lease);
 }
 assert.deepEqual(errors,[]);
 await p.screenshot({path:'/tmp/perm-bakharevka-'+env+'.jpg',quality:81});console.log(env,data);await p.close();
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

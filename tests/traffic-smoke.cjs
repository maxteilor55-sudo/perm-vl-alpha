const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const baseline=process.argv.includes('--baseline');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const b=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8413/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click({timeout:15000});
 await p.locator('#beginNewGame4').click();
 await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running',undefined,{timeout:30000});
 const state=await p.evaluate(()=>{
  // Synchronous isolated probes of the actual live dispatch/collision code. Restore gameplay state after.
  const snapshot={S:{...S},bots:traffic4.bots,interlocks:traffic4.interlocks,route:playerRoute11,owner:collisionGameOver14};
  const results={};try{
  const st=stops.find(s=>!s.op&&s.km>10&&s.km<90),sid=st.id,half=stationYardLength4(sid),routeDir=1,center=st.km*WORLD_PER_KM*routeDir;
  S.mode='running';S.reverse=1;S.loco='ВЛ10';S.job={...S.job,from:0,to:sid,dir:routeDir,count:32};
  playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};
  const branch=stationSideLane4(1,2,sid),base=baseLaneForDir4(1);
  function bot(z,lane=branch,dir=1){return{id:901,z,dir,count:32,loco:'ВЛ10',speed:0,wait:2,from:0,to:sid,arriveStation:sid,arriveLane:lane,departStation:0,departLane:base,forcedClear14:true,forcedClearStation14:sid}}
  // Locomotive is already entering a passing siding. Its long tail still shares the main rail with us.
  const b1=bot(center-half+half*.41);const playerAt=center-half-20;S.pos=playerAt/WORLD_PER_KM;
  traffic4.bots=[b1];results.rear={bFrontLane:laneAt4(b1,b1.z),playerRailAtBotNose:playerRouteLane11(b1.z),sharesAtPlayerNose:Math.abs(laneAt4(b1,playerAt)-playerRouteLane11(playerAt))<1.72,occupied:overlaps4(botRange4(b1),playerRange4()),collision:collisionBot14()?.id??null};
  // A parallel consist at the station should still be safe.
  S.pos=center/WORLD_PER_KM;S.job.count=4;const b2={...bot(center+17,branch),count:4};traffic4.bots=[b2];
  results.parallelCollision=collisionBot14()?.id??null;
  // Same main track with a longitudinal gap is not a collision.
  traffic4.bots=[{...bot(center+750,base),count:4}];results.separatedCollision=collisionBot14()?.id??null;
  // Force-release train waiting at a throat currently occupied by the player.
  const tc=throatCenter4(st,1);S.pos=tc/WORLD_PER_KM;const forced=bot(tc-80);traffic4.bots=[forced];refreshInterlocks4();
  results.occupiedPlayerOwner=routeInterlockOwner4(sid,1);
  // Same conflict when an older AI train occupies the switch, not the player.
  S.pos=(center-2000)/WORLD_PER_KM;const occupying={...bot(tc,base),id:900,count:4,forcedClear14:false};traffic4.bots=[occupying,forced];refreshInterlocks4();
  results.occupiedAiOwner=routeInterlockOwner4(sid,1);
  // Free throat permits the priority request.
  traffic4.bots=[forced];refreshInterlocks4();results.freeOwner=routeInterlockOwner4(sid,1);
  // Compare exact candidate arrays before/after indexing on signed chains in both route directions.
  function railReference(z){const direction=S.job?.dir||1,c=[perm2MainLaneAtZ4(z,1),perm2MainLaneAtZ4(z,-1)];for(const st of stops){if(st.op)continue;const center=st.km*WORLD_PER_KM*direction,half=stationYardLength4(st.id);if(Math.abs(z-center)>half+8)continue;for(const o of stationOffsetsFor4(st.id))c.push(stationBlendOffset4(z,center,o,st.id))}return c}
  let comparisons=0;for(const dir of [1,-1]){S.job.dir=dir;for(const station of stops.filter(o=>!o.op)){const z=station.km*WORLD_PER_KM*dir,h=stationYardLength4(station.id)+8;for(const dz of [-850,-h-1,-h,-h+1,-158,0,158,h-1,h,h+1,850]){const x=z+dz,a=railReference(x),b=railCandidatesAt1212(x);if(a.length!==b.length||a.some((n,i)=>n!==b[i]))throw Error('rail candidates changed at '+x);comparisons++}}}
  const points=Array.from({length:14000},(_,i)=>(i*31.7)%(stops.at(-1).km*WORLD_PER_KM));
  let stamp=performance.now();for(const x of points)railReference(x);const before=performance.now()-stamp;stamp=performance.now();for(const x of points)railCandidatesAt1212(x);results.rail={comparisons,refMs:before,activeMs:performance.now()-stamp};
  return results;
  }finally{S=snapshot.S;traffic4.bots=snapshot.bots;traffic4.interlocks=snapshot.interlocks;playerRoute11=snapshot.route;collisionGameOver14=snapshot.owner}
 });
 console.log(state,errors);
 assert.deepEqual(errors,[]);
 assert.equal(state.rear.sharesAtPlayerNose,true);
 assert.equal(state.rear.occupied,true);
 assert.ok(Math.abs(state.rear.bFrontLane-state.rear.playerRailAtBotNose)>1.72);
 assert.equal(state.rear.collision,baseline?null:901);
 assert.equal(state.parallelCollision,null);
 assert.equal(state.separatedCollision,null);
 assert.equal(state.occupiedPlayerOwner,baseline?901:'player');
 assert.equal(state.occupiedAiOwner,baseline?901:900);
 assert.equal(state.freeOwner,901);
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

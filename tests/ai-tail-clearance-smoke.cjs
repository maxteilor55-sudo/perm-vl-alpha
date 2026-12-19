const {chromium}=require('playwright'),assert=require('node:assert/strict'),f=require('./curve-case.json');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8554/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuNew').waitFor({state:'visible',timeout:14500});
  const result=await p.evaluate(f=>{
   S.job={from:68,to:0,dir:-1,count:32,cargo:cargoTypes.findIndex(x=>x.type==='tank')};
   S.loco='2ЭС10';S.mode='running';S.paused=true;S.quality='high';S.season=3;
   const frames=[];
   function nearest(b,pad=3.35){
    const rr=playerRange4();
    for(let d=0;d<450;d+=.1){const z=b.z+d*b.dir;if(z>rr[1]||z<rr[0])continue;if(Math.abs(playerRouteLane11(z)-laneAt4(b,z))<pad)return d}
    return null;
   }
   for(const a of f.trace.slice(-6)){
    S.pos=a.pos;S.reverse=a.rev;S.speed=a.speed;playerRoute11=a.route;traffic4.bots=a.bots;
    const b=a.bots.find(b=>b.id===f.collision.id);
    frames.push({pos:a.pos,z:b.z,lane:laneAt4(b,b.z),pLane:playerRouteLane11(b.z),range:playerRange4(),difference:nearest(b),near:nearest(b,4.2),limit:commuterObstacleLimit040(b,24),native:botInterlockLimit4(b,24),protect:typeof aiFullTrainLimit205==='function'?aiFullTrainLimit205(b,24):null});
   }
   const a=f.trace.at(-2),b0=a.bots.find(b=>b.id===f.collision.id);S.pos=a.pos;S.reverse=a.rev;S.speed=a.speed;playerRoute11=a.route;traffic4.bots=a.bots;
   const hit={...b0},before={...b0,z:b0.z-45};
   const regression={early:aiFullTrainLimit205(before,18),swept:aiFullTrainStep205(hit,10,.1)};
   S.pos=a.pos-3;regression.clear=aiFullTrainStep205(hit,10,.1);
   const pdir=playerWorldDir4,oldLane=laneAt4,oldPlayer=playerRouteLane11;
   try{
    playerWorldDir4=()=>-1;S.pos=200;
    playerRouteLane11=()=>-5;
    const where=playerRange4()[0]+40,side={...b0,z:where,dir:-1};
    laneAt4=()=>0;regression.parallel=aiFullTrainStep205(side,10,.1);
    laneAt4=(_b,z)=>z<where-8?-5:0;
    regression.reverse=aiFullTrainStep205(side,10,.1);
   }finally{playerWorldDir4=pdir;laneAt4=oldLane;playerRouteLane11=oldPlayer}
   return {frames,regression};
  },f);
  assert.deepEqual(errors,[]);console.log(JSON.stringify(result));assert(result.regression.early<18&&result.regression.swept===0&&result.regression.clear===10&&result.regression.parallel===10&&result.regression.reverse===0);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

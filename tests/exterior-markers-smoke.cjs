const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8512/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 const r=await p.evaluate(()=>{
  const pat=(role,dir,night)=>JSON.stringify(exteriorPattern148(role,dir,night));
  for(const role of ['parked','shunt','solo','passenger','freight','emu','wrong'])
   for(const dir of [-1,1])if(pat(role,dir,true)!==pat(role,dir,false))throw Error('wrong day/night ' +role);
  const selector=(role,dir)=>{const a=exteriorPattern148(role,dir);return [a.front,a.rear].map(x=>x.map(y=>y.join(':')).join(','))};
  const matrix=Object.fromEntries(['parked','shunt','solo','passenger','freight','emu','wrong','propelled'].map(x=>[x,[selector(x,1),selector(x,-1)]]));
  S.paused=true;S.mode='running';S.loco='ВЛ10';S.job={from:0,to:24,count:8,cargo:0,dir:1};S.pos=28;S.reverse=1;
  const markers=()=>exteriorMarkerPlan148(playerFront4());
  const forward=markers(),f=playerFront4();
  S.job.dir=-1;const back=markers();
  if(Math.abs(forward[2].pos[2]-f-(back[2].pos[2]-playerFront4()))>.2)throw Error('return changed tail position');
  S.job.cargo=passengerCargoId033;const pax=markers();
  S.job.passengerAll044=true;const emu=markers();
  S.reverse=-1;const emuReverse=markers();
  S.job.cargo=0;S.job.passengerAll044=false;const shunt=markers();
  const bot={id:801,dir:-1,z:playerFront4()-60,count:6,cargo:0,loco:'ВЛ10',done:false,routeState:'running'};
  const ai=exteriorMarkerPlan148(bot.z,bot);
  S.time=1300;traffic4.bots=[bot];const lamps=dynamicLights12(playerFront4());renderTrainLights11(playerFront4());
  const n=lightMesh11.count;
  if(![...forward,...back,...pax,...emu,...emuReverse,...shunt,...ai].every(x=>x.pos.every(Number.isFinite)))throw Error('nonfinite marker');
  return {matrix,n,gl:!!GL,faults:renderFaultCount4,ai:ai.map(a=>a.color),forward:forward.map(a=>a.color),pax:pax.map(a=>a.color),emuReverse:emuReverse.map(a=>a.color),shunt:shunt.map(a=>a.color),lamps:lamps.length};
 });
 assert.deepEqual(r.matrix.freight[0],['-1:white,1:white','-1:disc']);
 assert.deepEqual(r.matrix.wrong[0],['-1:white,1:red','-1:disc']);
 assert.deepEqual(r.matrix.solo[0],['-1:white,1:white','-1:red']);
 assert.deepEqual(r.matrix.shunt[0],['-1:white','-1:white']);
 assert.deepEqual(r.matrix.shunt[1],['1:white','1:white']);
 assert.deepEqual(r.forward,['white','white','disc']);
 assert.deepEqual(r.ai,r.forward);
 assert.deepEqual(r.pax,['white','white','red','red','red']);
 assert.deepEqual(r.emuReverse,['red','red','red','white','white']);
 assert.deepEqual(r.shunt,['white','white']);assert.equal(r.gl,true);assert.ok(r.n>0);
 assert.equal(r.lamps,64);assert.equal(r.faults,0);assert.deepEqual(errors,[]);
 console.log('PASS mobile role matrix, route reversal, real 3D emitters and finite tail placements',r);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

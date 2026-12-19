const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[],requested=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requested.push(r.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#cargoSelect').selectOption('local044');await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.joint&&recordedBuffers4.vlHorn&&recordedBuffers4.roll&&recordedBuffers4.brake);
 const data=await p.evaluate(async()=>{
  loop=()=>{};
  S.mode='running';S.audio=true;S.speed=26;S.throttle=4;S.air=0;S.tractionForce=290;
  audioUpdate(0,false);
  const local={route:playerMotorLoco157(),profile:tractionAudio047.profile,underlying:S.loco};
  const shape={};
  for(const name of ['ЭД4М',...Object.keys(specs)]){
   const diesel=isDiesel4(name),force=specs[name]?.force||450;
   const ctx=new OfflineAudioContext(1,8*48000,48000),g=createTractionAudio047(ctx,ctx.destination);
   for(let i=0;i<200;i++){
    const t=i*.04,live=t<6.45,v=Math.max(0,Math.min(49,(t-.55)*18)),n=t>.6?Math.min(8,Math.floor(t*3)):0;
    updateTractionAudio047(g,t,live,diesel,v,n,0,n/8*force,force,name);
   }
   const x=(await ctx.startRendering()).getChannelData(0),win=(a,b)=>{
    const start=Math.round(a*48000),end=Math.round(b*48000);let sum=0;
    for(let i=start;i<end;i++)sum+=x[i]*x[i];return Math.sqrt(sum/(end-start))
   };
   let jump=0,peak=0;for(let i=1;i<x.length;i++){jump=Math.max(jump,Math.abs(x[i]-x[i-1]));peak=Math.max(peak,Math.abs(x[i]))}
   const minimum=Math.min(...Array.from({length:36},(_,i)=>win((15+i)/10,(16+i)/10)));
   const sustained=Array.from({length:12},(_,i)=>win((48+i)/10,(49+i)/10));
   const initial=tractionTargets047(0,0,0,0,force,diesel,name);
   const full=tractionTargets047(50,8,0,force,force,diesel,name);
   const coasting=tractionTargets047(50,0,0,0,force,diesel,name);
   shape[name]={jump,peak,minimum,silent:win(7.7,7.99),flutter:Math.min(...sustained)/Math.max(...sustained),
    initial:initial.hz,full:full.hz,coast:coasting.gain,traction:full.gain,profile:g.profile};
  }
  return {shape,local,wheelFiles:['joint','roll','vlHorn','brake','brakeFriction'].map(k=>!!recordedBuffers4[k])};
 });
 assert.deepEqual(data.local,{route:'ЭД4М',profile:'ed4m',underlying:'ВЛ10'});
 for(const q of Object.values(data.shape))assert.ok(q.jump<.12&&q.peak<.25&&q.minimum>.018&&q.silent<.00002&&q.flutter>.84&&q.full>q.initial&&q.traction>q.coast*2,JSON.stringify(q));
 assert.equal(new Set(Object.values(data.shape).map(q=>q.full)).size,Object.keys(data.shape).length);
 assert(data.shape['ЭД4М'].full>data.shape['2ЭС10'].full&&data.shape['2ЭС10'].full>data.shape['2ТЭ116'].full);
 assert(!requested.some(u=>u.includes('-pass-bed.mp3')));assert.ok(data.wheelFiles.every(Boolean));
 assert.deepEqual(errors,[]);console.log('PASS actual ED4M slot, all locomotive motors, sustained level and original wheel/brake bank',data);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

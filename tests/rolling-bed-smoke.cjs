const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[],requested=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>requested.push(r.url()));
  await p.goto(process.env.PERM_URL);
  await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.roll&&recordedBuffers4.joint&&recordedBuffers4.brake&&recordedBuffers4.brakeFriction);
  const clip=await p.evaluate(async()=>{
   loop=()=>{};
   const legacy=await ac.decodeAudioData(await (await fetch('./assets/audio/rail-roll-steady-160.mp3')).arrayBuffer());
   const unchangedJoint=await ac.decodeAudioData(await (await fetch('./assets/audio/rail-joint.mp3')).arrayBuffer());
   const equal=(a,b)=>a.length===b.length&&a.every((x,i)=>x===b[i]);
   const separate=equal(unchangedJoint.getChannelData(0),recordedBuffers4.joint.getChannelData(0));
   function describe(a){
    const x=a.getChannelData(0),hop=Math.floor(a.sampleRate*.040),len=Math.floor(a.sampleRate*.115),bins=[];
    let power=0,peak=0;for(const z of x){power+=z*z;peak=Math.max(peak,Math.abs(z))}
    for(let i=0;i+len<=x.length;i+=hop){let e=0;for(let j=i;j<i+len;j++)e+=x[j]*x[j];bins.push(Math.sqrt(e/len))}
    bins.sort((a,b)=>a-b);return {rms:Math.sqrt(power/x.length),ratio:bins[Math.floor(bins.length*.95)]/bins[Math.floor(bins.length*.05)],
     peak,seconds:a.duration,wrap:Math.abs(x[0]-x.at(-1))}
   }
   S.mode='running';S.audio=true;S.railSound=true;S.speed=86;S.throttle=0;S.air=0;S.tractionForce=0;
   recordedRolling4(true,S.speed);const own=rollingSource4?.buffer===recordedBuffers4.roll;
   return {old:describe(legacy),now:describe(recordedBuffers4.roll),separate,own};
  });
  assert(clip.separate&&clip.own&&clip.now.ratio<1.6&&clip.now.ratio<clip.old.ratio*.93,JSON.stringify(clip));
  assert(clip.now.rms>clip.old.rms*.68&&clip.now.rms<clip.old.rms*1.08&&clip.now.wrap<.02,JSON.stringify(clip));
  assert(requested.some(u=>u.endsWith('rail-roll-texture-161.mp3')));assert.deepEqual(errors,[]);
  console.log('PASS the live coasting layer has lower cyclic modulation with unchanged joints and slightly lower bed level',clip);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

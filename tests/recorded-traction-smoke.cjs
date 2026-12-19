const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[], req=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(/pass-bed.mp3$/.test(r.url()))req.push(r.url().split('/').at(-1))});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8493/');
 assert.deepEqual(req,[]);
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.vlHorn&&recordedBuffers4.joint&&recordedBuffers4.brake&&vlPlayingBed049?.type==='vl10');
 const orig=await p.evaluate(()=>Object.keys(recordedBuffers4).sort());
 assert.deepEqual(orig,['birds','brake','horn','joint','roll','vlHorn']);
 const fly=await p.evaluate(()=>{
  S.audio=true;S.throttle=7;S.speed=60;S.air=0;S.tractionForce=500;vlPlayingBed049.last=-Infinity;recordedVlTraction049(true,'ВЛ10',60,500,700);
  let p=vlPlayingBed049;return {type:p.type,seconds:p.source.buffer.duration,loop:p.source.loop,blend:tractionAudio047.sampleBlend};
 });
 assert.equal(fly.loop,true);assert.equal(fly.blend,.69);assert.ok(fly.seconds>1.5&&fly.seconds<2.5);
 await p.evaluate(()=>{S.loco='ВЛ11';recordedVlTraction049(true,'ВЛ11',25,240,660)});
 await p.waitForFunction(()=>vlPlayingBed049?.type==='vl11');
 const b=await p.evaluate(()=>{
  const hold=vlPlayingBed049;S.loco='2ТЭ116';recordedVlTraction049(true,S.loco,12,120,600);
  return {noBed:!vlPlayingBed049,blend:tractionAudio047.sampleBlend, duration:hold.source.buffer.duration};
 });
 assert.equal(b.noBed,true);assert.equal(b.blend,1);assert.ok(b.duration>2&&b.duration<3);
 await p.evaluate(()=>{S.loco='ВЛ10';S.paused=false;recordedVlTraction049(true,S.loco,15,230,600)});
 await p.waitForFunction(()=>vlPlayingBed049?.type==='vl10');
 await p.evaluate(()=>{S.paused=true;recordedVlTraction049(false,S.loco,15,230,600)});
 assert.equal(await p.evaluate(()=>!vlPlayingBed049),true);
 assert.deepEqual(req,['vl10-pass-bed.mp3','vl11-pass-bed.mp3']);
 assert.deepEqual(errors,[]);
 console.log({fly,b,orig,req});
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

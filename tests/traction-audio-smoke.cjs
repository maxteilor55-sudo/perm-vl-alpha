const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:'window.Telegram={WebApp:{platform:"android",expand(){},ready(){}}}'}));
 await page.goto(process.env.PERM_URL||'http://127.0.0.1:8482/');
 await page.locator('#menuNew').tap();
 await page.locator('#beginNewGame4').tap();
 await page.locator('#acceptBtn').tap();
 await page.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.vlHorn&&recordedBuffers4.roll&&recordedBuffers4.joint&&recordedBuffers4.brake&&recordedBuffers4.birds);
 const result=await page.evaluate(async()=>{
    const result={live:ac.state==='running',names:Object.keys(recordedBuffers4),offline:{}};
    for(const diesel of [false,true]){
      const ctx=new OfflineAudioContext(1,8*48000,48000),graph=createTractionAudio047(ctx,ctx.destination);
      for(let i=0;i<200;i++){
        const t=i*.04,live=t<6.9,speed=Math.max(0,Math.min(83,(t-1)*15)),notch=Math.min(8,Math.floor(t*2)),
          air=t>5&&t<5.4?55:0;
        updateTractionAudio047(graph,t,live,diesel,speed,notch,air,air?0:notch*76,620);
      }
      const buf=(await ctx.startRendering()).getChannelData(0);
      let peak=0,maxDelta=0;for(let i=1;i<buf.length;i++){peak=Math.max(peak,Math.abs(buf[i]));maxDelta=Math.max(maxDelta,Math.abs(buf[i]-buf[i-1]));}
      const rms=(a,b)=>{const first=Math.round(a*48000),last=Math.round(b*48000);let y=0;for(let i=first;i<last;i++)y+=buf[i]*buf[i];return Math.sqrt(y/(last-first));};
      const windows=[];
      for(let i=15;i<49;i++)windows.push(rms(i/10,(i+1)/10));
      const layer=diesel?'diesel':'rotor', targets=[0,25,55,90].map(speed=>tractionTargets047(speed,6,0,350,620,diesel)[layer][0]);
      result.offline[diesel?'diesel':'electric']={peak,maxDelta,idle:rms(.6,.9),loaded:rms(4.2,4.7),minUnderPower:Math.min(...windows),muted:rms(7.7,7.99),targets};
    }
    S.mode='running';S.audio=true;S.speed=26;S.throttle=4;S.air=0;S.tractionForce=290;
    audioUpdate(.05,false);result.engineLive=tractionAudio047.live;
    audioUpdate(.05,true);result.enginePause=tractionAudio047.live;
    return result;
 });
 assert.equal(result.live,true);assert.equal(result.engineLive,true);assert.equal(result.enginePause,false);
 console.log(JSON.stringify(result,null,2));
 for(const q of Object.values(result.offline)){
    assert.ok(q.peak<.25&&q.peak>.025&&q.maxDelta<.04);
    assert.ok(q.loaded>q.idle*1.35);
    assert.ok(q.minUnderPower>.006);
    assert.ok(q.muted<.000015);
    assert.ok(q.targets.every((x,i,a)=>i===0||x>a[i-1]));
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

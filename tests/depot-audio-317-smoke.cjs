const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();
  
  await p.waitForFunction(()=>garageScene4?.ready&&garageCanvas4&&!garageCanvas4.hidden);
  await p.locator('#garageHorn161').tap({force:true});
  await p.waitForFunction(()=>ac?.state==='running'&&garageSound164?.serial>=2&&wheelJointFiles317.every(id=>recordedBuffers4['jointField'+id]));
  const out=await p.evaluate(async()=>{
    function series(speeds,dt){
      const state={remaining:2.7,axle:0};return speeds.map(speed=>{
        let n=0,id=0;for(let t=0;t<45-dt/2;t+=dt)advanceWheelCadence317(state,dt,speed,axle=>{n++;id=id*13+1+axle});
        return n;
      })
    }
    const ir=await (async()=>{
      const ctx=new OfflineAudioContext(2,96000,48000),input=ctx.createGain(),out=ctx.createGain(),source=ctx.createBufferSource();
      out.connect(ctx.destination);connectGarageRoom317(ctx,input,out,{variant:2});
      const impulse=ctx.createBuffer(1,10,48000);impulse.getChannelData(0)[0]=1;source.buffer=impulse;source.connect(input);source.start();
      const p=(await ctx.startRendering()).getChannelData(0);
      return {first:p.findIndex(v=>Math.abs(v)>1e-4)/48000,tail:p.slice(10000,30000).reduce((a,v)=>a+v*v,0)};
    })();
    const settings=[S.audio,S.railSound,S.ambientSound];
    const brakes=series([0,5,20,60,95,120,95,60,20,5,0],.02),
      frameRates=[...new Set([.02,.04,.05].map(dt=>series([72],dt)[0]))];
    const archived=wheelJointFiles317.map(k=>recordedBuffers4['jointField'+k].duration);
    const room=!!garageSound164?.roomInput317,buffers=garageSoundTextures164();
    return {ir,brakes,frameRates,archived,room,garage:[buffers.drill.duration,buffers.saw.duration],settings};
  });
  assert.equal(out.brakes[0],0);assert.equal(out.brakes.at(-1),0);
  assert(out.brakes.slice(1,6).every((v,i)=>v>out.brakes[i]));
  assert(out.brakes.slice(6).every((v,i)=>v<out.brakes[i+5]));
  assert.equal(out.frameRates.length,1);assert(out.archived.every(x=>x>.065&&x<.5));
  assert(out.room&&out.ir.first>.015&&out.ir.first<.07&&out.ir.tail>1e-10);
  assert(out.garage.every(x=>x>.7));
  const crew=await p.evaluate(()=>{
   const t=ac.currentTime,q=garageSound164,info=garageScene4.info,[x,y,z]=garageVisualAnchors317(info).talk;
   q.talkAt=0;stopRecordedShot4('garagePA164');q.paBusy=false;
   const view={eye:[x+3,y,z],target:[x,y,z]};
   garageCrewSound317(q,view,stops[garagePlace164],t);
   const started=!!q.talk;
   const old=garageLook161.mode;garageLook161.mode='walk';
   garageCrewSound317(q,view,stops[garagePlace164],t);garageLook161.mode=old;
   return {started,stopped:!q.talk,both:['garageTalkA','garageTalkB'].every(k=>recordedBuffers4[k]?.duration>5)};
  });
  assert(crew.started&&crew.stopped&&crew.both,JSON.stringify(crew));
  await p.locator('#garageContract').tap();await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>!garageSound164&&S.mode==='running');
  assert.deepEqual(errors,[]);
  console.log('PASS menu → depot, active workshop room and tool events, close lifecycle, field samples and reversible speed cadence',JSON.stringify(out));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

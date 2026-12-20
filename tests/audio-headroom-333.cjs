const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8517/');
  const out=await p.evaluate(async()=>{
   const sr=24000,rms=(v,start,end)=>Math.sqrt(v.subarray(start*sr,end*sr).reduce((a,b)=>a+b*b,0)/((end-start)*sr));
   async function render(freq,key,overlap=false){
    const c=new OfflineAudioContext(1,sr*3,sr),mix=c.createGain();
    if(overlap){mix.gain.value=.73;audioMaster316(c,mix)}else mix.connect(c.destination);
    const add=(name,f,level)=>{
     const bus=audioMixChannel333(c,name,mix);
     const o=c.createOscillator(),g=c.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,.05);g.gain.linearRampToValueAtTime(level,.075);g.gain.setValueAtTime(level,2.47);g.gain.linearRampToValueAtTime(0,2.5);
     o.connect(g);g.connect(bus);o.start(.05);o.stop(2.5);
    };
    add(key,freq,overlap?.46:.1);
    if(overlap)for(const [k,f,a] of [['traction',85,.42],['wheel',180,.46],['horn',440,.6],['environment',63,.25],['onboard',1420,.31],['dispatch',1900,.32]])add(k,f,a);
    const v=(await c.startRendering()).getChannelData(0);
    return {rms:rms(v,1,2),peak:v.reduce((a,b)=>Math.max(a,Math.abs(b)),0),finite:v.every(Number.isFinite)};
   }
   return {sub:await render(23,'wheel'),clack:await render(640,'wheel'),voice:await render(2050,'station'),overlap:await render(2150,'station',true)};
  });
  console.log(JSON.stringify(out));
  assert(out.sub.rms/out.clack.rms<.29&&out.clack.rms>.16);
  assert(out.voice.rms>.175);
  assert(out.overlap.finite&&out.overlap.peak<.913&&out.overlap.rms>.22);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

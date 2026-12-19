const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8489/');
 const result=await p.evaluate(()=>{
   const out={runs:[]};
   const real=updateTraffic,scenario=ensureStationScenario11;
   updateTraffic=()=>{};ensureStationScenario11=()=>{};
   function init(from,id,count,speed,request,position,season=1){
    const st=stops[id],dir=Math.sign(st.km-stops[from].km);
    restore({...S,station:from,job:{from,to:id,count,cargo:0,pay:3500,reception035:{requested:request,entered:false,lane:null}},mode:'running',speed,throttle:0,brake:0,air:0,reverse:1,auto:true,money:3210,completed:3,pos:st.km-position*dir,season,seasonAuto:false,energy:0,elapsed:100});
    closeModal();S.paused=false;resetTraffic4();traffic4.bots=[];playerRoute11={stationId:-1,lane:null,assigned:false};return st;
   }
   function sim(limit,stop=()=>false){
    let elapsed=0,steps=0;
    for(;elapsed<limit;elapsed+=.05,steps++){update(.05);if(stop())break}
    return {elapsed,steps};
   }
   function run(from,to,count,season){
    const st=init(from,to,count,94,true,12,season);
    const fromKm=S.pos,max={overshot:0};
    sim(800,()=>{
     max.overshot=Math.max(max.overshot,(S.pos-st.km)*S.job.dir);
     return freightReceptionReady035();
    });
    if(!freightReceptionReady035())throw Error('arrival '+JSON.stringify({from,to,count,season,pos:S.pos,target:st.km,speed:S.speed,air:S.air,brake:S.brake,throttle:S.throttle,reception:S.job.reception035,route:playerRoute11,signal:nextSignal4()}));
    const hold=S.pos, money=S.money, completed=S.completed;
    sim(80);
    if(!(S.job&&freightReceptionReady035()&&S.auto&&S.speed===0&&S.throttle===0&&S.brake===100&&Math.abs(S.pos-hold)<.002&&S.money===money&&S.completed===completed&&max.overshot<=.12))throw Error('hold lost '+JSON.stringify(S));
    return {from,to,count,season,fromKm,target:st.km,hold,max};
   }
   try{
    out.runs.push(run(0,5,32,3),run(24,5,32,3),run(5,24,8,1));
    const red=init(0,5,32,90,false,12,3);
    const signal=stationSignalDescriptor031(red,1,'entry');
    sim(800,()=>S.speed<=.05&&signal.z-playerFront4()<28);
    if(!(S.speed<=.05&&playerFront4()<signal.z-.1&&!S.job.reception035.entered))throw Error('red wait '+JSON.stringify({speed:S.speed,front:playerFront4(),signal}));
    const waiting=S.pos;sim(50);
    if(Math.abs(S.pos-waiting)>.002||S.job.reception035.entered)throw Error('red hold');
    freightRequest035();sim(800,()=>freightReceptionReady035());
    if(!freightReceptionReady035())throw Error('resume '+JSON.stringify({pos:S.pos,speed:S.speed,entry:S.job.reception035,signal:nextSignal4()}));
    out.red={waited:waiting,hold:S.pos};
    const st=init(0,5,6,0,true,-.32,1);
    const lane=freightReceptionMain035(st);Object.assign(S.job.reception035,{requested:true,entered:true,lane});
    setPlayerRoute14(st,lane,'fixture assigned same road');
    if(!freightAutoRecovery043(st))throw Error('recovery route');
    sim(380,()=>freightReceptionReady035());
    if(!freightReceptionReady035()||S.reverse!==-1)throw Error('recovery '+JSON.stringify({pos:S.pos,rev:S.reverse,speed:S.speed,signal:nextSignal4(),lane,route:playerRoute11,brake:S.brake,air:S.air}));
    out.recovery={hold:S.pos,reverse:S.reverse};
    S.pos=st.km+4;S.reverse=1;S.speed=0;update(.05);
    if(S.reverse!==1||S.throttle!==0||S.speed!==0)throw Error('reversed onto open line');
    return out;
   }finally{updateTraffic=real;ensureStationScenario11=scenario;}
 });
 assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

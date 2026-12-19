const assert=require('node:assert/strict'),fs=require('node:fs'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,base=fs.readFileSync(process.env.PERM_INTERLOCK_BASE,'utf8');
 const start=base.indexOf('function refreshInterlocks4(){');assert(start>0);
 const old=base.slice(start,base.indexOf('\nfunction nearestThroatForBot4',start));
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8464/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>modalKind==='garage'&&garageScene4?.ready,undefined,{timeout:60000});
  const proof=await p.evaluate(old=>{
   const legacy=eval('('+old+')'),updated=refreshInterlocksBase14;
   let cases=0,keys=0;
   const check=(prev)=>{
    traffic4.interlocks=prev;legacy();const before=JSON.stringify(traffic4.interlocks);
    traffic4.interlocks=prev;updated();const after=JSON.stringify(traffic4.interlocks);
    if(before!==after)throw Error(JSON.stringify({before,after,pos:S.pos,route:S.job?.dir,scenario:cases}));
    cases++;keys+=Object.keys(traffic4.interlocks).length;
   };
   S.job=null;check({'0:1':{owner:1}});
   const stations=stops.filter(st=>!st.op),samples=[];
   for(const dir of [-1,1])for(const st of stations)for(const side of [-1,1]){
    for(let i=0;i<64;i++){
     S.job={from:st.id===0?2:0,to:st.id,dir,count:i%4===0?16:4,cargo:i%2?passengerCargoId033:0};
     S.loco=i%4===0?'ВЛ23':'ВЛ11';S.reverse=(i%2)?1:-1;S.speed=i%6===0?0:45;S.auto=i%10===2;S.throttle=i%7===1?2:0;
     const c=throatCenter4(st,side),z=c+[0,18,62,220,-62,-220,-18,99][i%8]*(i%3?-1:1);
     S.pos=z/(WORLD_PER_KM*dir);
     traffic4.bots=Array.from({length:i%19},(_,j)=>{
       const bz=j%5===0?c+(i%2?62:-62):(j%7===0?c+rnd(i*79+j)*4:c+(rnd(i*137+j*9)-.5)*460);
       return {id:j+1,done:(i+j)%9===0,wait:j%7===0?1:0,z:bz,dir:(j%2)?1:-1,count:[0,4,8,32][j%4],loco:j%3?'ВЛ11':'ВЛ23'}
     });
     const prev={};if(i%3)prev[throatKey4(st.id,side)]={owner:i%5===0?'player':(i%18)+1};
     check(prev);
     if(i===41) samples.push({job:S.job,pos:S.pos,reverse:S.reverse,bots:traffic4.bots,prev})
    }
   }
   function benchmark(call,rounds){
    let elapsed=0,checksum=0;
    for(let r=0;r<rounds;r++)for(const p of samples){
     Object.assign(S,{job:p.job,pos:p.pos,reverse:p.reverse});traffic4.bots=p.bots;traffic4.interlocks=p.prev;
     const t=performance.now();call();elapsed+=performance.now()-t;checksum+=Object.keys(traffic4.interlocks).length;
    }
    return {elapsed,checksum};
   }
   // Explicit tie at equal approach distance and reversed order is tested too.
   S.job={from:0,to:68,dir:1,count:4,cargo:passengerCargoId033};S.reverse=1;
   let at=throatCenter4(stops[2],1);S.pos=(at-99)/(WORLD_PER_KM);S.speed=26;
   traffic4.bots=[{id:2,z:at-99,dir:1,loco:'ВЛ11',count:4},{id:1,z:at-99,dir:1,loco:'ВЛ11',count:4}];
   check({});check({'2:1':{owner:1}});traffic4.bots.reverse();check({});
   benchmark(legacy,6);benchmark(updated,6);
   const times=[];
   for(let i=0;i<3;i++){const a=benchmark(legacy,30),b=benchmark(updated,30);times.push({before:a,after:b})}
   return {cases,keys,times};
  },old);
  console.log(JSON.stringify(proof));assert(proof.cases>6900&&proof.keys>1000);for(const q of proof.times)assert.equal(q.before.checksum,q.after.checksum);
  assert.deepEqual(errors,[]);console.log(JSON.stringify(proof));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',e=>{if(e.type()==='error'&&/VALIDATE|shader|WebGL:/.test(e.text()))errors.push(e.text())});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8321/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#garageContract').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&stationSigns321.shader&&stationSigns321.textures.size,undefined,{timeout:70000});
 const stats=await p.evaluate(()=>{
  S.paused=true;const bad=[];let signs=0,led=0,actual=0,delay=0;
  for(const dir of [-1,1])for(const st of stops){
   S.job.dir=dir;
   const places=stationSignPlaces321(st,dir),names=places.filter(x=>!x.led),boards=places.filter(x=>x.led);
   if(names.length!==2||names[0].z>=names[1].z||!st.name)bad.push(['name',st.id,dir]);
   if(boards.length!==([0,68].includes(st.id)?2:0))bad.push(['terminalBoard',st.id,dir]);
   for(const a of places){
    if(![a.x,a.y,a.z,a.w,a.h].every(Number.isFinite)||clearanceRanges034(a.z,dir,2.4,st).some(([x,y])=>a.x+a.w*.5>x&&a.x-a.w*.5<y))bad.push(['clearance',st.id,dir,a]);
   }
   signs+=names.length;led+=boards.length;
   if(!boards.length)continue;
   const center=st.km*WORLD_PER_KM*dir,lanes=stationOffsetsFor4(st.id);
   S.visualTime=200;
   const train={id:201,serviceNo:'7302',serviceKey040:'express',serviceOrigin:24,count:8,cargo:passengerCargoId033,dir:1,z:center-220,speed:14,serviceStart040:0,arriveStation:st.id,arriveLane:lanes[0],to:st.id,servicePlan040:[{id:st.id,arrive:160}],serviceIndex040:0};
   traffic4.bots=[train,{...train,id:202,done:true},{...train,id:203,serviceIndex040:1}];
   let r=stationBoardRows321(st);
   if(r.length!==1||!r[0].approach||r[0].track!==1||r[0].originId!==24||r[0].serviceNo!=='7302')bad.push(['identity',r]);else actual++;
   if(r[0]?.delaySeconds>30)delay++;
   train.arriveLane=lanes[1];r=stationBoardRows321(st);
   if(r[0]?.track!==2||!r[0]?.changed)bad.push(['change',r]);
   train.speed=0;r=stationBoardRows321(st);if(r[0]?.approach||r[0]?.etaSeconds!==null)bad.push(['hold',r]);
   traffic4.bots=[];if(stationBoardRows321(st).length)bad.push(['phantom',st.id]);
  }
  return {signs,led,actual,delay,bad};
 });
 assert.deepEqual(errors,[]);assert.deepEqual(stats,{signs:276,led:8,actual:4,delay:4,bad:[]});console.log(JSON.stringify(stats));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

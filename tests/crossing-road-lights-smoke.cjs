const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8650/',{waitUntil:'domcontentloaded'});
  await p.waitForFunction(()=>$('programBoot146')?.hidden,undefined,{timeout:50000});
  await p.evaluate(()=>newGameSetup4());await p.locator('#startStation4').selectOption('68');
  await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#startSeason4').selectOption('3');
  await p.locator('#beginNewGame4').tap();if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Цемент'});
  await p.locator('#destSelect').selectOption('0');await p.locator('#countSelect').selectOption('32');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
  const evidence=await p.evaluate(()=>{
   loop=()=>{};S.audio=false;S.music=false;S.time=1380;S.weatherMode='clear';S.speed=0;traffic4.bots=[];
   const mesh=new Mesh3D(),colors={head:[1.2,1.1,.88],tail:[1.1,.055,.028],brake:[1.52,.092,.043]},
    matches=(v,color)=>color.every((c,i)=>Math.abs(v[i+6]-c)<.00001);
   const get=(m,color)=>{
    const rows=[];for(let i=0;i<m.count;i+=9){const v=m.data.subarray(i,i+9);if(matches(v,color))rows.push([...v.slice(0,3)])}
    return rows;
   };
   let checked=0;
   for(const dir of [-1,1])for(let i=0;i<crossings11.length;i++)for(const travel of [-1,1])for(const truck of [false,true]){
    const z=crossings11[i]*WORLD_PER_KM*dir,profile=crossingProfile122(z),lx=travel*-25,lz=travel*1.75,
     center=crossingRoadPoint122(profile,lx,lz),yaw=trackYaw(z)+travel*Math.PI/2;
    const run=(lamps,brake)=>{mesh.clear();dynamicCar125(mesh,profile,lx,lz,2,travel,truck,!truck,lamps,brake);return mesh.count/9;};
    const day=run(false,false);if(get(mesh,colors.head).length||get(mesh,colors.brake).length)throw Error('Daytime lighting leak');
    const night=run(true,false),heads=get(mesh,colors.head),tails=get(mesh,colors.tail);
    if(heads.length!==12||tails.length!==12||night-day!==24)throw Error('Missing or expensive night car lamps');
    const signed=v=>(v[0]-center[0])*Math.sin(yaw)+(v[2]-center[2])*Math.cos(yaw);
    if(heads.some(v=>signed(v)<1.5)||tails.some(v=>signed(v)>-1.5))throw Error('Reversed road lamps');
    if(run(false,true)-day!==12||get(mesh,colors.brake).length!==12)throw Error('Daytime brakes missing');
    checked++;
   }
   const i=2,gate=[];
   for(const dir of [-1,1]){
    S.job={...S.job,dir};S.reverse=1;
    const z=crossings11[i]*WORLD_PER_KM*dir;S.pos=(z-320)/(WORLD_PER_KM*dir);
    const r=crossingRoadState122(i,dir);
    if(crossingClosed125(z))throw Error('Red too far away');
    S.pos=(z-130)/(WORLD_PER_KM*dir);
    for(let n=0;n<1440;n++)stepCrossingLanes122(r,1/120,crossingClosed125(z));
    if(r.gate>.01||r.lanes.some(l=>!l.cars.some(c=>c.braking&&c.speed<.35)))throw Error('No stopped red queue');
    renderCrossings125(playerFront4(),dir);
    if(contextBroken||GL.getError()!==GL.NO_ERROR||!get(crossingMesh125,colors.head).length||!get(crossingMesh125,colors.brake).length)throw Error('Crossing draw did not show real lamps');
    S.pos=(z+27)/(WORLD_PER_KM*dir);
    if(!crossingClosed125(z))throw Error('Opened before the tail');
    S.pos=(z+900)/(WORLD_PER_KM*dir);
    for(let n=0;n<1920;n++)stepCrossingLanes122(r,1/120,crossingClosed125(z));
    if(r.gate<.99||r.lanes.some(l=>!l.cars.some(c=>c.q>0&&c.speed>5)))throw Error('Traffic never cleared after the tail');
    gate.push({dir,open:r.gate});
   }
   return {checked,gate,count:S.job.count,loco:S.loco,frames:'actual WebGL crossing mesh'};
  });
  assert.equal(evidence.checked,152);assert.equal(evidence.count,32);assert.deepEqual(errors,[]);
  console.log(JSON.stringify(evidence));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

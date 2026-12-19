const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default, browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},deviceScaleFactor:1,isMobile:true,hasTouch:true}),errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/**',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8552/',{waitUntil:'domcontentloaded'});
  await p.locator('#menuSettings').tap();if(await p.locator('#settings151-image').count())await p.locator('#settings151-image').tap();await p.locator('#qualitySelect4').selectOption('high');await p.locator('#closeSettings').tap();
  await p.locator('#menuNew').tap();await p.locator('#startLoco4').selectOption('2ЭС10');await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
  await p.locator('#shiftPreparation144').waitFor({state:'hidden',timeout:15000});
  const geom=await p.evaluate(()=>{
   let platforms=0,painted=0;
   for(const s of stops)for(const dir of [-1,1])for(const slab of paxSlabs061(s,dir)){
    if(slab.berth150)continue; // Curved grade-following berths are checked in platform-berth-smoke.
    const all=[],m={transform(){},quad(a,b,c,d){if([a,b,c,d].every(p=>p[1]===slab.slabTop))all.push([Math.min(a[0],b[0],c[0],d[0]),Math.max(a[0],b[0],c[0],d[0]),Math.min(a[2],b[2],c[2],d[2]),Math.max(a[2],b[2],c[2],d[2])])}};
    platformDeck145(m,slab);
    for(let i=0;i<all.length;i++)for(let j=i+1;j<all.length;j++){
     const a=all[i],b=all[j];if(Math.min(a[1],b[1])-Math.max(a[0],b[0])>1e-8&&Math.min(a[3],b[3])-Math.max(a[2],b[2])>1e-8)throw Error('platform coplanar overlap');
    }
    const area=all.reduce((total,[x,X,z,Z])=>total+(X-x)*(Z-z),0);
    if(Math.abs(area-slab.length*slab.width)>1e-6)throw Error('platform deck gap');
    platforms++;painted+=all.length;
   }
   const meshes=[];for(const front of [true,false]){
    const rects=[],sides=[];const m={transform(){},beam(){},cylinder(){},box(){},quad(a,b,c,d,col){const all=[a,b,c,d];if(all.every(v=>v[0]===a[0]&&Math.abs(v[0])===1.585))rects.push([a[0],Math.min(...all.map(v=>v[1])),Math.max(...all.map(v=>v[1])),Math.min(...all.map(v=>v[2])),Math.max(...all.map(v=>v[2]))]);if(all.every(v=>v[0]===a[0]&&Math.abs(v[0])===1.562))sides.push(all)}};
    modernLoco3D053(m,0,front,true,'factory',false);
    for(let i=0;i<rects.length;i++)for(let j=i+1;j<rects.length;j++){
     const a=rects[i],b=rects[j];if(a[0]===b[0]&&Math.min(a[2],b[2])-Math.max(a[1],b[1])>1e-7&&Math.min(a[4],b[4])-Math.max(a[3],b[3])>1e-7)throw Error('grille coplanar overlap');
    }
    if(!rects.length||!sides.length)throw Error('grille or flank missing');
    meshes.push(rects.length);
   }
   const faces=[],m={quad(...args){faces.push(args.slice(0,4))}};
   railCrossSection152(m,[0,.30,0],[.15,.42,4]);const next=faces.length;railCrossSection152(m,[.15,.42,4],[.23,.65,8]);
   const cuts=(q)=>Array.from(new Set(q.flat().filter(p=>p[2]===4).map(p=>p.join(',')))).sort().join(';');
   if(cuts(faces.slice(0,next))!==cuts(faces.slice(next)))throw Error('rail seam');
   if(Math.abs(Math.max(...faces.slice(0,next).flat().filter(p=>p[2]===0).map(p=>p[1]))-.359)>1e-7)throw Error('rail wheel height changed');
   return {platforms,painted,meshes,faces:faces.length,gl:GL.getError(),tiles:sceneryActive4?.tiles?.length};
  });
  assert(geom.platforms>80&&geom.painted>1000&&geom.meshes.every(n=>n>80)&&geom.gl===0&&geom.tiles>0,JSON.stringify(geom));
  for(const [name,az,time] of [['day-angle1',.5,780],['day-angle2',1.45,780],['night-angle2',1.45,70]]){
   const context=await p.evaluate(([az,time])=>{
    S.paused=true;S.time=time;camera3D.mode=0;camera3D.zoom=.65;camera3D.azimuth=az;camera3D.elevation=.32;lastRenderSignature='';draw();
    return {scene:sceneryActive4?.quality,loco:S.loco,gl:GL.getError(),camera:camera3D.azimuth,time:S.time};
   },[az,time]);
   assert.deepEqual(context,{scene:'high',loco:'2ЭС10',gl:0,camera:az,time});
   if(process.env.SHOTS)await p.screenshot({path:process.env.SHOTS+'/'+name+'.png'});
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',JSON.stringify(geom));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,results=[];
 for(const test of ['before','after']){
  const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
  try {
   const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.text().includes('[PERM-VL render]'))errors.push(m.text())});
   await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||('http://127.0.0.1:8460/'+test+'/index.html'),{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
   await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   await p.evaluate(()=>{S.pos=stops[1].km;S.loco='2ЭС10';S.paused=false;S.time=31;S.season=3;S.weather=true;S.weatherMode='clear';S.speed=0;S.throttle=0;S.brake=100;envCell=null;lastRenderSignature='';draw()});
   await p.waitForFunction(()=>sceneryActive4?.season===3&&sceneryChunkClose4(sceneryActive4,playerFront4(),S.job.dir),undefined,{timeout:60000});
   await p.locator('#cameraBtn').click();await p.locator('#cameraBtn').click();
   await p.waitForFunction(()=>!!driverCabVBO148&&camera3D.mode===2,undefined,{timeout:15000});
   if(test==='after'){
    const movement=await p.evaluate(()=>{
      const old=[S.speed,S.visualTime],front=playerFront4();
      S.speed=0;S.visualTime=1.05;const stationary=driverCabRide150(),eye0=driverCabCamera148(front,393/873).eye;
      S.visualTime=4.31;const eye1=driverCabCamera148(front,393/873).eye;
      S.speed=61;const full=driverCabRide150(),view=driverCabCamera148(front,393/873);
      S.speed=12;const slow=driverCabRide150();
      [S.speed,S.visualTime]=old;
      return {stationary,eye0,eye1,full,slow,roll:view.cabRoll150};
    });
    assert.deepEqual(movement.stationary,{sway:0,heave:0,roll:0});
    assert.deepEqual(movement.eye0,movement.eye1);
    assert(Math.abs(movement.roll)>.001&&Math.abs(movement.roll)<.008&&Math.abs(movement.full.heave)>.002);
    assert(Math.abs(movement.slow.roll)<Math.abs(movement.full.roll));
    console.log('ride',JSON.stringify(movement));
   }
   const state=await p.evaluate((test)=>{
     S.paused=true;S.speed=61;S.throttle=4;S.brake=50;S.air=75;lastRenderSignature='';draw();
     // Crop at the driver optical axis. Read existing world and physical cabin surfaces,
     // not CSS overlay extents. Chosen frame top and console top are actual primitive faces.
     const front=playerFront4(),a=cabAnchor148(front),vx=driverCabCamera148(front,393/873).matrix,rx=.64,sn=Math.sin(a.yaw),cs=Math.cos(a.yaw);
     const pix=(y,z)=>{const xx=a.x+rx*cs+z*sn,zz=a.z-front-rx*sn+z*cs;return 0.5*(1-project([xx,a.y+y,zz],vx).y)};
     const aperture={top:pix(test==='after'?4.720:4.335,-.04),bottom:pix(test==='after'?3.707:3.901,-.82)};
     const dock=document.querySelector('.controls3d');
     return {aperture,open:aperture.bottom-aperture.top,dock:getComputedStyle(dock).backgroundColor,overlay:getComputedStyle($('cabOverlay')).display,gl:!!GL&&!GL.isContextLost(),face:driverCabFaceKey148,expected:nextSignal4().aspect,dockbox:dock.getBoundingClientRect().toJSON()}
   },test);
   assert.equal(state.face,'61:'+state.expected+':4:4:6');assert.equal(state.overlay,'none');assert(state.gl);
   await p.addStyleTag({content:'#pauseBadge,#permFlashCard165{visibility:hidden!important}'});
   await p.screenshot({path:'/tmp/perm-vl-cab150-'+test+'.png'});
   const cdp=await p.context().newCDPSession(p);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:260,y:362,id:1}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:134,y:371,id:1}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const yaw=await p.evaluate(()=>driverYaw148);if(test==='after')assert(yaw>.95&&yaw<1.55);else assert(yaw<-.95&&yaw>-1.55);
   if(test==='after')await p.screenshot({path:'/tmp/perm-vl-cab150-assistant.png'});
   await p.locator('#cameraBtn').click();
   const out=await p.evaluate(()=>({mode:camera3D.mode,css:document.body.classList.contains('perm-driver-3d148'),dock:getComputedStyle(document.querySelector('.controls3d')).backgroundColor,dockbox:document.querySelector('.controls3d').getBoundingClientRect().toJSON(),turn:driverYaw148}));
   await p.screenshot({path:'/tmp/perm-vl-cab150-exterior-'+test+'.png'});
   assert.equal(out.mode,test==='after'?0:3);assert(!out.css);assert.deepEqual(errors,[]);
   results.push({test,state,out});console.log(test,JSON.stringify({state,out}));
  }finally{await b.close()}
 }
 assert(results[1].state.open>.35&&results[1].state.open>results[0].state.open+.11,JSON.stringify(results));
 assert.notEqual(results[1].state.dock,results[0].state.dock);
 assert.equal(results[1].out.dock,results[0].out.dock);
 assert.equal(results[1].state.dockbox.height,results[0].state.dockbox.height);
})().catch(e=>{console.error(e);process.exit(1)});

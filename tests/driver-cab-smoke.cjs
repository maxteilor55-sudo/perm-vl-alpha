const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try {
   const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.text().includes('[PERM-VL render]'))errors.push(m.text())});
   await p.goto((process.env.PERM_URL||'http://127.0.0.1:8459/'),{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
   await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   await p.locator('#cameraBtn').click();await p.locator('#cameraBtn').click();
   await p.waitForFunction(()=>!!driverCabVBO148&&camera3D.mode===2,undefined,{timeout:15000});
   const state=await p.evaluate(()=>{
     S.paused=true;S.time=800;S.season=1;S.weather=false;S.speed=36;S.throttle=4;S.brake=50;S.air=75;lastRenderSignature='';draw();
     return {face:driverCabFaceKey148,static:driverCabStatic148.count/9,dynamic:driverCabLive148.count/9,overlay:getComputedStyle($('cabOverlay')).display,gl:!!GL&&!GL.isContextLost(),expected:nextSignal4().aspect,yaw:driverYaw148,camera:cameraView3D(playerFront4(),393/873).eye}
   });
   assert.equal(state.face,'36:'+state.expected+':4:4:6');assert.equal(state.overlay,'none');assert(state.gl);assert(state.static<7200&&state.dynamic<2300);
   await p.screenshot({path:'/tmp/perm-vl-driver-cab-front.png'});
   const cdp=await p.context().newCDPSession(p);
   await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:260,y:362,id:1}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:134,y:371,id:1}]});
   await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
   const look=await p.evaluate(()=>({mode:camera3D.mode,yaw:driverYaw148,pitch:driverPitch148,face:driverCabFaceKey148,target:cameraView3D(playerFront4(),393/873).target}));
   assert(look.yaw<-.95&&look.yaw>-1.55&&look.mode===2&&look.face===state.face,JSON.stringify(look));
   await p.screenshot({path:'/tmp/perm-vl-driver-cab-assistant.png'});
   await p.locator('#cameraBtn').click();
   const out=await p.evaluate(()=>({mode:camera3D.mode,css:document.body.classList.contains('perm-driver-3d148'),hidden:$('cabOverlay').hidden,verts:driverCabStatic148.count/9}));
   assert.equal(out.mode,0);assert(!out.css&&out.hidden);assert.deepEqual(errors,[]);
   console.log(JSON.stringify({state,look,out}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

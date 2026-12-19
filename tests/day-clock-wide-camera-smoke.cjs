const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.goto(process.env.PERM_URL);await p.locator('#menuNew').tap();if(await p.locator('#beginNewGame4').isVisible())await p.locator('#beginNewGame4').tap();await p.locator('#garageContract').tap();
  await p.locator('#cargoSelect').selectOption({label:'Пассажирский экспресс'});await p.locator('#destSelect').selectOption('24');await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!GL,null,{timeout:25000});
  const result=await p.evaluate(()=>{
   S.paused=true;loop=()=>{};
   const camera=()=>({id:camera3D.mode,zoom:camera3D.zoom,max:wideCameraZoom154()});
   camera3D.mode=0;camera3D.zoom=.89;$('cameraBtn').click();$('cameraBtn').click();const cab=camera();
   $('zoomIn3D').click();const cabIn=camera();$('zoomOut3D').click();const cabOut=camera();
   $('cameraBtn').click();const coach=camera();$('zoomIn3D').click();const coachIn=camera();
   $('zoomOut3D').click();const coachOut=camera();$('cameraBtn').click();const outside=camera();
   S.time=1439.8;S.dayNumber=5;delete traffic4.commuterClockAnchor154;
   const start=commuterTime040(),v=S.visualTime,settings=[S.season,S.weatherMode,TRAVEL_RATE];
   advanceDayClock154(1);S.visualTime=v+1;const wrap={minute:S.time,day:S.dayNumber,service:commuterTime040()-start};
   advanceDayClock154(60);S.visualTime=v+61;
   return {cab,cabIn,cabOut,coach,coachIn,coachOut,outside,wrap,after:S.time,weather:[S.season,S.weatherMode,TRAVEL_RATE],settings,
    ratio:commuterWallTime154(commuterTime040()+18)-(S.dayNumber*1440+S.time),gl:GL.getError()};
  });
  const a=result;
  assert.equal(a.cab.id,2);assert.equal(a.coach.id,4);assert.equal(a.outside.id,0);
  assert.equal(a.cab.zoom,a.cab.max);assert.equal(a.coach.zoom,a.coach.max);
  assert(a.cabIn.zoom<a.cab.zoom&&a.coachIn.zoom<a.coach.zoom);
  assert.equal(a.cabOut.zoom,a.cab.zoom);assert.equal(a.coachOut.zoom,a.coach.zoom);assert.equal(a.outside.zoom,.89);
  assert.equal(a.wrap.day,6);assert(Math.abs(a.wrap.minute-.4)<1e-6&&Math.abs(a.wrap.service-1.8)<1e-6);
  assert(Math.abs(a.after-36.4)<1e-6&&Math.abs(a.ratio-6)<1e-6);assert.deepEqual(a.weather,a.settings);
  assert.equal(a.gl,0);assert.deepEqual(errors,[]);
  console.log('PASS widest initial interiors, working zoom, preserved outside zoom; 40 min visual day, independent timetable',result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

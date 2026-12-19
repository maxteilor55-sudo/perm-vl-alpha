const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default,results=[];
 for(const test of (process.argv[2]?[process.argv[2]]:['before','after'])){
  const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
  try {
   const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.goto((test==='before'?process.env.PERM_BEFORE_URL:process.env.PERM_URL)||'http://127.0.0.1:8456/'+test+'/index.html',{waitUntil:'domcontentloaded'});
   await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
   await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
   const q=await p.evaluate(()=>{
    let worst=null,bad=[],n=0,bootstrapGroundBuried=0;S.season=3;S.quality='low';
    for(const dir of [-1,1]){S.job.dir=dir;
     for(const st of stops)for(const slab of paxSlabs061(st,dir))for(const side of [-.49,0,.49])for(let t=-slab.length*.5;t<=slab.length*.5;t+=2.5){
      const x=slab.x+slab.width*side*slab.cs+t*slab.sn,z=slab.z-slab.width*side*slab.sn+t*slab.cs,d=slab.y+slab.slabTop-cityGround071(x,z,dir);
      const bx=-240+Math.floor((x+240)/60)*60,bz=Math.floor(z/60)*60,coarse=cityGroundQuad071(x,z,bx,bz,60);
      if(coarse>slab.y+slab.slabTop-.05)bootstrapGroundBuried++;
      if(!worst||d<worst.d)worst={d,id:st.id,x,z,dir};if(d<.05&&bad.length<18)bad.push([st.id,slab.index,dir,side,t,d]);n++;
     }
    }
    const st=stops[2],d=1;S.loco='ВЛ11';S.time=930;S.weather=true;S.weatherMode='clouds';S.job={...S.job,from:0,to:24,dir:d,passengerAll044:false,cargo:passengerCargoId033,count:8};S.pos=localGoal044(st);S.speed=0;S.throttle=0;S.auto=false;S.paused=false;playerRoute11={stationId:st.id,lane:PLAYER_LANE4,trackNo:2,assigned:true,reason:'test'};
    const front=playerFront4(),doors=playerBoardingDoors061(st);
    buildBootstrapEnvironment4(front,d);
    const bootstrapPlatforms=environment3D.platforms334.filter(a=>a.stationId===st.id).length;
    camera3D.mode=0;camera3D.azimuth=1.12;camera3D.elevation=.38;camera3D.zoom=1;
    const view=cameraView3D(front,393/873),visible=doors.map(o=>project([o.px,o.py,o.pz-front],view.matrix)).map(o=>[o.x,o.y,o.w]);
    traffic4.bots=[];lastRenderSignature='';envCell=null;draw();
    return {worst,bad,n,bootstrapGroundBuried,bootstrapPlatforms,doors:doors.map(o=>[o.slab.index,o.x,o.y,o.z,o.px,o.py,o.pz]),visible,station:passengerHere036()?.id};
   });
   assert.equal(q.station,2);assert(q.doors.length);
   await p.waitForFunction(()=>sceneryActive4?.season===3&&sceneryActive4?.target===24&&sceneryActive4.platforms.some(p=>p.stationId===2)&&!sceneryWorkerFailed4,undefined,{timeout:60000});
   await p.locator('#unloadBtn').click();
   await p.waitForFunction(()=>S.passengerAlight>0&&S.passengerStopId===2,undefined,{timeout:15000});
   await p.screenshot({path:'/tmp/perm-vl-platform-'+test+'.png'});
   if(test==='after'){
    const snapshot=await p.evaluate(()=>{
      sceneryActive4=null;sceneryPending4=null;sceneryBusy4=true;bootstrapFront4=NaN;bootstrapSpec4=null;
      const previous=platformDeck145,emitted=[];
      platformDeck145=(mesh,p)=>{emitted.push(p);previous(mesh,p)};
      lastRenderSignature='';envCell=null;draw();platformDeck145=previous;
      const decks=emitted.filter(q=>q.stationId===2),doors=playerBoardingDoors061(stops[2]);
      return{p:decks.length>0,worker:!!sceneryActive4,aligned:doors.length>0&&doors.every(o=>decks.includes(o.slab)),vertices:environment3D.count/9,decks:decks.map(o=>o.index),doorDecks:doors.map(o=>o.slab.index)}
    });
    assert(snapshot.p&&!snapshot.worker&&snapshot.aligned&&snapshot.vertices<65000,JSON.stringify(snapshot));
    await p.screenshot({path:'/tmp/perm-vl-platform-bootstrap.png'});console.log('bootstrap',JSON.stringify(snapshot));
   }
   assert.deepEqual(errors,[]);results.push(q);console.log(test,JSON.stringify(q));
  } finally {await b.close()}
 }
 if(results.length===2)assert(results[1].bootstrapPlatforms>0&&results[0].bootstrapPlatforms===0);
})().catch(e=>{console.error(e);process.exit(1)});

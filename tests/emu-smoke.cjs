const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8439/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
 const state=await p.evaluate(()=>{
  S.paused=true;const route=S.job,oldBot=traffic4.bots.slice(),oldPos=S.pos,now=playerFront4();
  const base={...(oldBot[0]||{}),id:10201,z:now+8,dir:1,loco:'ВЛ10',count:4,from:0,to:2,departStation:0,arriveStation:0,departLane:-60,arriveLane:-60,routeLane:-60,routeMode:'siding',routeState:'passenger_stop',done:false,delivered:false,cargo:passengerCargoId033,emu:'ed4m'};
  const test={slots:0,extent:0,cache:new Set(),passenger:false,freight:false,dirs:[],vertices:{}};
  for(const dir of[1,-1])for(const loco of['ВЛ10','ВЛ23'])for(const count of[1,2,4,8]){
   const bot={...base,dir,loco,count},bounds=botRange4(bot),p=emuLampPose040(bot);
   for(const z of[p.fronts[0][2],p.fronts[1][2],p.rears[0][2],p.rears[1][2]])if(z<bounds[0]-.05||z>bounds[1]+.05)throw Error('lamp outside occupancy '+[z,bounds]);
   for(const part of emuConsist040(bot)){
    test.slots++;const {mesh}=emuModel040(part.kind,part.lead),dirSign=part.flip?-1:1;
    test.cache.add(part.kind+':'+part.lead);
    let ext=0;for(let i=0;i<mesh.count;i+=9){const local=part.dist-mesh.data[i+2]*dirSign;ext=Math.max(ext,Math.abs(mesh.data[i]));
      if(local<-.002||local>length4(count,loco)+.002)throw Error('geometry outside occupancy '+[part.kind,loco,count,local]);
    }
    test.extent=Math.max(test.extent,ext);test.vertices[part.kind+':'+part.lead]=mesh.count/9
   }
  }
  test.passenger=isCommuterEmu040(base);test.freight=!isCommuterEmu040({...base,cargo:0});test.cache=test.cache.size;
  const before=Object.keys(test.vertices).length,activeModels=[];
  const gl=GL,bufferData=gl.bufferData,drawArrays=gl.drawArrays;let uploads=0,draws=0;
  gl.bufferData=function(...a){uploads++;return bufferData.apply(this,a)};
  gl.drawArrays=function(...a){draws++;return drawArrays.apply(this,a)};
  try{renderBotEmu040(base);renderBotEmu040(base)}finally{gl.bufferData=bufferData;gl.drawArrays=drawArrays}
  test.steady={uploads,draws,gl:GL.getError(),worker:!sceneryWorkerFailed4};
  function show(rear){
   const b={...base};traffic4.bots=[b];
   const z=rear?b.z-emuConsist040(b).at(-1).dist:b.z-8,x=trackX(z)+laneAt4(b,z),h=trackHeight(z),f=playerFront4();
   document.head.insertAdjacentHTML('beforeend','<style>#pauseBadge,header,.stats,.speed-hud,.speed,.camera-controls,.controls3d,.dispatch,.progress,.routebar,.world-label,.hud-chip,.signal-hud,#sceneLabel,#weatherLabel,.world-info,#permFlashCard165{visibility:hidden!important}</style>');
   cameraView3D=(_,aspect)=>{const eye=[x-(rear?14:11),h+4.40,z+(rear?-18:18)-f],target=[x+.15,h+2.55,z+(rear?-3:3)-f];return {eye,target,matrix:multiply(perspective(Math.PI/3.15,aspect,.34,5200),lookAt(eye,target))}};
   lastRenderSignature='';draw();
  }
  S.time=780;S.weather=false;window.inspectEmu=show;show(false);
  return test
 });
 await p.screenshot({path:'/tmp/perm-ed4m-front.png'});
 await p.evaluate(()=>inspectEmu(true));await p.screenshot({path:'/tmp/perm-ed4m-rear.png'});
 console.log(JSON.stringify({state,errors}));assert.deepEqual(errors,[]);
 assert(state.passenger&&state.freight&&state.extent<1.78&&state.steady.worker&&state.steady.gl===0);
 assert.equal(state.steady.draws,12);assert.equal(state.steady.uploads,0);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

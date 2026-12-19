const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 for(const [name,width,height] of [['local',393,873],['regular',873,393],['freight',393,873]]){
  const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(process.env.PERM_URL||('file://'+path.resolve(process.argv[2]||'/tmp/perm-coach-test.html')));
  await page.locator('#menuFullRoute').tap();
  const cargo=await page.evaluate(name=>name==='local'?'local044':name==='regular'?String(passengerCargoId033):'0',name);
  await page.locator('#cargoSelect').selectOption(cargo);
  await page.locator('#destSelect').selectOption('24');
  await page.locator('#acceptBtn').tap();
  for(let i=0;i<4;i++)await page.locator('#cameraBtn').tap();
  assert.equal(await page.evaluate(()=>camera3D.mode),name==='freight'?0:4);
  if(name!=='freight'){
   if(name==='local'){
    const audit=await page.evaluate(()=>{
     const assert=(x,msg)=>{if(!x)throw Error(msg)};
     function ray(mesh,y,z){
      const d=mesh.data,hits=[];
      for(let i=0;i<mesh.count;i+=27){
       const ay=d[i+1],az=d[i+2],by=d[i+10],bz=d[i+11],cy=d[i+19],cz=d[i+20];
       const det=(by-ay)*(cz-az)-(cy-ay)*(bz-az);if(Math.abs(det)<.00001)continue;
       const u=((y-ay)*(cz-az)-(z-az)*(cy-ay))/det,v=((by-ay)*(z-az)-(bz-az)*(y-ay))/det;
       if(u<-.00001||v<-.00001||u+v>1.00001)continue;
       hits.push({x:d[i]+u*(d[i+9]-d[i])+v*(d[i+18]-d[i]),r:d[i+6]});
      }
      return hits;
     }
     const items=[];
     for(const kind of ['regular','head','rear','motor','saloon']){
      const m=new Mesh3D(),reg=kind==='regular';
      if(reg){const job=S.job;S.job={...job,cargo:passengerCargoId033};try{wagon3D(m,0,0,true,false)}finally{S.job=job}}
      else emuGeometry040(m,kind,false,false);
      const windows=reg?paxConventionalWindows074(0):paxEmuWindows074(6.73,kind==='head'||kind==='rear');
      assert(m.coachPanes074?.count===windows.length*2*54,'incorrect two-side window count '+kind);
      for(const win of windows){
       const y=(win.bottom+win.top)/2,h=ray(m,y,win.z);
       assert(h.every(q=>Math.abs(q.x)<1.475),'opaque saloon window '+kind+' '+win.z+' '+JSON.stringify(h.filter(q=>Math.abs(q.x)>=1.475)));
       assert(ray(m.coachPanes074,y,win.z).length>=2,'missing clear pane');
      }
      assert(m.data.some((v,i)=>i%9===6&&v<-.18),'no batched illuminated interior '+kind);
      items.push([kind,windows.length]);
     }
     const proxy=trainProxy065('passenger');assert(!proxy.mesh.coachPanes074,'proxy glazing budget');
     return items;
    });
    console.log('Geometry both sides, actual shell and pane rays:',audit);
   }

   const initial=await page.evaluate(()=>{
    const f=playerFront4(),p=coachPose074(f),v=coachView074(f,1),n=coachInfo074(),gl=GL;
    return {coach:p,eye:v.eye,next:n,cache:coachRoom074?.filter(Boolean).length,checksum:gl.getError(),shownStatus:$('coachCameraStatus074').textContent};
   });
   assert(initial.coach&&initial.next.name&&initial.cache===1&&initial.checksum===0);
   assert.match(initial.shownStatus,new RegExp(initial.next.name));
   await page.evaluate(()=>{
    S.mode='running';S.time=780;S.speed=26;S.pos=.40;lastRenderSignature='';draw();
   });
   const moved=await page.evaluate(()=>coachPose074(playerFront4()));
   assert.notEqual(moved.z,initial.coach.z);
   await page.screenshot({path:'/tmp/perm-coach-'+name+'.png'});
   const id=initial.next.id;
   await page.evaluate(id=>{S.job.passengerStops=[id];S.time=1380;S.pos=stops[id].km+.3;lastRenderSignature='';draw();},id);
   const night=await page.evaluate(()=>({info:coachInfo074(),key:coachSign074.key,gl:GL.getError(),mesh:coachRoom074[Number(S.quality==='low')].mesh.count}));
   assert.notEqual(night.info.id,id);assert.match(night.key,new RegExp(String(night.info.id)+'$'));assert.equal(night.gl,0);
   assert(night.mesh>0&&night.mesh<168000);
   await page.screenshot({path:'/tmp/perm-coach-'+name+'-night.png'});
   await page.locator('#cameraBtn').focus();
   await page.locator('#cameraBtn').press('Enter');
   assert.equal(await page.evaluate(()=>camera3D.mode),0);
   assert.equal(await page.locator('#cameraBtn').evaluate(e=>e===document.activeElement),true);
   console.log(name,{initial:initial.next.name,subsequent:night.info.name,meshFloats:night.mesh});
  }else assert(await page.locator('#cameraBtn').textContent().then(s=>!s.includes('Из вагона')));
  assert.deepEqual(errors,[]);
  await page.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

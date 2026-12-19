const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8558/perm-vl-b145-release/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
 const result=await p.evaluate(()=>{
  S.paused=true;S.speed=0;S.throttle=0;S.auto=false;S.reverse=1;
  let slabs=0,samples=0,pairs=0,maxGap=0,unsafe=[],missing=[],doorsNearGoal=0;
  const guess=S.job,oldPos=S.pos,open=stops.filter(s=>!s.op);
  for(const dir of[1,-1]){
   S.job={...guess,cargo:passengerCargoId033,from:dir>0?0:68,to:dir>0?68:0,count:4,dir,passengerAll044:true};
   for(const st of stops){
    const center=st.km*WORLD_PER_KM*dir,y=trackHeight(center),ps=paxSlabs061(st,dir);
    for(const o of ps){
     slabs++;
     for(let dz=-o.length*.5;dz<=o.length*.5+.01;dz+=.55)for(const dx of[-o.width*.5,0,o.width*.5]){
      const zz=o.z-dx*o.sn+dz*o.cs,xx=o.x+dx*o.cs+dz*o.sn;
      const rs=clearanceRails034(zz,dir,st);
      for(const spur of serviceSpurs039(st)){const v=spurOffset039(st,zz,dir,spur);if(Number.isFinite(v))rs.push(trackX(zz)+v)}
      const dist=Math.min(...rs.map(v=>Math.abs(v-xx)));
      if(dist<1.86)unsafe.push({id:st.id,type:'deck',dist});samples++;
     }
    }
    const a=st.id===0?[PERM2_PLAYER_MAIN4]:st.op?[PLAYER_LANE4]:stationOffsetsFor4(st.id).filter(x=>x<=PLAYER_LANE4+.1);
    for(const lane of a)for(const emu of [false,true])for(const count of [2,4,8]){
     S.job.passengerAll044=emu;S.job.count=count;playerRoute11={stationId:st.id,lane,trackNo:3,reason:'test',assigned:true};
     S.pos=st.km;const aim=(localGoal044(st)-st.km)*dir*WORLD_PER_KM;
     const goal=playerBoardingDoors061(st,center+aim);if(goal.length)doorsNearGoal++;
     let hits=goal;
     if(!hits.length)for(const d of [4,-4,8,-8,12,-12,16,-16,20,-20,26,-26,32,-32]){
      hits=playerBoardingDoors061(st,center+aim+d);if(hits.length)break;
     }
     if(!hits.length){missing.push({id:st.id,dir,lane,emu,count});continue}
     pairs++;for(const q of hits){maxGap=Math.max(maxGap,q.gap);
      const pl=q.slab,dx=q.px-pl.x,dz=q.pz-pl.z,l=dx*pl.cs-dz*pl.sn,a=dx*pl.sn+dz*pl.cs;
      if(Math.abs(l)>pl.width*.5-.25||Math.abs(a)>pl.length*.5-.25||Math.abs(q.py-pl.y-pl.slabTop)>1e-8)unsafe.push({id:st.id,type:'foot',l,a});
      for(let j=0;j<=12;j++){
       const u=j/12,x=lerp(q.x,q.px,u),z=lerp(q.z,q.pz,u),rs=clearanceRails034(z,dir,st);
       for(const spur of serviceSpurs039(st)){const v=spurOffset039(st,z,dir,spur);if(Number.isFinite(v))rs.push(trackX(z)+v)}
       if(rs.some(v=>Math.abs(v-x)<1.36))unsafe.push({id:st.id,type:'cross',x,z})
      }
     }
    }
   }
  }
  S.job=guess;S.pos=oldPos;
  return {slabs,samples,pairs,maxGap,unsafe:unsafe.slice(0,20),unsafeTotal:unsafe.length,missing,doorsNearGoal,worker:!sceneryWorkerFailed4,gl:GL.getError()}
 });
 console.log(JSON.stringify({result,errors}));assert.deepEqual(errors,[]);assert(result.worker&&result.gl===0);
 assert(result.unsafeTotal===0);
 assert.equal(result.missing.length,0);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

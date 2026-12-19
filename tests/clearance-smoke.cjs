const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8432/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
 const state=await p.evaluate(()=>{
  let samples=0,platforms=0,maxLoss=0,fails=[];const perStation={};
  function under(x,z,w,l,yaw,st,dir,what){
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(let dz=-l/2;dz<=l/2+.001;dz+=Math.min(.5,l/6))for(const dx of[-w/2,0,w/2]){
       const zz=z+dz*c-dx*s,xx=x+dx*c+dz*s;
       const rails=clearanceRails034(zz,dir,st);
       if(rails.some(t=>Math.abs(t-xx)<1.86))fails.push([what,st.id,dir,x,z,w,l,Math.min(...rails.map(t=>Math.abs(t-xx)))]);
       samples++;
    }
  }
  for(const st of stops)for(const dir of[-1,1]){
    const center=st.km*WORLD_PER_KM*dir,y=trackHeight(center),o=clearanceRails034(center,dir,st).sort((a,b)=>a-b);
    for(const z of[center-300,center-175,center-100,center,center+75,center+225])for(const side of[-1,1]){
      const x=clearancePlace034(trackX(z)+side*13,z,dir,3,6,st,side);under(x,z,6,12,0,st,dir,'line cabinet');
    }
    const checks={box:0,portals:0,slabs:0};
    let t=[0,0,center,0];
    const m={origin:[0,0,center],yaw:0, transform(x,y,z,a=0){t=[x,y,z,a];this.origin=[x,y,z];this.yaw=a},box(x,y,z,w,h,l,col){if(col==='#999b91'&&h<=.60&&l>20)checks.slabs++;const [tx,ty,tz,a]=t,ws=tx+x*Math.cos(a)+z*Math.sin(a),zs=tz-x*Math.sin(a)+z*Math.cos(a);
      if(h>=.2&&ty+y-h/2<trackHeight(zs)+4.9){under(ws,zs,w,l,a,st,dir,'static box');checks.box++;}},cylinder(){},beam(a,b){if(a[0]===b[0]&&a[2]===b[2]&&b[1]-a[1]>5){under(a[0],a[2],.22,.22,0,st,dir,'portal pole');checks.portals++}},cone(){},quad(){},tri(){},roof(){}};
    stationExtras11(m,st,center);
    if(!st.op){
     const n=stationTrackCount4(st.id),half=stationYardLength4(st.id);
     for(const z of[center-half+24,center+half-24])stationPortal4(m,z,n,st.id,dir);
     stationBuilding4(m,st,center,n);
     if(st.id!==0)for(let i=0;i<o.length-1;i+=2)clearancePlatform034(m,st,center,(o[i]+o[i+1])*.5,i,1.45,126,.56,false);
     const ct=m.platforms334?.length||0;platforms+=ct;perStation[st.id]=checks.slabs;if(checks.slabs<1)throw Error('lost all platforms at '+st.name);
    }
  }
  return {worker:!sceneryWorkerFailed4,platforms,gl:GL.getError(),samples,perStation,first:fails.slice(0,20),violations:fails.length,active:sceneryActive4.platforms.length};
 });
 console.log(JSON.stringify({state,errors}));assert.deepEqual(errors,[]);assert(state.worker&&state.platforms&&state.gl===0);assert(state.violations===0&&state.active===6);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

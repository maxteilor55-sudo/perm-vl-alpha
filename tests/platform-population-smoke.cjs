const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(process.env.PERM_URL || 'http://127.0.0.1:8441/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.some(p=>p.population?.length),undefined,{timeout:60000});
 const state=await p.evaluate(()=>{
  let posed=0,comparisons=0,blocked=0,empty=0,separation=Infinity,topSpeed=0,rates={m:0,hub:0,rural:0,halt:0},stationExtents=0;
  let showedMulti=false,showedQuiet=false,showedWalker=false;
  for(const s of stops)for(const quality of ['low','auto','high'])for(const len of [26,42,76,112,250]){
   for(let i=0;i<6;i++)for(const width of [.97,.98,1.12,1.85,2.8]){
    const deny=[];for(let z=-Math.floor((len-8)/44)*22;z<=len*.5-4;z+=22)deny.push([z-.76,z+.76]);
    const a=platformLayout041(s.id,i,width,len,quality,s.op,deny),twice=platformLayout041(s.id,i,width,len,quality,s.op,deny);
    if(JSON.stringify(a)!==JSON.stringify(twice))throw Error('nondeterministic');
    if(!a.length){empty++;continue}
    const hub=!s.op&&(s.id===0||s.id===68||stationMetaFor4(s.id).tracks>=9);
    const type=s.op?'halt':hub?'hub':'rural';rates[type]=Math.max(rates[type],a.length);stationExtents++;
    showedMulti||=hub&&a.length>=4&&new Set(a.map(x=>x.group)).size>=2;showedQuiet||=s.op&&a.length===1;
    const plat={stationId:s.id,platformNo:i,width,length:len,population:a};
    for(let t=0;t<42;t+=.21){
     const positions=a.map((_,j)=>platformPose334(plat,j,t));
     for(let j=0;j<positions.length;j++){
      const m=positions[j],n=platformPose334(plat,j,t+.06);
      if(Math.abs(m.lateral)+.49>width*.5+1e-8||Math.abs(m.along)>len*.5-2+1e-8)throw Error('left platform');
      if(deny.some(([a,b])=>m.along>a&&m.along<b))throw Error('hit fixture');
      const v=Math.abs(n.along-m.along)/.06;topSpeed=Math.max(topSpeed,v);showedWalker||=v>.30;posed++;for(let k=0;k<j;k++){
       const other=positions[k],d=Math.hypot(m.along-other.along,m.lateral-other.lateral);separation=Math.min(separation,d);if(d<.98)throw Error('overlapped crowd');comparisons++
      }
     }
    }
   }
  }
  const gl=GL,buf=gl.bufferData,draws=gl.drawArrays;let upload=0,draw=0,bytes=0;
  try{
   gl.bufferData=function(...a){upload++;bytes=a[1]?.byteLength||0;return buf.apply(this,a)};
   gl.drawArrays=function(...a){draw++;return draws.apply(this,a)};
   platformFigureFrame334=null;drawPlatformPeople334(playerFront4(),S.job.dir);
  }finally{gl.bufferData=buf;gl.drawArrays=draws}
  return {posed,comparisons,empty,separation,topSpeed,stationExtents,rates,showedMulti,showedQuiet,showedWalker,upload,draw,bytes,worker:!sceneryWorkerFailed4,gl:GL.getError(),perm:sceneryActive4.platforms.filter(p=>p.stationId===0).map(p=>p.population.length)}
 });
 console.log(JSON.stringify({state,errors}));assert.deepEqual(errors,[]);assert(state.worker&&state.gl===0);
 assert(state.showedMulti&&state.showedQuiet&&state.showedWalker&&state.empty>0);
 assert(state.rates.halt===1&&state.rates.rural<=2&&state.rates.hub>=4&&state.topSpeed<.94);
 assert(state.upload===1&&state.draw===1&&state.bytes<110000);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

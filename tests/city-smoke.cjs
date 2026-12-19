const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const b=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await b.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!m.text().includes('ERR_FAILED'))console.log('console',m.text())});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8451/',{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
 const stats=await p.evaluate(()=>{
  S.paused=true;S.season=1;S.time=710;S.weather=false;traffic4.bots=[];lastRenderSignature='';envCell=null;draw();
  const mesh=()=>({verts:0,min:Infinity,boxes:0,tri(){this.verts+=3},quad(A,B,C,D){this.verts+=6;for(const P of [A,B,C,D])this.min=Math.min(this.min,Math.abs(P[0]-trackX(P[2])))},box(){this.verts+=36;this.boxes++},transform(){},cylinder(){},cone(){}});
  const result=[];
  for(const quality of ['low','medium','high'])for(const dir of [-1,1]){
    S.quality=quality;S.job.dir=dir;
    const c=mesh();drawPermCity071(c,0,dir,1050,1450);
    const m=mesh();drawMeadowClusters071(m,0,1050,1450,dir);
    const f=mesh(),g=mesh(),region=Math.round(dir*stops[16].km*WORLD_PER_KM/180)*180;
    const verts=drawForestDrifts071(f,region,dir,1050,1450,[]),same=drawForestDrifts071(g,region,dir,1050,1450,[]);
    const winter=mesh();S.season=3;drawMeadowClusters071(winter,0,1050,1450,dir);S.season=1;
    result.push({quality,dir,city:c.verts,boxes:c.boxes,min:c.min,grass:m.verts,winter:winter.verts,forest:verts,same,fActual:f.verts})
  }
  S.quality='low';S.job.dir=1;S.paused=true;lastRenderSignature='';envCell=null;draw();return result
 });
 for(const q of stats){
   assert(q.city>0&&q.boxes>60&&q.min>181);assert(q.grass>0&&q.grass<6000);assert.equal(q.winter,0);
   assert(q.forest>=1000&&q.forest<=({low:11520,medium:20160,high:28800})[q.quality]);assert.equal(q.forest,q.same);assert.equal(q.forest,q.fActual)
 }
 await p.waitForFunction(()=>sceneryActive4?.season===1&&!sceneryWorkerFailed4,undefined,{timeout:60000});
 const proof=await p.evaluate(()=>{
   const canv=document.getElementById('c')||document.querySelector('canvas'),y=trackHeight(0);
   cameraView3D=(_,aspect)=>{
    const eye=[trackX(-285)-110,y+82,-311-playerFront4()],target=[trackX(42)-290,y+13,45-playerFront4()];
    return {eye,target,matrix:multiply(perspective(Math.PI/3.05,aspect,.34,5200),lookAt(eye,target))};
   };
   document.head.insertAdjacentHTML('beforeend','<style>body *{visibility:hidden!important} canvas{visibility:visible!important}</style>');
   lastRenderSignature='';draw();
   return{gl:!!GL,scenery:!!sceneryActive4,failed:sceneryWorkerFailed4,viewport:[canv.width,canv.height]}
 });
 assert(proof.gl&&proof.scenery&&!proof.failed,JSON.stringify(proof));assert.deepEqual(errors,[]);
 await p.screenshot({path:'/tmp/perm-vl-city-mobile.png'});console.log(JSON.stringify({stats,proof}));
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)});

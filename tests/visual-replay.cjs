const assert=require('node:assert/strict'),{chromium}=require('playwright');
const cfg={viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1};
(async()=>{
const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 for(const [label,url] of process.argv.slice(2).map((u,i)=>[i?'candidate':'baseline',u])){
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:portable.args});
 try{
 const p=await browser.newPage(cfg),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(url,{waitUntil:'domcontentloaded'});
 await p.locator('#menuNew').click();await p.locator('#beginNewGame4').click();await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&sceneryActive4?.platforms?.length,undefined,{timeout:60000});
 const seq=await p.evaluate(async()=>{
  loop=()=>{};S.audio=false;S.paused=true;S.quality="low";S.season=1;S.time=420;S.weather=false;S.speed=54;
  const from=stops.find(s=>s.name==='Пермь II')||stops[0],dir=S.job?.dir||1;
  const raf=()=>new Promise(requestAnimationFrame),stat=ts=>{ts.sort((a,b)=>a-b);return [ts[Math.floor(ts.length*.50)],ts[Math.floor(ts.length*.90)],ts[Math.floor(ts.length*.95)],ts.at(-1)].map(n=>Math.round(n*10)/10);};
  const gl=GL, data=gl.bufferData, sub=gl.bufferSubData, drawFn=gl.drawArrays;let number=0,uploaded=0,vertex=0;
  gl.bufferData=function(t,a,...q){uploaded+=typeof a==='number'?a:a?.byteLength||0;return data.call(this,t,a,...q)};
  gl.bufferSubData=function(t,o,a,...q){uploaded+=a?.byteLength||0;return sub.call(this,t,o,a,...q)};
  gl.drawArrays=function(t,o,n){number++;vertex+=n;return drawFn.call(this,t,o,n)};
  const runs=[];
  try {
   for(const [name,km] of [['perm',from.km+.01],['depart',from.km+2.01],['country',from.km+8.01]]){
    S.pos=km;envCell=null;lastRenderSignature='';draw();
    const cell=Math.floor(playerFront4()/180),start=performance.now();
    while((sceneryActive4?.cell!==cell||sceneryActive4?.season!==1)&&performance.now()-start<18000){await raf();draw();}
    if(sceneryActive4?.cell!==cell||sceneryActive4?.season!==1)throw Error('window did not load '+name);
    for(let i=0;i<8;i++){await raf();draw();}
    number=uploaded=vertex=0;
    let elapsed=[],frame=[],lastT=0;
    for(let i=0;i<24;i++){
      const now=await raf();if(lastT)frame.push(now-lastT);lastT=now;
      S.pos=km+(i*.00025);S.visualTime+=.02;lastRenderSignature='';const a=performance.now();draw();elapsed.push(performance.now()-a);
    }
    runs.push({name,drawMs:stat(elapsed),rafMs:stat(frame),draws:number,vertices:vertex,upload:uploaded,staticVertices:sceneryActive4.sections.reduce((sum,s)=>sum+s.count,0),gl:gl.getError(),worker:!sceneryWorkerFailed4});
   }
  }finally{gl.bufferData=data;gl.bufferSubData=sub;gl.drawArrays=drawFn}
  return runs;
 });
 console.log(JSON.stringify({label,seq,errors}));
 assert.deepEqual(errors,[]);for(const q of seq)assert(q.gl===0&&q.worker);
 }finally{await browser.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)});

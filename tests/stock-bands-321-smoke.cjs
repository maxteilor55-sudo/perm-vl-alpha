const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'application/javascript',body:'window.Telegram={WebApp:{platform:"android",ready(){},expand(){},disableVerticalSwipes(){},setHeaderColor(){},setBackgroundColor(){},setBottomBarColor(){}}}'}));
  await p.goto(process.env.PERM_URL||'http://127.0.0.1:8575/');
  await p.locator('#menuNew').tap();
  if(await p.locator('#startStation4').isVisible()){await p.locator('#startStation4').selectOption('0');await p.locator('#beginNewGame4').tap()}
  if(!await p.locator('#cargoSelect').isVisible())await p.locator('#garageContract').tap({timeout:15000});
  await p.locator('#acceptBtn').tap();
  await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&GL,undefined,{timeout:60000});
  const report=await p.evaluate(()=>{
   const red=rgb('#bd2926'),white=rgb('#e1e2d7');
   function countMarks(name,m,banded){
    const hits=[];
    function has(i,c){return c.every((v,k)=>Math.abs(m.data[i+6+k]-v)<1e-5)}
    for(const [a,b,pivot] of m.wheelRuns063){
     const marks=[[-1,[],[]],[1,[],[]]];
     for(let v=a;v<b;v++){
      const i=v*9,r=has(i,red),w=has(i,white);if(!r&&!w)continue;
      const x=m.data[i],y=m.data[i+1]-.917,z=m.data[i+2]-(pivot-32);
      if(Math.abs(x)<.97||m.data[i+3]*Math.sign(x)<.99)throw Error('wrong painted face '+name);
      marks[x>0?1:0][r?1:2].push([y,z]);
     }
     for(const [side,r,w] of marks){
      if(!banded){if(r.length||w.length)throw Error('mark on solid wheel '+name);continue}
      if(r.length!==6||w.length!==6)throw Error('missing matched bands '+name);
      const mean=a=>a.reduce(([y,z],[v,w])=>[y+v/a.length,z+w/a.length],[0,0]);
      const [ry,rz]=mean(r),[wy,wz]=mean(w);
      if(Math.abs(ry*wz-rz*wy)>.001||Math.hypot(ry,rz)<=Math.hypot(wy,wz))throw Error('not radial '+name);
      if(!r.some(([y,z])=>w.some(([yy,zz])=>Math.hypot(y-yy,z-zz)<1e-6)))throw Error('visible seam '+name);
      hits.push([side,pivot]);
     }
    }
    return hits.length;
   }
   const a=[];S.paused=true;const original=S.loco;
   for(const name of Object.keys(specs)){
    S.loco=name;
    for(const ai of [false,true])for(const end of ['front','back']){
     const m=model3D(end,0,ai).mesh;
     if(!m.locoCab071||!m.data.subarray(0,m.count).every(Number.isFinite)||m.count/9>14000)throw Error('invalid stock '+name);
     a.push([name,end,ai,countMarks(name,m,true)]);
    }
   }
   S.loco=original;
   for(const kind of ['head','rear','motor','trailer'])a.push([kind,countMarks(kind,emuModel040(kind,kind==='head').mesh,kind==='motor')]);
   a.push(['wagon',countMarks('wagon',model3D('wagon',0).mesh,false)]);
   return a;
  });
  assert.equal(report.length,37);
  assert.deepEqual(errors,[]);
  console.log(JSON.stringify({marked:report.filter(r=>r.at(-1)>0).length,total:report.length,errors}));
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

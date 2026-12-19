const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||require.resolve('@sparticuz/chromium'))).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true});
 const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.addInitScript(()=>{let seed=247209304;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};});
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8580/');
 await p.locator('#menuNew').click();
 if(await p.locator('#garageMenu').isVisible()){await p.locator('#garageMenu').click();await p.locator('#menuNew').click()}
 await p.locator('#startStation4').selectOption('24');await p.locator('#startLoco4').selectOption('ВЛ10');
 await p.locator('#startSeason4').selectOption('3');await p.locator('#startTime4').selectOption('1380');
 await p.locator('#confirmReset4').check();await p.locator('#beginNewGame4').click();
 if(await p.locator('#garageContract').isVisible())await p.locator('#garageContract').click();
 assert.equal(await p.locator('#cargoSelect option[value=local044]').count(),1);
 await p.locator('#cargoSelect').selectOption({label:'Цемент'});
 await p.locator('#destSelect').selectOption('9');await p.locator('#countSelect').selectOption('16');await p.locator('#acceptBtn').click();
 await p.waitForFunction(()=>S.mode==='running'&&!prepShift144&&!!S.job,undefined,{timeout:45000});
 const out=await p.evaluate(()=>{
  loop=()=>{};closeModal();S.paused=false;S.audio=false;S.music=false;S.auto=false;setControls(0,100);
  const check=(v,m)=>{if(!v)throw Error(m)};
  const baseline=JSON.stringify(S.job),yS=S;
  let profiles=0,halts=0,budget=0,maxDelta=0,natural=0;const naturalCases=[];
  for(const geo of [1,-1]){
   const from=geo===1?0:68,to=geo===1?68:0;
   S={...yS,job:{...yS.job,from,to,dir:geo}};
   for(const st of stops){
    S.pos=st.km;const front=playerFront4();
    const scene=new Mesh3D(9000);drawPaxSlabs061(scene,st,geo,false);
    const decks=scene.platforms334||[];
    for(const deck of decks){
     const n=deck.population.length;
     const a=platformPose334(deck,0,1),z=deck.z-a.lateral*deck.sn+a.along*deck.cs,
      x=paxDeckX150(deck,z)+a.lateral*deck.cs+a.along*deck.sn;
     const direction=deck.platformNo===0?1:-1;
     const b={id:991,z:z-direction*40,dir:direction,speed:13,count:16,loco:'ВЛ10',done:false};
     traffic4.bots=[b];
     const early=haltPassingLook308(deck,x,z);
     if(!st.op){check(early===null,'Reacted at full station '+st.id);continue;}
     halts++;
     check(n===1,'Changed static population at '+st.id);
     check(early&&early.weight>0&&early.weight<1,'No gradual arrival '+st.id+'/'+geo+'/'+direction);
     b.z=z+direction*65;
     const tail=haltPassingLook308(deck,x,z);
     check(tail?.weight>.99,'Tail not watched '+st.id+'/'+geo+'/'+direction);
     let facing;
     const mesh=new Mesh3D(16000),xform=mesh.transform.bind(mesh);mesh.transform=function(x,y,z,yaw){facing=yaw;return xform(x,y,z,yaw)};
     drawPlatformFigure334(mesh,deck,0,1);
     const rest=Math.atan2(deck.sn,deck.cs)+a.yaw,delta=tail.yaw-rest,
      expected=rest+Math.atan2(Math.sin(delta),Math.cos(delta))*tail.weight*(a.walker?.28:1);
     check(Math.abs(Math.atan2(Math.sin(facing-expected),Math.cos(facing-expected)))<1e-6,'Draw ignores look '+st.id);
     const floats=mesh.count;
     drawPlatformFigure334(mesh,deck,0,1,false,null,true);
     maxDelta=Math.max(maxDelta,Math.abs(Math.atan2(Math.sin(facing-tail.yaw),Math.cos(facing-tail.yaw))));
     const boardingRest=platformPose334(deck,0,1,null,true).yaw;
     check(Math.abs(facing-(Math.atan2(deck.sn,deck.cs)+boardingRest))<1e-6,'Player boarding override lost');
     b.dir=-direction;
     check(haltPassingLook308(deck,x,z)===null,'Wrong rail watched '+st.id);
     b.dir=direction;b.speed=0;
     check(haltPassingLook308(deck,x,z)===null,'Stationary train watched '+st.id);
     b.speed=13;b.z=z+direction*(length4(b.count,b.loco)+72);
     check(haltPassingLook308(deck,x,z)===null,'Finished tail lingered '+st.id);
     mesh.clear();drawPlatformFigure334(mesh,deck,0,1);
     check(mesh.count===floats,'Extra geometry');
     profiles+=5;
    }
    const selected=selectAmbientPeople062(decks,12,220,front,playerTrackX4(front),[]);
    check(selected.length<=12,'Mobile cap');budget=Math.max(budget,selected.length);
   }
   for(const id of [1,16,67]){
    const st=stops[id];S={...freshGameState4(),station:from,pos:st.km,loco:'ВЛ10',time:1380,
      season:3,quality:'low',audio:false,music:false,paused:false,mode:'running',auto:false,reverse:1,careerStarted:true};
    S.job={...yS.job,from,to,dir:geo,yardSeed158:307+st.id*23};setControls(0,100);resetTraffic4();
    const front=playerFront4(),scene=new Mesh3D(9000);drawPaxSlabs061(scene,st,geo,false);
    let saw=false;for(let i=0;i<1000&&!saw;i++){
     update(.1);
     check(S.mode==='running'&&S.pos===st.km,'Player disturbed '+id);
     for(const deck of scene.platforms334||[]){
      const a=platformPose334(deck,0,1),z=deck.z-a.lateral*deck.sn+a.along*deck.cs,
       x=paxDeckX150(deck,z)+a.lateral*deck.cs+a.along*deck.sn;
      if(haltPassingLook308(deck,x,z)?.weight>.87){saw=true;natural++;naturalCases.push([geo,id,Math.round(i/10)]);break}
     }
    }
   }
  }
  S=yS;check(JSON.stringify(S.job)===baseline,'Rendering altered a contract');
  return {halts,profiles,budget,maxDelta,natural,naturalCases};
 });
 console.log(JSON.stringify({out,errors}));
 assert(out.halts===164&&out.profiles===820&&out.budget<=12&&out.maxDelta>.4&&out.natural>=1);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

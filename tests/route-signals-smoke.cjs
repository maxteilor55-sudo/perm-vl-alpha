const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE)).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
  const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
  const errors=[];p.on('pageerror',e=>errors.push(String(e)));
  await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
  await p.goto(process.env.PERM_URL);
  const r=await p.evaluate(()=>{
   loop=()=>{}; S.mode='running';S.paused=true;S.pos=-999;
   const oldLane=laneAt4,oldPlayer=playerRouteLane11, oldFreight=freightReceptionSignal035;
   laneAt4=(b,z)=>b.testLane??oldLane(b,z);
   playerRouteLane11=z=>0;
   freightReceptionSignal035=()=>true;
   const fail=(message,sig)=>{throw Error(message+' '+JSON.stringify(sig))};
   let signals=0,transitions=0,interlocks=0;
   const ug=stops.find(st=>st.name==='Юг');if(!ug)throw Error('Missing Yug');
   function train(z,dir,lane){return {id:8894,serviceNo:8894,done:false,z,dir, testLane:lane,loco:'ВЛ23',count:1}}
   for(const orient of [1,-1]){
    S.job={dir:orient,cargo:passengerCargoId033,count:8}; S.loco='ВЛ10';
    for(const dir of [1,-1]){
     S.reverse=dir;
     const rows=orderedSignals156(dir);
     for(let i=0;i<rows.length-2;i++){
      traffic4.bots=[];traffic4.interlocks={};
      const s={...rows[i],route:'player',lateral:0},n={...rows[i+1],route:'player',lateral:0},n2=rows[i+2];
      if(!(dir*(n.z-s.z)>0)||sectionEnd156(s)!==n.z)fail('wrong boundary',s);
      if(nextSignal4(s.z-dir*.5,dir).z!==s.z)fail('wrong next mast',s);
      if(signalReading156(s,true).aspect!=='green')fail('clear section not green',s);
      if(Math.abs(n2.z-n.z)<4||Math.abs(n.z-s.z)<4)continue;
      traffic4.bots=[train(n.z+dir*Math.min(6,Math.abs(n2.z-n.z)/2),-dir,0)];
      if(signalReading156(s,true).aspect!=='yellow'||signalReading156(n,true).aspect!=='red')fail('ahead clear then occupied',s);
      traffic4.bots=[train(n.z-dir*Math.min(6,Math.abs(n.z-s.z)/2),dir,0)];
      if(signalReading156(s,true).aspect!=='red')fail('immediate occupied',s);
      traffic4.bots=[train(n.z-dir*Math.min(6,Math.abs(n.z-s.z)/2),dir,6)];
      if(signalReading156(s,true).aspect!=='green')fail('adjacent line is clear',s);
      signals++;if(s.kind!=='block'||n.kind!=='block')transitions++;
     }
     for(const st of stops.filter(st=>!st.op)){
      for(const kind of ['entry','exit']){
       const s=stationSignalDescriptor031(st,dir,kind,'player'),n=mastAhead156(s.z,dir,'player',true);
       const key=throatKey4(st.id,s.side),tc=throatCenter4(st,s.side);
       traffic4.bots=[train(tc+2*dir,dir,6)];traffic4.interlocks={[key]:{owner:8894}};
       if(signalReading156(s,true).aspect!=='green')fail('non-conflicting throat',s);
       traffic4.bots[0].testLane=0;
       const blocked=signalReading156(s,true);if(blocked.aspect!=='red'||blocked.reasonKind!=='points')fail('actual points occupied',s);
       traffic4.bots[0].done=true;if(signalReading156(s,true).aspect!=='green')fail('stale owner',s);
       traffic4.bots=[];traffic4.interlocks={};
       if(n.kind!=='block'){
        const nk=throatKey4(n.stationId,n.side), ntc=throatCenter4(stops[n.stationId],n.side);
        if(nk!==key){
         traffic4.bots=[train(ntc+2*dir,dir,0)];traffic4.interlocks={[nk]:{owner:8894}};
         if(signalReading156(s,true).aspect!=='yellow'||signalReading156(n,true).aspect!=='red')fail('next points occupied',s);
        }
       }
       interlocks++;
      }
     }
    }
   }
   laneAt4=oldLane;playerRouteLane11=oldPlayer;freightReceptionSignal035=oldFreight;
   return {signals,transitions,interlocks,yug:ug.id};
  });
  assert(r.signals>1000&&r.interlocks>100,JSON.stringify(r));assert.deepEqual(errors,[]);console.log('PASS route-wide red/yellow/green, actual mast boundaries and points',r);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

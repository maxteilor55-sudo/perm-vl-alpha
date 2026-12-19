const {chromium}=require('playwright');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const pageErrors=[];page.on('pageerror',e=>pageErrors.push(e.message));
 try{
 await page.goto('file://'+path.resolve(process.argv[2]||'/tmp/perm-vl-contact-test.html'),{waitUntil:'domcontentloaded'});
 const result=await page.evaluate(()=>{
  const check=(v,m)=>{if(!v)throw Error(m)};
  const run=(from,to,pos)=>{
   closeModal();check(restore({...S,job:{from,to,cargo:2,count:32,pay:3500},station:from,pos,speed:0,throttle:0,brake:0,air:0,mode:'running',audio:false,paused:false}),'restore fixture');
   closeModal();S.paused=false;playerRoute11={stationId:-1,lane:null,trackNo:0,reason:'',assigned:false};resetTraffic4();
  };
  let spawnCount=0,closest=Infinity;
  for(const [from,to,pos] of [[0,68,.08],[0,68,31.7],[0,68,201],[68,0,380.25],[68,0,230],[68,0,2.1]]){
   run(from,to,pos);
   const track=(bots)=>{for(const bot of bots){spawnCount++;closest=Math.min(closest,trafficDistance037(bot));check(trafficPortalAllowed037(bot),'spawned in visible/invalid geography')}}
   track(traffic4.bots);
   const known=new Set(traffic4.bots.map(b=>b.id));
   for(let i=0;i<80;i++){S.visualTime+=.25;updateTraffic(.25);const newborn=traffic4.bots.filter(b=>!known.has(b.id));track(newborn);for(const b of newborn)known.add(b.id)}
   check(!collisionBot14(),'portal train immediately collided');
  }
  check(spawnCount>6,'traffic depleted by safe-spawn rule');
  run(0,68,stops[5].km);const st=stops[5],z=playerFront4();
  const bot=(id,front,lane,dir=1,count=4)=>({id,z:front,dir,count,loco:'ВЛ10',speed:0,wait:60,cargo:0,from:st.id,to:68,
   departStation:st.id,arriveStation:68,departLane:lane,arriveLane:baseLaneForDir4(dir),routeMode:'siding',routeState:'parked'});
  const road=stationPlayerLanes12(st).find(x=>x<PLAYER_LANE4-.2);
  traffic4.bots=[bot(100,z+6,road)];
  check(!collisionBot14(),'alongside siding false positive');
  traffic4.bots=[bot(101,z+6,PLAYER_LANE4)];
  check(collisionBot14()?.id===101,'real same-road body collision missing');
  traffic4.bots=[bot(102,z+11,OPPOSITE_LANE4,-1)];
  check(!collisionBot14(),'opposite parallel track collision');
  traffic4.bots=[bot(103,z+108,PLAYER_LANE4)];
  check(!collisionBot14(),'clear longitudinal gap collision');
  S.reverse=-1;check(!collisionBot14(),'reverse falsely collided with empty volume ahead');
  traffic4.bots=[bot(104,z-25,PLAYER_LANE4)];
  check(collisionBot14()?.id===104,'reversing actual rear collision missing');
  const box={x:0,z:0,y:0,length:7,width:1.55,height:4.5,ux:0,uz:1};
  check(!bodyContacts037(box,{...box,y:7}),'grade separation collision');
  check(!bodyContacts037(box,{...box,z:15}),'longitudinal false positive');
  check(bodyContacts037(box,{...box,x:1}), 'real geometry contact');
  return {spawnCount,closest:Math.round(closest),nominalRadius:AI_VIEW4};
 });
 if(pageErrors.length)throw Error(pageErrors.join('; '));
 console.log(result);
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

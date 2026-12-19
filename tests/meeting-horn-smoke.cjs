const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8508/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 await p.waitForFunction(()=>ac?.state==='running'&&recordedBuffers4.vlHorn);
 const v=await p.evaluate(()=>{
  S.mode='running';S.audio=true;S.ambientSound=true;S.speed=26;S.auto=true;S.pos=27;
  const results=[];
  for(const direction of [1,-1]){
   S.reverse=direction;
   const player=playerFront4(),range=playerRange4(),lead=direction===1?player:range[0],tail=direction===1?range[0]:range[1];
   const q=makeBotAudio101(S.job),oldLane=laneAt4;
   const b={id:551,speed:14,dir:-direction,loco:'ВЛ11',z:lead+150*direction};
   const snap=(z)=>({playerDirection:direction,z,meetDelta:(z-lead)*direction,tailDelta:(z-tail)*direction});
   laneAt4=(_,z)=>playerRouteLane11(z);
   botMeetAudio101(q,b,player,10,snap(b.z+2*direction));const same=!q.meeting.has(b);
   laneAt4=(_,z)=>playerRouteLane11(z)+5;
   botMeetAudio101(q,b,player,12,snap(b.z+2*direction));
   const approach=q.meeting.get(b)?.approach&&!!recordedShots4.meetHorn101;
   stopRecordedShot4('meetHorn101'); // simulated gap before the physically separate tail event
   b.z=tail-2*direction;botMeetAudio101(q,b,player,15,snap(tail+2*direction));
   const tailHeard=q.meeting.get(b)?.tail;
   botMeetAudio101(q,b,player,25,snap(tail+2*direction));
   const replies=q.replies.length;laneAt4=oldLane;stopRecordedShot4('meetHorn101');
   results.push({same,approach,tailHeard,replies});
  }
  return results;
 });
 assert.deepEqual(v,Array.from({length:2},()=>({same:true,approach:true,tailHeard:true,replies:2})));
 assert.deepEqual(errors,[]);console.log('PASS actual sampled meeting horns: adjacent path only, physical leading and rear ends both directions, one queued answer per event');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

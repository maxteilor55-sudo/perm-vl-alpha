const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const portable=(await import(process.env.PERM_CHROMIUM_MODULE||'@sparticuz/chromium')).default;
 const browser=await chromium.launch({executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const errors=[],requests=[];p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>requests.push(r.url()));
 await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.route('**/radio-route-dmitri-2.mp3',r=>r.fulfill({status:404}));
 await p.route('**/radio-route-2.mp3',r=>r.fulfill({path:'assets/audio/stations/radio-route-dmitri-1.mp3',contentType:'audio/mpeg'}));
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8493/');
 await p.locator('#menuNew').tap();await p.locator('#beginNewGame4').tap();await p.locator('#acceptBtn').tap();
 const result=await p.evaluate(async()=>{
  S.mode='running';S.ambientSound=false;S.music=false;S.paused=false;
  speech034.job=S.job;
  const full=stops.filter(s=>!s.op),mapping=Object.fromEntries(full.map(s=>[s.id,stationVoiceById104.get(s.id)]));
  for(const s of full){
   for(const e of ['red','hold','route']){
    const a=radioCast104(e,{stationId:s.id},0),b=radioCast104(e,{stationId:s.id},1);
    if(!a.file.includes(mapping[s.id])||!b.file.includes(mapping[s.id])||a.file===b.file||a.stationId!==s.id)throw Error('Station mapping drift');
   }
   if(!radioCast104('arrived',{stationId:s.id},5).file.includes('denis'))throw Error('Machinist changed');
  }
  const clips=[...new Set(Object.values(mapping))].flatMap(v=>['red','hold','route'].flatMap(e=>[1,2].map(n=>'radio-'+e+'-'+v+'-'+n))).filter(f=>f!=='radio-route-dmitri-2');
  const decoded=await Promise.all(clips.map(loadStationPA032));
  if(decoded.some(b=>!b||b.duration<.4||b.duration>8))throw Error('Bad asset');
  const played=await new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(Error('new and fallback missing')),5000);
    if(!queueSpeech034('radio034','radio-route-dmitri-2',()=>true,()=>.46,()=>{clearTimeout(timer);const box=$('railRadio034');resolve({text:box.textContent,role:box.dataset.radioRole});stopRecordedShot4('radio034')},'radio-route-2',5))reject(Error('queue busy'));
  });
  return {mapping,played,decoded:decoded.length};
 });
 assert.equal(result.played.role,'dispatcher');assert.match(result.played.text,/Ферма/);assert.equal(result.decoded,23);
 assert.equal(Object.keys(result.mapping).length,28);assert.equal(new Set(Object.values(result.mapping)).size,4);
 assert.ok(requests.some(r=>r.endsWith('radio-route-2.mp3')));
 assert.deepEqual(errors,[]);console.log(JSON.stringify(result,null,2));
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

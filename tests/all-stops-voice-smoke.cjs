const {chromium}=require('playwright');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']});
 const p=await b.newPage();
 try{
  await p.goto(process.argv[2]||process.env.PERM_URL||'http://127.0.0.1:8451/',{waitUntil:'domcontentloaded'});
  const stats=await p.evaluate(async()=>{
   startAudio();
   const records=[];
   for(const kind of ['arrival','departure']){
    const e={kind,local:true,serviceNo:'6112',stationId:1,serviceOrigin:0,serviceDestination:24};
    const buffer=await composePaxVoice041(e,0);
    if(!buffer||buffer.duration<2.1||buffer.duration>10)throw Error('No valid local '+kind+' announcement');
    records.push({kind,tokens:paxVoiceTokens041(e,0),seconds:buffer.duration});
   }
   return records;
  });
  console.log(stats);
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exit(1)});

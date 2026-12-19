const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'/tmp/perm-vl-radio-test.html','utf8');
const code=html.slice(html.indexOf('const stationPACatalog032='),html.indexOf('let environmentGain4='));
assert.ok(code.includes('radio-'));
let plays=[],stops=Array.from({length:69},(_,id)=>({id,km:id*11,op:false}));
let shot={},sig={aspect:'red',kind:'block',distance:180,z:457};
const S={job:{from:0,to:10},mode:'running',audio:true,ambientSound:true,pos:0,speed:30,elapsed:0};
const state={ac:{currentTime:0,decodeAudioData:(b,cb)=>cb({duration:2,file:b.file})},S,stops,STOP_ZONE:.12,
 recordedShots4:shot,traffic4:{bots:[]},dispatcher12:{stationId:2},passengerJob033:b=>b.passenger,
 playRecorded4:(kind,gain,rate,buf)=>{plays.push([kind,buf.file,gain]);return true},
 stopRecordedShot4:()=>{},isFrozen:()=>false,clamp:(n,a,b)=>Math.max(a,Math.min(n,b)),nextSignal4:()=>sig,
 distance:()=>Math.abs(stops[S.job.to].km-S.pos),tone:()=>{},
 fetch:async file=>{state.lastFile=file.split('/').at(-1);return{ok:true,arrayBuffer:async()=>Object.assign(new ArrayBuffer(16),{file:file.split('/').at(-1)})}}};
vm.createContext(state);vm.runInContext(code,state);
const wait=()=>new Promise(r=>setImmediate(r));
const call=(t,active=true)=>{state.ac.currentTime=t;vm.runInContext('stationPAUpdate032('+active+')',state)};
(async()=>{
 call(0);assert.equal(plays.length,0);
 call(4);await wait();assert.match(plays.at(-1)[1],/^perm-ii/);
 call(8);await wait();assert.match(plays.at(-1)[1],/^radio-red/);
 call(9);await wait();assert.equal(plays.length,2);
 S.pos=22;sig={aspect:'green',kind:'entry',distance:230,z:600,stationId:2};
 call(41);await wait();assert.match(plays.at(-1)[1],/^radio-route/);
 sig={aspect:'red',kind:'block',distance:50,z:700};
 call(74);sig.aspect='green';await wait();assert.equal(plays.length,3,'changed aspect dropped');
 state.traffic4.bots=[{id:73,passenger:true,routeState:'passenger_stop',from:2,to:3}];
 call(75);await wait();assert.match(plays.at(-1)[1],/^baharevka/);
 call(85);await wait();assert.equal(plays.length,4,'no spam during dwell');
 call(156);await wait();assert.match(plays.at(-1)[1],/^pa-commuter/);
 state.traffic4.bots=[];call(225);await wait();assert.match(plays.at(-1)[1],/^pa-platform/);
 S.audio=false;S.ambientSound=false;call(260);await wait();assert.equal(plays.length,6,'settings silent');
 S.audio=true;S.ambientSound=false;S.pos=.2;S.elapsed=10;S.speed=26;sig={aspect:'green',kind:'block',distance:500,z:800};
 call(261);await wait();assert.match(plays.at(-1)[1],/^radio-departed/);
 S.pos=110;S.speed=2;call(300);await wait();assert.equal(plays.length,7,'rolling cannot report arrival');
 S.speed=0;call(302);await wait();assert.match(plays.at(-1)[1],/^radio-arrived/);
 call(342,false);await wait();assert.equal(plays.length,8,'paused silent');
 S.job.reception035={requested:true,lane:null};S.pos=109;S.speed=16;sig={aspect:'red',kind:'entry',stationId:10,distance:225,z:982};
 call(350);await wait();assert.match(plays.at(-1)[1],/^radio-hold-/);
 call(355);await wait();assert.equal(plays.length,9,'no repeated hold chatter');
 S.job.reception035.lane=-10;state.dispatcher12.stationId=10;sig.aspect='green';
 call(390);await wait();assert.match(plays.at(-1)[1],/^radio-route-/);
 for(const event of ['red','route','arrived','departed','hold'])for(let i=event==='hold'?1:3;i<=(event==='hold'?3:5);i++){
  assert.ok(fs.statSync('assets/audio/stations/radio-'+event+'-'+i+'.mp3').size>10000);
 }
 console.log('PASS: PA names, recurring variation, actual commuter platform, gate/stale suppression, and toggles');
})().catch(err=>{console.error(err);process.exit(1)});

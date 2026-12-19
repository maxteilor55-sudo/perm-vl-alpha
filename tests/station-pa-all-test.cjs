const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
const x=src.indexOf('const stationPACatalog032='),y=src.indexOf('// Supplement recordings',x);
const cat=JSON.parse(src.match(/const stationPACatalog032=(.*);/)[1]);
const stops=vm.runInNewContext(src.slice(src.indexOf('const rawStops='),src.indexOf('const $=id'))+';stops');
assert.equal(cat.length,28);assert.equal(cat.map(x=>x[0]).join(),stops.filter(s=>!s.op).map(s=>s.id).join());
const c={stops,assert,console};vm.createContext(c);
vm.runInContext(`
const S={mode:'depot',pos:stops[5].km,speed:0,ambientSound:true,audio:true,job:null},ac={currentTime:0};
const shots=[],recordedShots4={},traffic4={bots:[]},dispatcher12={stationId:-1},STOP_ZONE=.15;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
let frozen=false, sig={aspect:'red',distance:100,z:17}, requested=[], release=null;const isFrozen=()=>frozen;
const distance=()=>3,nextSignal4=()=>sig;
const fetch=url=>{requested.push(url);return Promise.resolve({ok:true,arrayBuffer:()=>Promise.resolve(url)})};
ac.decodeAudioData=(url,resolve)=>{if(release!==false){resolve({url,duration:4});return}release=()=>resolve({url,duration:4})};
const stopRecordedShot4=kind=>delete recordedShots4[kind],passengerJob033=()=>false;
const playRecorded4=(kind,volume,rate,buffer)=>{shots.push({kind,volume,url:buffer.url});recordedShots4[kind]={gain:{gain:{setTargetAtTime(){}}}};return true};
${src.slice(x,y)}
const wait=async()=>{for(let i=0;i<12;i++)await Promise.resolve()};
async function run(){
 stationPAUpdate032(false);assert.equal(requested.length,0);
 release=false;stationPAUpdate032(true);await wait();
 assert.equal(requested.length,1);assert.match(requested[0],/pa-station-05.mp3/);
 frozen=true;stationPAUpdate032(false);release();await wait();assert.equal(shots.length,0);
 frozen=false;ac.currentTime=4;stationPAUpdate032(true);await wait();assert.equal(shots.length,1);
 assert.ok(shots[0].volume>.4);
 stopRecordedShot4('stationPA');ac.currentTime=5;stationPAUpdate032(true);await wait();assert.equal(shots.length,1);
 ac.currentTime=200;S.pos=stops[5].km+1;stationPAUpdate032(true);await wait();assert.equal(shots.length,1);
 S.job={from:5};S.mode='running';S.pos=stops[5].km;stationPAUpdate032(true);
 ac.currentTime=208;stationPAUpdate032(true);await wait();assert.equal(shots.length,2);assert.equal(shots[1].kind,'radio034');
 stopRecordedShot4('radio034');ac.currentTime=209;stationPAUpdate032(true);await wait();
 assert.equal(shots.length,3);assert.match(shots[2].url,/pa-station-05.mp3/);
 console.log('PASS 28 named stations; Ferma no-job audio, async cancel/retry, no overlap/spam, and live red-radio priority');
}
run()
`,c).catch(e=>{console.error(e);process.exit(1)});

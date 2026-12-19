const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const q=JSON.parse(fs.readFileSync(require('node:path').join(__dirname,'night-mulyanka-merge-fixture.json')));
const answer=vm.runInNewContext(script+'\nconst q='+JSON.stringify(q)+';\n'+`
S=q.S;traffic4={...traffic4,...q.traffic};playerRoute11=q.route;
const b=traffic4.bots.find(b=>b.serviceNo==='4237'),start=b.z,pos=S.pos,y=1;
function hasContact(advance){
 b.z=start+advance;
 return trainPose037(playerFront4(),1,S.loco,S.job.count).some(p=>trainPose037(b.z,b.dir,b.loco,b.count,b,false).some(o=>bodyContacts037(p,o)));
}
const exactSafe=!hasContact(0),reproducedContact=hasContact(.025),stillContact=hasContact(4),clearBeyond= !hasContact(12);
S.pos=pos+1/WORLD_PER_KM;
const clearWithRoom=[0,.025,.5,1,2,4,8,10,12,16].every(step=>!hasContact(step));
b.z=start;
S.pos=pos+20/WORLD_PER_KM;
const front=playerFront4(),look=14,early=leadingObstruction204(front,y,look);
const patched=typeof forcingMergeTailClearance304==='function';
const reject=[];
if(patched){
 const r=botRange4(b);
 const variants=[
  {...b,forcedClear14:false},
  {...b,departStation:5},
  {...b,routeMode:'main'},
  {...b,dir:-b.dir},
  {...b,departLane:PLAYER_LANE4}
 ];
 for(let i=0;i<variants.length;i++)reject.push(!Number.isFinite(forcingMergeTailClearance304(variants[i],r,front,y,look)));
}
const prior=[S.throttle=3,S.brake=21];S.auto=false;trafficProtection(.1);
const manual=[S.throttle,S.brake];
const atCaptured=nextSignal4(pos*WORLD_PER_KM*S.job.dir,1);
({patched,exactSafe,reproducedContact,stillContact,clearBeyond,clearWithRoom,early:early&&{service:early.bot.serviceNo,distance:early.distance},reject,manual,prior,actualObstruction:atCaptured.aspect})
`,c);
console.log(JSON.stringify(answer));
assert(answer.exactSafe&&answer.reproducedContact&&answer.clearWithRoom&&answer.stillContact&&answer.clearBeyond);
assert.equal(answer.actualObstruction,'red');assert.deepEqual([...answer.manual],[...answer.prior]); 
if(answer.patched){
 assert.equal(answer.early?.service,'4237');assert.ok(answer.early.distance<4);
 assert.ok(answer.reject.every(Boolean));
}else assert.notEqual(answer.early?.service,'4237');

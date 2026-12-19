const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const answer=vm.runInNewContext(script+`
const totals={stationStarts:0,changePointStarts:0,endpointPairs:0,east:0,west:0,quoteAttempts:0,freight:0,express:0,commuter:0,longAccepted:0,longRestricted:0,localSchedules:0,locos:Object.keys(specs),cargo:cargoTypes.map(x=>x.type),counts:[4,6,8,16,32]};
const terminals=stops.filter(s=>!s.op);
function check(ok,msg,meta){if(!ok)throw Error(msg+' '+JSON.stringify(meta))}
for(const st of stops){
 if(st.op)totals.changePointStarts++;else totals.stationStarts++;
 S={...freshGameState4(),station:st.id,pos:st.km,time:st.id%2?1380:780,season:st.id%4};
 for(const to of terminals){
  if(to.id===st.id)continue;
  const dir=Math.sign(to.id-st.id), supported=[0,24,45,57,65,68].includes(st.id)&&[0,24,45,57,65,68].includes(to.id);
  totals.endpointPairs++;totals[dir>0?'east':'west']++;
  const ids=[];for(let i=st.id+dir;(to.id-i)*dir>=0;i+=dir)ids.push(i);
  $('destSelect').value=String(to.id);
  for(const loco of totals.locos){
   S.loco=loco;
   for(const count of totals.counts){
    $('countSelect').value=String(count);
    for(let i=0;i<=cargoTypes.length;i++){
     if(i===cargoTypes.length-1&&i!==passengerCargoId033)throw Error('passenger cargo order changed');
     const local=i===cargoTypes.length;
     $('cargoSelect').value=local?'local044':String(i);
     const job=contractQuote(),m=[st.id,to.id,loco,count,i],actualDir=Math.sign(stops[job.to].km-st.km);
     const expect=i<passengerCargoId033?count:(count===32||count===16&&(local||!supported)?8:count);
     check(job.count===expect,'invalid wagon count',m);
     check(job.to===to.id&&actualDir===dir&&job.km>0&&Number.isFinite(job.pay)&&job.pay>0,'broken quote',m);
     check(length4(job.count,loco)>0,'broken consist length',m);
     totals.quoteAttempts++;
     if(local){
      totals.commuter++;
      check(localPax044(job)&&ids.length===job.localStops+1,'wrong commuter stop count',m);
      if(loco===totals.locos[0]&&count===4){
       const plan=passengerPlan038({...job,from:st.id,dir});
       check(plan.length===ids.length&&plan.every((s,i)=>s.id===ids[i])&&plan.at(-1).terminal,'wrong commuter station order',m);
       totals.localSchedules++;
      }
     }else if(i===passengerCargoId033){
      totals.express++;
      check(!localPax044(job),'express marked commuter',m);
      if(count===16)totals[supported?'longAccepted':'longRestricted']++;
     }else{
      totals.freight++;
      check(job.cargo===i,'wrong cargo',m);
     }
    }
   }
  }
 }
}
totals
`,c);
console.log(JSON.stringify(answer));
assert.equal(answer.endpointPairs,1904);assert.equal(answer.quoteAttempts,913920);

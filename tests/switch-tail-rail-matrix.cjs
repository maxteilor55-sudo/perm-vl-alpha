const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(value,label,state){if(!value)throw Error(label+' '+JSON.stringify(state));}
 const st=stops.find(st=>st.name==='Ферма');let switchChecks=0,hudChecks=0,flight=[];
 for(const orient of [1,-1]){
  const center=st.km*WORLD_PER_KM*orient,setFront=z=>S.pos=z/WORLD_PER_KM*orient;
  S={...freshGameState4(),station:st.id,pos:st.km,loco:'ВЛ10',mode:'running',audio:false,time:1259,
   speed:0,reverse:1,auto:false,throttle:0,job:{from:orient>0?0:68,to:orient>0?68:0,dir:orient,count:8,cargo:passengerCargoId033}};
  traffic4.bots=[];traffic4.interlocks={};
  playerRoute11={stationId:st.id,lane:PLAYER_LANE4,trackNo:2,assigned:true,reason:'главный путь'};
  const fallback='путь занят поездом №6733 — ожидайте красный';
  const exit=stationExitSignalZ4(st,1);
  setFront(exit-205);refreshInterlocks4();
  const next=nextSignal4(),s=dispatcherExitText069(st,fallback);
  need(next.kind==='exit'&&next.stationId===st.id&&next.aspect==='green'&&Math.abs(next.distance-205)<1e-5,'screenshot next signal',next);
  need(s==='выходной открыт, маршрут свободен','stale green status',s);hudChecks++;
  const b={id:2,serviceNo:6733,from:2,to:st.id,count:8,loco:'ВЛ10',dir:1,z:exit+25,speed:0,wait:60,cargo:2,done:false,committedPath036:true};
  configureBotRoute4(b);b.arriveLane=PLAYER_LANE4;traffic4.bots=[b];refreshInterlocks4();
  const blocked=nextSignal4(),redText=dispatcherExitText069(st,fallback);
  need(blocked.aspect==='red'&&redText.startsWith('выходной закрыт:'),'red authority and text',{blocked,redText});hudChecks++;
  traffic4.bots=[];
  setFront(center-(stationYardLength4(st.id)+80));refreshInterlocks4();
  need(dispatcherExitText069(st,fallback)===fallback,'outside yard still show approach plan',nextSignal4());hudChecks++;
  const tc=throatCenter4(st,1),pLen=length4(S.job.count,S.loco);
  const playerSignal=stationSignalDescriptor031(st,1,'exit','non-own-observer');
  const playerHeld=()=>{
   refreshInterlocks4();
   const r=stopReading156(playerSignal,false);
   need(routeInterlockOwner4(st.id,1)==='player'&&r?.reasonKind==='points','player blocks until tail leaves',{r,range:playerRange4()});
   need(setPlayerRoute14(st,PLAYER_LANE4-5,'regression')===false,'committed driver route must not switch under train',playerRoute11);
   switchChecks++;
  };
  setFront(tc+75);playerHeld();
  setFront(tc+62+pLen-.25);playerHeld();
  setFront(tc+62+pLen+.25);refreshInterlocks4();
  need(routeInterlockOwner4(st.id,1)==null&&stopReading156(playerSignal,false)?.reasonKind!=='points','player released only after rear',playerRange4());switchChecks++;
  setFront(center-680);
  for(const d of [1,-1]){
   const c=throatCenter4(st,d),sig=stationSignalDescriptor031(st,d,'exit',d>0?'player':'opposing');
   traffic4.bots=[b];b.dir=d;configureBotRoute4(b);const length=length4(b.count,b.loco);
   for(const front of [c+d*75,c+d*(62+length-.25)]){
    b.z=front;refreshInterlocks4();
    const r=stopReading156(sig,true);
    need(routeInterlockOwner4(st.id,d)===b.id&&r?.reasonKind==='points','NPC must protect physical tail',{r,dir:d,range:botRange4(b)});switchChecks++;
   }
   b.z=c+d*(62+length+.25);refreshInterlocks4();
   need(routeInterlockOwner4(st.id,d)==null&&stopReading156(sig,true)?.reasonKind!=='points','NPC released only after rear',botRange4(b));switchChecks++;
  }
 }
 ({switchChecks,hudChecks})
`,c);
console.log(JSON.stringify(result));
assert.equal(result.switchChecks,18);
assert.equal(result.hudChecks,6);

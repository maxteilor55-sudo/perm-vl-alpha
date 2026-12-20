const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg);}
 let stations=0,painted=0,empty=0; const profiles=[];
 for(const dir of [1,-1])for(const st of stops.filter(stationHasLiveBoard326)){
  const center=st.km*WORLD_PER_KM*dir,lane=stationOffsetsFor4(st.id)[0],origin=st.id===0?2:0,dest=st.id===68?65:68;
  S={...freshGameState4(),job:{from:dir>0?0:68,to:dir>0?68:0,dir,count:8},mode:'running',pos:st.km,quality:'low',visualTime:20,time:1439.8};
  const boards=stationSignPlaces321(st,dir).filter(q=>q.led);
  const from=stops[origin].name,to=stops[dest].name;
  traffic4.bots=[
   ...Array.from({length:5},(_,i)=>({id:900+i,serviceNo:7300+i,serviceKey040:'express',serviceOrigin:origin,serviceDestination:dest,
    cargo:passengerCargoId033,dir:1,z:center-220-i*50,speed:14,serviceStart040:0,arriveStation:st.id,arriveLane:lane,to:st.id,servicePlan040:[{id:st.id,arrive:160}],serviceIndex040:0})),
   ...Array.from({length:4},(_,i)=>({id:910+i,serviceNo:7200+i,cargo:passengerCargoId033,dir:1,z:center+48+i,
    speed:0,serviceOrigin:st.id,serviceStop040:st.id,departLane:lane,serviceDestination:dest,readyVisual040:38+i*5,
    routeState:i===0?'awaiting_slot':'passenger_stop',servicePlan040:[{id:st.id,arrive:0}],serviceIndex040:0})),
   {id:947,serviceNo:6000,serviceOrigin:origin,serviceDestination:dest,cargo:0,dir:1,z:center-120,speed:12,
    arriveStation:st.id,arriveLane:lane,to:st.id,servicePlan040:[{id:st.id,arrive:160}],serviceIndex040:0}
  ];
  const model=stationLiveBoard327(st),ink=[];
  const ctx={fillText:(text,x,y,width)=>ink.push([String(text),x,y,width]),fillRect(){}};
  paintStationLiveBoard327(ctx,model);
  const numbers=ink.filter(a=>a[0].startsWith('№')).map(a=>a[0]);
  need(JSON.stringify(numbers)===JSON.stringify(['№7300','№7301','№7302','№7200','№7201','№7202']),'Wrong board rows '+st.name);
  need(model.arrivals.every(r=>r.route===from+' → '+to&&r.track===1&&r.time.startsWith('≈00:')),'Computed clock / route '+st.name);
  need(model.departures[0].time==='—'&&model.departures[0].warn&&model.departures[1].time.startsWith('≈00:'),'Do not forecast a red wait '+st.name);
  need(ink.every(([t,x,y,w])=>x>=0&&y>=0&&x+w<=512&&y<=256),'Text outside texture');
  need(boards.length===(st.id===0?2:1),'Placement changed '+st.name);
  traffic4.bots=[];const blank=stationLiveBoard327(st);need(!blank.arrivals.length&&!blank.departures.length,'Phantom services');
  const copy=[];paintStationLiveBoard327({fillText:t=>copy.push(t),fillRect(){}},blank);
  need(copy.some(t=>t==='Нет поездов на подходе')&&copy.some(t=>t==='Нет поездов к отправлению'),'Empty state');
  stations++;painted+=numbers.length;empty++;
 }
 ({stations,painted,empty})
`,c);
console.log(JSON.stringify(result));

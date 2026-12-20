const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg);}
 const list=stops.filter(stationHasLiveBoard326),expected=[0,14,24,41,45,51,55,57,65,68];
 need(JSON.stringify(list.map(st=>st.id))===JSON.stringify(expected),'Unexpected major station list');
 let physical=0,live=0,side=0,pairs=0;
 for(const dir of [1,-1])for(const st of stops){
  const center=st.km*WORLD_PER_KM*dir;
  S={...freshGameState4(),job:{from:dir>0?0:68,to:dir>0?68:0,dir,count:8},mode:'running',pos:st.km,quality:'low',visualTime:20};
  const all=stationSignPlaces321(st,dir),boards=all.filter(q=>q.led);
  need(boards.length===(st.id===0?2:expected.includes(st.id)?1:0),'Incorrect board count '+st.name);
  if(!boards.length)continue;
  const boxes=terminalBoardStructures323(st,dir);
  for(const p of boards){
   need(terminalBoardSolid323(p,boxes,dir,st),'structural/rail overlap '+st.name);physical++;
   need(Math.abs(p.az*Math.cos(trackYaw(p.z))+p.ax*Math.sin(trackYaw(p.z))-.9999)<.001,'not aligned beside tracks');
   for(const direction of [1,-1]){
    const eye=[p.x+p.az*direction*13,p.y-.7,p.z-p.ax*direction*13];
    const face=p.ax*(eye[2]-p.z)-p.az*(eye[0]-p.x);
    need(Math.sign(face)===-direction,'mirrored face side');side++;
   }
  }
  const lane=stationOffsetsFor4(st.id)[0],origin=st.id===0?2:0,dest=st.id===68?65:68;
  traffic4.bots=[
   {id:921,serviceNo:7302,serviceKey040:'express',serviceOrigin:origin,cargo:passengerCargoId033,dir:1,z:center-220,speed:14,serviceStart040:0,arriveStation:st.id,arriveLane:lane,to:st.id,servicePlan040:[{id:st.id,arrive:160}],serviceIndex040:0},
   {id:922,serviceNo:7203,serviceOrigin:st.id,cargo:passengerCargoId033,dir:1,z:center+48,speed:0,serviceStop040:st.id,departLane:lane,serviceDestination:dest,readyVisual040:38,routeState:'passenger_stop',servicePlan040:[{id:st.id,arrive:0}],serviceIndex040:0}
  ];
  const ar=stationBoardRows321(st),de=terminalBoardDepartures323(st);
  need(ar.length===1&&ar[0].serviceNo==='7302'&&ar[0].track===1&&ar[0].approach,'Arrival missing '+st.name);
  need(de.length===1&&de[0].serviceNo==='7203'&&de[0].destination===stops[dest].name&&de[0].track===1,'Departure missing '+st.name);live++;
  traffic4.bots=[];need(!stationBoardRows321(st).length&&!terminalBoardDepartures323(st).length,'Phantom rows '+st.name);
  pairs++;
 }
 ({major:list.map(st=>st.name),physical,live,side,pairs})
`,c);
console.log(JSON.stringify(result));

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg);}
 const candidate=typeof cityDistrictLots322==='function',counts={},tiers={},all=new Set(),sizes={};
 let windows=0,minRail=Infinity,plainHalts=0,villageHalts=0;
 const legacyEast=new Set([36,37,43,47,49,51,52,53,55,56,57,61,63,65,68]);
 let live;
 const baseHut=drawSettlement320,baseUrban=drawEastTown206,baseTown=townBuilding4,basePerm=permCityBuilding071;
 drawSettlement320=function(...args){if(live)live.huts++;return baseHut(...args)};
 drawEastTown206=function(mesh,st,...args){if(live){
   const low=S.quality==='low',big=st.id===68,sorting=st.id===65,dense=big||sorting,
    blocks=dense?(low?5:7):(low?2:4),rows=big&&!low?3:dense?2:1;
   live.town+=2*blocks*rows
  }return baseUrban(mesh,st,...args)};
 townBuilding4=function(...args){if(live)live.town++;return baseTown(...args)};
 permCityBuilding071=function(...args){if(live)live.town++;return basePerm(...args)};
 if(candidate){
  const baseCity=drawCityDistrict322;
  drawCityDistrict322=function(...args){if(live)live.district++;return baseCity(...args)};
  for(const st of stops.filter(st=>st.op)){
   const n=stationHomeBudget322(st,'low'),tag=settlementScale322(st);
   if(tag==='bare'){need(n===0,'isolated halt got homes');plainHalts++}
   else{need(n<=1,'settlement halt got suburbs');villageHalts++}
  }
 }
 for(const dir of[1,-1])for(const quality of ['low','auto','high']){
   const back=quality==='low'?1050:quality==='high'?2200:1650,forward=quality==='low'?1450:quality==='high'?3200:2350;
   S={...freshGameState4(),job:{from:dir>0?0:68,to:dir>0?68:0,dir},quality,season:3,time:1380};
   const max=quality==='low'?100:quality==='high'?190:140,roads=crossings11.map(k=>k*WORLD_PER_KM*dir);
   if(candidate)for(let k=0;k*180<stops.at(-1).km*WORLD_PER_KM+750;k++){
    const c=k*180*dir,rows=cityDistrictLots322(c,dir,back,forward,roads);windows++;
    need(rows.length<=max,'window exceeded city plot budget');
    for(const r of rows){
     need(Number.isFinite(r.x+r.z)&&!nearCrossingRoad122(roads,r.x,r.z,Math.max(r.wide,r.span)+6),'housing at crossing');
     const yard=stops.find(st=>!st.op&&Math.abs(st.km*WORLD_PER_KM*dir-r.z)<stationYardLength4(st.id));
     minRail=Math.min(minRail,Math.min(...clearanceRails034(r.z,dir,yard).map(v=>Math.abs(v-r.x)))-r.wide);
     tiers[r.tier]=(tiers[r.tier]||0)+1;all.add(r.id+':'+r.z*dir+':'+r.side);
    }
   }
   for(const [name,km] of Object.entries({Perm:3.75,Sorting:371.9,Ekb:378.58,Kungur:103.5,Secluded:157.4,Rural:54.3})){
    if(quality!=='low'&&dir<0||quality!=='low'&&['Rural','Secluded'].includes(name))continue;
    const c=Math.floor(km*WORLD_PER_KM/180)*180*dir,key=name+':'+quality+':'+dir;
    live={district:0,huts:0,town:0};buildEnvironment3D(c,dir);
    sizes[key]={...live,totalBuildings:live.district+live.huts+live.town,vertex:environment3D.count/9};live=null;
   }
 }
 if(candidate)need(plainHalts>=25&&villageHalts>=4&&all.size>400&&minRail>36,'route/clearance insufficient');
 ({candidate,windows,distinct:all.size,minRail,plainHalts,villageHalts,tiers,sizes})
`,c);
console.log(JSON.stringify(result));

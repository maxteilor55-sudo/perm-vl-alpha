const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg);}
 const candidate=typeof routeMarkerPlan321==='function',counts={},type={},regions={},sites=candidate?lineLandmarks321():[],windowSizes={};
 let windows=0,markerCases=0,minRail=Infinity,clearThrough=0;
 const source=new Mesh3D(),oldBeam=new Mesh3D();oldBeam.beam([0,2,0],[1,2.1,0],.1,'#eee');
 for(const site of sites){
  type[site.type]=(type[site.type]||0)+1;const zone=routeZone4(site.km);regions[zone]=(regions[zone]||0)+1;
  for(const dir of[1,-1]){
   const z=site.z*dir,x=trackX(z)+site.side*site.d,crossings=crossings11.map(k=>k*WORLD_PER_KM*dir);
   const yard=stops.find(st=>!st.op&&Math.abs(z-st.km*WORLD_PER_KM*dir)<stationYardLength4(st.id));
   const distance=Math.min(...clearanceRails034(z,dir,yard).map(v=>Math.abs(v-x)))-23;
   need(distance>62&&!nearCrossingRoad122(crossings,x,z,29),'landmark too close to rail or road: '+JSON.stringify(site));
   minRail=Math.min(minRail,distance);clearThrough++;
  }
 }
 for(const dir of[1,-1])for(const quality of ['low','auto','high']){
   const back=quality==='low'?1050:quality==='high'?2200:1650,forward=quality==='low'?1450:quality==='high'?3200:2350;
   S={...freshGameState4(),job:{from:dir>0?0:68,to:dir>0?68:0,dir},quality,season:3,time:1380};
   const pair=dir+':'+quality,summary={windows:0,vertex:0,max:0};
   for(let km=0;km<=stops.at(-1).km;km+=2.2){
    const c=Math.floor(km*WORLD_PER_KM/180)*180*dir;
    source.clear();drawRouteMarkers034(source,c,dir);let oldFurniture=0;
    if(candidate){
     const rows=lineLandmarkWindow321(c,dir,back,forward);
     need(rows.length<=(quality==='low'?5:quality==='high'?10:8),'landmark budget exceeded');
     for(const site of rows)drawLineLandmark321(source,site,dir);
     for(const m of routeMarkerPlan321(c,dir)){
      if(m.type==='chainage')need(m.label===Math.round(m.km+1433.4)+' КМ','invalid real chainage');
      if(m.type==='distance')need(m.label===(Math.round((m.km+1433.4)*10)%10)*100+' М','bad distance');
      if(m.type==='station'){
       const left=Math.abs(m.km-stops[m.station].km);
       need(m.label===(left<.75?'500 М':'1 КМ')&&(Math.abs(left-.5)<1e-6||Math.abs(left-1)<1e-6),'invalid station approach');
      }
      need(!crossings11.some(x=>Math.abs(x*WORLD_PER_KM*dir-m.z)<18),'marker close to crossing');markerCases++;
     }
    }else{
     for(let i=Math.floor((c-back)/145);i<Math.ceil((c+forward)/145);i++)oldFurniture+=5*36+(i%2===0?3*(36+oldBeam.count/9):0);
    }
    const n=source.count/9+oldFurniture;summary.vertex+=n;summary.max=Math.max(summary.max,n);summary.windows++;windows++;
   }
   windowSizes[pair]=summary;
 }
 if(candidate)need(Object.keys(type).length===9&&Object.keys(regions).length===6&&sites.length>55,'not enough route coverage');
 ({candidate,windows,markerCases,landmarks:sites.length,minRail,clearThrough,type,regions,windowSizes})
`,c);
console.log(JSON.stringify(result));

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const result=vm.runInNewContext(script+`
 function need(test,msg){if(!test)throw Error(msg);}
 const candidate=typeof settlementLots320==='function',countWindows={},counts={},tags={},rendered=new Set();
 const locations=[1.35,22.9,84.6,104.1,151,204.6,238.4,303.7,366.1,377.7];
 let lotsTotal=0,checks=0,worstRoad=Infinity,minRail=Infinity,bench=[];
 for(const orient of[1,-1]){
  const roads=crossings11.map(k=>k*WORLD_PER_KM*orient);
  for(const quality of ['low','auto','high']){
   const back=quality==='low'?1050:quality==='high'?2200:1650,
    forward=quality==='low'?1450:quality==='high'?3200:2350;
   S={...freshGameState4(),job:{from:orient>0?0:68,to:orient>0?68:0,dir:orient},quality,season:3,time:1380};
   if(candidate)for(let k=0;k*180<stops.at(-1).km*WORLD_PER_KM+750;k++){
    const lots=settlementLots320(k*180*orient,orient,back,forward,roads);
    checks++;
    need(lots.length<=(quality==='low'?23:quality==='auto'?38:55),'window exceeded its model budget');
    const seen=new Set();
    for(const lot of lots){
     need(Number.isFinite(lot.x+lot.z)&&lot.d>=96,'building near the right-of-way');
     need(!nearCrossingRoad122(roads,lot.x,lot.z,lot.span+12),'building on crossing');
     const railClear=Math.min(...clearanceRails034(lot.z,orient).map(v=>Math.abs(v-lot.x)))-lot.span;
     minRail=Math.min(minRail,railClear);
     need(!seen.has(lot.key+':'+lot.z),'duplicate lot');
     seen.add(lot.key+':'+lot.z);rendered.add(lot.key+':'+lot.km);counts[lot.type]=(counts[lot.type]||0)+1;tags[lot.town]=(tags[lot.town]||0)+1;lotsTotal++;
    }
   }
   for(const [i,km] of locations.entries()){
    if(quality==='auto'&&i%2||quality==='high'&&i%2===0)continue;
    const k=orient+':'+quality+':'+i,front=Math.round(km*WORLD_PER_KM/180)*180*orient;
    const t=performance.now();buildEnvironment3D(front,orient);bench.push(performance.now()-t);
    countWindows[k]=environment3D.count/9;
   }
  }
 }
 if(candidate)need(Object.keys(counts).length===4&&Object.keys(tags).length>=6&&minRail>36&&rendered.size>180,'missing route coverage / diversity');
 ({candidate,checks,lotsTotal,distinct:rendered.size,minRail,countWindows,counts,tags,buildMs:Math.round(bench.reduce((a,b)=>a+b,0)/bench.length)})
`,c);
console.log(JSON.stringify(result));

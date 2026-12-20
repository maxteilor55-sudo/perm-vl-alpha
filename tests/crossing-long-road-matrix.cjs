const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const script=fs.readFileSync(process.argv[2]||'index.html','utf8').split('<script>').at(-1).split('</script>')[0].replace('startProgramBoot146();','');
const nodes=new Map(),noop=()=>{};let el;
el=new Proxy({}, {get(o,k){if(k==='value')return o.value||'0';if(k==='length')return 0;if(k==='classList'||k==='style'||k==='dataset')return el;if(k==='querySelectorAll')return ()=>[];if(k==='querySelector'||k==='getContext')return ()=>el;if(k==='getBoundingClientRect')return ()=>({left:0,top:0,width:400,height:800});return o[k]||noop}});
const c={Option:function(){},URLSearchParams,location:{search:''},performance:require('node:perf_hooks').performance,document:{body:el,documentElement:el,getElementById:id=>{if(!nodes.has(id))nodes.set(id,new Proxy({}, {get:(o,k)=>k in o?o[k]:el[k]}));return nodes.get(id)},querySelector:()=>el,querySelectorAll:()=>[],addEventListener:noop,createElement:()=>el,hidden:false},navigator:{userAgent:'Android'},localStorage:{getItem:()=>null,setItem:noop},screen:{width:411,height:914},innerWidth:411,innerHeight:914,matchMedia:()=>el,addEventListener:noop,clearTimeout:noop,setTimeout:noop,requestAnimationFrame:noop,fetch:()=>new Promise(()=>{})};
c.window=c;c.globalThis=c;
const out=vm.runInNewContext(script+`
 function inspect(){
  let count=0,minVerts=Infinity,maxVerts=0,minFar=Infinity,maxFar=0,minOffrail=Infinity;
  let active=[];
  for(const dir of [-1,1])for(const quality of ['low','auto','high'])for(let season=0;season<4;season++){
   S={...S,quality,season,job:{from:dir>0?0:68,to:dir>0?68:0,count:16,dir}};
   for(let i=0;i<crossings11.length;i++){
    const km=crossings11[i],z=km*WORLD_PER_KM*dir,m=new Mesh3D(26500);
    crossing11(m,km,z,dir,i);
    let lo=Infinity,hi=-Infinity;
    for(let n=0;n<m.count;n+=9){
     const x=m.data[n],y=m.data[n+1],zz=m.data[n+2];
     if(![x,y,zz].every(Number.isFinite))throw Error('invalid road geometry '+i);
     lo=Math.min(lo,x);hi=Math.max(hi,x);
     if(Math.abs(x-trackX(z))>335)minOffrail=Math.min(minOffrail,Math.abs(x-trackX(zz)));
    }
    const p=crossingProfile122(z);
    active.push([-320,-16.5,0,16.5,320].map(x=>crossingRoadPoint122(p,x,1.75).map(n=>n.toFixed(5)).join(':')).join('|'));
    minVerts=Math.min(minVerts,m.count/9);maxVerts=Math.max(maxVerts,m.count/9);
    minFar=Math.min(minFar,-lo,hi);maxFar=Math.max(maxFar,-lo,hi);count++;
   }
  }
  return {count,minVerts,maxVerts,minFar,maxFar,minOffrail,activeHash:active.join(',')};
 }
 const a=inspect(); JSON.stringify(a)
`,c);
const report=JSON.parse(out);
console.log(JSON.stringify({...report,activeHash:require('node:crypto').createHash('sha256').update(report.activeHash).digest('hex')}));
assert.equal(report.count,456);
if(!process.env.PERM_ROADS_BASELINE){
 assert(report.minFar>2448&&report.maxFar<2472);
 assert(report.minOffrail>280);
 assert(report.maxVerts<=3126);
}

const {chromium}=require('playwright');const {pathToFileURL}=require('node:url');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_BIN||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});const p=await b.newPage();await p.goto(pathToFileURL(process.argv[2]||'/tmp/perm-vl-yard-test.html').href,{waitUntil:'domcontentloaded'});const results=await p.evaluate(()=>{
 S.job={dir:1};
 const out=[];
 for(const step of [38,48,66]){
  let max=-Infinity,n=0,bad=0,res=[];
  for(const st of stops.filter(o=>!o.op)){
   const center=st.km*WORLD_PER_KM,half=stationYardLength4(st.id);
   for(let z=center-half;z<=center+half;z+=4)for(const lane of stationOffsetsFor4(st.id)){
    const x=trackX(z)+stationBlendOffset4(z,center,lane,st.id),ox=Math.floor((x+720)/step)*step-720,oz=Math.floor(z/step)*step;
    const cells=yardTerrainGrid039(ox,oz,step,1),h=step/cells, ax=ox+Math.floor((x-ox)/h)*h, az=oz+Math.floor((z-oz)/h)*h; const a=terrainHeight(ax,az),b=terrainHeight(ax,az+h),c=terrainHeight(ax+h,az+h),d=terrainHeight(ax+h,az);
    const t=(z-az)/h,u=(x-ax)/h,dy=(t>=u?(1-t)*a+(t-u)*b+u*c:(1-u)*a+t*c+(u-t)*d)-trackHeight(z);
    if(dy>.3){bad++;if(res.length<4)res.push([st.id,z,lane,dy]);}n++;max=Math.max(max,dy);
   }
  }
  out.push({step,max,bad,n,res});
 }
 return out;
});await b.close();if(results.some(x=>x.bad||x.max>0))throw Error(JSON.stringify(results));console.log(results)})().catch(err=>{console.error(err);process.exit(1)});

const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const src=fs.readFileSync(process.argv[2]||'index.html','utf8');
const x=src.indexOf('const routeAlignment4='),y=src.indexOf('function terrainHeight(',x);
const logic=`
 let maxX=0,maxYaw=0,maxCurve=0,turns=0,prev=0;
 for(let z=0;z<=95275;z+=2.5){
   const x=trackX(z),yaw=trackYaw(z);
   if(!Number.isFinite(x)||!Number.isFinite(yaw)||!Number.isFinite(trackHeight(z)))throw Error('nonfinite '+z);
   if(Math.abs(x+trackX(-z)-2*MAIN_TRACK_RIGHT)>1e-10||trackYaw(-z)!==yaw)throw Error('return alignment drift '+z);
   let num=Math.atan((trackX(z+.04)-trackX(z-.04))/.08);
   if(Math.abs(yaw-num)>(z===95075?2e-5:2e-6))throw Error('yaw !derivative '+z);
   maxX=Math.max(maxX,Math.abs(x-MAIN_TRACK_RIGHT));
   maxYaw=Math.max(maxYaw,Math.abs(yaw));
   maxCurve=Math.max(maxCurve,Math.abs(trackYaw(z+.05)-trackYaw(z-.05))/.1);
   if(z%250===0&&Math.abs(yaw)>1e-5&&Math.sign(yaw)!==prev){turns++;prev=Math.sign(yaw)}
 }
 if(maxX>106||maxYaw>.211||maxCurve>.00116||turns<25||trackX(0)!==MAIN_TRACK_RIGHT)throw Error('Bounds violated');
 ({maxX,maxYaw,maxCurve,turns,radiusLowerBound:1/maxCurve})
`;
console.log(vm.runInNewContext(`
const WORLD_PER_KM=250,MAIN_TRACK_RIGHT=2.8,clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
${src.slice(src.indexOf('const routeProfile4='),src.indexOf('function routeSpeedLimit4(km)'))}
${src.slice(x,y)}
${logic}
`));

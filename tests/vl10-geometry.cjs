const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const [base,next]=process.argv.slice(2).map(p=>fs.readFileSync(p,'utf8'));
function geom(html,loco,front,paint,low){
 const a=html.indexOf('const locoPrototype111='),b=html.indexOf('// Original low-poly rolling stock silhouettes',a);
 const operations=[];
 const sandbox={S:{loco},modernElectric053:{},wheelSet3D(m,k){operations.push(['wheel',k]);},clamp(x,a,b){return Math.max(a,Math.min(x,b))},
 locomotivePaint032:{custom:{body:'#111411'}},operations,
 mesh:new Proxy({}, {get(_,k){return (...args)=>operations.push([k,...args])}}),front,paint,low};
 vm.runInNewContext(html.slice(a,b)+'\nloco3D(mesh,0,front,true,paint,low)',sandbox);
 return JSON.parse(JSON.stringify(operations));
}
const old=geom(base,'ВЛ10',true,'factory',false);
for(const low of [false,true])for(const front of [true,false]){
 const v=geom(next,'ВЛ10',front,'factory',low),o=geom(base,'ВЛ10',front,'factory',low);
 assert.deepEqual(v.filter(a=>a[0]==='wheel'),o.filter(a=>a[0]==='wheel'));
 assert.equal(v.filter(a=>a[0]==='box'&&a[4]===1.85).length,1);
 assert(Math.abs(v.find(a=>a[0]==='box'&&a[4]===1.85)[2]-(front?5.04:6.69))<1e-8);
 assert(v.some(a=>a.at(-1)==='#a94338'));
 assert(!geom(next,'ВЛ10',front,'custom',low).some(a=>a.at(-1)==='#a94338'));
 assert(v.length<=o.length+28);
 for(const l of ['ВЛ11','ВЛ8','ВЛ23','2ТЭ10В','2ТЭ116'])
  assert.deepEqual(geom(next,l,front,'factory',low),geom(base,l,front,'factory',low));
}
assert.deepEqual(old.filter(a=>a[0]==='wheel').length,4);
console.log('PASS VL10 bespoke visuals, one pantograph/section, bounded workload, unchanged axle geometry and all other base locomotives.');

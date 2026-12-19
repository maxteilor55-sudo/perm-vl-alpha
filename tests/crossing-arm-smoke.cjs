const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 const browser=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
 try{
 const p=await browser.newPage({viewport:{width:411,height:914},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.abort());
 await p.goto(process.env.PERM_URL||'http://127.0.0.1:8521/');
 const s=await p.evaluate(()=>{
  let samples=0;for(const dir of [-1,1])for(const km of crossings11)for(const side of [-1,1])for(const ang of [0,.5,1.33]){
   const z=km*WORLD_PER_KM*dir,p=crossingProfile122(z),bars=[],cones=[];
   let at;const mesh={transform(...v){at=v},box(...v){cones.push(v)},beam(a,b,w,c){bars.push({a,b,w,c,at:[...at]})}};
   drawCrossingArm053(mesh,p,side,ang,true);
   const pole=crossingRoadPoint122(p,16.5*side,side*4.44),start=bars[0].a,end=bars[7].b;
   if(start[0]!==pole[0]||Math.abs(start[1]-pole[1]-1.37)>.0001||start[2]!==pole[2])throw Error('pole');
   if(bars.some(x=>x.at.join()!=='0,0,0'||x.w<.18))throw Error('world-space beam');
   if(bars.slice(0,7).some((x,i)=>x.b.some((v,j)=>Math.abs(v-bars[i+1].a[j])>1e-8)))throw Error('disjoint beam stripe');
   const run=Math.hypot(end[0]-start[0],end[2]-start[2]);
   if(Math.abs(run-8.33*Math.cos(ang))>.003||Math.abs(end[1]-start[1]-8.33*Math.sin(ang))>.003)throw Error('wrong travel');
   if(cones.filter(x=>x[6]==='#ed4d3e').length!==2)throw Error('missing active red lights facing road');
   samples++;
  }return {samples};
 });assert.equal(s.samples,228);assert.deepEqual(errors,[]);console.log(s,'continuous red/white barriers in both directions, supported pivot, distinct movement and lights');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)});

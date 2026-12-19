const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const path=require('node:path');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
 try{
 const page=await browser.newPage({viewport:{width:393,height:873},isMobile:true,hasTouch:true});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(process.env.PERM_URL||'file://'+path.resolve(process.argv[2]||'/tmp/perm-crowd-test.html'));
 await page.locator('#menuFullRoute').tap();
 await page.locator('#cargoSelect').selectOption('local044',{timeout:5000});
 await page.locator('#acceptBtn').tap({timeout:5000});
 assert.equal(await page.evaluate(()=>Boolean(S.job)),true);
 assert.equal(await page.evaluate(()=>Boolean(GL)),true);
 const picked={};
 for(const id of [0,1,24,68]){
   await page.evaluate(id=>{const st=stops[id];S.pos=st.km;S.speed=0;S.time=780;S.visualTime=780;S.auto=false;S.mode='running';camera3D.mode=0;camera3D.azimuth=.02;camera3D.zoom=.55;camera3D.elevation=.64;envCell=null;lastRenderSignature='';},id);
   await page.waitForFunction(id=>{const f=playerFront4();return sceneryChunkClose4(sceneryActive4,f,1)&&sceneryActive4.platforms.some(p=>p.stationId===id)},id,{timeout:35000});
   picked[id]=await page.evaluate(id=>{
    const f=playerFront4(),st=stops[id],streamed=sceneryChunkClose4(sceneryActive4,f,1),p=(streamed?sceneryActive4.platforms:environment3D.platforms334).filter(t=>t.stationId===id);
    const seen=selectAmbientPeople062(p,24,315,f,playerTrackX4(f),[]);
    const mesh=new Mesh3D(84000);
    for(const {p,i,z} of seen)drawPlatformFigure334(mesh,p,i,31,Math.abs(z-f)>125);
    const groups=new Map();
    for(const {p,i} of seen){
     const key=p.platformNo+':'+p.population[i].group;
     groups.set(key,(groups.get(key)||0)+1);
    }
    const low=selectAmbientPeople062(p,12,220,f,playerTrackX4(f),[]);
    return {station:st.name,seen:seen.length,groups:[...groups.values()],platforms:p.length,low:low.length,floats:mesh.count};
   },id);
   await page.screenshot({path:'/tmp/perm-crowd-'+id+'.png'});
 }
 console.log(picked);
 assert(picked[0].groups.includes(7),'actual Perm platform should show a group of seven');
 assert(picked[0].groups.includes(2)&&picked[0].groups.includes(1),'actual Perm platform should show pair and single');
 assert(picked[24].groups.some(n=>n>=4),'Kungur should look busier than a halt');
 assert(picked[1].seen>0&&picked[1].seen<=2,'minor stop stays sparse');
 assert(Object.values(picked).every(p=>p.low<=12&&p.floats>0&&p.floats<84000));
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});

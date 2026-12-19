const assert=require('node:assert/strict'),{chromium}=require('playwright');
(async()=>{
 const portable=process.env.PERM_CHROMIUM_MODULE?(await import(process.env.PERM_CHROMIUM_MODULE)).default:null;
 for(const [width,height,top] of [[411,914,83],[320,568,72],[873,393,47]]){
  const b=await chromium.launch(portable?{executablePath:await portable.executablePath(),args:[...portable.args,'--enable-unsafe-swiftshader']}:{args:['--enable-unsafe-swiftshader']});
  try{
   const p=await b.newPage({viewport:{width,height},isMobile:true,hasTouch:true,deviceScaleFactor:1});
   const errors=[];p.on('pageerror',e=>errors.push(e.message));
   await p.route('https://telegram.org/js/telegram-web-app.js*',r=>r.fulfill({contentType:'text/javascript',body:`window.Telegram={WebApp:{platform:'android',safeAreaInset:{top:${top},bottom:20},contentSafeAreaInset:{top:0,bottom:0},expand(){},ready(){}}}`}));
   await p.addInitScript(()=>{window.Audio=class extends EventTarget{constructor(){super();this.volume=1;this.muted=false}removeAttribute(k){delete this[k]}load(){}pause(){}play(){queueMicrotask(()=>this.dispatchEvent(new Event('playing')));return Promise.resolve()}}});
   await p.goto(process.env.PERM_URL||'http://127.0.0.1:8493/');
   await p.evaluate(()=>{restore({...S,job:{from:0,to:24,cargo:passengerCargoId033,count:8,pay:22180},mode:'running',pos:8.3,speed:67,auto:true});closeModal();S.paused=false;updateUI()});
   await p.locator('#cabRadioToggle').tap();
   const targets=await p.evaluate(()=>{
    let out={};for(const id of ['cabRadioPlay','cabRadioClose','cabRadioStation']){
     let el=document.getElementById(id);el.scrollIntoView({block:'nearest'});
     const r=el.getBoundingClientRect();out[id]=el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }return out
   });
   assert.deepEqual(targets,{cabRadioPlay:true,cabRadioClose:true,cabRadioStation:true});
   await p.locator('#cabRadioPlay').tap();assert.match(await p.locator('#cabRadioStatus').textContent(),/Прямой эфир/);
   await p.locator('#cabRadioClose').tap();assert.equal(await p.locator('#cabRadioPanel').isVisible(),false);
   assert.deepEqual(errors,[]);
   console.log(width+'×'+height+' actual radio controls hit-tested above cockpit');
  }finally{await b.close()}
 }
})().catch(err=>{console.error(err);process.exit(1)});

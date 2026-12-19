const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const s=fs.readFileSync(process.argv[2]||'/tmp/perm-economy-work/index.html','utf-8');
const range=(start,end)=>{
 const a=s.indexOf(start),b=s.indexOf(end,a+start.length);
 assert.ok(a>=0&&b>a,start);return s.slice(a,b);
};
const src=[
 range('const rawStops=','const seasons='),
 range('const seasons=','// Early Access 0.10.0'),
 range('const ROUTE_SCALE=','function isDiesel4'),
 range('let S={','const MOBILE_4'),
 range('function deliveryPressure4','function contractQuote'),
 range('const routeProfile4=','function routeSpeedLimit4'),
 range('function routeSpeedLimit4(km)','function trackX(z)')
].join('\n');
const stub=s.split('\n').find(l=>l.startsWith('const rnd='));
const ctx={assert,console};vm.runInNewContext(stub+src+`
 const to=stops.findIndex(s=>s.name==='Кунгур');
 assert.ok(to>0);
 const light=quote(to,2,4),heavy=quote(to,2,32);
 assert.ok(estimatedEnergy(light)<estimatedEnergy(heavy));
 const baseline=contractLedger4(light,estimatedEnergy(light));
 assert.ok(baseline.base>0);
 const damaged=contractLedger4(light,estimatedEnergy(light),70);
 assert.ok(damaged.earned<baseline.earned);
 assert.equal(baseline.earned,light.pay-baseline.wagons-baseline.service-baseline.energy+baseline.bonus);
 assert.equal(damaged.earned,light.pay-damaged.wagons-damaged.service-damaged.energy-damaged.damage);
 assert.equal(tractionEnergy4(0,0,18,0),0);
 const ordinary=estimatedEnergy(heavy);S.upgrades.motor=2;
 assert.ok(Math.abs(estimatedEnergy(heavy)/ordinary-.84)<1e-10);
 const acceptedFare=heavy.pay;
 S.logs=Array.from({length:6},()=>({to:stops[to].name,cargo:cargoTypes[2].name,earned:1000,from:stops[0].name}));
 assert.equal(deliveryPressure4(to,2),.18);
 assert.ok(quote(to,2,32).pay<acceptedFare);
 assert.equal(heavy.pay,acceptedFare);
 assert.equal(deliveryPressure4(to,0),0);
 assert.equal(deliveryPressure4(0,2),0);
 S.logs.unshift(...Array.from({length:6},()=>({to:stops[to].name,cargo:cargoTypes[0].name})));
 assert.equal(deliveryPressure4(to,2),0);
 assert.equal(quote(to,2,32).pay,acceptedFare);
 S.reputation=80;assert.ok(quote(to,2,32).pay>acceptedFare);
 S.pos=1;assert.equal(quote(to,2,32).km,heavy.km,'contract terms use station, not residual stopped position');
 for(const a of stops.filter(st=>!st.op)){
  S.station=a.id;
  for(const z of stops.filter(st=>!st.op&&st.id!==a.id)){
   for(const count of [4,16,32])for(let c=0;c<cargoTypes.length;c++){
    const j=quote(z.id,c,count), e=estimatedEnergy(j), result=contractLedger4(j,e,80);
    assert.ok(e>=0&&Number.isFinite(e)&&Number.isSafeInteger(result.earned));
   }
  }
 }
 console.log('PASS economy: load, real route grades, shared bill, energy upgrades, demand cap/recovery, stable signed fare, finite integer settlement for every station pair');
 console.log('Perm II → Kungur, oil, energy ₽:',baseline.energy,contractLedger4(heavy,ordinary).energy,'light profit before bonus',baseline.base);
 `,ctx);

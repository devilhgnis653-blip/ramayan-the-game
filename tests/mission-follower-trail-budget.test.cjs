const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
for(const n of [11,12,13,14])test('M'+n+' shared trail sample lengths preserve ordered follower poses',()=>{
 const src=fs.readFileSync(new URL('../src/missions/mission-'+n+'.js','file://'+__filename),'utf8');
 const trail=n===11?'TR':'TRL',name=n===11?'at':'tat',sample=src.match(new RegExp('function '+name+'\\(d\\)[^\\n]+'))[0];
 const mutation=src.match(new RegExp('trailLengths.length=0;'+trail+'\\[0\\]\\.x=P\\.x;[^\\n]+'))[0];
 const reset=src.match(new RegExp('trailLengths.length=0;'+trail+'\\.length=0;for\\(let i=0;[^;]+;i\\+\\+\\)'+trail+'\\.push\\(\\{[^}]+\\}\\);'))[0];
 const fixture=(candidate)=>{let calls=0;const Math2=Object.create(Math);Math2.hypot=(...a)=>{calls++;return Math.hypot(...a)};
 const fn=candidate?sample:sample.replace(/trailLengths\[i\]\?\?\(trailLengths\[i\]=(Math\.hypot\([^)]*\))\)/,'$1');
 const strip=s=>candidate?s:s.replace('trailLengths.length=0;','');
 const out=new Function('Math', 'const '+trail+'=[],trailLengths=[],P={x:0,z:0};'+fn+';return {reset(x,z,dx,dz){P.x=x;P.z=z;'+strip(reset)+'},move(x,z){P.x=x;P.z=z;'+strip(mutation)+'},sample:'+name+',points:'+trail+'};')(Math2);
 return {out,calls:()=>calls};};
 const prev=fixture(false),next=fixture(true);let seed=345,random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 let x=0,z=0;for(let frame=0;frame<700;frame++){
  const resetNow=frame%211===0;
  if(resetNow){x=frame%3;z=-frame/8;for(const f of [prev,next])f.out.reset(x,z,0,-1)}
  else{x+=frame%4===0?0:(random()-.5)*2;z+=frame%4===0?0:(random()-.5)*2;for(const f of [prev,next])f.out.move(x,z)}
  const dist=frame%5===0?0:1.4+random()*12;
  for(const d of [dist,Math.max(0,dist-1),dist+4,dist+3])assert.deepStrictEqual(next.out.sample(d),prev.out.sample(d));
  if(frame%25===0){for(const d of [-0,Infinity,NaN,1000])assert.deepStrictEqual(next.out.sample(d),prev.out.sample(d));assert.deepStrictEqual(next.out.points,prev.out.points);}
 }
 assert.ok(next.calls()<prev.calls()*.65,[prev.calls(),next.calls()]);
 console.log('M'+n+' paired trail hypot',prev.calls(),next.calls());
 for(const f of [prev,next])f.out.reset(0,0,0,-1);
 for(let i=1;i<=950;i++){for(const f of [prev,next])f.out.move(i,0);for(const d of [1.5,5.5,10.5])assert.deepStrictEqual(next.out.sample(d),prev.out.sample(d))}
 assert.equal(next.out.points.length,n===11?320:900);assert.deepStrictEqual(next.out.points,prev.out.points);
});

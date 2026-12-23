const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),read=n=>fs.readFileSync(path.join(root,'src/missions',`mission-${n}.js`),'utf8'),world=fs.readFileSync(path.join(root,'src/core/world.js'),'utf8'),heightSource=world.slice(world.indexOf('const sm='),world.indexOf('const inClear='));
const sources=[read(13),read(14),read(15)];const priors=[sources[0].replace(',groundY=H(x,z);g.position.set(x,groundY+y,z);sc.add(g);WS.push({g,x,z,y,groundY,', ';g.position.set(x,H(x,z)+y,z);sc.add(g);WS.push({g,x,z,y,').replace('w.groundY+y','H(w.x,w.z)+y'),...sources.slice(1).map((s,i)=>s.replace(`const birdGroundY=H(${i?'CX,CZ':'LX0,LZ0'});\n`,'').replace('birdGroundY+v.h+Math.sin',`H(${i?'CX,CZ':'LX0,LZ0'})+v.h+Math.sin`))];
function run(s,idx){
 const positions=[],obj=()=>({position:{set(...p){this.p=p}},rotation:{set(...p){this.p=p}},material:{opacity:0}}),sc={add(v){positions.push(v)}},ctx={sc,glow:obj,PI:Math.PI};let counter=0;ctx.countH=()=>counter++;
 vm.createContext(ctx);vm.runInContext(heightSource.replace('const H=(x,z)=>{','const H=(x,z)=>{countH();')+'\nlet seed=20261223;const rs=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},rb=(a,b)=>a+(b-a)*rs();',ctx);
 let init,update,save;
 if(idx===0){
  const start=s.indexOf('const DEC='),end=s.indexOf('const gateD=',start),wisps=s.slice(s.indexOf('const WS=[];'),s.indexOf('{const webT='));
  init=s.slice(start,end)+wisps;update=s.split('\n').find(x=>x.startsWith('WS.forEach(w=>'));save='({seed,rows:WS.map(w=>[w.x,w.z,w.y,w.p,w.g.position.p,w.g.material.opacity])})';
 }else{
  const is15=idx===2;let setup='';if(!is15){setup='const Z0=1068,ZE=LZ14,GZ=GZ14;\n'+s.slice(s.indexOf('const PT=['),s.indexOf('/* ---- Terrain:'))}else setup='const CX=M15AX,CZ=M15AZ;\n';
  const a=is15?'vu':'VU',b=s.split('\n').find(x=>x.startsWith('for(const v of '+a+')')),cache=s.split('\n').find(x=>x.startsWith('const birdGroundY='))??'';
  // Exactly authored bird count and per-bird RNG ranges; omit graphics constructors only.
  const decl=s.match(new RegExp(a+'\\.push\\(\\{m,r:rb\\([^}]+\\}\\)'))[0];init=setup+`const ${a}=[];for(let i=0;i<6;i++){const m=glow();${decl}}\n`+cache;update=b;save=`({seed,rows:${a}.map(v=>[v.r,v.h,v.p,v.v,v.m.position.p,v.m.rotation.p])})`;
 }
 vm.runInContext(init,ctx);const startup=counter;const rows=[];for(let i=0;i<120;i++){const t=i*.03125;ctx.t=t;vm.runInContext(update,ctx);rows.push(JSON.parse(JSON.stringify(vm.runInContext(save,ctx))))}return {rows,startup,updates:counter-startup};
}
test('static authored ambient coordinates avoid terrain lookups without changing any transform, opacity, rotation or seeded draw',()=>{for(let i=0;i<3;i++){const a=run(priors[i],i),b=run(sources[i],i);assert.deepEqual(a.rows,b.rows);assert.equal(b.updates,0);assert.equal(a.updates,a.rows[0].rows.length*120);assert.equal(b.startup-a.startup,i===0?0:1);console.log(`M${i+13}: ${a.rows[0].rows.length} objects; terrain calls over 120 frames ${a.updates} -> ${b.updates}; startup ${a.startup} -> ${b.startup}`)}});
if(process.env.AMBIENT_GROUND_BASELINE)test('all three negatives equal exact previous sources',()=>{for(let i=0;i<3;i++) assert.equal(require('./yaksha-residency-source.cjs')(priors[i]).replace('M.dead=true;cancelInput();PL.sw=PL.sh=0;blip','M.dead=true;blip'),fs.readFileSync(path.join(process.env.AMBIENT_GROUND_BASELINE,'src/missions',`mission-${13+i}.js`),'utf8'))});

const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const source=fs.readFileSync(new URL('../src/missions/mission-15.js','file://'+__filename),'utf8');
const actual=source.slice(source.indexOf('function colPush('),source.indexOf('/* ---- Lakshman (sahayak) ---- */'));
const legacy=actual.replace(/\n\/\/ An exactly overlapping player\/NPC[\s\S]*?dirZ=dist>0\?dz\/dist:Math\.cos\(m\.g\.rotation\.y\);\n/,'').replaceAll('e.dx=dirX;e.dz=dirZ','e.dx=dx/dist;e.dz=dz/dist');
assert(!legacy.includes('dirX'));
function fixture(src,kind,n,dx,dz){
 const vec=()=>({x:0,y:0,z:0,set(x,y,z){Object.assign(this,{x,y,z})}}),obj=()=>({rotation:vec(),position:vec(),scale:vec(),visible:false});
 const m={g:obj(),bar:obj(),b2:obj(),ra:obj(),la:obj(),ll:obj(),rl:obj(),wg:{material:{opacity:0}}};
 m.g.rotation.y=.37;
 const e={st:'chase',k:kind,n,cd:0,t:0,x:1110,z:2400,y:2,m,spd:kind==='c'?3.7:4.3,hr:1,hp:100,mx:100,ph:0,hitc:0,fl:0};
 const P={x:e.x+dx,z:e.z+dz},M={shk:0},ringM=obj(),lineM=obj(),events=[];
 const H=(x,z)=>2+Math.sin(x*.01)*.1+Math.cos(z*.01)*.1;
 const run=new Function('P','M','ringM','lineM','H','events','const PI=Math.PI,ST_={c:{k:1.6},g:{k:1.05}},CM=[],blip=(...a)=>events.push(["blip",...a]),toast=(...a)=>events.push(["toast",...a]),hurt=(...a)=>events.push(["hurt",...a]);'+src+'\nreturn updE')(P,M,ringM,lineM,H,events);
 return {e,P,M,ringM,lineM,events,m,tick:dt=>run(e,dt),state:()=>({e,P,M,ringM,lineM,events})};
}
test('exact equal coordinates no longer poison virtual captain heading and subsequent scene position',()=>{
 const old=fixture(legacy,'c',2,0,0),next=fixture(actual,'c',2,0,0);
 old.tick(.016);next.tick(.016);
 assert.equal(old.e.st,'charge');assert.equal(next.e.st,'charge');
 assert(Number.isNaN(old.e.dx));assert(Number.isNaN(old.e.dz));
 assert(Number.isFinite(next.e.dx));assert(Number.isFinite(next.e.dz));assert(Math.abs(Math.hypot(next.e.dx,next.e.dz)-1)<1e-12);
 for(let i=0;i<40;i++){old.tick(.05);next.tick(.05)}
 assert(Number.isNaN(old.e.x));assert(Number.isNaN(old.e.z));
 assert([next.e.x,next.e.z,next.e.y,next.m.g.position.x,next.m.g.position.y,next.m.g.position.z].every(Number.isFinite));
 assert(next.events.some(x=>x[0]==='toast'));
});
test('ordinary non-overlap virtual enemy phases, timing, motion and display remain exact',()=>{
 for(const kind of ['g','c'])for(const n of [1,2])for(const d of [.001,.1,1,3,7])for(let angle=0;angle<12;angle++){
  const dx=d*Math.sin(angle*.7),dz=d*Math.cos(angle*.7),old=fixture(legacy,kind,n,dx,dz),next=fixture(actual,kind,n,dx,dz);
  for(let i=0;i<40;i++){
   old.tick(.05);next.tick(.05);
   assert.equal(JSON.stringify(next.state()),JSON.stringify(old.state()));
  }
 }
});
test('ordinary exact overlap wind state also keeps finite direction without altering transition timing',()=>{
 for(const kind of ['g','c']){
  const old=fixture(legacy,kind,1,0,0),next=fixture(actual,kind,1,0,0);
  old.tick(.016);next.tick(.016);
  assert.equal(old.e.st,'wind');assert.equal(next.e.st,'wind');
  assert(Number.isNaN(old.e.dx));assert(Number.isFinite(next.e.dx));assert(Number.isFinite(next.e.dz));
  assert.equal(old.e.t,next.e.t);
 }
});

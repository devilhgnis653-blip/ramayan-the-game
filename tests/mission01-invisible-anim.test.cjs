
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const current=fs.readFileSync(new URL('../src/missions/mission-01.js','file://'+__filename),'utf8');
const legacy=current.replace('if(it.got||!it.g.visible)continue;it.ring.rotation.z=t*1.6','if(it.got)continue;it.ring.rotation.z=t*1.6').replace('f.visible=fire>.2;if(!f.visible)return;const k=fire','f.visible=fire>.2;const k=fire').replace('s.visible=fire>.5;if(!s.visible)return;const q=(t*.7','s.visible=fire>.5;const q=(t*.7');
const snippet=t=>t.slice(t.indexOf('function anim(t,dt){'),t.indexOf('if(pot.visible){',t.indexOf('function anim(t,dt){')))+'}';
function fixture(source){
 let writes=0;
 const prop=k=>new Proxy({[k]:0},{set(o,key,v){writes++;o[key]=v;return true}}),settable=()=>({value:null,set(...v){writes++;this.value=v},setScalar(...v){writes++;this.value=v}});
 const items=Array.from({length:11},(_,i)=>({got:false,t:i<5?'h':'w',x:i,ring:{rotation:prop('z')},beam:{material:prop('opacity')},g:{visible:false,children:[{position:prop('y')}]}}));
 const flames=Array.from({length:5},()=>({visible:false,scale:settable()})),sparks=Array.from({length:22},(_,i)=>({visible:false,userData:{p:i/22},position:settable(),scale:settable()})),M={lit:false},fireL={},ember={scale:{}};
 const run=new Function('items','flames','sparks','M','fireL','ember','let fire=.08;'+snippet(source)+';return{anim,fire:()=>fire}')(items,flames,sparks,M,fireL,ember);
 return {items,M,run,counts:()=>writes,visible:()=>({items:items.filter(x=>x.g.visible).map(x=>[x.ring.rotation.z,x.beam.material.opacity,x.g.children[0].position.y]),flames:flames.filter(x=>x.visible).map(x=>x.scale.value),sparks:sparks.filter(x=>x.visible).map(x=>[x.position.value,x.scale.value]),fire:run.fire(),fireL,ember})};
}
test('M1 hidden pickups and inactive fire particles skip only invisible transform writes, visible outputs match exact formulas',()=>{
 assert.match(current,/needH:5,needW:6/);assert.match(current,/for\(let i=0;i<22;i\+\+\)/);assert.notEqual(current,legacy);
 const a=fixture(legacy),b=fixture(current);
 for(let i=0;i<240;i++){
  if(i===60)for(const q of [a,b]){q.M.lit=true;q.items.forEach(x=>x.g.visible=true)}
  if(i===100)for(const q of [a,b]){q.items[0].got=true;q.items[0].g.visible=false}
  if(i===180)for(const q of [a,b]){q.M.lit=false;q.items.forEach(x=>x.g.visible=false)}
  a.run.anim(i/60,1/60);b.run.anim(i/60,1/60);assert.deepEqual(b.visible(),a.visible());
  if(i===59){assert.equal(a.counts(),4920);assert.equal(b.counts(),0)}
 }
 assert(b.counts()<a.counts());
});

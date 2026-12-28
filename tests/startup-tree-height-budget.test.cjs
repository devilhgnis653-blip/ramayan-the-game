const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/core/world.js'),'utf8');
const reference=source.replace('// Reuse each immutable terrain height across its trunk and four foliage tiers.\nfor(const t of trees)t.groundY=H(t.x,t.z);\n','').replace('t.groundY-.3','H(t.x,t.z)-.3').replace('t.groundY+t.h*','H(t.x,t.z)+t.h*');
function run(s,seedValue){
 let calls=0;const ctx={countH:()=>calls++,bark:{},wind(){},T:{CylinderGeometry:class{translate(){}},ConeGeometry:class{translate(){}},MeshStandardMaterial:class{}},ColliderList:class extends Array{}};
 vm.createContext(ctx);
 const terrain=s.slice(s.indexOf('let seed=7;'),s.indexOf('// The packaged Android WebView')).replace('let seed=7;',`let seed=${seedValue};`).replace('const H=(x,z)=>{','const H=(x,z)=>{countH();');
 vm.runInContext(terrain,ctx);
 const trees=s.slice(s.indexOf('const cols=new ColliderList(),trees=[];'),s.indexOf('/* ---- Ferns ---- */'));
 const stub=`const rows=[];function inst(g,m,items,fn,shadow){rows.push(items.map(t=>{let row={};const d={position:{set(...p){row.position=p}},scale:{set(...p){row.scale=p}},rotation:{}};fn(t,d,{setHSL(...v){row.color=v}});return [row,d.rotation.y,shadow]}))}`;
 vm.runInContext(stub+trees,ctx);
 const data=vm.runInContext('({seed,rows,trees:trees.map(t=>[t.x,t.z,t.h,t.l]),cols:Array.from(cols)})',ctx);
 return {calls,data:JSON.parse(JSON.stringify(data))};
}
test('base trees share exact immutable ground across trunk and all foliage tiers',()=>{
 let oldCount=0,newCount=0,treeCount=0;
 for(const seed of [7,197,123456789,-91234,2147483647]){
  const old=run(reference,seed),next=run(source,seed);assert.deepEqual(next.data,old.data);
  oldCount+=old.calls;newCount+=next.calls;treeCount+=next.data.trees.length;
 }
 assert.equal(oldCount,treeCount*5);assert.equal(newCount,treeCount);
 console.log(`${treeCount} matched seeded base trees, all ordered positions/scales/colors/rotations, colliders and RNG; H calls ${oldCount} -> ${newCount}`);
});

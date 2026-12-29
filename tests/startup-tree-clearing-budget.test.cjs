const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/core/world.js'),'utf8');
const reference=source.replace('// Keep every RNG draw and attempted-tree count; reuse the immutable clearing decision.\n','').replace('l:rr(.13,.2),clear:inClear(x,z)','l:rr(.13,.2)').replace('if(!trees[trees.length-1].clear)','if(!inClear(x,z))').replace('if(trees[i].clear)','if(inClear(trees[i].x,trees[i].z))');
function run(s,seedValue){
 let calls=0;const ctx={countClear:()=>calls++,bark:{},wind(){},T:{CylinderGeometry:class{translate(){}},ConeGeometry:class{translate(){}},MeshStandardMaterial:class{}},ColliderList:class extends Array{}};
 vm.createContext(ctx);
 const terrain=s.slice(s.indexOf('let seed=7;'),s.indexOf('// The packaged Android WebView')).replace('let seed=7;',`let seed=${seedValue};`).replace('const inClear=(x,z)=>','const rawInClear=(x,z)=>');
 vm.runInContext(terrain+';const inClear=(x,z)=>{countClear();return rawInClear(x,z)};',ctx);
 const trees=s.slice(s.indexOf('const cols=new ColliderList(),trees=[];'),s.indexOf('/* ---- Ferns ---- */'));
 const stub=`const rows=[];function inst(g,m,items,fn,shadow){rows.push(items.map(t=>{let row={};const d={position:{set(...p){row.position=p}},scale:{set(...p){row.scale=p}},rotation:{}};fn(t,d,{setHSL(...v){row.color=v}});return [row,d.rotation.y,shadow]}))}`;
 vm.runInContext(stub+trees,ctx);
 const data=vm.runInContext('({seed,rows,trees:trees.map(t=>[t.x,t.z,t.h,t.l]),cols:Array.from(cols)})',ctx);
 return {calls,data:JSON.parse(JSON.stringify(data))};
}
test('base tree startup reuses each clearing classification',()=>{
 let oldCount=0,newCount=0,treeCount=0;
 for(const seed of [7,197,123456789,-91234,2147483647]){
  const old=run(reference,seed),next=run(source,seed);assert.deepEqual(next.data,old.data);
  oldCount+=old.calls;newCount+=next.calls;treeCount+=next.data.trees.length;
 }
 assert.equal(oldCount,6500);assert.equal(newCount,3250);
 console.log(`${treeCount} matched seeded base trees, all ordered positions/scales/colors/rotations, colliders and RNG; clearing checks ${oldCount} -> ${newCount}`);
});

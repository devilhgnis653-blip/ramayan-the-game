const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../src/core/world.js'),'utf8');
const reference=source.replace('for(const l of logs){l.ground=H(l.x,l.z);l.clear=inClear(l.x,l.z)}','').replace('l.ground+l.rad*.35','H(l.x,l.z)+l.rad*.35').replace('if(l.clear)d.scale.setScalar(0)','if(inClear(l.x,l.z))d.scale.setScalar(0)').replace('for(const f of fl){f.ground=H(f.x,f.z);f.clear=inClear(f.x,f.z)}','').replace('f.ground-.02','H(f.x,f.z)-.02').replace('f.ground+.3','H(f.x,f.z)+.3').replaceAll('if(f.clear)d.scale.setScalar(0)','if(inClear(f.x,f.z))d.scale.setScalar(0)');
function run(s,seedValue){
 let h=0,c=0;const geo=class{rotateZ(){} translate(){}};
 const ctx={countH:()=>h++,countClear:()=>c++,bark:{},T:{CylinderGeometry:geo,SphereGeometry:geo,MeshStandardMaterial:class{}},cols:[]};vm.createContext(ctx);
 const terrain=s.slice(s.indexOf('let seed=7;'),s.indexOf('// The packaged Android WebView')).replace('let seed=7;',`let seed=${seedValue};`).replace('const inClear=(x,z)=>','const rawInClear=(x,z)=>').replace('const H=','const rawH=').replaceAll('createPlayerGroundSample(H)','createPlayerGroundSample(rawH)');
 vm.runInContext(terrain+';const inClear=(x,z)=>{countClear();return rawInClear(x,z)};const H=(x,z)=>{countH();return rawH(x,z)};',ctx);
 const stub=`const rows=[];function inst(g,m,items,fn,shadow){rows.push(items.map(t=>{let row={};const d={position:{set(...p){row.position=p}},scale:{set(...p){row.scale=p},setScalar(v){row.scale=[v,v,v]}},rotation:{}};fn(t,d,{});return [row,d.rotation.y,shadow]}))}`;
 vm.runInContext(stub+s.slice(s.indexOf('const logs=[];'),s.indexOf('/* ---- Atmosphere:')),ctx);
 return {h,c,data:JSON.parse(JSON.stringify(vm.runInContext('({seed,rows,cols,logs:logs.map(l=>[l.x,l.z,l.len,l.rad,l.a]),fl:fl.map(f=>[f.x,f.z])})',ctx)))};
}
test('paired log and flower startup meshes share immutable samples',()=>{
 let oldH=0,newH=0,oldC=0,newC=0;
 for(const seed of [7,197,123456789,-91234,2147483647]){
  const old=run(reference,seed),next=run(source,seed);assert.deepEqual(next.data,old.data);
  oldH+=old.h;newH+=next.h;oldC+=old.c;newC+=next.c;
 }
 assert.equal(newH*2,oldH);assert.ok(newC<oldC);console.log('height',oldH,'->',newH,'clearing',oldC,'->',newC);
});

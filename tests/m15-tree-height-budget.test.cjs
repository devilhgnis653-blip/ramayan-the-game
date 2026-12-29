const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),T=require('../vendor/three-r128.min.js');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const terrain=read('src/core/world.js');
const defs=terrain.slice(terrain.indexOf('const sm='),terrain.indexOf('// The packaged Android WebView')).replace('const H=(x,z)=>{','const H=(x,z)=>{countH();');
function run(source){
 let calls=0;const ctx={T,countH:()=>calls++,trunkG:new T.CylinderGeometry(.55,1,1,8),cols:[],bkM:new T.MeshStandardMaterial()};
 vm.createContext(ctx);vm.runInContext(defs,ctx);calls=0;
 const code=source.slice(source.indexOf('const rs='),source.indexOf('const G=new T.Group'))+
 'const PI=Math.PI,CX=M15AX,CZ=M15AZ;'+source.slice(source.indexOf('const brG='),source.indexOf('const RK=[]'))+';({rows,cols,next:rs(),trees:DT.length,branches:BR.length})}}';
 const stub='const rows=[];function inst2(g,m,items,fn,shadow){rows.push(items.map(t=>{const d=new T.Object3D(),c=new T.Color(0xffffff);fn(t,d,c);d.updateMatrix();return [d.matrix.toArray(),c.toArray(),shadow]}))}';
 const data=vm.runInContext('{'+stub+code,ctx);
 return {calls,data:JSON.parse(JSON.stringify(data))};
}
test('M15 dry scenery reuses immutable ground without changing transforms, colliders or RNG',()=>{
 const source=read('src/missions/mission-15.js');
 const old=source.replace('t.groundY=H(x,z);DT.push(t)','DT.push(t)').replace('t.groundY-.3','H(t.x,t.z)-.3').replace('groundY:t.groundY,','').replace('b.groundY+b.y','H(b.x,b.z)+b.y');
 const a=run(old),b=run(source);
 assert.deepEqual(b.data,a.data);console.log('M15 trees',b.data.trees,b.data.branches,'ground calls',a.calls,'->',b.calls);
 assert.equal(b.data.trees,140);assert.equal(a.calls-b.calls,b.data.branches);
});


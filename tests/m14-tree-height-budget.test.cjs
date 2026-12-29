const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),T=require('../vendor/three-r128.min.js');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const terrain=read('src/core/world.js');
const defs=terrain.slice(terrain.indexOf('const sm='),terrain.indexOf('// The packaged Android WebView')).replace('const H=(x,z)=>{','const H=(x,z)=>{countH();');
function run(source){
 let calls=0;const ctx={T,countH:()=>calls++,wind(){},trunkG:new T.CylinderGeometry(.55,1,1,8),cols:[],bkM:new T.MeshStandardMaterial()};
 vm.createContext(ctx);vm.runInContext(defs,ctx);calls=0;
 const code=source.slice(source.indexOf('const rs='),source.indexOf('const G=new T.Group'))+
 'const PI=Math.PI,Z0=1068,ZE=LZ14,GZ=GZ14;'+source.slice(source.indexOf('const PT='),source.indexOf('/* ---- Terrain:'))+
 source.slice(source.indexOf('function gen('),source.indexOf('{const SB=[]'));
 const stub='const rows=[];function inst2(g,m,items,fn,shadow){rows.push(items.map(t=>{const d=new T.Object3D(),c=new T.Color(0xffffff);fn(t,d,c);d.updateMatrix();return [d.matrix.toArray(),c.toArray(),shadow]}))}';
 const data=vm.runInContext('{'+stub+code+';({rows,cols,next:rs(),trees:LT.length,dead:DD.length})}',ctx);
 return {calls,data:JSON.parse(JSON.stringify(data))};
}
test('M14 dry forest tree ground reuse retains exact transforms, ordered colliders and RNG',()=>{
 const source=read('src/missions/mission-14.js');
 const old=source.replace('for(const t of LT){cols.push([t.x,t.z,.3+t.h*.016+.15]);t.groundY=H(t.x,t.z)}','for(const t of LT)cols.push([t.x,t.z,.3+t.h*.016+.15]);').replace('t.r=rb(.3,.5);t.groundY=H(t.x,t.z);cols.push','t.r=rb(.3,.5);cols.push').replaceAll('t.groundY-.3','H(t.x,t.z)-.3').replace('t.groundY+t.h*(.2+.2*i)','H(t.x,t.z)+t.h*(.2+.2*i)').replace('groundY:t.groundY,','').replace('b.groundY+b.y','H(b.x,b.z)+b.y');
 const a=run(old),b=run(source);
 assert.deepEqual(b.data,a.data);console.log('M14 trees',b.data.trees,b.data.dead,'ground calls',a.calls,'->',b.calls);
 assert.equal(a.calls-b.calls,3*(b.data.trees+b.data.dead));
});

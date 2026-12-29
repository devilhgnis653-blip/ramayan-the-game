const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),T=require('../vendor/three-r128.min.js');
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const terrain=read('src/core/world.js');
const defs=terrain.slice(terrain.indexOf('const sm='),terrain.indexOf('// The packaged Android WebView')).replace('const H=(x,z)=>{','const H=(x,z)=>{countH();');
function run(m,source){
 let calls=0;const ctx={T,countH:()=>calls++,bark:null,wind(){},trunkG:new T.CylinderGeometry(.55,1,1,8),coneM:new T.MeshStandardMaterial(),fg:[],fernM:new T.MeshStandardMaterial(),rg:new T.DodecahedronGeometry(),merge:()=>new T.PlaneGeometry(),cols:[],bkM:new T.MeshStandardMaterial()};
 vm.createContext(ctx);vm.runInContext(defs,ctx);calls=0;
 let code=source.slice(source.indexOf('const rs='),source.indexOf('const wood='));
 if(m===12)code+='const TX=M12X,TZ=M12Z,PX=M12PX,PZ=M12PZ;'+source.slice(source.indexOf('{const FT='),source.indexOf('/* ---- Marg ke sign'));
 else code+='const PI=Math.PI,TX=HX13,TZ=HZ13;{'+
 'const GX=GX13,GZ=GZ13,BZ=[868,920,972,1020];'+source.slice(source.indexOf('const DEC='),source.indexOf('/* ---- South terrain'))+source.slice(source.indexOf('const BG='),source.indexOf('/* ----',source.indexOf('const RK=[];')))+'}';
 const stub='const rows=[];function inst(g,m,items,fn,shadow){rows.push(items.map(t=>{const d=new T.Object3D(),c=new T.Color(0xffffff);fn(t,d,c);d.updateMatrix();return [d.matrix.toArray(),c.toArray(),shadow]}))}';
 vm.runInContext(stub+code,ctx);
 const data=vm.runInContext('({rows,cols,next:rs()})',ctx);
 return {calls,data:JSON.parse(JSON.stringify(data))};
}
for(const m of [12,13])test('M'+m+' late forest tree ground reuse retains transforms, ordered colliders and RNG',()=>{
 const source=read('src/missions/mission-'+m+'.js');
 const old=source.replace('// Ground is immutable across each tree\'s trunk and four foliage tiers.\nfor(const t of FT)t.groundY=H(t.x,t.z);\n','').replace('for(const t of TRS){cols.push([t.x,t.z,.3+t.h*.016+.15]);t.groundY=H(t.x,t.z)}','for(const t of TRS)cols.push([t.x,t.z,.3+t.h*.016+.15]);').replaceAll('t.groundY-.3','H(t.x,t.z)-.3').replaceAll('t.groundY+t.h*','H(t.x,t.z)+t.h*').replace('t.groundY=H(t.x,t.z);cols.push','cols.push').replace('groundY:t.groundY,','').replace('b.groundY+b.y','H(b.x,b.z)+b.y');
 const a=run(m,old),b=run(m,source);assert.deepEqual(b.data,a.data);console.log('M'+m,'ground calls',a.calls,'->',b.calls);
 assert.equal(a.calls-b.calls,m===12?4000:11310);
});

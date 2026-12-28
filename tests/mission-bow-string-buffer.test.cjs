const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),T=require('../vendor/three-r128.min.js');
const old='sg.attributes.position.setZ(1,pull);sg.attributes.position.needsUpdate=true;';
function fixture(source){
 const sg=new T.BufferGeometry().setFromPoints([new T.Vector3(0,.5,0),new T.Vector3(),new T.Vector3(0,-.5,0)]),pa=sg.attributes.position;
 return {pa,step:new Function('sg','pull',source).bind(null,sg)};
}
for(const n of [4,5])test('M'+n+' exact visible string Float32 data stays clean across stable draws and restores altered buffer',()=>{
 const src=fs.readFileSync(new URL('../src/missions/mission-0'+n+'.js','file://'+__filename),'utf8');
 const line=src.match(/const pa=sg\.attributes\.position;if\(!Object\.is\(pa\.getZ\(1\),Math\.fround\(pull\)\)\)\{pa\.setZ\(1,pull\);pa\.needsUpdate=true\}/)[0];
 const a=fixture(old),b=fixture(line);
 const step=p=>{a.step(p);b.step(p);assert.deepEqual(a.pa.array,b.pa.array)};
 for(const p of [0,.12,.123456789,.42,-0,0])step(p);
 for(let i=0;i<60;i++)step(.42);const av=a.pa.version,bv=b.pa.version;
 for(let i=0;i<60;i++)step(.42);
 assert.equal(a.pa.version-av,60);assert.equal(b.pa.version-bv,0);
 for(let i=0;i<60;i++)step(.42-i*.007);
 a.pa.setZ(1,99);b.pa.setZ(1,99);step(.007);
 assert.equal(b.pa.getZ(1),Math.fround(.007));
});

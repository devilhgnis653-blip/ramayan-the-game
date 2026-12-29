const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),T=require('../vendor/three-r128.min.js');
const source=fs.readFileSync(require('node:path').join(__dirname,'../src/core/world.js'),'utf8');
const old=`{const P=gg.attributes.position,col=new Float32Array(P.count*3);
for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,H(x,z));
const d=Math.abs(x-tx(z))+Math.sin(x*1.3)*Math.sin(z*1.1)*.5,k0=Math.min(sm(1.6,3.4,d),x<-84?sm(1.6,3.4,Math.abs(z-PZ12(x))+Math.sin(x*1.3)*Math.sin(z*1.1)*.5):1),pd=Math.abs(z-AZ),k=(x>tx(AZ)&&x<AX-6&&pd<1.9)?k0*sm(.9,1.9,pd):k0,n=.5+.5*Math.sin(x*.4)*Math.sin(z*.37);`;
function evaluate(reference){
 const math=Object.create(Math);let calls=0;math.sin=(x)=>{calls++;return Math.sin(x)};
 const definitions=source.slice(source.indexOf('const sm='),source.indexOf('// The packaged Android WebView'));
 let loop=source.slice(source.indexOf('{const P=gg.attributes.position,col='),source.indexOf("addTerrainTiles(T,sc,gg,new T.MeshStandardMaterial({map:gt"));
 if(reference)loop=old+loop.slice(loop.indexOf('col[i*3]='));
 const gg=new T.PlaneGeometry(280,270,200,190);gg.rotateX(-Math.PI/2);gg.translate(0,0,-90);
 vm.runInNewContext(definitions+';'+loop,{Math:math,T,gg});
 return {calls,gg};
}
test('base terrain color rows reuse exact authored samples without changing vertex or normal data',()=>{
 const original=evaluate(true),candidate=evaluate(false);
 for(const key of ['position','color','normal'])assert.deepEqual(Buffer.from(candidate.gg.attributes[key].array.buffer),Buffer.from(original.gg.attributes[key].array.buffer));
 console.log('base terrain vertices',candidate.gg.attributes.position.count,'sin calls',original.calls,'->',candidate.calls);
 assert(candidate.calls<original.calls*.85);
});

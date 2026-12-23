const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),T=require('../vendor/three-r128.min.js');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-06.js'),'utf8'),base='const bmat=(rx,ry)=>{const t=brickT.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return mat(0xffffff,.95,{map:t})};';
const cache=src.slice(src.indexOf('const brickMaterials='),src.indexOf('const trkT='));
const city=src.slice(src.indexOf('const CT=new T.Group()'),src.indexOf('for(let t=-HX;t<=HX'));
function construct(build){
 const sc=new T.Scene(),brickT=new T.Texture({width:128,height:128}),mat=(c,r=.9,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:r},o)),other=mat(0x444444),sign=new T.Texture({width:256,height:64});
 brickT.encoding=T.sRGBEncoding;brickT.wrapS=brickT.wrapT=T.RepeatWrapping;
 const ctx=vm.createContext({T,brickT,mat,wood:other,gold:other,terra:other,stD:other,flagM:other,saf:other,dark:other,YX:4,YH:5,YZ:6,sc,signT:()=>sign,sh:o=>o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true}})});
 vm.runInContext(build+'\n'+city,ctx);
 sc.updateMatrixWorld(true);
 const mats=new Set(),textures=new Set(),rows=[];
 sc.traverse(o=>{if(!o.isMesh)return;const m=o.material,t=m.map;if(t?.image===brickT.image){mats.add(m);textures.add(t)}rows.push({name:o.type,matrix:o.matrixWorld.toArray(),shadow:[o.castShadow,o.receiveShadow],geo:{attrs:Object.fromEntries(Object.entries(o.geometry.attributes).map(([k,a])=>[k,Array.from(a.array)])),index:o.geometry.index?Array.from(o.geometry.index.array):null,groups:o.geometry.groups,instances:o.isInstancedMesh?Array.from(o.instanceMatrix.array):null},m:{color:m.color.getHex(),roughness:m.roughness,metalness:m.metalness,repeat:t?.repeat.toArray(),encoding:t?.encoding,wrap:[t?.wrapS,t?.wrapT],filter:[t?.minFilter,t?.magFilter],offset:t?.offset.toArray(),image:t?.image}})});
 return {rows,mats:mats.size,textures:textures.size,ctx}
}
test('city repeat-material cache preserves actual construction geometry/transforms and sampler properties; 37→12 allocations',()=>{
 const a=construct(base),b=construct(cache);assert.equal(a.rows.length,101);assert.deepEqual(a.rows,b.rows);assert.deepEqual([a.mats,a.textures],[37,37]);assert.deepEqual([b.mats,b.textures],[12,12]);
 const v=vm.runInContext('bmat(1.1,2.2)===bmat(1.1,2.2) && bmat(1.1,2.2)!==bmat(1.1,2.3) && bmat(1.1,2.2)!==bmat(1.2,2.2)',b.ctx);assert(v);
});

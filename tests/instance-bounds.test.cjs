const test=require('node:test'),assert=require('node:assert/strict'),T=require('../vendor/three-r128.min.js');
const {setStaticInstanceBounds}=require('../src/core/instance-bounds.js');
test('static bounds enclose every stock and wind-displaced transformed vertex, share all source buffers, preserve instance order and source bounds',()=>{
 const g=new T.ConeGeometry(2,6,6).translate(0,3,0);g.computeBoundingSphere();
 const original=g.boundingSphere.clone(),m=new T.MeshStandardMaterial(),mesh=new T.InstancedMesh(g,m,4),obj=new T.Object3D(),v=new T.Vector3(),mat=new T.Matrix4();
 for(let i=0;i<4;i++){obj.position.set(i*331,12-i*2,-i*332);obj.rotation.set(.2*i,.7*i,-.13*i);obj.scale.set(i===3?0:2+i,3+i,.3+i);obj.updateMatrix();mesh.setMatrixAt(i,obj.matrix);mesh.setColorAt(i,new T.Color(i/4,.3,.8))}
 const matrices=Array.from(mesh.instanceMatrix.array),colors=Array.from(mesh.instanceColor.array);
 assert(setStaticInstanceBounds(T,mesh,.025));assert(mesh.frustumCulled);assert.notEqual(mesh.geometry,g);assert(g.boundingSphere.equals(original));assert.deepEqual(Array.from(mesh.instanceMatrix.array),matrices);assert.deepEqual(Array.from(mesh.instanceColor.array),colors);
 for(const [k,a] of Object.entries(g.attributes))assert.equal(mesh.geometry.attributes[k],a);
 assert.equal(mesh.geometry.index,g.index);assert.deepEqual(mesh.geometry.groups,g.groups);assert.deepEqual(mesh.geometry.drawRange,g.drawRange);
 for(let i=0;i<mesh.count;i++){mesh.getMatrixAt(i,mat);for(let k=0;k<g.attributes.position.count;k++){const a=g.attributes.position;for(const sx of [-1,0,1])for(const sz of [-1,0,1]){const y=a.getY(k);v.set(a.getX(k)+sx*.025*y,y,a.getZ(k)+sz*.025*y).applyMatrix4(mat);assert(mesh.geometry.boundingBox.containsPoint(v));assert(mesh.geometry.boundingSphere.containsPoint(v))}}}
});
test('empty pack stays on original geometry with original fallback',()=>{const g=new T.BoxGeometry(),mesh=new T.InstancedMesh(g,new T.MeshBasicMaterial(),0);mesh.frustumCulled=false;assert.equal(setStaticInstanceBounds(T,mesh),false);assert.equal(mesh.geometry,g);assert(!mesh.frustumCulled)});

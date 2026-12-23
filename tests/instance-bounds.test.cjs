const test=require('node:test'),assert=require('node:assert/strict'),T=require('../vendor/three-r128.min.js');
const {setStaticInstanceBounds,compactCollapsedInstances}=require('../src/core/instance-bounds.js');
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

test('compact only fully collapsed authored transforms; exact order, signed Float32 values, colors and partial-zero dimensions retained',()=>{
 const g=new T.BoxGeometry(),mesh=new T.InstancedMesh(g,new T.MeshStandardMaterial(),5),o=new T.Object3D();
 for(let i=0;i<5;i++){o.position.set(i+Math.PI,i,-i);o.rotation.set(.7*i,.3*i,.2*i);o.scale.set(...(i===1||i===3?[0,0,0]:i===2?[0,1,2]:[1,2,3]));o.updateMatrix();mesh.setMatrixAt(i,o.matrix);mesh.setColorAt(i,new T.Color(i*.1,.5,.8))}
 const m=Array.from(mesh.instanceMatrix.array),c=Array.from(mesh.instanceColor.array);
 assert.equal(compactCollapsedInstances(T,mesh),2);assert.equal(mesh.count,3);assert.equal(mesh.instanceMatrix.count,3);assert.equal(mesh.instanceColor.count,3);
 assert.deepEqual(Array.from(mesh.instanceMatrix.array),[0,2,4].flatMap(i=>m.slice(i*16,i*16+16)));
 assert.deepEqual(Array.from(mesh.instanceColor.array),[0,2,4].flatMap(i=>c.slice(i*3,i*3+3)));assert(setStaticInstanceBounds(T,mesh));
 const oldAttr=mesh.instanceMatrix;assert.equal(compactCollapsedInstances(T,mesh),0);assert.equal(oldAttr,mesh.instanceMatrix);
 const empty=new T.InstancedMesh(g,new T.MeshStandardMaterial(),1);o.scale.setScalar(0);o.updateMatrix();empty.setMatrixAt(0,o.matrix);assert.equal(compactCollapsedInstances(T,empty),1);assert.equal(empty.count,0);assert.equal(empty.instanceMatrix.array.length,0)
});

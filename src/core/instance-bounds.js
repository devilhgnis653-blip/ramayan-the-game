// Three r128 tests geometry.boundingSphere for every mesh, including instanced
// meshes. A pack-local wrapper shares GPU attributes with the source geometry,
// but has bounds enclosing every *stored Float32* instance transform. Never
// dispose a wrapper independently of its shared attributes.
function setStaticInstanceBounds(T,mesh,windAmplitude=0){
 const g=mesh.geometry;
 if(!mesh.count||!Number.isFinite(windAmplitude)||!g.attributes.position)return false;
 const local=new T.Box3().setFromBufferAttribute(g.attributes.position);
 if(local.isEmpty())return false;
 // Wind changes local x/z by at most amplitude * abs(vertex.y).
 const padding=Math.abs(windAmplitude)*Math.max(Math.abs(local.min.y),Math.abs(local.max.y));
 local.min.x-=padding;local.max.x+=padding;local.min.z-=padding;local.max.z+=padding;
 const box=new T.Box3(),instanceBox=new T.Box3(),matrix=new T.Matrix4();
 for(let i=0;i<mesh.count;i++){
  mesh.getMatrixAt(i,matrix);
  instanceBox.copy(local).applyMatrix4(matrix);box.union(instanceBox);
 }
 if(![...box.min.toArray(),...box.max.toArray()].every(Number.isFinite))return false;
 // Tolerate GPU Float32 arithmetic at region-scale coordinates.
 box.expandByScalar(.01);
 const wrapped=new T.BufferGeometry();
 for(const [name,attribute] of Object.entries(g.attributes))wrapped.setAttribute(name,attribute);
 wrapped.setIndex(g.index);
 for(const group of g.groups)wrapped.addGroup(group.start,group.count,group.materialIndex);
 wrapped.setDrawRange(g.drawRange.start,g.drawRange.count);
 wrapped.boundingBox=box;wrapped.boundingSphere=box.getBoundingSphere(new T.Sphere());
 mesh.geometry=wrapped;mesh.frustumCulled=true;
 return true;
}
if(typeof module!=='undefined')module.exports={setStaticInstanceBounds};

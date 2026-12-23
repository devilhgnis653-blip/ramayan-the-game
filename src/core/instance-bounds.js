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
// Instance callbacks can intentionally set all three axes to zero to hide
// authored scenery in mission clearings. R128 still submits those collapsed
// triangles unless compacted. Call only after original callbacks/RNG finish,
// before upload. Preserve every nondegenerate matrix/color in original order.
function compactCollapsedInstances(T,mesh){
 const m=mesh.instanceMatrix.array,c=mesh.instanceColor?.array,keep=[];
 for(let i=0;i<mesh.count;i++){const k=i*16;
  if(m[k]===0&&m[k+1]===0&&m[k+2]===0&&m[k+4]===0&&m[k+5]===0&&m[k+6]===0&&m[k+8]===0&&m[k+9]===0&&m[k+10]===0)continue;
  keep.push(i)
 }
 const old=mesh.count;if(keep.length===old)return 0;
 const matrices=new Float32Array(keep.length*16),colors=c?new Float32Array(keep.length*3):null;
 for(let i=0;i<keep.length;i++){const k=keep[i];matrices.set(m.subarray(k*16,k*16+16),i*16);if(colors)colors.set(c.subarray(k*3,k*3+3),i*3)}
 const matrixAttribute=new T.InstancedBufferAttribute(matrices,16);matrixAttribute.setUsage(mesh.instanceMatrix.usage);mesh.instanceMatrix=matrixAttribute;
 if(colors){const colorAttribute=new T.InstancedBufferAttribute(colors,3);colorAttribute.setUsage(mesh.instanceColor.usage);mesh.instanceColor=colorAttribute}
 mesh.count=keep.length;return old-keep.length;
}
if(typeof module!=='undefined')module.exports={setStaticInstanceBounds,compactCollapsedInstances};

const assert=require('node:assert/strict'),test=require('node:test'),T=require('../vendor/three-r128.min.js');
const {splitTerrainGeometry,addTerrainTiles}=require('../src/core/terrain.js');
function verify(T,g,tiles){
 const {widthSegments:sx,heightSegments:sz}=g.parameters,stride=sx+1,visited=new Uint8Array(sx*sz);let count=0,vertices=0;
 for(const {geo,x0,z0,nx,nz} of tiles){
  const ns=nx+1;
  for(let z=0;z<=nz;z++)for(let x=0;x<=nx;x++){
   const src=(z0+z)*stride+x0+x,dst=z*ns+x;
   for(const [n,a] of Object.entries(g.attributes)){const b=geo.attributes[n];assert.equal(a.itemSize,b.itemSize);assert.equal(a.normalized,b.normalized);for(let k=0;k<a.itemSize;k++)assert(Object.is(a.array[src*a.itemSize+k],b.array[dst*a.itemSize+k]),n+' vertex '+src)}
  }
  for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){
   const cell=(z0+z)*sx+x0+x;assert.equal(visited[cell]++,0);
   for(let k=0;k<6;k++){const local=geo.index.array[(z*nx+x)*6+k],global=(z0+Math.floor(local/ns))*stride+x0+local%ns;assert.equal(global,g.index.array[cell*6+k])}
  }
  const p=geo.attributes.position,box=geo.boundingBox,sphere=geo.boundingSphere;
  for(let k=0;k<p.count;k++){const v=new T.Vector3(p.getX(k),p.getY(k),p.getZ(k));assert(box.containsPoint(v));assert(v.distanceTo(sphere.center)<=sphere.radius+1e-7)}
  count+=geo.index.count;vertices+=p.count;
 }
 assert.equal(count,g.index.count);assert(visited.every(x=>x===1));return {count,vertices};
}
test('all five authored plane grid dimensions preserve original attributes, seams and per-cell triangle order',()=>{
 for(const [w,h,sx,sz] of [[280,270,200,190],[940,320,376,128],[332,1089,133,432],[315,1285,126,514],[932,390,233,98]]){
  const g=new T.PlaneGeometry(w,h,sx,sz);g.rotateX(-Math.PI/2);g.translate(-150,0,200);
  const p=g.attributes.position,c=new Float32Array(p.count*3);
  for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k);p.setY(k,Math.sin(x*.08)+Math.cos(z*.07));c[k*3]=.4+Math.sin(x*.2)*.1;c[k*3+1]=.31;c[k*3+2]=.18+Math.cos(z*.2)*.05}
  g.setAttribute('color',new T.BufferAttribute(c,3));g.computeVertexNormals();const tiles=splitTerrainGeometry(T,g);
  const r=verify(T,g,tiles);assert(tiles.length>1);assert(r.vertices/g.attributes.position.count<1.13);assert.equal(r.count/3,sx*sz*2);
 }
});
test('tiles share unchanged receive-only material and parent-transform semantics',()=>{
 const p=new T.Group(),g=new T.PlaneGeometry(150,160,6,8),m=new T.MeshStandardMaterial({polygonOffset:true,polygonOffsetFactor:4,polygonOffsetUnits:4});p.position.set(10,-2,30);
 const n=addTerrainTiles(T,p,g,m,'fixture');assert.equal(n,p.children.length);assert(n>1);
 for(const t of p.children){assert.equal(t.material,m);assert(t.receiveShadow);assert(!t.castShadow);assert(t.frustumCulled);assert.deepEqual(t.position.toArray(),[0,0,0]);assert(t.geometry.boundingSphere)}
});

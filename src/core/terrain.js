/* Slice a finished authored indexed plane into spatial meshes. Never resample
 * elevations, colors, UVs or seam normals: all come from the source buffers.
 * Tiles are opaque and receive (but do not cast) shadows, so Three r128's mesh
 * frustum test can safely reject off-camera tiles with exact bounds. */
function splitTerrainGeometry(T,source,tileMeters=120){
 const {width,height,widthSegments:sx,heightSegments:sz}=source.parameters;
 if(!Number.isFinite(tileMeters)||tileMeters<=0||!Number.isInteger(sx)||!Number.isInteger(sz)||sx<1||sz<1||source.index.count!==sx*sz*6)throw new Error('Expected an indexed authored terrain plane');
 const stride=sx+1,stepX=Math.max(1,Math.floor(tileMeters*sx/width)),stepZ=Math.max(1,Math.floor(tileMeters*sz/height)),tiles=[];
 const attributes=Object.entries(source.attributes);
 for(const [name,a] of attributes)if(a.isInterleavedBufferAttribute||a.count!==stride*(sz+1))throw Error('Unsupported terrain attribute '+name);
 for(let z0=0;z0<sz;z0+=stepZ)for(let x0=0;x0<sx;x0+=stepX){
  const nx=Math.min(stepX,sx-x0),nz=Math.min(stepZ,sz-z0),ns=nx+1,count=ns*(nz+1),geo=new T.BufferGeometry();
  for(const [name,a] of attributes){
   const k=a.itemSize,out=new a.array.constructor(count*k);
   for(let z=0;z<=nz;z++){const start=((z0+z)*stride+x0)*k;out.set(a.array.subarray(start,start+ns*k),z*ns*k)}
   geo.setAttribute(name,new T.BufferAttribute(out,k,a.normalized));
  }
  const idx=count<=65536?new Uint16Array(nx*nz*6):new Uint32Array(nx*nz*6);
  for(let z=0;z<nz;z++)for(let x=0;x<nx;x++)for(let k=0;k<6;k++){
   const v=source.index.array[((z0+z)*sx+x0+x)*6+k],lz=Math.floor(v/stride)-z0,lx=v%stride-x0;
   if(lx<0||lx>nx||lz<0||lz>nz)throw Error('Unexpected terrain index ordering');
   idx[(z*nx+x)*6+k]=lz*ns+lx;
  }
  geo.setIndex(new T.BufferAttribute(idx,1));geo.computeBoundingBox();geo.computeBoundingSphere();
  tiles.push({geo,x0,z0,nx,nz});
 }
 return tiles
}
function addTerrainTiles(T,parent,geometry,material,label){
 const tiles=splitTerrainGeometry(T,geometry);
 for(const {geo,x0,z0,nx,nz} of tiles){
  const mesh=new T.Mesh(geo,material);mesh.receiveShadow=true;mesh.castShadow=false;
  mesh.name='terrain:'+label+':'+x0+','+z0;
  mesh.userData.terrain={label,x0,z0,nx,nz};
  parent.add(mesh);
 }
 // Source was never uploaded; release its references when the caller's scope
 // exits. Copied tile buffers own their vertices and materials remain shared.
 return tiles.length
}
if(typeof module!=='undefined'&&module.exports)module.exports={splitTerrainGeometry,addTerrainTiles};

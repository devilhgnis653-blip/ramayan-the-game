/* Optional local paired browser diagnostic. Build current dist and supply the
 * exact pre-tiling static export. Does not play missions or measure phone FPS. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
if(!baseline)throw Error('Usage: node tests/browser-terrain-parity.cjs /path/to/baseline-static-export [candidate-export]');
const fixture=String.raw`
window.__terrainParity=[];
const __splitTerrainOriginal=splitTerrainGeometry;
splitTerrainGeometry=function(T,g,...args){
 const tiles=__splitTerrainOriginal(T,g,...args),{widthSegments:sx,heightSegments:sz}=g.parameters,stride=sx+1,visited=new Uint8Array(sx*sz);let vertices=0,triangles=0,mismatches=0;
 for(const {geo,x0,z0,nx,nz} of tiles){const ns=nx+1;
  for(let z=0;z<=nz;z++)for(let x=0;x<=nx;x++){
   const src=(z0+z)*stride+x0+x,dst=z*ns+x;
   for(const [name,a] of Object.entries(g.attributes)){const out=geo.attributes[name];for(let k=0;k<a.itemSize;k++)if(!Object.is(a.array[src*a.itemSize+k],out.array[dst*a.itemSize+k]))mismatches++}
  }
  for(let z=0;z<nz;z++)for(let x=0;x<nx;x++){const cell=(z0+z)*sx+x0+x;if(visited[cell]++)mismatches++;for(let k=0;k<6;k++){const q=geo.index.array[(z*nx+x)*6+k],source=(z0+Math.floor(q/ns))*stride+x0+q%ns;if(source!==g.index.array[cell*6+k])mismatches++}}
  vertices+=geo.attributes.position.count;triangles+=geo.index.count/3;
 }
 if(!visited.every(v=>v===1))mismatches++;window.__terrainParity.push({sx,sz,tiles:tiles.length,vertices,originalVertices:g.attributes.position.count,triangles,originalTriangles:g.index.count/3,mismatches});
 return tiles
};`;
const poses=[
 ['M1 spawn','base',0,0,0],['M2 Gurukul','gurukul',0,0,Math.PI/2],['M12 west','west',-650,0,Math.PI/2],
 ['M13 south','south',0,780,Math.PI],['M14 south','dandaka',0,1930,Math.PI],['M15 east','yaksha',900,0,-Math.PI/2],
 ['West terrain join','fixed',-140,-92,Math.PI/2],['South join','fixed',20,39,Math.PI],['Dandaka join','fixed',150,1105,Math.PI],
 ['Yaksha join','fixed',333,2300,-Math.PI/2]
];
async function measure(browser,root,probe){
 const ctx=await browser.newContext({viewport:{width:360,height:240},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const page=await ctx.newPage(),errors=[],blocked=[];
 page.on('pageerror',e=>errors.push(e.message));
 // Same seeded Math.random in both isolated fixtures for the original M3 sand
 // texture. No production source or player progress is changed by this test.
 await page.addInitScript(()=>{let x=4523;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);let body=fs.readFileSync(f);if(probe&&f.endsWith('/src/core/terrain.js'))body=Buffer.concat([body,Buffer.from(fixture)]);return r.fulfill({body,contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})});
 const t=Date.now();await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});const startup=Date.now()-t;
 const result=await page.evaluate(poses=>{
  const terrain=[];sc.traverse(o=>{if(o.isMesh&&(o.userData.terrain||[200,376,133,126,233].includes(o.geometry?.parameters?.widthSegments)&&o.geometry?.parameters?.heightSegments>90))terrain.push(o)});
  let terrainDraws=0,terrainTriangles=0;
  for(const o of terrain)o.onBeforeRender=()=>{terrainDraws++;terrainTriangles+=o.geometry.index.count/3};
  const g14=M14.dbg().G,g15=M15.dbg().VM.g.parent,gl=rn.getContext(),out=[];
  for(const [name,type,x0,z0,yaw] of poses){
   let x=x0,z=z0;if(type==='base')x=tx(0);else if(type==='gurukul'){x=KX+17;z=KZ}else if(type==='west')z=PZ12(x);else if(type==='south')x=PX13(z);else if(type==='dandaka')x=PX14(z);else if(type==='yaksha')z=PZ15(x);
   const y=H(x,z)+1.7;cam.position.set(x,y,z);cam.rotation.set(-.12,yaw,0);cam.updateMatrixWorld(true);g14.visible=z>1040;g15.visible=x>300&&z>2200;
   sun.position.set(x+35,y+55,z+22);sun.target.position.set(x,y,z);sun.target.updateMatrixWorld();
   terrainDraws=terrainTriangles=0;rn.render(sc,cam);
   const p=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,p);
   let bin='';for(let i=0;i<p.length;i+=16384)bin+=String.fromCharCode(...p.subarray(i,i+16384));
   out.push({name,x,y,z,yaw,draw:rn.info.render.calls,triangles:rn.info.render.triangles,terrainDraws,terrainTriangles,geometries:rn.info.memory.geometries,textures:rn.info.memory.textures,pixels:btoa(bin),width:gl.drawingBufferWidth,height:gl.drawingBufferHeight})
  }
  return {proof:window.__terrainParity||[],terrainCount:terrain.length,seed,colliders:cols.length,poses:out}
 },poses);
 await ctx.close();assert.equal(errors.length,0,errors.join('\n'));assert.equal(blocked.length,0,blocked.join('\n'));return {...result,startup};
}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const a=await measure(b,baseline,false);console.log('BASE',JSON.stringify({startup:a.startup,terrainCount:a.terrainCount,seed:a.seed,colliders:a.colliders,poses:a.poses.map(({pixels,...p})=>p)}));
 const c=await measure(b,candidate,true);console.log('CANDIDATE geometry parity',JSON.stringify(c.proof));assert.equal(c.proof.length,5);assert(c.proof.every(x=>x.mismatches===0&&x.triangles===x.originalTriangles));assert.equal(a.seed,c.seed);assert.equal(a.colliders,c.colliders);
 for(let i=0;i<a.poses.length;i++){
  const old=a.poses[i],cur=c.poses[i];assert.equal(old.name,cur.name);assert.equal(old.width,cur.width);assert.equal(old.height,cur.height);
  const p=Buffer.from(old.pixels,'base64'),q=Buffer.from(cur.pixels,'base64');let different=0,max=0,major=0,absolute=0;
  for(let j=0;j<p.length;j+=4){let d=0;for(let k=0;k<4;k++){const z=Math.abs(p[j+k]-q[j+k]);d=Math.max(d,z);absolute+=z}if(d)different++;if(d>2)major++;max=Math.max(max,d)}
  assert(cur.terrainTriangles<old.terrainTriangles,'Terrain culling regressed at '+old.name);assert(cur.triangles<old.triangles,'Total triangle workload did not improve at '+old.name);
  // Same renderer, exact source buffers: allow only tiny raster-rounding differences.
  assert(major<=Math.ceil(old.width*old.height*.0001)&&max<=16&&absolute/p.length<.01,'Visual parity regressed at '+old.name);
  console.log('POSE',JSON.stringify({name:old.name,pixels:old.width*old.height,different,major,max,meanChannelAbs:absolute/p.length,oldDraw:old.draw,newDraw:cur.draw,oldTriangles:old.triangles,newTriangles:cur.triangles,oldTerrainDraws:old.terrainDraws,newTerrainDraws:cur.terrainDraws,oldTerrainTriangles:old.terrainTriangles,newTerrainTriangles:cur.terrainTriangles,oldGeometries:old.geometries,newGeometries:cur.geometries}));
 }
 console.log('STARTUP candidate single sample',c.startup,'terrain meshes',c.terrainCount);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

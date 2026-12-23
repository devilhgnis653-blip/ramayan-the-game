/* Full-world paired render and actual allocation fixture; test-only exports of
 * authored static brick texture and day/night lighting expressions. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
if(!baseline)throw Error('Usage: node tests/browser-city-material-parity.cjs /path/to/pre-cache-static-export [candidate-export]');
const poses=[
 ['West gate daylight',-34,3,-Math.PI/2,0],['South wall daylight',0,36,0,0],
 ['East rear daylight',33,0,Math.PI/2,0],['Above palace daylight',12,18,Math.PI/4,0,9],
 ['West gate night',-34,3,-Math.PI/2,1],['South wall night',0,36,0,1],
 ['East rear night',33,0,Math.PI/2,1],['Above palace night',12,18,Math.PI/4,1,9],
 ['Twilight west',-34,3,-Math.PI/2,.5]
];
async function measure(browser,root){
 const ctx=await browser.newContext({viewport:{width:360,height:240},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const p=await ctx.newPage(),errors=[],blocked=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{let x=4523;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}});
 await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const pathname=u.pathname==='/'?'index.html':u.pathname, f=path.join(root,pathname);let body=fs.readFileSync(f);
  if(pathname.endsWith('/mission-06.js')){body=Buffer.from(body.toString().replace('const bmat=(rx,ry)=>','window.__auditBrick=brickT;\nconst bmat=(rx,ry)=>'))}
  if(pathname.endsWith('/mission-08.js')){const s=body.toString(),light=s.slice(s.indexOf('sc.background.copy(dayC)'),s.indexOf('if(M.flash>0)'));assert(light.includes('sun.intensity')&&light.includes('stars.visible'));body=Buffer.from(s.replace('function anim(t,dt){','window.__auditLighting=(k,t)=>{'+light+'};\nfunction anim(t,dt){'))}
  return r.fulfill({body,contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})
 });
 await p.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});
 const result=await p.evaluate(poses=>{
  sc.updateMatrixWorld(true);const materials=new Set(),textures=new Set(),objects=[],brick=window.__auditBrick,rows=[];
  sc.traverse(o=>{if(!o.isMesh||o.material?.map?.image!==brick.image)return;objects.push(o);const m=o.material,t=m.map;materials.add(m);textures.add(t);
   rows.push({type:o.type,matrix:o.matrixWorld.toArray(),cast:o.castShadow,receive:o.receiveShadow,geos:Object.fromEntries(Object.entries(o.geometry.attributes).map(([n,a])=>[n,Array.from(a.array)])),index:o.geometry.index?Array.from(o.geometry.index.array):null,groups:o.geometry.groups,instances:o.isInstancedMesh?Array.from(o.instanceMatrix.array):null,mat:{color:m.color.getHex(),roughness:m.roughness,metalness:m.metalness,side:m.side,opacity:m.opacity,transparent:m.transparent},tex:{repeat:t.repeat.toArray(),offset:t.offset.toArray(),center:t.center.toArray(),rotation:t.rotation,encoding:t.encoding,wrapS:t.wrapS,wrapT:t.wrapT,minFilter:t.minFilter,magFilter:t.magFilter,anisotropy:t.anisotropy,flipY:t.flipY,generatemips:t.generateMipmaps}})
  });
  const px=Array.from(brick.image.getContext('2d').getImageData(0,0,brick.image.width,brick.image.height).data);
  const gl=rn.getContext(),out=[];let visibleBricks=0,shadowBricks=0;for(const o of objects)o.onBeforeRender=()=>visibleBricks++;
  const direct=rn.renderBufferDirect;rn.renderBufferDirect=function(camera,scene,geometry,material,object,group){if(camera===sun.shadow.camera&&objects.includes(object))shadowBricks++;return direct.apply(this,arguments)};
  rn.shadowMap.enabled=true;rn.shadowMap.autoUpdate=true;U.value=2.71;
  for(const [name,dx,dz,yaw,k,lift] of poses){const x=YX+dx,z=YZ+dz,y=H(x,z)+(lift||1.7);
   cam.position.set(x,y,z);cam.rotation.set(-.12,yaw,0);cam.updateMatrixWorld(true);
   window.__auditLighting(k,2.71);
   sun.position.set(x+35,y+55,z+22);sun.target.position.set(x,y,z);sun.target.updateMatrixWorld();visibleBricks=shadowBricks=0;rn.render(sc,cam);
   const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);
   let bin='';for(let i=0;i<a.length;i+=16384)bin+=String.fromCharCode(...a.subarray(i,i+16384));
   out.push({name,k,visibleBricks,shadowBricks,draw:rn.info.render.calls,triangles:rn.info.render.triangles,uploadedTextures:rn.info.memory.textures,pixels:btoa(bin)})
  }
  return {seed,colliders:cols.length,brickMeshes:objects.length,materials:materials.size,textures:textures.size,rows,px,poses:out}
 },poses);
 await ctx.close();assert.equal(errors.length,0,errors.join(';'));assert.equal(blocked.length,0);return result;
}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const a=await measure(b,baseline),c=await measure(b,candidate);assert.equal(a.seed,c.seed);assert.equal(a.colliders,c.colliders);assert.equal(a.brickMeshes,c.brickMeshes);assert.deepEqual(a.rows,c.rows);assert.deepEqual(a.px,c.px);assert.deepEqual([a.materials,a.textures,c.materials,c.textures],[37,37,12,12]);
 console.log('ALLOCATIONS',JSON.stringify({brickMeshes:a.brickMeshes,oldMaterials:a.materials,newMaterials:c.materials,oldTextures:a.textures,newTextures:c.textures,canvasSha256:crypto.createHash('sha256').update(Buffer.from(a.px)).digest('hex')}));
 for(let i=0;i<a.poses.length;i++){const x=a.poses[i],y=c.poses[i],p=Buffer.from(x.pixels,'base64'),q=Buffer.from(y.pixels,'base64');assert(x.visibleBricks>0&&x.shadowBricks>0);assert.deepEqual([x.visibleBricks,x.shadowBricks,x.draw,x.triangles],[y.visibleBricks,y.shadowBricks,y.draw,y.triangles]);let difference=0,max=0;for(let k=0;k<p.length;k+=4){let d=0;for(let j=0;j<4;j++)d=Math.max(d,Math.abs(p[k+j]-q[k+j]));if(d)difference++;max=Math.max(max,d)}
  console.log('POSE',JSON.stringify({name:x.name,k:x.k,visibleBricks:x.visibleBricks,shadowBricks:x.shadowBricks,draw:x.draw,triangles:x.triangles,beforeUploadedTextures:x.uploadedTextures,afterUploadedTextures:y.uploadedTextures,difference,max}));assert.equal(difference,0,x.name+' pixel mismatch');
 }
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

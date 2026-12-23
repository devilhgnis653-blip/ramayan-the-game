/* Full-world exact humanoid-buffer and visible/shadow-render parity.
 * Test-only hook captures the eight factory base meshes before mission-specific
 * accessories/animations; no production world/pose state is modified. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
if(!baseline)throw Error('Usage: node tests/browser-human-geometry-parity.cjs /exact/pre-reuse/static-export');
const poses=[
 ['M4 Guru', 'B',-8,12,-Math.PI/2,0],
 ['M4 archers','B',0,10,-Math.PI/2,0],
 ['M5 river','S',8,23,Math.PI/2,0],
 ['M6 city south','Y',0,36,0,0],
 ['M6 city east','Y',33,0,Math.PI/2,0],
 ['M7 Guru mandap','V',10,3,Math.PI/2,0],
 ['M8 night garden','Q',-20,6,-Math.PI/2,1],
 ['M9 south escort court','Y',0,23,0,0],
 ['M11 Kewat raft','R',10,19,Math.PI/2,0],
 ['M12 Tapovan','T',12,2,Math.PI/2,0]
];
async function measure(browser,root){
 const ctx=await browser.newContext({viewport:{width:360,height:240},deviceScaleFactor:1,hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[],blocked=[];
 p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(()=>{window.__auditHumans=[];let x=4523;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}});
 await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);let body=fs.readFileSync(f);
  if(u.pathname.endsWith('/mission-04.js')){const s=body.toString(),old='g.add(dh,up);return{g,up,ra,la}}';assert(s.includes(old));body=Buffer.from(s.replace(old,'g.add(dh,up);window.__auditHumans.push([dh,to,hd,hr,e1,e2,ra.children[0],la.children[0]]);return{g,up,ra,la}}'))}
  if(u.pathname.endsWith('/mission-08.js')){const s=body.toString(),light=s.slice(s.indexOf('sc.background.copy(dayC)'),s.indexOf('if(M.flash>0)'));assert(light.includes('sun.intensity')&&light.includes('stars.visible'));body=Buffer.from(s.replace('function anim(t,dt){','window.__auditLighting=(k,t)=>{'+light+'};\nfunction anim(t,dt){'))}
  return r.fulfill({body,contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})
 });
 await p.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});
 const result=await p.evaluate(poses=>{
  sc.updateMatrixWorld(true);
  const humans=window.__auditHumans,meshes=humans.flat(),objects=new Set(meshes),geometries=new Set(meshes.map(o=>o.geometry)),rows=meshes.map(o=>({matrix:o.matrixWorld.toArray(),cast:o.castShadow,receive:o.receiveShadow,visible:o.visible,attrs:Object.fromEntries(Object.entries(o.geometry.attributes).map(([n,a])=>[n,Array.from(a.array)])),index:Array.from(o.geometry.index.array),groups:o.geometry.groups,material:{color:o.material.color.getHex(),roughness:o.material.roughness,metalness:o.material.metalness,side:o.material.side,opacity:o.material.opacity,transparent:o.material.transparent}}));
  const bytes=[...geometries].reduce((n,g)=>n+Object.values(g.attributes).reduce((a,b)=>a+b.array.byteLength,0)+g.index.array.byteLength,0);
  const gl=rn.getContext(),out=[];let visible=0,shadow=0;for(const o of meshes)o.onBeforeRender=()=>visible++;
  const direct=rn.renderBufferDirect;rn.renderBufferDirect=function(camera,scene,geometry,material,object,group){if(camera===sun.shadow.camera&&objects.has(object))shadow++;return direct.apply(this,arguments)};
  rn.shadowMap.enabled=true;rn.shadowMap.autoUpdate=true;U.value=2.71;
  const anchors={B:[BX,BZ],S:[SX,SZ],Y:[YX,YZ],V:[VX,VZ],Q:[QX,QZ],R:[RX,SZ],T:[M12X,M12Z]};
  for(const [name,type,dx,dz,yaw,k] of poses){const [ax,az]=anchors[type],x=ax+dx,z=az+dz,y=H(x,z)+1.7;cam.position.set(x,y,z);cam.rotation.set(-.12,yaw,0);cam.updateMatrixWorld(true);window.__auditLighting(k,2.71);sun.position.set(x+35,y+55,z+22);sun.target.position.set(x,y,z);sun.target.updateMatrixWorld();visible=shadow=0;rn.render(sc,cam);
   const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,a);let bin='';for(let i=0;i<a.length;i+=16384)bin+=String.fromCharCode(...a.subarray(i,i+16384));out.push({name,k,visible,shadow,draw:rn.info.render.calls,triangles:rn.info.render.triangles,uploaded:rn.info.memory.geometries,pixels:btoa(bin)})
  }
  return {seed,colliders:cols.length,humans:humans.length,baseMeshes:meshes.length,geometries:geometries.size,bytes,rows,poses:out};
 },poses);
 await ctx.close();assert.equal(errors.length,0,errors.join(';'));assert.equal(blocked.length,0,blocked.join(';'));return result;
}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const a=await measure(b,baseline),c=await measure(b,candidate);assert.equal(a.seed,c.seed);assert.equal(a.colliders,c.colliders);assert.equal(a.humans,c.humans);assert.deepEqual(a.rows,c.rows);assert.equal(a.baseMeshes,8*a.humans);assert.equal(a.geometries,7*a.humans);assert.equal(c.geometries,5);assert(c.bytes<a.bytes);
 console.log('ALLOCATIONS',JSON.stringify({humans:a.humans,baseMeshes:a.baseMeshes,oldGeometries:a.geometries,newGeometries:c.geometries,oldSourceBytes:a.bytes,newSourceBytes:c.bytes}));
 let visibleTotal=0,shadowTotal=0;
 for(let i=0;i<a.poses.length;i++){const x=a.poses[i],y=c.poses[i],p=Buffer.from(x.pixels,'base64'),q=Buffer.from(y.pixels,'base64');assert.deepEqual([x.visible,x.shadow,x.draw,x.triangles],[y.visible,y.shadow,y.draw,y.triangles]);visibleTotal+=x.visible;shadowTotal+=x.shadow;let diff=0,max=0;for(let j=0;j<p.length;j+=4){let d=0;for(let k=0;k<4;k++)d=Math.max(d,Math.abs(p[j+k]-q[j+k]));if(d)diff++;max=Math.max(max,d)}console.log('POSE',JSON.stringify({name:x.name,k:x.k,visible:x.visible,shadow:x.shadow,draw:x.draw,triangles:x.triangles,beforeUploaded:x.uploaded,afterUploaded:y.uploaded,diff,max}));assert.equal(diff,0,x.name+' pixel mismatch')}
 assert(visibleTotal>100&&shadowTotal>100);assert(c.poses.at(-1).uploaded<a.poses.at(-1).uploaded);
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

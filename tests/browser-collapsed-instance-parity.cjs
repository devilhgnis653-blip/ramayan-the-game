/* Local paired browser fixture: exact instance transforms and colors, shadow-enabled full-scene pixels and submission counts. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict'),crypto=require('crypto');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
if(!baseline)throw Error('Usage: node tests/browser-collapsed-instance-parity.cjs /path/to/baseline-static-export [candidate-export]');
const poses=[
 ['M1 spawn','base',0,0,0],['M2 Gurukul','gurukul',0,0,Math.PI/2],['M12 west','west',-650,0,Math.PI/2],
 ['M13 south','south',0,780,Math.PI],['M14 south','dandaka',0,1930,Math.PI],['M15 east','yaksha',900,0,-Math.PI/2],
 ['West terrain join','fixed',-140,-92,Math.PI/2],['South join','fixed',20,39,Math.PI],['Dandaka join','fixed',150,1105,Math.PI],
 ['Yaksha join','fixed',333,2300,-Math.PI/2],['M1 spawn rear','base',0,0,Math.PI],['M4 maidan','maidan',0,0,0]
];
async function measure(browser,root,probe){
 const ctx=await browser.newContext({viewport:{width:360,height:240},deviceScaleFactor:1,hasTouch:true,isMobile:true});
 const page=await ctx.newPage(),errors=[],blocked=[];
 page.on('pageerror',e=>errors.push(e.message));
 // Same seeded Math.random in both isolated fixtures for the original M3 sand
 // texture. No production source or player progress is changed by this test.
 await page.addInitScript(()=>{let x=4523;Math.random=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);let body=fs.readFileSync(f);return r.fulfill({body,contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})});
 const t=Date.now();await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});const startup=Date.now()-t;
 const result=await page.evaluate(poses=>{
  const packs=[];sc.traverse(o=>{if(o.isInstancedMesh)packs.push(o)});
  const packDigest=packs.map(o=>{const m=o.instanceMatrix.array,c=o.instanceColor?.array,keep=[];for(let i=0;i<o.count;i++){const k=i*16;if([0,1,2,4,5,6,8,9,10].some(j=>m[k+j]!==0))keep.push(i)}
  return {matrix:keep.flatMap(i=>Array.from(m.subarray(i*16,i*16+16))),color:c?keep.flatMap(i=>Array.from(c.subarray(i*3,i*3+3))):null,count:keep.length,cast:o.castShadow,receive:o.receiveShadow,position:Array.from(o.geometry.attributes.position.array)}
 });
 const instanceStats=packs.map((o,i)=>({i,count:o.count,visible:packDigest[i].count,bytes:o.instanceMatrix.array.byteLength+(o.instanceColor?.array.byteLength||0),triangles:o.geometry.index?o.geometry.index.count/3:o.geometry.attributes.position.count/3}));
 const topVisible=sc.children.filter(o=>o.isInstancedMesh).map(o=>packDigest[packs.indexOf(o)].matrix);
  let packDraws=0,packTriangles=0,shadowPackDraws=0,shadowPackTriangles=0;
  const orig=rn.renderBufferDirect;rn.renderBufferDirect=function(camera,scene,geometry,material,object,group){if(camera===sun.shadow.camera&&object.isInstancedMesh){shadowPackDraws++;shadowPackTriangles+=(geometry.index?geometry.index.count:geometry.attributes.position.count)*object.count/3}return orig.apply(this,arguments)};
  for(const o of packs)o.onBeforeRender=()=>{packDraws++;packTriangles+=(o.geometry.index?o.geometry.index.count:o.geometry.attributes.position.count)*o.count/3};
  rn.shadowMap.enabled=true;rn.shadowMap.autoUpdate=true;U.value=2.456;
  const g14=M14.dbg().G,g15=M15.dbg().VM.g.parent,gl=rn.getContext(),out=[];
  for(const [name,type,x0,z0,yaw] of poses){
   let x=x0,z=z0;if(type==='base')x=tx(0);else if(type==='gurukul'){x=KX+17;z=KZ}else if(type==='maidan'){x=BX;z=BZ+10}else if(type==='west')z=PZ12(x);else if(type==='south')x=PX13(z);else if(type==='dandaka')x=PX14(z);else if(type==='yaksha')z=PZ15(x);
   const y=H(x,z)+1.7;cam.position.set(x,y,z);cam.rotation.set(-.12,yaw,0);cam.updateMatrixWorld(true);g14.visible=z>1040;g15.visible=x>300&&z>2200;
   sun.position.set(x+35,y+55,z+22);sun.target.position.set(x,y,z);sun.target.updateMatrixWorld();
   packDraws=packTriangles=shadowPackDraws=shadowPackTriangles=0;U.value=out.length*1.731;rn.render(sc,cam);
   const p=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4);gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,p);
   let bin='';for(let i=0;i<p.length;i+=16384)bin+=String.fromCharCode(...p.subarray(i,i+16384));
   out.push({name,x,y,z,yaw,draw:rn.info.render.calls,triangles:rn.info.render.triangles,packDraws,packTriangles,shadowPackDraws,shadowPackTriangles,geometries:rn.info.memory.geometries,textures:rn.info.memory.textures,pixels:btoa(bin),width:gl.drawingBufferWidth,height:gl.drawingBufferHeight})
  }
  return {packs:packs.length,culled:packs.filter(o=>o.frustumCulled).length,packDigest,instanceStats,topVisible,seed,colliders:cols.length,poses:out}
 },poses);
 await ctx.close();assert.equal(errors.length,0,errors.join('\n'));assert.equal(blocked.length,0,blocked.join('\n'));return {...result,startup};
}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const a=await measure(b,baseline,false);console.log('BASE',JSON.stringify({startup:a.startup,packs:a.packs,culled:a.culled,poses:a.poses.map(({pixels,...p})=>p)}));
 const c=await measure(b,candidate,true);assert.equal(a.seed,c.seed);assert.equal(a.colliders,c.colliders);assert.deepEqual(a.packDigest,c.packDigest);
 assert.equal(a.packs,c.packs);
 const orig=a.instanceStats.reduce((n,x)=>n+x.count,0),visible=c.instanceStats.reduce((n,x)=>n+x.count,0);
 const origBytes=a.instanceStats.reduce((n,x)=>n+x.bytes,0),visibleBytes=c.instanceStats.reduce((n,x)=>n+x.bytes,0);
 assert(orig>visible);assert(c.instanceStats.every(x=>x.count===x.visible));
 assert.deepEqual(a.topVisible,c.topVisible);console.log('PACKS',JSON.stringify({packs:a.packs,orig,visible,origBytes,visibleBytes,changed:a.instanceStats.filter((x,i)=>x.count!==c.instanceStats[i].count).map(x=>({...x,newCount:c.instanceStats[x.i].count})),topVisibleHash:crypto.createHash('sha256').update(JSON.stringify(a.topVisible)).digest('hex')}));
 let oldTotal=0,newTotal=0;
 for(let i=0;i<a.poses.length;i++){
  const old=a.poses[i],cur=c.poses[i];assert.equal(old.name,cur.name);assert.equal(old.width,cur.width);assert.equal(old.height,cur.height);
  const p=Buffer.from(old.pixels,'base64'),q=Buffer.from(cur.pixels,'base64');let different=0,max=0,major=0,absolute=0;
  for(let j=0;j<p.length;j+=4){let d=0;for(let k=0;k<4;k++){const z=Math.abs(p[j+k]-q[j+k]);d=Math.max(d,z);absolute+=z}if(d)different++;if(d>2)major++;max=Math.max(max,d)}
  assert(cur.packTriangles<=old.packTriangles);assert(cur.shadowPackTriangles<=old.shadowPackTriangles);assert(cur.shadowPackDraws<=old.shadowPackDraws);assert(cur.draw<=old.draw);assert(cur.triangles<=old.triangles);oldTotal+=old.triangles;newTotal+=cur.triangles;
  // Same renderer, exact source buffers: allow only tiny raster-rounding differences.
  assert(major<=Math.ceil(old.width*old.height*.0001)&&max<=16&&absolute/p.length<.01,'Visual parity regressed at '+old.name);
  console.log('POSE',JSON.stringify({name:old.name,pixels:old.width*old.height,different,major,max,meanChannelAbs:absolute/p.length,oldDraw:old.draw,newDraw:cur.draw,oldTriangles:old.triangles,newTriangles:cur.triangles,oldPackDraws:old.packDraws,newPackDraws:cur.packDraws,oldPackTriangles:old.packTriangles,newPackTriangles:cur.packTriangles,oldShadowDraws:old.shadowPackDraws,newShadowDraws:cur.shadowPackDraws,oldShadowTriangles:old.shadowPackTriangles,newShadowTriangles:cur.shadowPackTriangles,oldGeometries:old.geometries,newGeometries:cur.geometries}));
 }
 assert(newTotal<oldTotal);console.log('TOTAL',oldTotal,newTotal,'STARTUP candidate single sample',c.startup);
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

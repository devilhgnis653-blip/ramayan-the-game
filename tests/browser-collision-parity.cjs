const fs=require('fs'),path=require('path'),assert=require('assert/strict');const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=process.argv[2]||path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
const p=await b.newPage({viewport:{width:390,height:720},hasTouch:true,isMobile:true,deviceScaleFactor:1});const errors=[],blocked=[];p.on('pageerror',e=>errors.push(e.message));await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort();}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);return r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'});});await p.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});
const result=await p.evaluate(()=>{
 const eq=(c,v)=>c[0]===v[0]&&c[1]===v[1]&&c[2]===v[2];
 const absentTrees=trees.filter(t=>!cols.some(c=>eq(c,[t.x,t.z,.3+t.h*.016+.15]))).length;
 const badRocks=rocks.filter(t=>t.s>.6&&(cols.some(c=>eq(c,[t.x,t.z,t.s*.9]))===inClear(t.x,t.z))).length;
 const logRows=[];for(const l of logs){const hidden=inClear(l.x,l.z),seg=[];for(let t=-l.len/2;t<=l.len/2;t+=.6){const v=[l.x+Math.cos(l.a)*t,l.z-Math.sin(l.a)*t,l.rad*.9];const present=cols.some(c=>eq(c,v));seg.push({v,present})}const mismatch=seg.filter(s=>s.present===hidden);if(mismatch.length)logRows.push({x:l.x,z:l.z,hidden,mismatch:mismatch.length,seg:mismatch})}
 const scenery=[];for(const o of sc.children){if(o.isInstancedMesh)scenery.push(Array.from(o.instanceMatrix.array));}
 const clone=new ColliderList(...cols.map(c=>c.slice()));
 const movingIndex=cols.findIndex(c=>cols.moving.has(c));clone.trackMoving(clone[movingIndex]);const grid=new OrderedCollisionGrid(clone);
 let probes=0,checks=0,legacy=0,mismatches=0;
 function probe(x,z){const b=grid.resolve(x,z);let nx=x,nz=z;for(const c of clone){const ax=nx-c[0],az=nz-c[1],r=c[2]+.4,d2=ax*ax+az*az;if(d2<r*r){const d=Math.sqrt(d2)||.001;nx=c[0]+ax/d*r;nz=c[1]+az/d*r}}if(!Object.is(nx,b[0])||!Object.is(nz,b[1]))mismatches++;probes++;checks+=b[2];legacy+=clone.length}
 for(let i=0;i<480;i++){const c=clone[(i*13)%clone.length];for(const a of[.03,1,2.3])probe(c[0]+a,c[1]-.27)}
 for(let i=0;i<80;i++)probe(-900+i*20,-96+i*31);
 const cf=clone[movingIndex];cf[0]=31.25;cf[1]=-120.5;probe(31.4,-120.7);
 const barrier=M13.dbg().B[0].cs.map(c=>clone[cols.indexOf(c)]);for(const c of barrier)clone.splice(clone.indexOf(c),1);for(const c of barrier)probe(c[0]+.1,c[1]+.1);clone.push(...barrier);for(const c of barrier)probe(c[0]+.1,c[1]+.1);
 const gateRocks=M15.dbg().RF.map(r=>[r.x,r.z,r.s*.95]);clone.push(...gateRocks);for(const c of gateRocks)probe(c[0]+.1,c[1]+.1);for(const c of gateRocks)clone.splice(clone.indexOf(c),1);for(const c of gateRocks)probe(c[0]+.1,c[1]+.1);
 return {index:{probes,checks,legacy,mismatches,rebuilds:grid.rebuilds,movingIndex},colliders:cols.length,colliderRows:Array.from(cols),absentTrees,badRocks,logRows,scenery,seed,geometryCount:sc.children.length-sc.children.filter(o=>o.userData.terrain).length+new Set(sc.children.filter(o=>o.userData.terrain).map(o=>o.userData.terrain.label)).size,pickups:sc.children.filter(o=>o.isGroup&&o.children.some(c=>c.isMesh&&c.geometry?.parameters?.height===14&&c.geometry?.parameters?.radiusTop===.22)).map(o=>[o.position.x,o.position.y,o.position.z])}
});assert.equal(errors.length,0);assert.equal(blocked.length,0);const crypto=require('crypto');result.matrixDigest=crypto.createHash('sha256').update(JSON.stringify(result.scenery)).digest('hex');delete result.scenery;result.colliderDigest=crypto.createHash('sha256').update(JSON.stringify(result.colliderRows)).digest('hex');delete result.colliderRows;const baseline=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/authored-collider-world.json'),'utf8'));for(const [key,value] of Object.entries(baseline))assert.deepEqual(result[key],value,key);assert.equal(result.index.mismatches,0);console.log(JSON.stringify(result));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

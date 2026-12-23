const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-13.js'),'utf8'),prior=src.replace('let debrisChanged=false;for(let i=0;i<NP;i++){if(PLf[i]>0){debrisChanged=true;','for(let i=0;i<NP;i++){if(PLf[i]>0){').replace('if(debrisChanged)pg.attributes.position.needsUpdate=true}','pg.attributes.position.needsUpdate=true}');
function simulate(source,mode='idle',frames=60){
 const NP=90,PPos=new Float32Array(NP*3),PVel=new Float32Array(NP*3),PLf=new Float32Array(NP),attr={version:0,set needsUpdate(v){if(v)this.version++}};for(let i=0;i<NP;i++)PPos[i*3+1]=-999;
 if(mode==='expiry'){PLf[0]=.07;PPos[1]=4;PVel[0]=1.2;PVel[1]=.2}
 let seed=47;const rb=(a,b)=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+(b-a)*seed/4294967296};
 const ctx={NP,PPos,PVel,PLf,pg:{attributes:{position:attr}},pn:0,rb,dt:.05};
 const burst=source.split('\n').find(l=>l.startsWith('function burst(')),start=source.includes('let debrisChanged=false;')?'let debrisChanged=false;for(let i=0;i<NP;i++)':'for(let i=0;i<NP;i++){if(PLf[i]>0)',line=source.split('\n').find(l=>l.startsWith(start));assert(line);
 vm.runInNewContext(burst+'\nfunction update(){'+line.slice(0,-1)+'}\n'+(mode==='burst'?'burst(3,4,5,16);':''),ctx);
 for(let i=0;i<frames;i++)vm.runInNewContext('update()',ctx);
 return {positions:Array.from(PPos),velocity:Array.from(PVel),life:Array.from(PLf),version:attr.version,pn:ctx.pn,seed};
}
test('inactive forest debris buffer no redundant dirty flags, positions unchanged',()=>{
 const a=simulate(prior),b=simulate(src);assert.deepEqual(a.positions,b.positions);assert.deepEqual(a.velocity,b.velocity);assert.deepEqual(a.life,b.life);assert.equal(a.version,60);assert.equal(b.version,0);
});
test('actual active particle burst, expiry write and renderer dirty flag remain correct',()=>{
 for(const mode of ['expiry','burst']){const a=simulate(prior,mode),b=simulate(src,mode);assert.deepEqual(a.positions,b.positions);assert.deepEqual(a.velocity,b.velocity);assert.deepEqual(a.life,b.life);assert.equal(a.pn,b.pn);assert.equal(a.seed,b.seed);assert.equal(a.version,60);assert(b.version>0&&b.version<60);console.log(mode,'dirty',a.version,b.version)}
 assert.equal(simulate(src,'expiry').version,2);assert.equal(simulate(src,'expiry').positions[1],-999);
 const a=simulate(prior,'burst',1),b=simulate(src,'burst',1);assert.deepEqual(a,b);assert.equal(b.version,1);
});
if(process.env.FOREST_DEBRIS_BASELINE)test('negative control equals exact prior mission13 source',()=>assert.equal(prior.replace(',groundY=H(x,z);g.position.set(x,groundY+y,z);sc.add(g);WS.push({g,x,z,y,groundY,',';g.position.set(x,H(x,z)+y,z);sc.add(g);WS.push({g,x,z,y,').replace('w.groundY+y','H(w.x,w.z)+y'),fs.readFileSync(path.join(process.env.FOREST_DEBRIS_BASELINE,'src/missions/mission-13.js'),'utf8')));

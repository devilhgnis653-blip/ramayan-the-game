const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const world=fs.readFileSync(new URL('../src/core/world.js','file://'+__filename),'utf8'),loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const ctx=vm.createContext({});vm.runInContext(world.slice(world.indexOf('function isPackagedAndroid('),world.indexOf('const pixelBudget=')),ctx);
const policy=(native,dpr)=>ctx.createRenderBudget(native,dpr);
const sample=(p,dt,frames,epoch)=>Array.from({length:frames},()=>p.observe(dt,epoch)).filter(v=>v!==null);
test('packaged Android fixed origin is narrowly detected; hosted browser retains DPR',()=>{
 const android='Mozilla/5.0 (Linux; Android 13; wv)';
 assert(ctx.isPackagedAndroid({origin:'https://appassets.androidplatform.net',pathname:'/assets/index.html'},android));
 for(const url of [{origin:'https://example.test',pathname:'/assets/index.html'},{origin:'https://appassets.androidplatform.net',pathname:'/other'}])assert(!ctx.isPackagedAndroid(url,android));
 assert(!ctx.isPackagedAndroid({origin:'https://appassets.androidplatform.net',pathname:'/assets/index.html'},'Desktop'));
 const p=policy(false,3);assert.equal(p.initial,1.5);assert.deepEqual(sample(p,.09,1000,1),[]);
 assert.equal(policy(true,.5).initial,.5);assert.equal(policy(true,3).initial,1);
});
test('sustained slow samples reduce only render ratio; fast samples recover gradually within bounds',()=>{
 const p=policy(true,3);p.observe(.05,1);
 assert.deepEqual(sample(p,.05,89,1),[]);assert.deepEqual(sample(p,.05,1,1),[.9]);
 assert.deepEqual(sample(p,.05,270,1),[.8,.7,.65]);assert.deepEqual(sample(p,.05,300,1),[]);
 assert.deepEqual(sample(p,.018,239,1),[]);assert.deepEqual(sample(p,.018,1,1),[.7]);
 assert.deepEqual(sample(p,.018,720,1),[.8,.9,1]);assert.deepEqual(sample(p,.018,480,1),[]);
 const low=policy(true,.75);low.observe(.05,1);assert.deepEqual(sample(low,.05,180,1),[.7,.65]);assert.deepEqual(sample(low,.018,480,1),[.7,.75]);
});
test('new mission, explicit interruption reset, invalid/large gap and neutral samples cannot lower ratio',()=>{
 const p=policy(true,2);p.observe(.05,1);sample(p,.05,89,1);assert.equal(p.observe(.5,1),null);assert.deepEqual(sample(p,.05,89,1),[]);p.reset();assert.deepEqual(sample(p,.05,90,1),[]);
 assert.deepEqual(sample(p,.05,90,2),[]);assert.equal(p.observe(.034,2),null);assert.deepEqual(sample(p,.05,89,2),[]);
 for(const value of [Infinity,NaN,0,-1]){assert.equal(p.observe(value,2),null);assert.deepEqual(sample(p,.05,89,2),[])}
 assert.equal(p.observe(.05,2),.9);
 assert.match(loop,/clock\.getDelta\(\),dt=Math\.min\(\.05,rawDt\)/);assert.match(loop,/gameContextRecovery\.recover\(\)\|\|!started\|\|document\.hidden\|\|gameplayPauseReasons\.size\)\{pixelBudget\.reset\(\);return\}/);assert.match(world,/function resize\(\)\{[^\n]*pixelBudget\.reset\(\);rn\.setSize/);
});

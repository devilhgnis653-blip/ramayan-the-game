const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const world=fs.readFileSync(process.env.WORLD_SOURCE||new URL('../src/core/world.js','file://'+__filename),'utf8'),loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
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
 assert.match(loop,/clock\.getDelta\(\),dt=Math\.min\(\.05,rawDt\)/);assert.match(loop,/const blocked=gameStartup\.failed\(\)\|\|gameContextRecovery\.recover\(\)\|\|!started\|\|document\.hidden\|\|gameplayPauseReasons\.size;[\s\S]*?if\(blocked\)\{pixelBudget\.reset\(\);return\}/);assert.match(world,/function resize\(\)\{[\s\S]*?pixelBudget\.reset\(\);rn\.setSize/);
});

test('duplicate resize notifications preserve render allocation and accumulated mobile budget samples',()=>{
 const calls=[],events={},renderer={setSize(...args){calls.push(['size',...args])}},cam={aspect:1,updateProjectionMatrix(){calls.push(['projection',this.aspect])}};
 const p=policy(true,3);
 const fixture=vm.createContext({innerWidth:844,innerHeight:390,pixelBudget:{reset(){calls.push(['reset']);p.reset()}},rn:renderer,cam,releaseWorldTouch(){calls.push(['release'])},addEventListener(n,f){events[n]=f}});
 vm.runInContext(world.slice(world.indexOf('let touchViewportWidth='),world.indexOf("$('go').onclick")),fixture);
 assert.deepEqual(calls,[['reset'],['size',844,390,false],['projection',844/390]]);
 calls.length=0;p.observe(.05,1);assert.deepEqual(sample(p,.05,89,1),[]);
 // The same viewport cannot invalidate the adaptive pixel budget, touch anchors,
 // renderer drawing-buffer allocation or camera projection.
 for(let i=0;i<60;i++)events.resize();
 assert.deepEqual(calls,[]);
 assert.equal(p.observe(.05,1),.9);
 sample(p,.05,89,1);
 fixture.innerWidth=390;fixture.innerHeight=844;events.resize();
 assert.deepEqual(calls,[['release'],['reset'],['size',390,844,false],['projection',390/844]]);
 // A true geometry change still resets the sample window, but not the current tier.
 assert.deepEqual(sample(p,.05,90,1),[]);assert.equal(p.observe(.05,1),.8);
 calls.length=0;events.resize();assert.deepEqual(calls,[]);
});

const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.resolve(__dirname,'../'+p),'utf8');
const loop=read('src/core/loop.js'),life=read('src/core/lifecycle.js'),world=read('src/core/world.js'),profiles=read('src/ui/profiles.js');
function fixture(){
 let now=0,last=null,serial=0,lost=false,drawWorks=true,reads=0,lossChecks=0,resets=0;
 const pending=new Map(),draws=[],samples=[],updates=[],anim=[],events={},nodes={};
 const element=(id)=>nodes[id]??=( {id,style:{},hidden:true,inert:false,events:{},addEventListener(n,f){(this.events[n]??=[]).push(f)},emit(n,e={}){this['on'+n]?.(e);for(const f of this.events[n]??[])f(e)},click(){this.emit('click')},focus(){},blur(){}} );
 const cv=element('c'),panel=element('gameContextRecovery'),body={children:[cv,panel,element('already')],classList:{add(){},remove(){}}};element('already').inert=true;
 const doc={hidden:false,pointerLockElement:null,body,addEventListener(n,f){(events['doc:'+n]??=[]).push(f)}};
 const rn={getContext:()=>({isContextLost(){lossChecks++;return lost}}),info:{render:{frame:0}},render(){draws.push(now);if(drawWorks)rn.info.render.frame++},setPixelRatio(){}};
 const ctx=vm.createContext({$:element,cv,document:doc,started:false,won:false,K:{},P:{x:0,z:0,vx:0,vz:0},drag:false,jid:null,lid:null,jx:0,jy:0,jb:element('jb'),jk:element('jk'),setAuto(){},
  t0:0,gt_:0,U:{},shaftM:{},pl:{},mist:[],cam:{updateProjectionMatrix(){}},rn,sc:{},clock:{getDelta(){reads++;const delta=last===null?0:(now-last)/1000;last=now;return delta}},
  pixelBudget:{reset(){resets++},observe(dt,epoch){samples.push([dt,epoch]);return null}},gameStartup:{failed:()=>false,complete(){}},performance:{now:()=>now},requestAnimationFrame(fn){pending.set(++serial,fn);return serial},
  addEventListener(n,f){(events[n]??=[]).push(f)},location:{reload(){}},console,isTouch:true,initAudio(){},H:()=>0,KX:10,KZ:20,yaw:0,pitch:0,resetGame(){},setTimeout:()=>++serial,clearTimeout(){},update:dt=>updates.push(dt)});
 for(let i=1;i<=15;i++)ctx[i===1?'MM':'M'+i]={start(){},stop(){},anim(t,dt){anim.push([i,t,dt])}};
 const run=s=>vm.runInContext(s,ctx);
 run(world.slice(world.indexOf('let activeMission=0'),world.indexOf('let SM=1;')));
 run(world.slice(world.indexOf("$('go').onclick="),world.indexOf("$('again').onclick=")));
 run(life);
 run(profiles.slice(profiles.indexOf("for(let i=1;i<=15;i++)$('m'+i+'ok')"),profiles.indexOf("$('lgb').onclick=login;")));
 run(loop.slice(loop.indexOf('M7.tick();M15.tick(dt);\n}')+'M7.tick();M15.tick(dt);\n}'.length));
 return{ctx,pending,draws,samples,updates,anim,element,panel,run,cv,rn,now:t=>now=t,loss:v=>lost=v,drawWorks:v=>drawWorks=v,counts:()=>[reads,lossChecks,resets],event:n=>{for(const f of events[n]??[])f()},step(t){now=t;const batch=[...pending.values()];pending.clear();for(const cb of batch)cb(now)}};
}
test('visible picker has no recurring frame; launch, menu, Continue and win preserve single gameplay owner and rebased frame clock',()=>{
 const f=fixture(),before=f.counts();for(let i=1;i<=60;i++)f.step(i*16);assert.equal(f.pending.size,0);assert.deepEqual(f.counts(),before);assert.equal(f.draws.length,0);
 f.now(900000);f.run('launchMission(2,true)');assert.equal(f.pending.size,1);f.step(900016);assert.equal(f.pending.size,1);assert.equal(f.draws.length,1);assert.equal(f.updates.at(-1),.016);assert.equal(f.samples.at(-1)[0],.016);
 f.run('completedMission=2');f.element('m2ok').click();assert.equal(f.run('activeMission'),3);assert.equal(f.pending.size,1);f.step(900032);assert.equal(f.draws.length,2);
 f.run('won=true');f.step(900048);assert.equal(f.draws.length,3);assert.equal(f.pending.size,1);
 f.run('leaveMission()');f.step(900064);assert.equal(f.pending.size,0);const after=f.counts();f.step(1800000);assert.deepEqual(f.counts(),after);
 f.run('launchMission(2,true)');f.step(1800016);assert.equal(f.updates.at(-1),.016);assert.equal(f.samples.at(-1)[0],.016);assert.equal(f.pending.size,1);
});
test('picker lost/restored while hidden wakes only necessary recovery and returns to sleeping picker',()=>{
 const f=fixture();f.now(100);f.loss(true);f.cv.emit('webglcontextlost',{preventDefault(){}});assert.equal(f.pending.size,1);assert.equal(f.panel.hidden,false);
 f.ctx.document.hidden=true;f.event('doc:visibilitychange');f.loss(false);f.cv.emit('webglcontextrestored');f.cv.emit('webglcontextrestored');assert.equal(f.pending.size,1);
 f.step(5000);assert.equal(f.panel.hidden,false);assert.equal(f.pending.size,1);assert.equal(f.draws.length,0);
 f.ctx.document.hidden=false;f.event('doc:visibilitychange');f.step(5016);assert.equal(f.panel.hidden,true);assert.equal(f.pending.size,0);assert.equal(f.draws.length,0);assert.equal(f.run('started'),false);assert.equal(f.run('gameplayPauseReasons.size'),0);
});
test('active restore retries failed render-counter probe before releasing gameplay and timers',()=>{
 const f=fixture();f.now(100);f.run('launchMission(2,true)');f.step(116);const epoch=f.run('missionEpoch'),t0=f.ctx.t0;
 f.now(120);f.loss(true);f.cv.emit('webglcontextlost',{preventDefault(){}});f.ctx.document.hidden=true;f.event('doc:visibilitychange');f.loss(false);f.cv.emit('webglcontextrestored');
 f.step(2000);assert.equal(f.draws.length,1);assert.equal(f.panel.hidden,false);assert.equal(f.pending.size,1);
 f.ctx.document.hidden=false;f.event('doc:visibilitychange');f.drawWorks(false);f.step(2016);assert.equal(f.draws.length,2);assert.equal(f.pending.size,1);assert.equal(f.panel.hidden,false);assert(f.run("gameplayPauseReasons.has('graphics')"));assert.equal(f.ctx.t0,t0);
 f.drawWorks(true);f.step(2032);assert.equal(f.draws.length,3);assert.equal(f.panel.hidden,true);assert.equal(f.run('gameplayPauseReasons.size'),0);assert.equal(f.ctx.t0,t0+2032-120);assert.equal(f.run('missionEpoch'),epoch);assert.equal(f.pending.size,1);
 f.step(2048);assert.equal(f.updates.at(-1),.016);assert.equal(f.samples.at(-1)[0],.016);assert.equal(f.pending.size,1);
});

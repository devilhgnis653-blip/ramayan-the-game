const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const read=p=>fs.readFileSync(path.resolve(__dirname,'../'+p),'utf8'),world=read('src/core/world.js'),life=read('src/core/lifecycle.js');
const timerSource=world.slice(world.indexOf('let activeMission=0'),world.indexOf('let SM=1;'));
function timerFixture(){let now=0,serial=0;const pending=new Map(),events=[],ctx=vm.createContext({performance:{now:()=>now},setTimeout:(fn,delay)=>{pending.set(++serial,{fn,at:now+delay});return serial},clearTimeout:id=>pending.delete(id),events});vm.runInContext(timerSource,ctx);const run=s=>vm.runInContext(s,ctx),advance=t=>{while(true){const next=[...pending.entries()].sort((a,b)=>a[1].at-b[1].at)[0];if(!next||next[1].at>t)break;pending.delete(next[0]);now=next[1].at;next[1].fn()}now=t};return{run,advance,pending,events};}
test('owned timeout retains exact remaining delay across repeated loss, cancellation, new paused timer and restore',()=>{
 const q=timerFixture();q.run('let a=missionTimeout(()=>events.push(1),1000), b=missionTimeout(()=>events.push(2),1500)');q.advance(400);const stale=[...q.pending.values()][0].fn;q.run('pauseMissionTimers();pauseMissionTimers();cancelMissionTimeout(b);missionTimeout(()=>events.push(3),200)');q.advance(5000);stale();assert.deepEqual(q.events,[]);q.run('resumeMissionTimers();resumeMissionTimers()');q.advance(5199);assert.deepEqual(q.events,[]);q.advance(5200);assert.deepEqual(q.events,[3]);q.advance(5599);assert.deepEqual(q.events,[3]);q.advance(5600);assert.deepEqual(q.events,[3,1]);
});
test('normal timing and switch epoch remain exact including stale callback after pause/re-arm',()=>{
 const q=timerFixture();q.run('activeMission=1;saveMissionCompletion=id=>events.push([id]);missionTimeout(()=>markMissionComplete(1),1600)');q.advance(1599);assert.deepEqual(q.events,[]);q.advance(1600);assert.equal(q.events[0][0],1);q.run('missionTimeout(()=>events.push(99),1800)');q.advance(1800);q.run('pauseMissionTimers()');q.advance(4000);q.run('resumeMissionTimers()');const stale=[...q.pending.values()][0].fn;q.run('cancelMissionTimers();activeMission=2;completedMission=0;missionTimeout(()=>markMissionComplete(2),1800)');stale();q.advance(5800);assert.deepEqual(q.events.map(x=>Array.from(x)),[[1],[2]]);
});
function recoveryFixture(){let now=1000,lost=false;const ev={},win={},events=[],child={inert:false},already={inert:true},panel={hidden:true},retry={addEventListener:(t,f)=>ev[t]=f,focus:()=>events.push('focus'),blur:()=>events.push('blur')},message={},cv={addEventListener:(t,f)=>ev[t]=f},rn={getContext:()=>({isContextLost:()=>lost}),info:{render:{frame:9}},render:()=>{events.push('draw');if(renderWorks)rn.info.render.frame++}};let renderWorks=false;
 const ctx=vm.createContext({$:id=>({gameContextRecovery:panel,contextReload:retry,contextMessage:message})[id],cv,rn,sc:{},cam:{},started:true,t0:100,performance:{now:()=>now},pauseGameplay:()=>{ctx.lossTime=now;events.push('pause')},resumeGameplay:()=>{if(ctx.started)ctx.t0+=now-ctx.lossTime;events.push('resume')},releaseInput:()=>events.push('release'),document:{hidden:false,pointerLockElement:cv,exitPointerLock:()=>events.push('exitLock'),body:{children:[child,already,panel]}},addEventListener:(t,f)=>win[t]=f,location:{reload:()=>events.push('reload')},console});vm.runInContext(life.slice(life.indexOf('const gameContextRecovery=')),ctx);const run=()=>vm.runInContext('gameContextRecovery.recover()',ctx);return{ctx,ev,win,events,child,already,panel,retry,message,rn,run,now:v=>now=v,loss:v=>lost=v,good:v=>renderWorks=v};}
test('context fault pauses once, blocks input, does not resume without a valid restored draw, then restores exact old inert state and clock offset',()=>{const q=recoveryFixture();assert.equal(q.run(),false);q.loss(true);q.ev.webglcontextlost({preventDefault:()=>q.events.push('prevent')});assert.equal(q.panel.hidden,false);assert.equal(q.child.inert,true);assert.equal(q.run(),true);q.now(3000);let stops=0,prevents=0;q.win.keydown({target:{},key:'f',stopImmediatePropagation:()=>stops++,preventDefault:()=>prevents++});assert.equal(stops,1);assert.equal(prevents,1);q.loss(false);q.ev.webglcontextrestored();assert.equal(q.run(),true);assert.equal(q.events.includes('resume'),false);q.good(true);q.now(3500);assert.equal(q.run(),true);assert.equal(q.panel.hidden,true);assert.equal(q.child.inert,false);assert.equal(q.already.inert,true);assert.equal(q.ctx.t0,2600);assert.equal(q.events.filter(e=>e==='pause').length,1);assert.equal(q.events.filter(e=>e==='resume').length,1);assert.equal(q.run(),false);assert(q.events.indexOf('draw')<q.events.indexOf('resume'))});
test('context poll detects loss before browser event; menu recovery stays menu and does not draw or alter prior clock',()=>{const q=recoveryFixture();q.ctx.started=false;q.loss(true);assert.equal(q.run(),true);q.loss(false);q.ev.webglcontextrestored();assert.equal(q.run(),true);assert.equal(q.panel.hidden,true);assert.equal(q.ctx.t0,100);assert(!q.events.includes('draw'));assert.equal(q.run(),false)});
test('failed restored draw keeps recovery foreground and never resumes gameplay or timers; explicit reload remains available',()=>{const q=recoveryFixture();q.loss(true);q.run();q.loss(false);q.ev.webglcontextrestored();q.rn.render=()=>{throw Error('simulated restored draw failure')};assert.equal(q.run(),true);assert.equal(q.panel.hidden,false);assert.equal(q.child.inert,true);assert(!q.events.includes('resume'));assert(q.message.textContent.includes('Dobara load'));q.ev.click();assert(q.events.includes('reload'));assert.equal(q.run(),true)});

test('hidden and graphics interruption share one paused timeline and preserve delays when either returns first',()=>{
 for(const order of [['hidden','graphics'],['graphics','hidden']]){
  const q=timerFixture();q.run('let started=true,t0=100;missionTimeout(()=>events.push("completion"),1000)');
  q.advance(400);q.run('pauseGameplay('+JSON.stringify(order[0])+')');
  q.advance(600);q.run('pauseGameplay('+JSON.stringify(order[1])+');pauseGameplay('+JSON.stringify(order[1])+');missionTimeout(()=>events.push("new"),200)');
  q.advance(5000);q.run('resumeGameplay('+JSON.stringify(order[0])+')');
  q.advance(6000);assert.deepEqual(q.events,[]);assert.equal(q.run('t0'),100);
  q.run('resumeGameplay('+JSON.stringify(order[1])+');resumeGameplay('+JSON.stringify(order[1])+')');
  assert.equal(q.run('t0'),5700);q.advance(6199);assert.deepEqual(q.events,[]);q.advance(6200);assert.deepEqual(q.events,['new']);q.advance(6599);assert.deepEqual(q.events,['new']);q.advance(6600);assert.deepEqual(q.events,['new','completion']);
 }
});
test('hidden-only interruption freezes timer and clock; menu pause cannot modify old clock',()=>{
 const q=timerFixture();q.run('let started=true,t0=100;missionTimeout(()=>events.push("done"),1000)');
 q.advance(400);q.run('pauseGameplay("hidden")');q.advance(9000);assert.deepEqual(q.events,[]);
 q.run('resumeGameplay("hidden")');assert.equal(q.run('t0'),8700);q.advance(9599);assert.deepEqual(q.events,[]);q.advance(9600);assert.deepEqual(q.events,['done']);
 q.run('started=false;pauseGameplay("hidden")');q.advance(12000);q.run('resumeGameplay("hidden")');assert.equal(q.run('t0'),8700);
});

test('pagehide without visibilitychange and overlapping hidden/graphics reasons freeze mission deadlines until final resume',()=>{
 const source=life.slice(life.indexOf("addEventListener('blur',releaseInput);"),life.indexOf('/* A restored WebGL'));
 for(const order of ['pagehide-only','pageshow-first','pageshow-last']){
  const q=timerFixture();q.run(`let started=true,t0=100;const windowEvents={},docEvents={},cv={},document={hidden:false,addEventListener:(n,f)=>docEvents[n]=f};function addEventListener(n,f){windowEvents[n]=f}function releaseInput(){}; ${source};missionTimeout(()=>events.push("done"),1000)`);
  q.advance(400);const stale=[...q.pending.values()][0].fn;q.run('windowEvents.pagehide()');
  q.advance(600);if(order!=='pagehide-only')q.run('document.hidden=true;docEvents.visibilitychange();pauseGameplay("graphics")');
  q.advance(5000);stale();assert.deepEqual(q.events,[]);
  if(order==='pageshow-first'){q.run('windowEvents.pageshow();document.hidden=false;docEvents.visibilitychange()');q.advance(6000);q.run('resumeGameplay("graphics")')}
  else if(order==='pageshow-last'){q.run('resumeGameplay("graphics");document.hidden=false;docEvents.visibilitychange()');q.advance(6000);q.run('windowEvents.pageshow()')}
  else{q.advance(6000);q.run('windowEvents.pageshow()')}
  assert.equal(q.run('t0'),5700);q.advance(6599);assert.deepEqual(q.events,[]);q.advance(6600);assert.deepEqual(q.events,['done']);
 }
});

const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync(new URL('../'+name,'file://'+__filename),'utf8');
const script=(n)=>read('src/missions/mission-'+String(n).padStart(2,'0')+'.js');
const fn=(s,name)=>{const m=s.match(new RegExp('function '+name+'\\(\\)\\{[^\\n]+?\\}(?=\\n)'));assert(m,name);return m[0]};
test('all hold states clear without invoking normal completion/release actions',()=>{
 for(const n of [3,4,5,12,15]){
  const s=script(n);assert(/return\{tick,anim,start,stop,cancelInput/.test(s));
  const ctx=vm.createContext({mR:true,tB:true,touchOwner:17,draw:true,pow:.72,M:{hold:true},PL:{dn:true,draw:.9,arw:7},shoot:()=>{throw Error('interruption must not use ammo')}});
  vm.runInContext(fn(s,'cancelInput')+';cancelInput()',ctx);
  if(n===3){assert.equal(ctx.mR,false);assert.equal(ctx.tB,false)}
  if(n===4||n===5){assert.equal(ctx.draw,false);assert.equal(ctx.pow,0)}
  if(n===12)assert.equal(ctx.M.hold,false);
  if(n===15){assert.equal(ctx.PL.dn,false);assert.equal(ctx.PL.draw,0);assert.equal(ctx.PL.arw,7)}
 }
});
test('M15 interrupted charge cannot consume ammo even if late touchend arrives; ordinary release unchanged',()=>{
 const s=script(15),events={},shots=[],button={addEventListener:(ev,cb)=>events[ev]=cb};
 const ctx=vm.createContext({$:()=>button,PL:{dn:true,draw:.9,arw:7,touchOwner:1},shoot:v=>shots.push(v),bowDown(){},slash(){}});
 vm.runInContext(fn(s,'bowUp')+'\n'+fn(s,'cancelInput')+'\n'+s.slice(s.indexOf('const tb=(id,dn,up)=>'),s.indexOf('return{tick,anim,start,stop,cancelInput'))+'\n',ctx);
 const e={changedTouches:[{identifier:1}],preventDefault(){}};events.touchcancel(e);events.touchend(e);assert.deepEqual(shots,[]);
 ctx.PL.dn=true;ctx.PL.draw=.8;ctx.PL.touchOwner=1;events.touchend(e);assert.deepEqual(shots,[.8]);
});
test('blur, pagehide and hidden visibility or lost pointer lock clear controls; visible/lock acquisition do not',()=>{
 const src=read('src/core/lifecycle.js'),windowEvents={},docEvents={},cv={},calls=[];
 const ctx=vm.createContext({K:{KeyW:1,KeyE:1},drag:true,jid:4,lid:5,jx:.9,jy:.5,jb:{style:{}},jk:{style:{}},P:{vx:4,vz:5},missionModules:[null,...Array.from({length:15},(_,i)=>({cancelInput:()=>calls.push(i)}))],setAuto:v=>assert.equal(v,false),pauseGameplay:()=>{},resumeGameplay:()=>{},addEventListener:(n,fn)=>windowEvents[n]=fn,document:{hidden:false,pointerLockElement:cv,addEventListener:(n,fn)=>docEvents[n]=fn},cv});
 vm.runInContext(fn(src,'releaseInput')+'\n'+src.slice(src.indexOf("addEventListener('blur',releaseInput);"),src.indexOf('/* A restored WebGL')),ctx);
 docEvents.visibilitychange();docEvents.pointerlockchange();assert.equal(calls.length,0);
 for(const cb of [windowEvents.blur,windowEvents.pagehide,()=>{ctx.document.hidden=true;docEvents.visibilitychange()},()=>{ctx.document.pointerLockElement=null;docEvents.pointerlockchange()}]){
  ctx.K.KeyW=ctx.K.KeyE=1;ctx.drag=true;ctx.jid=4;ctx.lid=5;ctx.jx=.9;ctx.jy=.5;ctx.P.vx=4;ctx.P.vz=5;cb();assert.deepEqual(ctx.K,{KeyW:0,KeyE:0});assert.equal(ctx.drag,false);assert.equal(ctx.jid,null);assert.equal(ctx.lid,null);assert.equal(ctx.jx,0);assert.equal(ctx.jy,0);assert.equal(ctx.P.vx,0);assert.equal(ctx.P.vz,0)
 }
 assert.equal(calls.length,60);
});
test('M4/M5 late release after a background cancellation is inert; ordinary release still dispatches original action',()=>{
 for(const n of [4,5]){
  const s=script(n),calls=[],ctx=vm.createContext({touchOwner:17,draw:true,pow:.8,shoot:()=>calls.push('release')});
  vm.runInContext(fn(s,'drel')+'\n'+fn(s,'cancelInput')+'\ncancelInput();drel()',ctx);
  assert.deepEqual(calls,[]);ctx.draw=true;ctx.pow=.8;vm.runInContext('drel()',ctx);assert.deepEqual(calls,['release']);
 }
});

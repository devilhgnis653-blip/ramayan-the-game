const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const read=n=>fs.readFileSync(process.env.RAMAYAN_MOBILE_BASELINE?require('node:path').join(process.env.RAMAYAN_MOBILE_BASELINE,'src/missions/mission-'+n+'.js'):new URL('../src/missions/mission-'+n+'.js','file://'+__filename),'utf8');
const fn=(s,name)=>{const m=s.match(new RegExp('function '+name+'\\(.*?\\)\\{[^\\n]+?\\}(?=\\n)'));assert(m,name);return m[0]};
const evt=id=>({changedTouches:[{identifier:id}],preventDefault(){},stopPropagation(){}});
function bow(s){
 const handlers={},shots=[],button={addEventListener:(type,cb)=>handlers[type]=cb};
 const env=vm.createContext({$:()=>button,M:{on:true,dead:false,step:4},PL:{dn:false,draw:0,arw:5,sw:0},shoot:f=>shots.push(f),toast(){},slash(){}});
 vm.runInContext(['bowDown','bowUp','cancelInput'].map(n=>fn(s,n)).join('\n')+'\n'+s.slice(s.indexOf('const tb=(id,dn,up)=>'),s.indexOf('return{tick,anim,start,stop,cancelInput')),env);
 return {env,shots,fire:(event,id)=>handlers[event](evt(id)),cancel:()=>vm.runInContext('cancelInput()',env)};
}
function meditation(s){
 const handlers={},win={},actions=[],button={addEventListener:(type,cb)=>handlers[type]=cb};
 const env=vm.createContext({$:()=>button,M:{on:true,hold:false,step:5},started:true,won:false,ach:()=>actions.push('achaman'),addEventListener:(type,cb)=>win[type]=cb});
 vm.runInContext(fn(s,'press')+'\n'+s.slice(s.lastIndexOf("const bd="),s.indexOf('return{tick,anim,start,stop,cancelInput')),env);
 return {env,actions,fire:(event,id)=>handlers[event](evt(id)),cancel:()=>vm.runInContext('cancelInput()',env),key:(type)=>win[type]({target:{tagName:'BODY'},code:'KeyE',repeat:false})};
}
test('M15 bow release and cancellation belong to initiating touch, even across interruption',()=>{
 const {env,shots,fire,cancel}=bow(read('15'));
 fire('touchstart',0);env.PL.draw=.8;fire('touchstart',2);fire('touchend',2);fire('touchcancel',9);
 assert.equal(env.PL.dn,true);assert.deepEqual(shots,[]);
 fire('touchend',0);assert.deepEqual(shots,[.8]);fire('touchend',0);assert.deepEqual(shots,[.8]);
 fire('touchstart',3);env.PL.draw=.9;cancel();fire('touchstart',4);env.PL.draw=.7;fire('touchend',3);assert.equal(env.PL.dn,true);fire('touchcancel',4);assert.equal(env.PL.dn,false);assert.deepEqual(shots,[.8]);
 env.PL.sw=1;fire('touchstart',5);assert.equal(env.PL.dn,false);assert.equal(env.PL.touchOwner,null);
});
test('M12 meditation retains first contact until owner ends/cancels; ordinary achaman once',()=>{
 const {env,actions,fire,cancel,key}=meditation(read('12'));
 env.M.step=5;fire('touchstart',0);fire('touchstart',2);fire('touchend',2);fire('touchcancel',9);assert.equal(env.M.hold,true);key('keyup');assert.equal(env.M.hold,true);
 fire('touchend',0);assert.equal(env.M.hold,false);
 env.M.step=5;fire('touchstart',3);cancel();fire('touchstart',4);fire('touchend',3);assert.equal(env.M.hold,true);fire('touchcancel',4);assert.equal(env.M.hold,false);
 key('keydown');assert.equal(env.M.hold,true);key('keyup');assert.equal(env.M.hold,false);env.M.step=3;fire('touchstart',8);fire('touchstart',9);assert.deepEqual(actions,['achaman']);fire('touchend',8);
});

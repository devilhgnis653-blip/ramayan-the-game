const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.env.M8_SOURCE||new URL('../src/missions/mission-08.js','file://'+__filename),'utf8');
function fixture(){
 const events={},actions=[],ctx=vm.createContext({M:{on:true},allowed:true,worldTouchAllowed:()=>ctx.allowed,tgl:()=>actions.push('sneak'),grab:()=>actions.push('grab'),$:id=>({addEventListener:(type,fn)=>{(events[id]??={})[type]=fn}})});
 const marker=src.includes('const actionTouches=')?'const actionTouches=':"for(const[id,fn]of[['m8s',tgl]";
 vm.runInContext(src.slice(src.indexOf(marker),src.indexOf('return{tick,anim,start,stop')),ctx);
 const fire=(id,type,...ids)=>events[id][type]?.({changedTouches:ids.map(identifier=>({identifier})),preventDefault(){}});
 return {ctx,actions,fire,reset:()=>vm.runInContext("if(typeof cancelInput==='function')cancelInput()",ctx)}
}
test('sneak and grab are independent initiating touches; extras cannot repeat a held tap',()=>{
 const q=fixture();q.fire('m8s','touchstart',0);q.fire('m8s','touchstart',1);q.fire('m8s','touchcancel',1);q.fire('m8s','touchstart',2);q.fire('m8d','touchstart',3);
 assert.deepEqual(q.actions,['sneak','grab']);q.fire('m8s','touchend',0);q.fire('m8s','touchstart',4);assert.deepEqual(q.actions,['sneak','grab','sneak']);
 q.fire('m8s','click');assert.equal(q.actions.length,3);q.fire('m8s','touchend',4);q.fire('m8s','click');assert.equal(q.actions.length,4);
});
test('hidden and paused action starts ignored; lifecycle reset permits new contact but not stale release',()=>{
 const q=fixture();q.ctx.allowed=false;q.fire('m8s','touchstart',1);q.fire('m8d','click');assert.deepEqual(q.actions,[]);
 q.ctx.allowed=true;q.fire('m8s','touchstart',5);q.reset();q.fire('m8s','touchstart',6);q.fire('m8s','touchend',5);q.fire('m8s','touchstart',7);assert.deepEqual(q.actions,['sneak','sneak']);
 q.fire('m8s','touchend',6);q.fire('m8s','touchstart',8);assert.equal(q.actions.length,3);
});

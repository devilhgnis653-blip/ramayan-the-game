const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
function make(n){
 const src=fs.readFileSync(new URL('../src/missions/mission-0'+n+'.js','file://'+__filename),'utf8');
 const extract=name=>src.match(new RegExp('function '+name+'\\(\\)\\{[^\\n]+?\\}(?=\\n)'))[0];
 const events={},shots=[],M={on:true,bow:true,step:4,live:true,ar:9};
 const env={M,draw:false,pow:0,cd:0,tw:false,touchOwner:null,shoot(){shots.push(env.pow);env.draw=false;env.pow=0},$:()=>({addEventListener:(k,fn)=>events[k]=fn})};
 vm.createContext(env);
 vm.runInContext(['dstart','drel','cancelInput'].map(extract).join('\n')+'\n'+src.slice(src.indexOf("{const b=$('m"+n+"d')"),src.indexOf('return{tick,anim,start,stop,cancelInput')),env);
 return {env,shots,fire:(type,...ids)=>events[type]({changedTouches:ids.map(identifier=>({identifier})),preventDefault(){},stopPropagation(){}})};
}
test('M4/M5 touch owner survives unrelated start, end and cancel; normal release exactly once',()=>{
 for(const n of [4,5]){
  const {env,shots,fire}=make(n);fire('touchstart',0);env.pow=.8;fire('touchstart',2);fire('touchend',2);fire('touchcancel',9);
  assert.equal(env.draw,true);assert.equal(env.pow,.8);assert.deepEqual(shots,[]);
  fire('touchend',0);fire('touchend',0);assert.deepEqual(shots,[.8]);
 }
});
test('M4/M5 owner cancellation and lifecycle cancellation reject stale releases after replacement',()=>{
 for(const n of [4,5]){
  const {env,shots,fire}=make(n);fire('touchstart',1);env.pow=.8;fire('touchcancel',1);assert.equal(env.draw,false);assert.deepEqual(shots,[]);
  fire('touchstart',2);env.pow=.6;fire('touchend',1);assert.equal(env.draw,true);
  vm.runInContext('cancelInput()',env);fire('touchstart',3);env.pow=.9;fire('touchend',2);assert.equal(env.draw,true);fire('touchend',3);assert.deepEqual(shots,[.9]);
  env.cd=1;fire('touchstart',4);assert.equal(env.touchOwner,null);assert.equal(env.draw,false);
 }
});

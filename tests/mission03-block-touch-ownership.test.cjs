const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.env.RAMAYAN_BLOCK_BASELINE||path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'src/missions/mission-03.js'),'utf8');
const begin=source.includes('const attackButton=')?source.indexOf('const attackButton='):source.indexOf('const tb=(id,fn)=>');
function setup(){
 const buttons={},actions=[];const env=vm.createContext({M:{blockTouch:null},K:{KeyB:0},mR:false,tB:false,atk:()=>actions.push('attack'),$:id=>({addEventListener:(n,fn)=>(buttons[id]||={})[n]=fn})});
 vm.runInContext(source.slice(source.indexOf('const blk='),source.indexOf('function startRound'))+source.slice(begin,source.indexOf('return{tick,anim,start,stop,cancelInput')),env);
 const evt=id=>({changedTouches:[{identifier:id}],preventDefault(){},stopPropagation(){}});
 return{env,actions,fire:(id,type,touch)=>buttons[id][type](evt(touch)),block:()=>vm.runInContext('blk()',env),cancel:()=>vm.runInContext('cancelInput()',env)};
}
test('M3 block retains initiating finger across unrelated touch changes and replacement after interruption',()=>{
 const {env,actions,fire,block,cancel}=setup();
 fire('m3b','touchstart',0);assert.equal(block(),true);
 fire('m3b','touchstart',2);fire('m3b','touchend',2);fire('m3b','touchcancel',9);assert.equal(block(),true);
 fire('m3a','touchstart',4);assert.deepEqual(actions,['attack']);assert.equal(block(),true);
 fire('m3b','touchend',0);assert.equal(block(),false);
 fire('m3b','touchstart',5);cancel();assert.equal(block(),false);fire('m3b','touchstart',6);fire('m3b','touchend',5);assert.equal(block(),true);fire('m3b','touchcancel',6);assert.equal(block(),false);
 env.K.KeyB=1;assert.equal(block(),true);env.K.KeyB=0;env.mR=true;assert.equal(block(),true);env.mR=false;assert.equal(block(),false);
});

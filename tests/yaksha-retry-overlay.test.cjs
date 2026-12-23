const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-15.js'),'utf8'),prior=src.replace('PL.iv=0;PL.hit=0;hitE.style.opacity=0;M.kills=0;','PL.iv=0;M.kills=0;').replace('}PL.hit=0;hitE.style.opacity=0;for(const i of[\'m15p\'','}hitE.style.opacity=0;for(const i of[\'m15p\'');
function run(source,action){
 const PL={hp:12,arw:5,sw:.6,sh:1,dn:true,draw:.5,iv:.2,hit:.9},M={on:true,step:5,kills:4,wave:2,sealed:false,dead:true,tt:8,aw:1,hw:1,cw:1,cf:0,shk:.5},hitE={style:{opacity:.765}},ui={},events=[];
 const ctx={fightEpoch:0,PL,M,hitE,dt:.05,buildEnemies:()=>events.push('build'),RF:[],cols:[],PK:[],AW:[],EN:[],bsB:{style:{}},ringM:{visible:true},lineM:{visible:true},VM:{g:{visible:true}},LK:{g:{visible:true}},SF:{g:{visible:true}},swd:{visible:true},bw:{visible:true},$:id=>ui[id]??={style:{}},setHp:()=>events.push(['hp',PL.hp,PL.arw]),blip:(...x)=>events.push(['blip',...x]),lose:()=>events.push('lose')};
 const reset=source.slice(source.indexOf('function resetFight(){'),source.indexOf('function reset(){')),stop=source.slice(source.indexOf('function stop(){'),source.indexOf('function finish(){')),hurt=source.split('\n').find(x=>x.startsWith('function hurt(')),decay=source.split('\n').find(x=>x.startsWith('if(PL.iv>0)PL.iv-=dt;PL.hit='));
 vm.runInNewContext(reset+'\n'+stop+'\n'+hurt+'\nfunction decay(dt){'+decay+'}\n'+(action==='retry'?'resetFight();decay(dt)':action==='exit'?'stop()':'M.dead=false;PL.iv=0;hurt(5);decay(dt)'),ctx);
 return {PL,M,opacity:hitE.style.opacity,ui,events};
}
test('retry clears previous red damage overlay; full health/ammo/kills reset remains exactly authored',()=>{
 const a=run(prior,'retry'),b=run(src,'retry');assert(a.opacity>0);assert.equal(a.PL.hp,100);assert.equal(b.opacity,0);assert.equal(b.PL.hit,0);assert.equal(b.PL.hp,100);assert.equal(b.PL.arw,30);assert.deepEqual(a.M,b.M);assert.deepEqual(a.events,b.events);assert.deepEqual(a.ui,b.ui);
 for(const k of Object.keys(a.PL).filter(k=>k!=='hit'))assert.equal(a.PL[k],b.PL[k]);
});
test('exit clears damage visual state while ordinary hit/damage/decay is unchanged',()=>{
 const a=run(prior,'exit'),b=run(src,'exit');assert.equal(a.PL.hit,.9);assert.equal(b.PL.hit,0);assert.equal(b.opacity,0);assert.deepEqual(a.M,b.M);assert.deepEqual(a.ui,b.ui);
 assert.deepEqual(run(prior,'damage'),run(src,'damage'));
});
if(process.env.YAKSHA_OVERLAY_BASELINE)test('negative control equals exact prior reset/stop sources, apart from later fight ownership',()=>{const old=fs.readFileSync(path.join(process.env.YAKSHA_OVERLAY_BASELINE,'src/missions/mission-15.js'),'utf8');for(const [a,b] of [['function resetFight(){','function reset(){'],['function stop(){','function finish(){']])assert.equal(prior.slice(prior.indexOf(a),prior.indexOf(b)).replaceAll('fightEpoch++;',''),old.slice(old.indexOf(a),old.indexOf(b))) });

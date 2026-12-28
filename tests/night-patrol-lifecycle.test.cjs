const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-08.js'),'utf8');
const previous=src.replace(/function clearTrail\(\)\{[^\n]+\}\n/,'').replace('M.sneak=false;M.sa=0;M.flash=0;M.caught','M.sneak=false;M.caught').replace("cloakG.visible=true;clearTrail();resetI();$('m8fx').style.opacity=0;", 'cloakG.visible=true;resetI();').replace('M.on=false;M.sneak=false;M.sa=0;M.flash=0;M.grace=0;clearTrail();','M.on=false;M.sneak=false;').replace('dy:()=>M.on?M.sa*.5:0','dy:()=>M.sa*.5');
function run(source,op){
 const ui={},PR=Array.from({length:3},()=>({visible:true,scale:{v:0,setScalar(v){this.v=v}}})),IN=Array.from({length:3},()=>({dist:1.3,g:{visible:true},cone:{visible:true},rg:{visible:true},sp:{visible:true}})),M={on:true,sneak:true,sa:.92,flash:.76,grace:2,caught:1,alerts:3,nt:.8};
 const ctx={M,PR,IN,prI:9,$:id=>ui[id]??={style:{}},bm:{visible:true},M5:{stop(){}},M6:{stop(){}},M7:{stop(){}},cloakG:{visible:false},cancelInput(){ctx.cancelled=true},resetI(){ctx.reset=true},localStorage:{getItem:()=>null},missionTimeout(){}};
 const clear=source.split('\n').find(x=>x.startsWith('function clearTrail('))||'',start=source.slice(source.indexOf('function start(){'),source.indexOf('function stop(){')),stop=source.slice(source.indexOf('function stop(){'),source.indexOf('function tick(')),dy=source.match(/dy:([^}]+)/)[1];
 vm.runInNewContext(clear+'\n'+start+'\n'+stop+'\n'+op+'();',ctx);
 return {M,trail:PR.map(m=>[m.visible,m.scale.v]),dist:IN.map(i=>i.dist),prI:ctx.prI,dy:vm.runInNewContext('('+dy+')()',ctx),ui,reset:ctx.reset};
}
test('night patrol exit clears crouch camera, alert flash, footprint reuse and hide state before another mission',()=>{
 const a=run(previous,'stop'),b=run(src,'stop');assert.equal(a.dy,.46);assert.equal(a.M.flash,.76);assert(a.trail.every(x=>x[0]));
 assert.equal(b.dy,0);assert.equal(b.M.sa,0);assert.equal(b.M.flash,0);assert.equal(b.M.grace,0);assert.equal(b.prI,0);assert(b.trail.every(x=>!x[0]&&x[1]===1));assert.deepEqual(b.dist,[0,0,0]);assert.equal(b.ui.m8fx.style.opacity,0);assert.equal(a.M.nt,b.M.nt);assert.equal(a.M.caught,b.M.caught);
});
test('new night mission resets stale visual/input-only state, keeps same authored mission start/lighting',()=>{
 const a=run(previous,'start'),b=run(src,'start');assert.equal(a.dy,.46);assert(a.trail.every(x=>x[0]));
 assert.equal(b.M.step,1);assert.equal(b.M.caught,0);assert.equal(b.M.alerts,0);assert.equal(b.M.grace,0);assert.equal(b.M.sa,0);assert.equal(b.M.flash,0);assert.equal(b.dy,0);assert.equal(b.prI,0);assert(b.trail.every(x=>!x[0]));assert(b.reset);assert.equal(b.ui.m8fx.style.opacity,0);assert.equal(a.M.nt,b.M.nt);
 for(const k of ['on','step','cloak','sneak','caught','alerts','grace','dawn','nt'])assert.equal(a.M[k],b.M[k]);
});
if(process.env.NIGHT_LIFECYCLE_BASELINE)test('negative control is exact previously committed M8 source',()=>assert.equal(previous,fs.readFileSync(path.join(process.env.NIGHT_LIFECYCLE_BASELINE,'src/missions/mission-08.js'),'utf8')));

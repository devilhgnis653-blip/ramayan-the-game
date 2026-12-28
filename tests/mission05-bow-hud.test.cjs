const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const source=fs.readFileSync(new URL('../src/missions/mission-05.js','file://'+__filename),'utf8'),loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const update=source.slice(source.indexOf('function updateBowHud'),source.indexOf("addEventListener('keydown'",source.indexOf('function updateBowHud')));
const helper=loop.match(/function setNavText[^\n]+/)[0];
const old="function updateBowHud(on,draw,pow){$('m5x').style.display=on?'block':'none';$('m5pw').style.width=(draw?pow*100:0)+'%';$('m5ar').textContent='\\uD83C\\uDFF9 '+(M.step===4?(M.waiting?'—':M.ar):'\\u221E');$('m5d').style.display=on&&isTouch?'block':'none'}";
function make(src,isTouch){
 let writes=0;const counter=o=>new Proxy(o,{set(t,k,v){writes++;t[k]=v;return true}}),nodes={},$=id=>nodes[id]??(nodes[id]=counter({textContent:'',style:counter({display:'',width:''})})),M={step:3,waiting:'',ar:12};
 for(const id of ["m5x","m5pw","m5ar","m5d"])$(id);
 return {M,nodes,count:()=>writes,run:new Function('$','M','isTouch',helper+'\n'+src+'\nreturn updateBowHud')($,M,isTouch),snapshot:()=>JSON.stringify(nodes)};
}
test('bow HUD avoids steady inactive and active writes without changing strings, touch/desktop or restoring external writes',()=>{
 for(const touch of [false,true]){
  const a=make(old,touch),b=make(update,touch);for(const on of [false,true]){
   a.run(on,false,0);b.run(on,false,0);const wa=a.count(),wb=b.count();for(let i=0;i<60;i++){a.run(on,false,0);b.run(on,false,0);assert.equal(b.snapshot(),a.snapshot())}assert.equal(a.count()-wa,240);assert.equal(b.count()-wb,0)}
  for(const step of [1,2,3,4,4,5,6]){for(const q of [a,b]){q.M.step=step;q.M.waiting=step===4&&q.M.ar===8?'retry':'';q.M.ar=8;q.run(step>=3&&step<=5,true,step/10)}assert.equal(b.snapshot(),a.snapshot())}
  for(const q of [a,b]){q.nodes.m5x.style.display='bad';q.nodes.m5pw.style.width='999%';q.nodes.m5ar.textContent='bad';q.nodes.m5d.style.display='bad';q.run(true,false,0)}assert.equal(a.snapshot(),b.snapshot());
 }
});

const legacyTick=source.slice(source.indexOf('function tgt()'),source.indexOf('function anim(')).replace(/setNavText\('([^']+)',(.*?)\);/g,"$('$1').textContent=$2;");
const currentTick=source.slice(source.indexOf('function tgt()'),source.indexOf('function anim('));
function tickFixture(src){
 let writes=0;
 const nodes={},$=id=>nodes[id]??(nodes[id]=new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent')writes++;o[k]=v;return true}}));
 const P={x:0,z:0},M={on:true,rd:false,step:4,r:0,h:1,ar:12,waiting:''},bm={visible:true,position:{v:[],set(...v){this.v=v}}},phase={ph:0,cdn:3};
 const tick=new Function('$','M','P','bm','GP','SP','HP','SN','NEED','SL','phase','const dd=()=>999,yaw=0,H=()=>0,objectiveGround=H;'+helper+'\n'+src+'\nlet ph,cdn;return ()=>{({ph,cdn}=phase);tick()}')($,M,P,bm,[4,4],[8,8],[12,12],'Guru',[4,6,6],['','Guru','Stand','Horse','','Return'],phase);
 return {tick,nodes,M,P,bm,phase,count:()=>writes,snapshot:()=>JSON.stringify({nodes,M,P,bm,phase})};
}
test('M5 objective HUD keeps exact setup/run/retry/return/completion labels and repairs externally stale text',()=>{
 const a=tickFixture(legacyTick),b=tickFixture(currentTick);a.tick();b.tick();let before=a.count(),after=b.count();
 for(let i=0;i<60;i++){a.tick();b.tick();assert.equal(b.snapshot(),a.snapshot())}
 assert.equal(a.count()-before,180);assert.equal(b.count()-after,0);
 for(const step of [1,2,3,4,4,4,5,6]){
  for(const q of [a,b]){q.M.step=step;q.phase.ph=step===4?1:0;q.M.waiting=step===4&&q.M.ar===8?'retry':'';q.M.ar=8;q.M.h=3;q.P.x=2;q.P.z=3;q.tick()}
  assert.equal(a.snapshot(),b.snapshot());
 }
 for(const q of [a,b]){q.nodes.og.textContent='bad';q.nodes.od.textContent='bad';q.nodes.m5s.textContent='bad';q.tick()}
 assert.equal(a.snapshot(),b.snapshot())
});

const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const source=fs.readFileSync(new URL('../src/missions/mission-04.js','file://'+__filename),'utf8'),loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const update=source.slice(source.indexOf('function updateBowHud'),source.indexOf("addEventListener('keydown'",source.indexOf('function updateBowHud')));
const helper=loop.match(/function setNavText[^\n]+/)[0];
const old="function updateBowHud(on,draw,pow){$('m4x').style.display=on?'block':'none';$('m4pw').style.width=(draw?pow*100:0)+'%';$('m4ar').textContent='\\uD83C\\uDFF9 '+(M.step===4?(M.waiting?'—':M.ar):'\\u221E');$('m4d').style.display=on&&isTouch?'block':'none'}";
function make(src,isTouch){
 let writes=0;const counter=o=>new Proxy(o,{set(t,k,v){writes++;t[k]=v;return true}}),nodes={},$=id=>nodes[id]??(nodes[id]=counter({textContent:'',style:counter({display:'',width:''})})),M={step:3,waiting:'',ar:12};
 for(const id of ["m4x","m4pw","m4ar","m4d"])$(id);
 return {M,nodes,count:()=>writes,run:new Function('$','M','isTouch',helper+'\n'+src+'\nreturn updateBowHud')($,M,isTouch),snapshot:()=>JSON.stringify(nodes)};
}
test('bow HUD avoids steady inactive and active writes without changing strings, touch/desktop or restoring external writes',()=>{
 for(const touch of [false,true]){
  const a=make(old,touch),b=make(update,touch);for(const on of [false,true]){
   a.run(on,false,0);b.run(on,false,0);const wa=a.count(),wb=b.count();for(let i=0;i<60;i++){a.run(on,false,0);b.run(on,false,0);assert.equal(b.snapshot(),a.snapshot())}assert.equal(a.count()-wa,240);assert.equal(b.count()-wb,0)}
  for(const step of [1,2,3,4,4,5,6]){for(const q of [a,b]){q.M.step=step;q.M.waiting=step===4&&q.M.ar===8?'retry':'';q.M.ar=8;q.run(step>=3&&step<=5,true,step/10)}assert.equal(b.snapshot(),a.snapshot())}
  for(const q of [a,b]){q.nodes.m4x.style.display='bad';q.nodes.m4pw.style.width='999%';q.nodes.m4ar.textContent='bad';q.nodes.m4d.style.display='bad';q.run(true,false,0)}assert.equal(a.snapshot(),b.snapshot());
 }
});

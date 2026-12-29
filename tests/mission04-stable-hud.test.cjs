
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const current=fs.readFileSync(new URL('../src/missions/mission-04.js','file://'+__filename),'utf8'),loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const legacy=current.replace("setNavText('m4s',M.step>5?","$('m4s').textContent=M.step>5?").replace('M.ar):SL[M.step]);','M.ar):SL[M.step];')
 .replace("setNavText('og','\\u2705 Mission 4 poora');setNavText('od','');","$('og').textContent='\\u2705 Mission 4 poora';$('od').textContent='';")
 .replace("setNavText('og',M.waiting?'Taiyaar:':'Lakshya:');setNavText('od',M.waiting?'--':M.h+'/'+NEED[M.r]);","$('og').textContent=M.waiting?'Taiyaar:':'Lakshya:';$('od').textContent=M.waiting?'--':M.h+'/'+NEED[M.r];")
 .replace("setNavText('og',t[2]+':');setNavText('od',Math.round(Math.hypot(dx,dz))+' m');","$('og').textContent=t[2]+':';$('od').textContent=Math.round(Math.hypot(dx,dz))+' m';")
 .replace("setNavText('og',t[2]+':');setNavText('od',m4NavVector.distance);","$('og').textContent=t[2]+':';$('od').textContent=m4NavVector.distance;");
const helper=loop.match(/function setNavText[^\n]+/)[0];
function make(source){
 let writes=0;const nodes={},$=id=>nodes[id]??(nodes[id]=new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent')writes++;o[k]=v;return true}}));
 const P={x:0,z:0},M={on:true,step:4,r:2,h:0,ar:12,live:true,waiting:''},bm={visible:true,position:{v:[],set(...v){this.v=v;[this.x,this.y,this.z]=v}}};
 const tickSource=(source.match(/^let m4NavVector[^\n]+$/m)?.[0]||'')+'\n'+source.slice(source.indexOf('function tgt()'),source.indexOf('const sm4='));
 const tick=new Function('$','M','P','bm','GP','SP','CP','GN','NEED','SL','const dd=()=>999,AR=[],yaw=0,H=()=>0,objectiveGround=H;'+helper+'\n'+tickSource+'\nreturn tick')($,M,P,bm,[4,4],[8,8],[12,12],'Guru',[3,4,5],['','Guru','Stand','Pad','','Pranam']);
 return{tick,nodes,M,P,bm,count:()=>writes,snapshot:()=>JSON.stringify({nodes,bm})};
}
test('actual M4 HUD keeps exact round/setup/retry/return/completion and updates only changed strings',()=>{
 assert.notEqual(current,legacy);const a=make(legacy),b=make(current);a.tick();b.tick();const old=a.count(),next=b.count();
 for(let i=0;i<60;i++){a.tick();b.tick();assert.equal(b.snapshot(),a.snapshot())}
 assert.equal(a.count()-old,180);assert.equal(b.count()-next,0);
 for(const k of [1,2,3,4,4,5,6]){
  for(const q of [a,b]){q.M.step=k;q.M.h=3;q.M.ar=8;q.M.waiting=k===4?'retry':'';q.P.x=2;q.P.z=3;q.tick()}
  assert.equal(b.snapshot(),a.snapshot());
 }
 assert(b.nodes.og.textContent.includes('Mission 4 poora'));
});

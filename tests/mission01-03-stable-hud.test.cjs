const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=p=>fs.readFileSync(new URL(p,'file://'+__filename),'utf8');
const helper=read('../src/core/loop.js').match(/function setNavText[^\n]+/)[0];
function source(n){
 const s=read('../src/missions/mission-0'+n+'.js'),tick=s.indexOf('function tick(');
 if(n===1)return s.slice(s.indexOf('function segD('),s.indexOf("const RN="))+s.slice(s.indexOf('function collect('),s.indexOf('\nlet fire=',tick));
 const tgt=s.slice(s.indexOf('function tgt('),s.indexOf(n===2?'\nlet sw=':'\nfunction tick()',s.indexOf('function tgt(')));
 return tgt+s.slice(tick,s.indexOf(n===2?'\n// All NPC routines':'\nconst sA=',tick));
}
function fixture(n,src){
 let writes=0;const nodes={},events=[],$=id=>nodes[id]??=(new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent'){writes++;v=String(v)}o[k]=v;return true}}));
 const M={on:true,phase:0,herbs:0,wood:0,needH:5,needW:6,met:false,lastHint:0,lit:false,step:1,water:false,r:0,h:0,hp:3,live:false,got:false};
 const P={x:0,z:0},items=Array.from({length:11},(_,i)=>({x:20+i*8,z:30+i*8,t:i<5?'h':'w',got:false,g:{visible:true}})),D=Array.from({length:3},(_,i)=>({gx:70+i*6,gz:80+i*6,hp:3})),F={x:115,z:114};
 const bm={visible:false,position:{v:[],set(...v){this.v=v}}},kLogs={visible:false},plateHerbs={visible:false},pot={visible:false},tools={visible:true};
 const ctx=vm.createContext({$,M,P,items,D,F,bm,kLogs,plateHerbs,pot,tools,started:true,activeMission:n,yaw:0,RN:'Rishi Rishyasringa',GN:'Guru Vashistha',AX:180,AZ:180,GP:[100,100],KP:[110,105],WP:[105,100],SP:[105,100],CP:[112,110],CX:112,CZ:110,SL:n===2?['','1/4 Gurukul Pravesh','2/4 Jal Seva','3/4 Gurukul Basics','4/4 Guru ko pranam']:['','1/5 Guru se milo','2/5 Shastra stand','3/5 Akhada mein jao','','5/5 Guru ko pranam'],dd:a=>Math.hypot(P.x-a[0],P.z-a[1]),H:(x,z)=>x*.1+z*.2,objectiveGround:(x,z)=>x*.1+z*.2,performance:{now:()=>ctx.now},now:10000,say:(...a)=>events.push(['say',...a]),toast:(...a)=>events.push(['toast',...a]),blip:(...a)=>events.push(['blip',...a]),bell:()=>events.push(['bell']),markMissionComplete:id=>events.push(['complete',id]),missionTimeout:(fn,ms)=>events.push(['timer',ms]),startRound:()=>{M.h=0;M.hp=3;M.live=false;events.push(['startRound'])},document:{}});
 vm.runInContext(helper+'\n'+src,ctx);
 return {ctx,nodes,M,P,items,D,F,bm,kLogs,plateHerbs,pot,tools,events,count:()=>writes,tick(){ctx.now+=16;vm.runInContext('tick(P.x,P.z)',ctx)},snapshot:()=>JSON.stringify({nodes,M,P,items,D,F,bm,kLogs,plateHerbs,pot,tools,events})};
}
for(const n of [1,2,3])test('M'+n+' eliminates unchanged text replacement while preserving HUD and transitions',()=>{
 const candidate=source(n),legacy=candidate.replace(/setNavText\('([^']+)',(.*?)\);/g,"$('$1').textContent=$2;");
 const old=fixture(n,legacy),next=fixture(n,candidate);
 function both(change=()=>{}){for(const q of [old,next]){change(q);q.tick()}assert.equal(next.snapshot(),old.snapshot())}
 both();const a=old.count(),b=next.count();for(let i=0;i<60;i++)both();
 assert.equal(old.count()-a,(n===1?4:3)*60);assert.equal(next.count()-b,0);
 if(n===1){
  for(let i=0;i<11;i++)both(q=>{q.P.x=q.items[i].x;q.P.z=q.items[i].z;q.ctx.yaw+=.27});
  both(q=>{q.P.x=180;q.P.z=180});
  assert.equal(next.M.phase,2);assert(next.events.some(e=>e[0]==='complete'));
  both(q=>{q.M.phase=0;q.M.met=false;q.M.herbs=q.M.wood=0;q.items.forEach(it=>{it.got=false;it.g.visible=true});q.P.x=q.P.z=0});
 }else{
  both(q=>{q.P.x=100;q.P.z=100});
  both(q=>{q.P.x=105;q.P.z=100});
  both(q=>{q.P.x=n===2?110:112;q.P.z=n===2?105:110});
  for(let i=0;i<24;i++)both(q=>{q.P.x=72+i*.4;q.P.z=80+i*.1;q.ctx.yaw+=.08;q.D[i%3].hp=3-i%3;q.F.x+=.12;q.F.z+=.14;q.M.r=i%3;q.M.h=i%4;q.M.hp=i%4});
  both(q=>{q.M.step=n===2?4:5;q.P.x=q.P.z=100});
  assert.equal(next.M.step,n===2?5:6);assert(next.events.some(e=>e[0]==='complete'));
  both(q=>{q.M.step=1;q.P.x=q.P.z=0});
 }
 both(q=>{q.nodes.og.textContent='stale';q.nodes.od.textContent='stale';q.nodes[n===1?'hb':'m'+n+'s'].textContent='stale'});
});

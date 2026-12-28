const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=name=>fs.readFileSync(new URL(name,'file://'+__filename),'utf8');
const helper=read('../src/core/loop.js').match(/function setNavText[^\n]+/)[0];
function extract(n){
 const src=read('../src/missions/mission-'+n+'.js');
 if(n<12){const tick=src.indexOf('function tick('),label=src.indexOf("'m"+n+"s'",tick),start=src.lastIndexOf('\n',label)+1,end=src.indexOf('\nfunction cam_',start);return 'function ui(dt){const s=M.step;'+src.slice(start,end)}
 return src.slice(src.indexOf('function ui(dt)'),src.indexOf('\nfunction sf()',src.indexOf('function ui(dt)')));
}
function fixture(src){
 let writes=0;const nodes={},$=id=>nodes[id]??(nodes[id]=new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent'){writes++;v=String(v)}o[k]=v;return true}}));
 const M={step:1,got:0,fi:0,gi:0,pen:0,cl:0,ci:0,walked:0,fog:.2,kills:0,dead:false},P={x:2,z:3},R={x:6,z:7},VM={g:{position:{x:7,z:8}}},CAP={hp:100,mx:100},bm={visible:true,position:{v:[],set(...v){this.v=v}}},phase={yaw:0,isTouch:true,ip:0,barrier:true},bsF={style:{}};
 const tick=new Function('$','M','P','R','VM','CAP','bm','phase','bsF',`const FD=[{n:'A'},{n:'B'},{n:'C'}],KP=[2,3],G=[[4,5],[6,7],[8,9],[10,11]],LD=[12,13],PT=[{s:20},{s:30}],FT=1.7,FOOT=1.6,sGate=85,YX=100,YZ=80,WY=8,GX=9,GXg=10,GZ=11,TX=15,TZ=16,AXP=[17,18],CL=Array.from({length:5},(_,i)=>({x:i+20,z:i+30})),LF=[22,23],CX=24,CZ=25,PZ15=x=>x/2,SL=['','Meet','Travel','Find','Act','Return','Finish'],H=(x,z)=>x*.1+z*.2,objectiveGround=H,tgt=()=>[10+M.step,20+M.step,'Objective '+M.step],cur=()=>phase.barrier?{x:19,z:20}:null;`+helper+'\nreturn dt=>{const {yaw,isTouch,ip}=phase;'+src+'\nui(dt)}')($,M,P,R,VM,CAP,bm,phase,bsF);
 return {tick,nodes,M,P,R,VM,CAP,bm,phase,bsF,count:()=>writes,snapshot:()=>JSON.stringify({nodes,M,P,R,VM,CAP,bm,phase,bsF})};
}
for(const n of [10,11,13,14,15])test('M'+n+' preserves all objective labels and avoids unchanged frame text writes',()=>{
 const candidate=extract(n),legacy=candidate.replace(/setNavText\('([^']+)',(.*?)\);/g,"$('$1').textContent=$2;"),old=fixture(legacy),next=fixture(candidate);
 function both(step,change=()=>{}){for(const q of [old,next]){q.M.step=step;change(q);q.tick(.016)}assert.equal(next.snapshot(),old.snapshot())}
 // Normal stable authored navigation / status state.
 both(3);const a=old.count(),b=next.count();for(let i=0;i<60;i++)both(3);
 assert.equal(old.count()-a,(n<12?3:5)*60);
 assert.equal(next.count()-b,0);
 for(let i=0;i<100;i++)both(1+i%6,q=>{q.P.x+=.37;q.P.z-=.28;q.R.x+=.05;q.VM.g.position.z+=.02;q.phase.yaw+=.04;q.phase.ip=i%2;q.phase.barrier=i%2===0;q.phase.isTouch=i%3!==0;q.M.got=i%5;q.M.fi=i%4;q.M.gi=i%5;q.M.pen=i%8;q.M.cl=i%5;q.M.ci=i%6;q.M.walked+=.41;q.M.fog=i%11/10;q.M.kills=i%7;q.M.dead=i%5===0;q.CAP.hp=i%9===0?0:100-i/2});
 both(3,q=>{q.nodes.og.textContent='external stale';q.nodes.od.textContent='external stale';q.nodes['m'+n+'s'].textContent='external stale'});
 both(6);both(1); // completion followed by fresh objective
});

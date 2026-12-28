const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=name=>fs.readFileSync(new URL(name,'file://'+__filename),'utf8');
const source=read('../src/missions/mission-06.js');
const helper=read('../src/core/loop.js').match(/function setNavText[^\n]+/)[0];
const candidate=source.slice(source.indexOf('function tgt()'),source.indexOf('function cam_()'));
const legacy=candidate.replace(/setNavText\('([^']+)',(.*?)\);/g,"$('$1').textContent=$2;");
function fixture(src){
 let writes=0;
 const nodes={},$=id=>nodes[id]??(nodes[id]=new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent')writes++;o[k]=v;return true}}));
 const M={on:true,step:3,r:0,cn:0,waiting:'',t:0,pen:0,lap:0},P={x:0,z:0},bm={visible:true,position:{v:[],set(...v){this.v=v}}};
 const phase={ph:0,cdn:3.6,cx:0,cz:0,sR:0,sp:0,yaw:0};
 const tick=new Function('$','M','P','bm','GP','PK','SN','CK','SL','LAPS','L','phase','const dd=()=>999,H=()=>0,objectiveGround=H;'+helper+'\n'+src+'\nlet ph,cdn,cx,cz,sR,sp,yaw;return ()=>{({ph,cdn,cx,cz,sR,sp,yaw}=phase);tick()}')($,M,P,bm,[4,4],[8,8],'Sumantra',Array.from({length:8},(_,i)=>({x:i*10,z:0})),['','Guru','Rath','','Return'],[1,1,2],240,phase);
 return {tick,nodes,M,P,bm,phase,count:()=>writes,snapshot:()=>JSON.stringify({nodes,M,P,bm,phase})};
}
test('M6 avoids unchanged HUD text writes during countdown and waiting, preserving all changing race/navigation labels',()=>{
 const a=fixture(legacy),b=fixture(candidate),both=fn=>{for(const q of [a,b]){fn(q);q.tick()}assert.equal(b.snapshot(),a.snapshot())};
 both(()=>{});let ca=a.count(),cb=b.count();
 for(let i=0;i<60;i++)both(()=>{});
 assert.equal(a.count()-ca,180);assert.equal(b.count()-cb,0);
 both(q=>{q.M.waiting='retry'});
 ca=a.count();cb=b.count();
 for(let i=0;i<60;i++)both(()=>{});
 assert.equal(a.count()-ca,180);assert.equal(b.count()-cb,0);
 both(q=>{q.M.waiting='next';q.M.r=1});
 both(q=>{q.M.waiting='';q.phase.ph=1;q.M.cn=3;q.M.t=2.55;q.M.pen=1.5;q.phase.sp=8;q.phase.sR=11});
 for(let i=0;i<60;i++)both(q=>{q.M.t+=1/60;q.phase.cx+=.11;q.phase.sR+=.09;q.phase.sp+=.015});
 for(const step of [1,2,4,5])both(q=>{q.M.step=step;q.P.x+=2;q.P.z+=3});
 both(q=>{q.nodes.m6s.textContent='bad';q.nodes.og.textContent='bad';q.nodes.od.textContent='bad'});
});

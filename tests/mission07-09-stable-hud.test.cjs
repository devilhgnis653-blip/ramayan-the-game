const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const read=name=>fs.readFileSync(new URL(name,'file://'+__filename),'utf8');
const helper=read('../src/core/loop.js').match(/function setNavText[^\n]+/)[0];
function fixture(src){
 let writes=0;const nodes={},$=id=>nodes[id]??(nodes[id]=new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent')writes++;o[k]=v;return true}}));
 const M={ok:[0,0,0],caught:0,lit:false,sneak:false,hold:false,wi:0},P={x:0,z:0},S={x:2,z:3},IN=[{x:5,z:7,caught:false,det:0},{x:-3,z:6,caught:false,det:0}],bm={visible:true,position:{v:[],set(...v){this.v=v}}},phase={isTouch:true,yaw:0};
 const tick=new Function('$','M','P','S','IN','bm','phase','const GP=[40,30],CP=[20,15],SP=[10,20],TH=[5,4],PT=[[2,5],[7,9]],ST=[{x:4,z:2},{x:6,z:3},{x:9,z:8}],GN="Guru",YX=100,YZ=50,SL=["","Meet","Find","Act","Return","Finish"],dd=a=>Math.hypot(P.x-a[0],P.z-a[1]),H=()=>2,objectiveGround=H;'+helper+'\nreturn s=>{const {isTouch,yaw}=phase;'+src)($,M,P,S,IN,bm,phase);
 return {tick,nodes,M,P,S,IN,bm,phase,count:()=>writes,snapshot:()=>JSON.stringify({nodes,M,P,S,IN,bm,phase})};
}
for(const [n,start,step,stableWrites,last] of [[7,'const n=M.ok',2,3,6],[8,'const bar=Math.max',3,4,5],[9,"setNavText('m9s'",3,3,5]])test('M'+n+' HUD suppresses unchanged text assignments with exact navigation and mission state',()=>{
 const source=read('../src/missions/mission-0'+n+'.js'),a=source.indexOf(start,source.indexOf('function tick(')),candidate=source.slice(a,source.indexOf('\nfunction anim',a));
 const legacy=candidate.replace(/setNavText\('([^']+)',(.*?)\);/g,"$('$1').textContent=$2;"),old=fixture(legacy),next=fixture(candidate);
 function both(s,fn=()=>{}){for(const q of [old,next]){fn(q);q.tick(s)}assert.equal(next.snapshot(),old.snapshot())}
 both(step);let oa=old.count(),na=next.count();for(let i=0;i<60;i++)both(step);assert.equal(old.count()-oa,stableWrites*60);assert.equal(next.count()-na,0);
 for(let i=0;i<80;i++)both(step,q=>{q.P.x+=.23;q.P.z-=.15;q.S.x+=.1;q.phase.yaw+=.04;q.M.lit=i%2===0;q.M.sneak=i%3===0;q.M.hold=i%2===0;q.IN[0].det=i%4/3;q.IN[0].caught=i%2===0;q.M.ok[0]=i%2;q.M.caught=i%2});
 for(let s=1;s<=last;s++)both(s,q=>{q.phase.isTouch=!q.phase.isTouch});
 both(step,q=>{q.nodes.og.textContent='stale';q.nodes.od.textContent='stale'});
});

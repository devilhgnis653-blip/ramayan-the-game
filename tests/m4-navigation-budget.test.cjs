const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const source=fs.readFileSync(process.env.M4_NAV_CANDIDATE||path.resolve(__dirname,'../src/missions/mission-04.js'),'utf8');
const core=fs.readFileSync(path.resolve(__dirname,'../src/core/loop.js'),'utf8');
const legacy=`const t=tgt(),a=$('oa');
if(M.step>5){setNavText('og','\\u2705 Mission 4 poora');setNavText('od','');a.style.display='none';bm.visible=false;return}
if(M.step===4){setNavText('og',M.waiting?'Taiyaar:':'Lakshya:');setNavText('od',M.waiting?'--':M.h+'/'+NEED[M.r]);a.style.display='none';bm.visible=false;return}
const dx=t[0]-P.x,dz=t[1]-P.z;setNavText('og',t[2]+':');setNavText('od',Math.round(Math.hypot(dx,dz))+' m');a.style.display='inline-block';a.style.transform=\`rotate(\${-(Math.atan2(-dx,-dz)-yaw)}rad)\`;bm.visible=true;bm.position.set(t[0],objectiveGround(t[0],t[1])+20,t[1])}
`;
const extract=s=>{
 const a=s.indexOf('function tgt()'),b=s.indexOf('const sm4=',a),d=s.indexOf('const t=tgt(),a=',a);
 assert(a>=0&&b>a&&d>a&&d<b);
 const cache=s.match(/^let m4NavVector[^\n]*$/m)?.[0]||'';
 const target=s.match(/^const GP=[^\n]+$/m)[0];
 const labels=s.match(/^const ARR=[^\n]+$/m)[0];
 return{setup:core.match(/^function setNavText[^\n]*$/m)[0]+'\n'+target+'\n'+labels+'\n',candidate:cache+'\n'+s.slice(a,b),baseline:s.slice(a,d)+legacy};
};
const blocks=extract(source);
function fixture(code,normalize){
 const counts={hypot:0,bearing:0,display:0,transform:0,position:0,visible:0,ground:0};
 const math=Object.create(Math);math.hypot=(...v)=>{counts.hypot++;return Math.hypot(...v)};math.atan2=(...v)=>{counts.bearing++;return Math.atan2(...v)};
 const makeArrow=()=>{let display='',transform='';return{style:{get display(){return display},set display(v){counts.display++;display=v},get transform(){return transform},set transform(v){counts.transform++;if(/NaN|Infinity/.test(v))return;transform=normalize?v.replace(/(-?\d+(?:\.\d+)?(?:e[-+]?\d+)?)rad/i,(_,n)=>Number(n).toFixed(6)+'rad'):v}}}};
 const nodes={oa:makeArrow(),og:{textContent:''},od:{textContent:''},m4s:{textContent:''}};
 let visible=false;const position={x:0,y:0,z:0,set(x,y,z){counts.position++;Object.assign(this,{x,y,z})}};
 const bm={get visible(){return visible},set visible(v){counts.visible++;visible=v},position};
 const ctx=vm.createContext({Math:math,$:id=>nodes[id],BX:200,BZ:300,GN:'Guru Vashistha',P:{x:0,z:0},M:{on:true,step:1,r:0,h:1,ar:5,live:true,waiting:''},yaw:.123456789,dd:()=>99,AR:[],bm,groundOffset:0,objectiveGround:(x,z)=>{counts.ground++;return (x-z)*.1+ctx.groundOffset}});
 vm.runInContext(blocks.setup+code,ctx);
 return{ctx,nodes,bm,counts,replaceArrow:()=>{nodes.oa=makeArrow()},run:()=>vm.runInContext('tick()',ctx),snap:()=>[nodes.og.textContent,nodes.od.textContent,nodes.m4s.textContent,nodes.oa.style.display,nodes.oa.style.transform,bm.visible,position.x,position.y,position.z]};
}
test('Mission 4 stationary waypoint reuses exact navigation; normalized arrow and beacon stay identical',()=>{
 for(const normalized of [false,true]){
  const a=fixture(blocks.candidate,normalized),b=fixture(blocks.baseline,normalized);
  for(let i=0;i<60;i++){a.run();b.run();assert.deepEqual(a.snap(),b.snap())}
  assert.deepEqual(b.counts,{hypot:60,bearing:60,display:60,transform:60,position:60,visible:60,ground:60});
  assert.deepEqual(a.counts,{hypot:1,bearing:1,display:1,transform:1,position:1,visible:1,ground:60});
 }
});
test('Mission 4 guidance preserves movement, yaw, all waypoint phases, hidden guidance, return and external repair',()=>{
 for(const normalized of [false,true]){
  const a=fixture(blocks.candidate,normalized),b=fixture(blocks.baseline,normalized);
  const both=fn=>{for(const f of [a,b]){fn(f);f.run()}assert.deepEqual(a.snap(),b.snap())};
  both(()=>{});
  for(const [step,x,z,yaw,waiting] of [[1,0,0,.7,''],[2,10,12,-.1,''],[3,30,50,.8,''],[4,30,50,.8,'retry'],[4,30,50,.8,''],[5,0,0,.123456789,''],[6,0,0,.123456789,''],[1,0,0,.123456789,''],[1,196.5,312.5,0,''],[1,Infinity,312.5,0,''],[1,NaN,312.5,0,''],[1,0,0,.123456789,'']]){
   both(f=>{f.ctx.M.step=step;f.ctx.M.waiting=waiting;f.ctx.P.x=x;f.ctx.P.z=z;f.ctx.yaw=yaw});
   both(()=>{});
  }
  both(f=>{f.nodes.oa.style.transform='rotate(0.4rad)';f.nodes.oa.style.display='none';f.bm.visible=false;f.bm.position.x=123;f.nodes.od.textContent='external';f.nodes.og.textContent='other'});
  both(f=>{f.replaceArrow()});
  both(f=>{f.ctx.groundOffset=5.5});
  both(f=>{f.ctx.M.on=false;f.ctx.P.x=100});
  both(f=>{f.ctx.M.on=true});
 }
});

const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const current=fs.readFileSync(new URL('../src/missions/mission-02.js','file://'+__filename),'utf8');
const originalPose="function pose(n,m,t,dt){const P=n.p,I=P.it,w=Math.sin(t*6+n.ph);n.sit+=((m==='sit'?1:0)-n.sit)*Math.min(1,dt*6);";
const originalSync="const g=n.p.g;let d=n.ty-g.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));g.rotation.y+=d*Math.min(1,dt*7);g.position.set(KX+n.x,KY,KZ+n.z);pose(n,m,t,dt)}";
const legacy=current.replace('function pose(n,m,t){const P=n.p,I=P.it,w=Math.sin(t*6+n.ph);',originalPose)
 .replace('const renderNear=gurukulRenderNear();','')
 .replace(/const g=n\.p\.g;if\(n\.ry===undefined\)[\s\S]*?pose\(n,m,t\)\}\}/,originalSync);
function make(source){
 let writes=0,seed=4422;
 const rs=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296},rb=(a,b)=>a+(b-a)*rs();
 const vector=()=>new Proxy({x:0,y:0,z:0,set(x,y,z){this.x=x;this.y=y;this.z=z}}, {set(o,k,v){writes++;o[k]=v;return true}});
 const obj=()=>({rotation:vector(),position:vector(),scale:vector()});
 const visible=()=>new Proxy({visible:false},{set(o,k,v){writes++;o[k]=v;return true}});
 const N=[],SPOTS=Array.from({length:8},(_,i)=>[i-4,i%3-5]),HUTD=[[2,3,0],[-4,5,1]],SPX=[-4,0,4],SPZ=[1,3,6],P={x:0,z:0},cam={far:260,fov:70,aspect:2.2,position:{x:0,z:0}};
 function mk(role,o){const p={g:obj(),up:obj(),dh:obj(),arms:[obj(),obj()],pot:visible(),it:{sw:visible(),br:visible(),ax:visible(),bk:visible()}};N.push({p,role,x:o.x,z:o.z,si:o.si,seat:o.seat,sf:o.sf,q:[],ty:0,sit:0,ph:rs()*6.28,sub:'med',carry:false})}
 for(const role of ['g','m','m','w','x','c'])mk(role,{x:rs()*10,z:rs()*4});
 for(let i=0;i<6;i++)mk('s',{x:14,z:-4+i*1.1,si:i});
 for(let i=0;i<6;i++)mk('l',{x:rs()*4,z:rs()*4,seat:[i-3,2],sf:i*.3});
 for(let i=0;i<6;i++)mk('c',{x:SPOTS[i][0],z:SPOTS[i][1]});
 const part=source.slice(source.indexOf('function chore()'),source.indexOf('/* ---- Mission 2 logic ---- */'));
 const whole=source.slice(source.indexOf('function gurukulRenderNear()'),source.indexOf('const on3=',source.indexOf('function anim(')));
 const factory=new Function('P','cam','N','rs','rb','SPOTS','HUTD','SPX','SPZ','const KX=0,KZ=0,KY=3;'+part+'\n'+whole+'}\nreturn {anim,gurukulRenderNear};');
 const f=factory(P,cam,N,rs,rb,SPOTS,HUTD,SPX,SPZ);
 const sim=()=>JSON.stringify({seed,N:N.map(({p,ry,...n})=>({...n,ry:ry??p.g.rotation.y}))});
 const visual=()=>JSON.stringify(N.map(n=>n.p));
 return {P,cam,anim:f.anim,near:f.gurukulRenderNear,sim,visual,count:()=>writes};
}
test('actual Gurukul NPC routine state and full near pose match old code across distant render skip, alternate aspect and re-entry',()=>{
 assert.notEqual(legacy,current);const a=make(legacy),b=make(current);
 let t=0;
 const move=(p,c,aspect=2.2)=>{for(const q of [a,b]){q.P.x=p;q.cam.position.x=c;q.cam.aspect=aspect}};
 const step=(n,checkVisual)=>{for(let i=0;i<n;i++){const dt=.013+(i%7)*.004;t+=dt;a.anim(t,dt);b.anim(t,dt);assert.equal(b.sim(),a.sim());if(checkVisual)assert.equal(b.visual(),a.visual())}};
 step(30,true);move(2000,2000);assert.equal(b.near(),false);const old=a.count(),next=b.count();
 step(60,false);assert.equal(b.count()-next,0);assert.ok(a.count()-old>20000);
 move(2000,2000,20);assert.equal(b.near(),true);step(1,true);
 move(2000,2000);step(1200,false);
 move(2000,0);assert.equal(b.near(),true);step(1,true);
 move(0,2000);assert.equal(b.near(),true);step(1,true);
 move(1,1);step(180,true);
 console.log('Gurukul 24 NPCs: '+(a.count()-b.count())+' fewer controlled property writes across distant samples; simulation and near reentry exact');
});

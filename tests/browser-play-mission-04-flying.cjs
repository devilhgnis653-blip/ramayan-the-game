const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||660000);
const viewport={width:Number(process.env.MISSION_VIEWPORT_WIDTH||360),height:Number(process.env.MISSION_VIEWPORT_HEIGHT||480)};
const jcx=Math.round(viewport.width*.24),jcy=Math.round(viewport.height*.68),lcx=Math.round(viewport.width*.75),lcy=Math.round(viewport.height*.52);
if(!Number.isFinite(maxMs)||maxMs<=0)throw Error('Invalid MISSION_PLAY_MAX_MS');
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function makePlanner(cols){
 const cs=cols.filter(c=>c[0]>-150&&c[0]<100&&c[1]>-190&&c[1]<30);
 function clearPoint(x,z,margin=.38){return !cs.some(c=>(x-c[0])**2+(z-c[1])**2 < (c[2]+.4+margin)**2)}
 function segment(a,b,margin=.38){const dx=b[0]-a[0],dz=b[1]-a[1],d2=dx*dx+dz*dz||1;for(const c of cs){const t=Math.max(0,Math.min(1,((c[0]-a[0])*dx+(c[1]-a[1])*dz)/d2));const r=c[2]+.4+margin;if((a[0]+dx*t-c[0])**2+(a[1]+dz*t-c[1])**2<r*r){ // permit exiting a margin/hit at the start, not crossing another circle
 const d0=(a[0]-c[0])**2+(a[1]-c[1])**2,d1=(b[0]-c[0])**2+(b[1]-c[1])**2;if(t<.001&&d1>d0)continue;return false
 }}return true}
 function plan(a,b,margin=.38){
 if(segment(a,b,margin))return[b];const step=1.5, snap=p=>[Math.round(p[0]/step),Math.round(p[1]/step)],pos=n=>[n[0]*step,n[1]*step],key=n=>n.join(','),st=snap(a),goal=snap(b);
 const q=[{n:st,g:0,f:dist(a,b),parent:null}],g=new Map([[key(st),0]]),done=new Set();
 let best=null;
 for(let cap=0;q.length&&cap<6000;cap++){
 q.sort((u,v)=>v.f-u.f);const c=q.pop();if(done.has(key(c.n)))continue;done.add(key(c.n));const u=pos(c.n);
 if(dist(u,b)<9&&segment(u,b,margin)){best=c;break}
 for(const dx of[-1,0,1])for(const dz of[-1,0,1]){if(!dx&&!dz)continue;const n=[c.n[0]+dx,c.n[1]+dz],p=pos(n),k=key(n);if(p[0]<-120||p[0]>100||p[1]<-200||p[1]>15||done.has(k)||!clearPoint(...p,margin)||!segment(u,p,margin))continue;const d=c.g+step*Math.hypot(dx,dz);if((g.get(k)??Infinity)<=d)continue;g.set(k,d);q.push({n,g:d,f:d+dist(p,b),parent:c})}
 }
 if(!best)return null;const rev=[b];for(let c=best;c.parent;c=c.parent)rev.push(pos(c.n));const raw=rev.reverse(),smooth=[];let from=a,idx=0;
 while(idx<raw.length){let j=raw.length-1;for(;j>idx&&!segment(from,raw[j],margin);j--);smooth.push(raw[j]);from=raw[j];idx=j+1}
 return smooth;
 }
 return {plan,clearPoint};
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const ctx=await browser.newContext({viewport,deviceScaleFactor:1,hasTouch:true,isMobile:true});const page=await ctx.newPage(),errors=[],blocked=[];
 page.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message)});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);try{return r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})}catch(e){blocked.push(u.href);return r.abort()}});
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,elapsed:gt_,step:$('m4s').textContent,aim:[yaw,pitch],camera:cam.position.toArray(),power:parseFloat($('m4pw').style.width)||0,ammo:$('m4ar').textContent,targets:sc.children.filter(o=>o.isGroup&&o.visible&&o.children.length===1&&o.children[0].geometry?.parameters?.radiusTop===.27&&o.children[0].geometry?.parameters?.radiusBottom===.21).map(o=>({id:o.id,p:o.position.toArray()})),toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(3).tap();
 await page.waitForFunction(()=>activeMission===4&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),guru:[BX-3.5,BZ+12.5],stand:[BX-7,BZ+12.5],pad:[BX,BZ+10]}));const planner=makePlanner(data.cols);
 await page.evaluate(()=>{window.__toastSeq=0;new MutationObserver(()=>window.__toastSeq++).observe($('toast'),{childList:true,characterData:true,subtree:true})});
 await page.locator('#spd button[data-m="10"]').tap();
 const began=Date.now();let inputs=0,goals=0,total=0;
 async function navigate(target,stop=()=>false,tolerance=.65){
  let s=await snap(),tries=0;
  while(dist(s.p,target)>tolerance&&!stop(s)&&tries++<7){
   const route=planner.plan(s.p,target,.65)||planner.plan(s.p,target,.2)||[target];console.log('ROUTE',JSON.stringify({from:s.p,target,steps:route.length}));
   if(!touched)await send('touchStart');
   for(const waypoint of route){
    let stagnant=0,lastp=s.p;
    for(let loop=0;loop<75&&dist(s.p,waypoint)>tolerance&&!stop(s);loop++){
     if(Date.now()-began>maxMs||inputs>700)throw Error('bounded route budget reached');
     const dx=waypoint[0]-s.p[0],dz=waypoint[1]-s.p[1],d=Math.hypot(dx,dz);
     // Analog joystick aims world direction accounting for current yaw; slow
     // near goal and damp velocity, no game-state assignment.
     const vx=s.v[0],vz=s.v[1],wantedX=dx*3-vx*.5,wantedZ=dz*3-vz*.5,mag=Math.hypot(wantedX,wantedZ),m=Math.min(.88,mag/34);
     const f=(-Math.sin(s.yaw)*wantedX-Math.cos(s.yaw)*wantedZ)/Math.max(.001,mag)*m,side=(Math.cos(s.yaw)*wantedX-Math.sin(s.yaw)*wantedZ)/Math.max(.001,mag)*m;
     await send('touchMove',jcx+side*50,jcy-f*50);inputs++;
     await page.waitForFunction(frame=>rn.info.render.frame>frame,s.frame,{timeout:15000});s=await snap();total+=dist(s.p,lastp);
     if(dist(s.p,lastp)<.06)stagnant++;else stagnant=0;lastp=s.p;
     if(stagnant>5){console.log('STALLED',s.p,waypoint);break}
     if(dist(s.p,target)<tolerance||stop(s))break;
    }
    if(stop(s)||dist(s.p,waypoint)>2.5&&dist(s.p,target)>tolerance)break;
   }
   if(touched)await send('touchEnd');
   s=await snap();
   if(dist(s.p,target)>tolerance&&!stop(s)&&tries<7)console.log('replan',s.p);
  }
  return s;
 }
 // Walk to a point inside the authored trigger radius, outside colliders.
 async function approach(target,radius,stop=()=>false,tolerance=.65){
  const start=await snap(),ps=[];
  for(let i=0;i<16;i++){const a=i*Math.PI/8,p=[target[0]+radius*Math.cos(a),target[1]+radius*Math.sin(a)];if(planner.clearPoint(...p,.2))ps.push(p)}
  ps.sort((a,b)=>dist(a,start.p)-dist(b,start.p));if(!ps.length)throw Error('No safe approach');
  return navigate(ps[0],stop,tolerance);
 }
 // Observations only: aim at the visible virtual clay-disc meshes with normal
 // right-side swipe. The held action is a separate trusted touch contact.
 const touches=new Map();
 async function multi(type,id,x,y){
  if(type==='touchEnd'){const point=touches.get(id);touches.delete(id);await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:touches.size?[point]:[]});return}
  touches.set(id,{id,x,y});await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:[...touches.values()]});
 }
 async function lookAt(target,precise=false){
  const q=await snap(),p=q.camera,dx=target[0]-p[0],dy=target[1]-p[1],dz=target[2]-p[2];
  const wantYaw=Math.atan2(-dx,-dz),wantPitch=Math.atan2(dy,Math.hypot(dx,dz)),diff=Math.atan2(Math.sin(wantYaw-q.aim[0]),Math.cos(wantYaw-q.aim[0]));
  const dyaw=diff,dpitch=wantPitch-q.aim[1];if(Math.abs(dyaw)<(precise ? .003 : .025)&&Math.abs(dpitch)<(precise ? .003 : .025))return false;
  const sx=Math.max(-.21*viewport.width,Math.min(.21*viewport.width,-dyaw/.005)),sy=Math.max(-.18*viewport.height,Math.min(.18*viewport.height,-dpitch/.005));
  await multi('touchStart',2,lcx,lcy);await multi('touchMove',2,lcx+sx,lcy+sy);await multi('touchEnd',2);return true;
 }
 await approach(data.guru,2,s=>s.step.includes('Dhanush stand')||s.step.includes('Shooting pad'));await page.waitForFunction(()=>/Dhanush stand|Shooting pad/.test($('m4s').textContent),undefined,{timeout:15000});console.log('GURU',await snap());
 if(!(await snap()).step.includes('Shooting pad'))await approach(data.stand,1.1,s=>s.step.includes('Shooting pad'));await page.waitForFunction(()=>$('m4s').textContent.includes('Shooting pad'),undefined,{timeout:15000});console.log('STAND',await snap());
 await approach(data.pad,1.4,s=>s.step.includes('Round'));await page.waitForFunction(()=>$('m4s').textContent.includes('Round'),undefined,{timeout:20000});console.log('PAD',await snap());
 const button=await page.locator('#m4d').boundingBox();assert(button);
 let attempts=0,flightReleases=0;
 // Test-only normal-touch strategy for the authored fictional virtual clay round.
 // Predict from consecutive visible disc positions and observed simulation-clock elapsed.
 // No runtime aim helper is installed, no state or authored rule changed.
 function observedLead(a,b,cam,elapsed,ahead=.1){
  const v=b.map((x,i)=>(x-a[i])/elapsed);
  let travel=Math.hypot(...b.map((x,i)=>x-cam[i]))/52,pt;
  for(let k=0;k<3;k++){
   pt=b.map((x,i)=>x+v[i]*(ahead+travel));
   pt[1]+=.1-4.9*ahead*(ahead+elapsed)-9.8*ahead*travel;
   travel=Math.hypot(...pt.map((x,i)=>x-cam[i]))/52;
  }
  return {pt,v,travel};
 }
 async function flyRoundShot(){
  let q=await snap();
  await multi('touchStart',1,button.x+button.width/2,button.y+button.height/2);
  let fired=false;
  try{
   await page.waitForFunction(()=>parseFloat($('m4pw').style.width)>=99,undefined,{timeout:45000});
   for(let k=0;k<35;k++){
    q=await snap();if(q.step.includes('Guru ko pranam')||!q.step.includes('Round 3/3'))break;
    if(!q.targets.length){await page.waitForFunction(f=>rn.info.render.frame>=f+2,q.frame,{timeout:15000});continue}
    const center=q.targets.reduce((a,b)=>Math.abs(a.p[0]-q.camera[0])<Math.abs(b.p[0]-q.camera[0])?a:b);
    await lookAt(center.p);
    const first=await snap();
    await page.waitForFunction(f=>rn.info.render.frame>f,first.frame,{timeout:15000});
    const second=await snap(),dt=second.elapsed-first.elapsed;
    if(dt<=0||dt>.20)continue;
    const options=[];
    for(const b of second.targets){const a=first.targets.find(t=>t.id===b.id);if(!a)continue;
     const estimate=observedLead(a.p,b.p,second.camera,dt,2*dt/Math.max(1,second.frame-first.frame));
     if(b.p[1]<second.camera[1]+1.8||estimate.v[1]<-4.0)continue;
     const wantYaw=Math.atan2(second.camera[0]-estimate.pt[0],second.camera[2]-estimate.pt[2]);
     const dy=Math.atan2(Math.sin(wantYaw-second.aim[0]),Math.cos(wantYaw-second.aim[0]));
     const dist=Math.hypot(...estimate.pt.map((x,i)=>x-second.camera[i]));
     if(Math.abs(dy)>.21*viewport.width*.005*.9)continue;
     options.push({id:b.id,...estimate,cost:Math.abs(dy)*6+dist*.025});
    }
    options.sort((a,b)=>a.cost-b.cost);
    if(!options.length)continue;
    const best=options[0];await lookAt(best.pt,true);
    const before=await snap();
    if(!before.targets.some(t=>t.id===best.id))continue;
    console.log('FLY OBSERVED RELEASE',flightReleases+1,{a:first.frame,b:second.frame,after:before.frame,dt,aim:before.aim,target:best.id,estimate:best.pt});
    await multi('touchEnd',1);fired=true;flightReleases++;
    const at=await snap();await page.waitForFunction(f=>rn.info.render.frame>=f+12,at.frame,{timeout:30000});
    console.log('FLY OUTCOME',flightReleases,await snap());return;
   }
   throw Error('No suitable visible virtual clay arc within observation limit');
  }finally{if(!fired&&touches.has(1))await multi('touchEnd',1)}
 }

 for(;attempts<35;attempts++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');
  let q=await snap();if(q.step.includes('Guru ko pranam'))break;
  if(q.step.includes('taiyaar')||q.toast.includes('taiyaar')){await page.waitForFunction(()=>$('og').textContent==='Lakshya:'&&!$('m4s').textContent.includes('taiyaar')&&$('toast').textContent.includes('Shuru!'),undefined,{timeout:120000});q=await snap()}
  if(q.step.startsWith('Round 3/3')&&!q.step.includes('taiyaar')){await flyRoundShot();continue}
  if(!q.targets.length){await page.waitForFunction(()=>sc.children.some(o=>o.isGroup&&o.visible&&o.children.length===1&&o.children[0].geometry?.parameters?.radiusTop===.27&&o.children[0].geometry?.parameters?.radiusBottom===.21),undefined,{timeout:60000});q=await snap()}
  // Initial aim via repeated short swipes; choose currently visible disc most
  // central to aim. No target or simulation state modified by the test.
  const target=q.targets.reduce((a,b)=>Math.abs(a.p[0]-q.camera[0])<Math.abs(b.p[0]-q.camera[0])?a:b);
  await multi('touchStart',1,button.x+button.width/2,button.y+button.height/2);
  try{
   for(let k=0;k<5;k++){q=await snap();const t=q.targets.find(x=>x.id===target.id)||q.targets[0];if(!t||!await lookAt(t.p))break}
   await page.waitForFunction(()=>parseFloat($('m4pw').style.width)>=99,undefined,{timeout:45000});
   q=await snap();let pick=q.targets.find(x=>x.id===target.id)||q.targets[0];
   if(!pick){await page.waitForFunction(()=>sc.children.some(o=>o.isGroup&&o.visible&&o.children.length===1&&o.children[0].geometry?.parameters?.radiusTop===.27&&o.children[0].geometry?.parameters?.radiusBottom===.21),undefined,{timeout:20000});q=await snap();pick=q.targets[0]}
   if(pick)await lookAt(pick.p);
  }finally{await multi('touchEnd',1)}
  let f=(await snap()).frame;await page.waitForFunction(frame=>rn.info.render.frame>=frame+16,f,{timeout:30000});console.log('PRACTICE',attempts+1,await snap());
 }
 await page.waitForFunction(()=>$('m4s').textContent.includes('Guru ko pranam'),undefined,{timeout:10000});
 await page.locator('#spd button[data-m="10"]').tap();await approach(data.guru,2,s=>s.done===4);
 await page.waitForFunction(()=>completedMission===4,undefined,{timeout:15000});await page.locator('#m4win').waitFor({state:'visible',timeout:15000});
 const q=await snap();console.log('COMPLETE',q,{inputs,attempts,total,elapsed:(Date.now()-began)/1000});assert.equal(q.save,'{"4":1}');
 await page.locator('#m4ok').tap();await page.waitForFunction(()=>activeMission===5);
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[3].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M4 clear, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

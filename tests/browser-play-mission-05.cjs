const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||660000);
const viewport={width:Number(process.env.MISSION_VIEWPORT_WIDTH||360),height:Number(process.env.MISSION_VIEWPORT_HEIGHT||480)};
const jcx=Math.round(viewport.width*.24),jcy=Math.round(viewport.height*.68),lcx=Math.round(viewport.width*.75),lcy=Math.round(viewport.height*.52);
if(!Number.isFinite(maxMs)||maxMs<=0)throw Error('Invalid MISSION_PLAY_MAX_MS');
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function makePlanner(cols){
 const cs=cols.filter(c=>c[0]>-150&&c[0]<100&&c[1]>-190&&c[1]<60);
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
 for(const dx of[-1,0,1])for(const dz of[-1,0,1]){if(!dx&&!dz)continue;const n=[c.n[0]+dx,c.n[1]+dz],p=pos(n),k=key(n);if(p[0]<-120||p[0]>100||p[1]<-200||p[1]>60||done.has(k)||!clearPoint(...p,margin)||!segment(u,p,margin))continue;const d=c.g+step*Math.hypot(dx,dz);if((g.get(k)??Infinity)<=d)continue;g.set(k,d);q.push({n,g:d,f:d+dist(p,b),parent:c})}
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
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m5s').textContent,rd:M5.rd(),aim:[yaw,pitch],camera:cam.position.toArray(),power:parseFloat($('m5pw').style.width)||0,ammo:$('m5ar').textContent,targets:sc.children.filter(o=>o.isGroup&&o.visible&&o.children.length===2&&o.children[1].geometry?.parameters?.radiusTop===.62&&o.children[1].geometry?.parameters?.radiusBottom===.62).map(o=>({id:o.id,p:[o.position.x+o.children[1].position.x,o.position.y+o.children[1].position.y,o.position.z+o.children[1].position.z]})),toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(4).tap();
 await page.waitForFunction(()=>activeMission===5&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),guru:[SX+4,SZ+21],stand:[SX+9.5,SZ+24],horse:[SX-3,SZ+25.5]}));const planner=makePlanner(data.cols);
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
 async function lookAt(target){
  const q=await snap(),p=q.camera,dx=target[0]-p[0],dy=target[1]-p[1],dz=target[2]-p[2];
  const wantYaw=Math.atan2(-dx,-dz),wantPitch=Math.atan2(dy,Math.hypot(dx,dz)),diff=Math.atan2(Math.sin(wantYaw-q.aim[0]),Math.cos(wantYaw-q.aim[0]));
  const dyaw=diff,dpitch=wantPitch-q.aim[1];if(Math.abs(dyaw)<.07&&Math.abs(dpitch)<.06)return false;
  const sx=Math.max(-.43*viewport.width,Math.min(.43*viewport.width,-dyaw/.005)),sy=Math.max(-.18*viewport.height,Math.min(.18*viewport.height,-dpitch/.005));
  const startX=sx>0?Math.round(viewport.width*.52):Math.round(viewport.width*.96);await multi('touchStart',2,startX,lcy);await multi('touchMove',2,startX+sx,lcy+sy);await multi('touchEnd',2);return true;
 }
 await approach(data.guru,2,s=>s.step.includes('Dhanush stand')||s.step.includes('Shahi ghoda')||s.rd);await page.waitForFunction(()=>/Dhanush stand|Shahi ghoda|Run/.test($('m5s').textContent),undefined,{timeout:15000});console.log('GURU',await snap());
 if((await snap()).step.includes('Dhanush stand'))await approach(data.stand,1.1,s=>s.step.includes('Shahi ghoda')||s.rd);await page.waitForFunction(()=>/Shahi ghoda|Run/.test($('m5s').textContent),undefined,{timeout:15000});console.log('STAND',await snap());
 if(!(await snap()).rd)await approach(data.horse,2.8,s=>s.rd);await page.waitForFunction(()=>M5.rd()&&$('m5s').textContent.includes('Run'),undefined,{timeout:20000});console.log('MOUNTED',await snap());
 const button=await page.locator('#m5d').boundingBox();assert(button);
 // Use the actual stick's backward direction to slow the automatic horse.
 // No time scaling or direct movement/state writes.
 await multi('touchStart',3,jcx,jcy);await multi('touchMove',3,jcx,jcy+48);
 let attempts=0;
 try{
 for(let polls=0;polls<240&&attempts<35;polls++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');
  let q=await snap();if(!q.rd||q.step.includes('Sumantra ko pranam'))break;
  const score=q.step.match(/Run (\d)\/3 · 🎯 (\d+)\/(\d+)/);
  if(score&&+score[2]>=+score[3]){
   // Normal rider control: once quota met, use forward stick and finish.
   // Return to brake at the next authored round/countdown.
   console.log('QUOTA',JSON.stringify(q));
   await multi('touchMove',3,jcx,jcy-48);
   await page.waitForFunction(round=>!M5.rd()||!$('m5s').textContent.startsWith('Run '+round+'/3 · 🎯'),score[1],{timeout:120000});
   await multi('touchMove',3,jcx,jcy+48);q=await snap();console.log('FINISH / NEXT',JSON.stringify(q));if(!q.rd)break;
  }
  if(q.toast.includes('taiyaar')||q.target.includes('Taiyaar')||q.step.includes('taiyaar')){
   await multi('touchMove',3,jcx,jcy+48);
   const run=q.step.match(/Run (\d)\/3/)?.[1];await page.waitForFunction(n=>!M5.rd()||$('m5s').textContent.startsWith('Run '+n+'/3')&&$('og').textContent==='Lakshya:',run,{timeout:120000});q=await snap();if(!q.rd)break;
  }
  // Choose a visible board just ahead of the actual horse path if available.
  // This is ordinary visible geometry observation, no in-game-state writes.
  const avail=q.targets.filter(x=>x.p[2]<=q.camera[2]+1);
  if(!avail.length){await page.waitForFunction(f=>rn.info.render.frame>=f+5,q.frame,{timeout:15000});continue}
  const pick=avail.reduce((a,b)=>Math.hypot(a.p[0]-q.camera[0],a.p[2]-q.camera[2])<Math.hypot(b.p[0]-q.camera[0],b.p[2]-q.camera[2])?a:b);
  if(q.ammo.endsWith(' 0')){await page.waitForFunction(f=>rn.info.render.frame>=f+8,q.frame,{timeout:20000});continue}
  await multi('touchStart',1,button.x+button.width/2,button.y+button.height/2);attempts++;
  try{for(let k=0;k<4;k++){q=await snap();const t=q.targets.find(x=>x.id===pick.id);if(!t||!q.rd||!await lookAt(t.p))break}
   await page.waitForFunction(()=>parseFloat($('m5pw').style.width)>=99||!M5.rd(),undefined,{timeout:45000});q=await snap();
   const t=q.targets.find(x=>x.id===pick.id);if(t&&q.rd)await lookAt(t.p);
  }finally{await multi('touchEnd',1)}
  const f=(await snap()).frame;await page.waitForFunction(frame=>rn.info.render.frame>=frame+7, f,{timeout:30000});console.log('MOUNTED TARGET',attempts,JSON.stringify(await snap()));
 }
 }finally{if(touches.has(3))await multi('touchEnd',3)}
 await page.waitForFunction(()=>completedMission===5||$('m5s').textContent.includes('Sumantra ko pranam'),undefined,{timeout:10000});
 if((await snap()).done!==5){await page.locator('#spd button[data-m="10"]').tap();await approach(data.guru,2,s=>s.done===5)}
 await page.waitForFunction(()=>completedMission===5,undefined,{timeout:15000});await page.locator('#m5win').waitFor({state:'visible',timeout:15000});
 const q=await snap();console.log('COMPLETE',q,{inputs,attempts,total,elapsed:(Date.now()-began)/1000});assert.equal(q.save,'{"5":1}');
 await page.locator('#m5ok').tap();await page.waitForFunction(()=>activeMission===6);
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[4].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M5 clear, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

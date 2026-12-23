const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||660000);
const viewport={width:Number(process.env.MISSION_VIEWPORT_WIDTH||360),height:Number(process.env.MISSION_VIEWPORT_HEIGHT||480)};
const jcx=Math.round(viewport.width*.24),jcy=Math.round(viewport.height*.68),lcx=Math.round(viewport.width*.75),lcy=Math.round(viewport.height*.52);
if(!Number.isFinite(maxMs)||maxMs<=0)throw Error('Invalid MISSION_PLAY_MAX_MS');
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function makePlanner(cols){
 const cs=cols.filter(c=>c[0]>-150&&c[0]<150&&c[1]>-190&&c[1]<60);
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
 for(const dx of[-1,0,1])for(const dz of[-1,0,1]){if(!dx&&!dz)continue;const n=[c.n[0]+dx,c.n[1]+dz],p=pos(n),k=key(n);if(p[0]<-120||p[0]>150||p[1]<-200||p[1]>60||done.has(k)||!clearPoint(...p,margin)||!segment(u,p,margin))continue;const d=c.g+step*Math.hypot(dx,dz);if((g.get(k)??Infinity)<=d)continue;g.set(k,d);q.push({n,g:d,f:d+dist(p,b),parent:c})}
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
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m8s2').textContent,sneak:M8.sn(),detect:$('m8f').style.width,night:$('m8e').textContent,sky:sc.background.getHex(),targets:sc.children.filter(o=>o.isGroup&&o.visible&&o.children.length===4&&o.children[0].isGroup&&o.children[1].isSprite&&o.children[2].isSprite&&o.children[3].geometry?.type==='CircleGeometry').map(o=>{let tied=false;o.traverse(m=>{if(m.geometry?.type==='TorusGeometry'&&m.geometry.parameters.radius===.26&&m.visible)tied=true});return{id:o.id,p:[o.position.x,o.position.z],dir:o.rotation.y,tied,suspicious:o.children[1].visible}}),toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(7).tap();
 await page.waitForFunction(()=>activeMission===8&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),guru:[QX-14.2,QZ+6.4],cloak:[QX-14.6,QZ+4],center:[QX,QZ]}));const planner=makePlanner(data.cols);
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



 await approach(data.guru,2,s=>s.step.includes('Chhaya-vastra')||s.step.includes('Ghuspaithiye'));await page.waitForFunction(()=>/Chhaya-vastra|Ghuspaithiye/.test($('m8s2').textContent),undefined,{timeout:15000});console.log('MANTRI',await snap());
 if(!(await snap()).step.includes('Ghuspaithiye'))await approach(data.cloak,1.5,s=>s.step.includes('Ghuspaithiye'));
 await page.waitForFunction(()=>$('m8s2').textContent.includes('Ghuspaithiye'),undefined,{timeout:15000});console.log('CLOAK',await snap());assert.equal((await snap()).targets.length,3);
 await page.locator('#spd button[data-m="5"]').tap();if(!(await snap()).sneak)await page.locator('#m8s').tap();
 await page.waitForFunction(()=>M8.sn(),undefined,{timeout:10000});
 const buttons=await page.evaluate(()=>Object.fromEntries(['m8s','m8d'].map(id=>{const r=$(id).getBoundingClientRect();return[id,{fit:r.x>=0&&r.y>=0&&r.right<=innerWidth&&r.bottom<=innerHeight,hit:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.id}]})));
 for(const [id,v] of Object.entries(buttons))assert(v.fit&&v.hit===id,'Night button '+id+' not reachable');console.log('NIGHT UI',buttons,await snap());
 const catches=()=>snap().then(q=>q.targets.filter(t=>t.tied).length);let grabs=0,lastLog=0,planned=0;
 // Observe actual patrol meshes and face direction. Plan normal left-stick
 // movements behind their visible body, no direct AI or player state writes.
 try{
 for(let k=0;k<330;k++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');
  let q=await snap();if(q.done===8||q.step.includes('Mantri ko batao'))break;
  const available=q.targets.filter(t=>!t.tied);if(!available.length)break;
  const target=available.reduce((a,b)=>dist(a.p,q.p)<dist(b.p,q.p)?a:b),d=dist(q.p,target.p),
  rear=((q.p[0]-target.p[0])*Math.sin(target.dir)+(q.p[1]-target.p[1])*Math.cos(target.dir))/(d||1);
  if(d<2.25&&rear<-.28&&parseFloat(q.detect)<72){
   if(touched)await send('touchEnd');
   // Actual catch only through foreground touch button.
   const before=q.targets.filter(t=>t.tied).length;await page.locator('#m8d').tap();grabs++;
   await page.waitForFunction(f=>rn.info.render.frame>f,q.frame,{timeout:15000});q=await snap();console.log('GRAB',grabs,before,JSON.stringify(q));if(q.step.includes('Mantri ko batao')||q.targets.every(t=>t.tied))break;continue;
  }
  // A point within normal catch distance behind a visible enemy. Prefer
  // unobstructed direct approach; choose alternate rear side if hedge blocks.
  const opts=[];
  for(const t of available)for(const a of[0,-.48,.48,-.85,.85]){
   const dir=t.dir+a,goal=[t.p[0]-Math.sin(dir)*1.65,t.p[1]-Math.cos(dir)*1.65];
   if(!planner.clearPoint(...goal,.15))continue;
   const route=planner.plan(q.p,goal,.3)||planner.plan(q.p,goal,.08);if(!route)continue;
   let length=0,prev=q.p;for(const v of route){length+=dist(prev,v);prev=v}
   // Prefer shorter unobstructed approach rather than approaching the front.
   const visibilityPenalty=t.suspicious?2:0;opts.push({id:t.id,goal,route,cost:length+visibilityPenalty+Math.abs(a)*.5});
  }
  opts.sort((a,b)=>a.cost-b.cost);if(!opts.length){if(touched)await send('touchEnd');await page.waitForFunction(f=>rn.info.render.frame>=f+4,q.frame,{timeout:15000});continue}
  const best=opts[0],wp=best.route[0],dx=wp[0]-q.p[0],dz=wp[1]-q.p[1],vx=q.v[0],vz=q.v[1],wx=dx*3-vx*.5,wz=dz*3-vz*.5,mag=Math.hypot(wx,wz),m=Math.min(.88,mag/7);
  if(!touched)await send('touchStart');
  const f=(-Math.sin(q.yaw)*wx-Math.cos(q.yaw)*wz)/Math.max(.001,mag)*m,side=(Math.cos(q.yaw)*wx-Math.sin(q.yaw)*wz)/Math.max(.001,mag)*m;
  await send('touchMove',jcx+side*50,jcy-f*50);planned++;
  if(q.frame-lastLog>=20||planned===1){console.log('STALK',JSON.stringify(q),{target:best.id,goal:best.goal,rear,d,planned,grabs});lastLog=q.frame}
  await page.waitForFunction(f=>rn.info.render.frame>=f+2,q.frame,{timeout:15000});
 }
 }finally{if(touched)await send('touchEnd')}
 await page.waitForFunction(()=>completedMission===8||$('m8s2').textContent.includes('Mantri ko batao'),undefined,{timeout:10000});
 if((await snap()).done!==8){if((await snap()).sneak)await page.locator('#m8s').tap();await page.locator('#spd button[data-m="10"]').tap();await approach(data.guru,2,s=>s.done===8)}
 await page.waitForFunction(()=>completedMission===8,undefined,{timeout:15000});await page.locator('#m8win').waitFor({state:'visible',timeout:15000});
 const q=await snap();assert.equal(q.save,'{"8":1}');assert.equal(q.targets.filter(t=>t.tied).length,3);console.log('COMPLETE',q,{inputs,total,grabs,planned,elapsed:(Date.now()-began)/1000});
 await page.locator('#m8ok').tap();await page.waitForFunction(()=>activeMission===9);
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[7].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M8 clear, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

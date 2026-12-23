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

function lastPatrolPlanner(cols,center){
 const cs=cols.filter(c=>Math.abs(c[0]-center[0])<20&&Math.abs(c[1]-center[1])<19);
 const hedgeSegments=[[-13,-8,-6,-8],[6,-8,13,-8],[-13,8,-6,8],[6,8,13,8],[-6,-8,-6,-4],[6,-8,6,-4],[-6,8,-6,4],[6,8,6,4],[-12,-3.5,-9,-3.5],[9,3.5,12,3.5],[-12,3.5,-9,3.5],[9,-3.5,12,-3.5]],hedges=[];
 for(const[a,b,c,d]of hedgeSegments){const l=Math.hypot(c-a,d-b);for(let k=0;k<=l;k+=.8)hedges.push([center[0]+a+(c-a)*k/l,center[1]+b+(d-b)*k/l])}
 const lamps=[[-15.5,-2.8],[-15.5,2.8],[-6.4,2.2],[6.4,-2.2],[2.2,6.4],[-2.2,-6.4],[15.5,-4],[15.5,4],[-14,-12.5],[14,-12.5],[-14,12.5],[14,12.5]].map(p=>[center[0]+p[0],center[1]+p[1]]);
 const pointClear=(p,m=.22)=>!cs.some(c=>Math.hypot(p[0]-c[0],p[1]-c[1])<c[2]+.4+m);
 function clear(a,b,m=.2){const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz||1;for(const c of cs){const t=Math.max(0,Math.min(1,((c[0]-a[0])*dx+(c[1]-a[1])*dz)/l)),r=c[2]+.4+m;if((a[0]+t*dx-c[0])**2+(a[1]+t*dz-c[1])**2<r*r){if(t<.001&&dist(b,c)>dist(a,c))continue;return false}}return true}
 function cover(a,b){const l=dist(a,b),n=Math.ceil(l/.9);for(let k=1;k<n;k++){const p=[a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n];if(hedges.some(h=>dist(h,p)<.7))return true}return false}
 function risk(p,t){const dx=p[0]-t.p[0],dz=p[1]-t.p[1],l=Math.hypot(dx,dz),vr=14*.8*.75*(lamps.some(x=>dist(x,p)<6.5)?1.4:1);if(l>vr||(((dx*Math.sin(t.dir)+dz*Math.cos(t.dir))/(l||1))<.47&&l>1.8)||cover(t.p,p))return 0;return 1+2*Math.max(0,1-l/vr)}
 function segmentRisk(a,b,t){const n=Math.max(1,Math.ceil(dist(a,b)/.8));let q=0;for(let i=1;i<=n;i++)q+=risk([a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n],t);return q/n}
 function plan(a,b,t){if(clear(a,b)&&segmentRisk(a,b,t)<.12)return{route:[b],cost:dist(a,b)};const step=1.0,ix=p=>[Math.round(p[0]-center[0]),Math.round(p[1]-center[1])],pos=n=>[n[0]+center[0],n[1]+center[1]],key=n=>n.join(','),st=ix(a),open=[{n:st,g:0,f:dist(a,b),parent:null}],g=new Map([[key(st),0]]),done=new Set(),riskCache=new Map();let best=null;
  for(let cap=0;open.length&&cap<1800;cap++){open.sort((x,y)=>y.f-x.f);const c=open.pop(),ck=key(c.n);if(done.has(ck))continue;done.add(ck);const p=pos(c.n);if(dist(p,b)<2.5&&clear(p,b)&&segmentRisk(p,b,t)<.35){best=c;break}for(const dx of[-1,0,1])for(const dz of[-1,0,1]){if(!dx&&!dz)continue;const n=[c.n[0]+dx,c.n[1]+dz],np=pos(n),k=key(n);if(Math.abs(n[0])>17||Math.abs(n[1])>15||done.has(k)||!pointClear(np)||!clear(p,np))continue;let r=riskCache.get(k);if(r===undefined){r=risk(np,t);riskCache.set(k,r)}const ng=c.g+Math.hypot(dx,dz)*(1+5*r);if((g.get(k)??Infinity)<=ng)continue;g.set(k,ng);open.push({n,g:ng,f:ng+dist(np,b),parent:c})}}
  if(!best)return null;const rev=[b];for(let c=best;c.parent;c=c.parent)rev.push(pos(c.n));const raw=rev.reverse(),route=[];let from=a,i=0;while(i<raw.length){let j=raw.length-1;for(;j>i&&(!clear(from,raw[j])||segmentRisk(from,raw[j],t)>.25);j--);route.push(raw[j]);from=raw[j];i=j+1}return{route,cost:best.g+dist(pos(best.n),b)};
 }
 return {pointClear,cover,risk,plan};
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
 const catches=()=>snap().then(q=>q.targets.filter(t=>t.tied).length);let grabs=0,lastLog=0,planned=0,fastLast=false;const stealth=lastPatrolPlanner(data.cols,data.center),catchBox=await page.locator('#m8d').boundingBox();assert(catchBox);
 // Observe actual patrol meshes and face direction. Plan normal left-stick
 // movements behind their visible body, no direct AI or player state writes.
 try{
 for(let k=0;k<500;k++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');
  let q=await snap();if(q.done===8||q.step.includes('Mantri ko batao'))break;
  const available=q.targets.filter(t=>!t.tied);if(!available.length)break;if(available.length===1&&!fastLast){if(touched)await send('touchEnd');await page.locator('#spd button[data-m="10"]').tap();fastLast=true;q=await snap();console.log('LAST PATROL COVER PLAN',q)}
  const target=available.reduce((a,b)=>dist(a.p,q.p)<dist(b.p,q.p)?a:b),d=dist(q.p,target.p),
  rear=((q.p[0]-target.p[0])*Math.sin(target.dir)+(q.p[1]-target.p[1])*Math.cos(target.dir))/(d||1);
  if(d<2.27&&rear<-.23&&parseFloat(q.detect)<78){
   if(touched)await send('touchEnd');
   // Actual catch only through foreground touch button.
   const before=q.targets.filter(t=>t.tied).length;await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:2,x:catchBox.x+catchBox.width/2,y:catchBox.y+catchBox.height/2}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});grabs++;
   await page.waitForFunction(f=>rn.info.render.frame>f,q.frame,{timeout:15000});q=await snap();console.log('GRAB',grabs,before,JSON.stringify(q));if(q.step.includes('Mantri ko batao')||q.targets.every(t=>t.tied))break;continue;
  }
  // A point within normal catch distance behind a visible enemy. Prefer
  // unobstructed direct approach; choose alternate rear side if hedge blocks.
  const opts=[];
  for(const t of available)for(const a of[0,-.48,.48,-.85,.85,-1.1,1.1]){
   const dir=t.dir+a,r=fastLast?1.95:1.65,goal=[t.p[0]-Math.sin(dir)*r,t.p[1]-Math.cos(dir)*r];
   if(fastLast?!stealth.pointClear(goal,.12):!planner.clearPoint(...goal,.15))continue;
   const weighted=fastLast?stealth.plan(q.p,goal,t):null;const route=fastLast?weighted?.route:(planner.plan(q.p,goal,.3)||planner.plan(q.p,goal,.08));if(!route)continue;
   let length=0,prev=q.p;for(const v of route){length+=dist(prev,v);prev=v}
   // Prefer shorter unobstructed approach rather than approaching the front.
   const visibilityPenalty=t.suspicious?2:0;opts.push({id:t.id,goal,route,cost:(fastLast?weighted.cost:length)+visibilityPenalty+Math.abs(a)*.5});
  }
  if(fastLast&&parseFloat(q.detect)>57&&rear>-.2){const retreat=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,goal=[target.p[0]+Math.cos(a)*9.7,target.p[1]+Math.sin(a)*9.7];if(Math.abs(goal[0]-data.center[0])>16||Math.abs(goal[1]-data.center[1])>14||!stealth.pointClear(goal)||stealth.risk(goal,target)>0)continue;const p=stealth.plan(q.p,goal,target);if(p)retreat.push({id:target.id,goal,route:p.route,cost:p.cost})}retreat.sort((a,b)=>a.cost-b.cost);if(retreat.length){opts.length=0;opts.push(retreat[0])}}
  opts.sort((a,b)=>a.cost-b.cost);if(!opts.length){if(touched)await send('touchEnd');await page.waitForFunction(f=>rn.info.render.frame>=f+4,q.frame,{timeout:15000});continue}
  const best=opts[0],wp=best.route[0],dx=wp[0]-q.p[0],dz=wp[1]-q.p[1],vx=q.v[0],vz=q.v[1],wx=dx*3-vx*.5,wz=dz*3-vz*.5,mag=Math.hypot(wx,wz),m=Math.min(.88,mag/(fastLast?14:7));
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

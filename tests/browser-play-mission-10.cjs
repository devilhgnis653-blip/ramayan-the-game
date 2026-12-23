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
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m10s').textContent,action:getComputedStyle($('m10d')).display!=='none',items:[...document.querySelectorAll('#m10w i')].map(o=>o.classList.contains('on')),farewell:$('m10f').textContent,camDip:cam.rotation.x-pitch,sage:(()=>{let p=null;sc.traverse(o=>{if(o.isGroup&&o.visible&&o.children.length===2&&o.children[0].isGroup&&o.children[1].isSprite&&o.children[1].scale.x===2.8){const v=o.getWorldPosition(new T.Vector3());p=[v.x,v.z]}});return p})(),toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(9).tap();
 await page.waitForFunction(()=>activeMission===10&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),armory:[YX-6.5,YZ-8],items:[-2.25,-.75,.75,2.25].map(px=>[YX-6.5+px,YZ-9.4]),farewell:[[YX+5,YZ-10.1],[YX+6.8,YZ-10.1],[YX+8.6,YZ-10.1],[YX+6.8,YZ-8.3],[YX+2.8,YZ+7.6],[YX,YZ+7]],mentor:[YX,YZ+18.8],finish:[YX,YZ+36.5]}));const planner=makePlanner(data.cols);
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
  if(!ps.length)throw Error('No safe approach');
  const choices=ps.map(p=>{const r=planner.plan(start.p,p,.3)||planner.plan(start.p,p,.12);let cost=0,last=start.p;if(!r)return{p,cost:1e9+dist(start.p,p)};for(const w of r){cost+=dist(last,w);last=w}return{p,cost}}).sort((a,b)=>a.cost-b.cost);
  return navigate(choices[0].p,stop,tolerance);
 }




 await approach(data.armory,4,s=>s.step.includes('Hathiyar')||s.step.includes('Vida'));await page.waitForFunction(()=>$('m10s').textContent.includes('Hathiyar')||$('m10s').textContent.includes('Vida'),undefined,{timeout:20000});console.log('ARMORY',await snap());
 for(let k=0;k<4;k++){
  let q=await snap();if(q.items.every(Boolean))break;
  const targets=data.items.map((p,i)=>({p,i})).filter(x=>!q.items[x.i]).sort((a,b)=>dist(q.p,a.p)-dist(q.p,b.p)),before=q.items.filter(Boolean).length;
  await approach(targets[0].p,1.2,s=>s.items.filter(Boolean).length>before);
  await page.waitForFunction(n=>[...document.querySelectorAll('#m10w i.on')].length>n,before,{timeout:15000});console.log('PACK',await snap());
 }
 await page.waitForFunction(()=>$('m10s').textContent.includes('Vida'),undefined,{timeout:15000});assert((await snap()).items.every(Boolean));
 await page.locator('#spd button[data-m="10"]').tap();
 for(let i=0;i<data.farewell.length;i++){
  let q=await snap();
  const radius=[4.6,4.6,4.6,5.4,5.2,5.4][i];
  // The count changes synchronously on Pranam, while next target/button
  // visibility update on a render tick. Verify actual current target range.
  if(!q.action||dist(q.p,data.farewell[i])>=radius-.15)await approach(data.farewell[i],2.8,s=>s.action&&dist(s.p,data.farewell[i])<radius-.15);
  await page.waitForFunction(()=>getComputedStyle($('m10d')).display!=='none',undefined,{timeout:15000});
  const hit=await page.evaluate(()=>{const b=$('m10d'),r=b.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===b});assert(hit,'Farewell button not reachable');
  console.log('FAREWELL BEFORE',i+1,await snap());await page.locator('#m10d').tap();await page.waitForFunction(n=>parseInt($('m10f').textContent)===n,i+1,{timeout:15000});
  const after=await snap();await page.waitForFunction(f=>rn.info.render.frame>=f+2,after.frame,{timeout:15000});console.log('FAREWELL',i+1,await snap());
 }
 await page.waitForFunction(()=>$('m10s').textContent.includes('Maharshi se milo'),undefined,{timeout:20000});await approach(data.mentor,2.8,s=>s.step.includes('Prasthan'));await page.waitForFunction(()=>$('m10s').textContent.includes('Prasthan'),undefined,{timeout:20000});console.log('MENTOR',await snap());
 await page.locator('#spd button[data-m="5"]').tap();
 // Escort aloud normal path, never advance authored flags/checkpoints directly.
 for(let k=0;k<35;k++){
  let q=await snap();if(q.done===10)break;const sage=q.sage||data.mentor,remain=dist(sage,data.finish);
  const go=remain>4?[sage[0],sage[1]+Math.min(3,remain/2)]:data.finish;
  if(dist(q.p,go)>3.2)await approach(go,1.35,s=>s.done===10,.8);
  q=await snap();if(q.done===10)break;console.log('ESCORT',q);
  await page.waitForFunction(f=>rn.info.render.frame>=f+5||completedMission===10,q.frame,{timeout:20000});
 }
 await page.waitForFunction(()=>completedMission===10,undefined,{timeout:20000});await page.locator('#m10win').waitFor({state:'visible',timeout:20000});const q=await snap();assert.equal(q.save,'{"10":1}');assert(q.items.every(Boolean));assert.equal(q.farewell,'6/6');
 console.log('COMPLETE',q,{inputs,total,elapsed:(Date.now()-began)/1000});
 await page.locator('#m10ok').tap();await page.waitForFunction(()=>activeMission===11);
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[9].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M10 weapons, farewells, escort, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

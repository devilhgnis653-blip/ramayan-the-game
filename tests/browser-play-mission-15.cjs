const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||900000);
const viewport={width:Number(process.env.MISSION_VIEWPORT_WIDTH||360),height:Number(process.env.MISSION_VIEWPORT_HEIGHT||480)};
const jcx=Math.round(viewport.width*.24),jcy=Math.round(viewport.height*.68),lcx=Math.round(viewport.width*.75),lcy=Math.round(viewport.height*.34);
if(!Number.isFinite(maxMs)||maxMs<=0)throw Error('Invalid MISSION_PLAY_MAX_MS');
function dist(a,b){return Math.hypot(a[0]-b[0],a[1]-b[1])}
function makePlanner(cols,bounds=[-150,150,-190,60]){
 const [xmin,xmax,zmin,zmax]=bounds;const cs=cols.filter(c=>c[0]>xmin&&c[0]<xmax&&c[1]>zmin&&c[1]<zmax);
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
 for(const dx of[-1,0,1])for(const dz of[-1,0,1]){if(!dx&&!dz)continue;const n=[c.n[0]+dx,c.n[1]+dz],p=pos(n),k=key(n);if(p[0]<xmin||p[0]>xmax||p[1]<zmin||p[1]>zmax||done.has(k)||!clearPoint(...p,margin)||!segment(u,p,margin))continue;const d=c.g+step*Math.hypot(dx,dz);if((g.get(k)??Infinity)<=d)continue;g.set(k,d);q.push({n,g:d,f:d+dist(p,b),parent:c})}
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
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m15s').textContent,rd:M15.rd(),hp:parseFloat($('m15h').style.width),ammo:Number($('m15a').textContent),cleared:$('m15v').textContent,walk:$('m15k').textContent,aim:[yaw,pitch],camera:cam.position.toArray(),dead:M15.dbg().M.dead,targets:M15.dbg().EN.map((e,i)=>({i,k:e.k,hp:e.hp,visible:e.m.g.visible,st:e.st,p:[e.x,e.y+e.hc,e.z]})).filter(e=>e.visible&&e.hp>0),pickups:M15.dbg().PK.filter(p=>p.g.visible).map(p=>({k:p.k,p:[p.x,p.z]})),toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(14).tap();
 await page.waitForFunction(()=>activeMission===15&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>{const d=M15.dbg();return {cols:Array.from(cols),guru:[d.VM.g.position.x,d.VM.g.position.z],gate:[1007,PZ15(1007)],arena:[d.CX,d.CZ],entry:[d.CX-35,d.CZ],trail:Array.from({length:1007-190+2},(_,i)=>[190+i,PZ15(190+i)])}});let planner=makePlanner(data.cols,[150,1260,2220,2640]);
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





 await approach(data.guru,2.1,s=>s.step.includes('Yaksha Ghati'));await page.waitForFunction(()=>$('m15s').textContent.includes('Yaksha Ghati'),undefined,{timeout:15000});console.log('MAHARSHRI',await snap());
 await page.locator('#spd button[data-m="20"]').tap();let steps=0,lastLog=0,stuck=0,last=(await snap()).p;
 try{for(let k=0;k<600;k++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');let q=await snap();if(q.step.includes('Ghati ke andar')||q.step.includes('Yaksha dasta'))break;
  const tx=Math.min(data.gate[0],q.p[0]+7.5),i=Math.max(0,Math.min(data.trail.length-1,Math.round(tx-data.trail[0][0]))),goal=[tx,tx===data.gate[0]?data.gate[1]:data.trail[i][1]],dx=goal[0]-q.p[0],dz=goal[1]-q.p[1],wx=dx*3-q.v[0]*.12,wz=dz*3-q.v[1]*.12,mag=Math.hypot(wx,wz),m=Math.min(.88,mag/13);
  if(!touched)await send('touchStart');const f=(-Math.sin(q.yaw)*wx-Math.cos(q.yaw)*wz)/Math.max(.001,mag)*m,side=(Math.cos(q.yaw)*wx-Math.sin(q.yaw)*wz)/Math.max(.001,mag)*m;await send('touchMove',jcx+side*50,jcy-f*50);steps++;await page.waitForFunction(f=>rn.info.render.frame>f,q.frame,{timeout:20000});q=await snap();if(dist(last,q.p)<.08)stuck++;else stuck=0;last=q.p;if(q.frame-lastLog>=40||steps===1){console.log('MARG',q,{steps,goal});lastLog=q.frame}
  if(stuck>=5){await send('touchEnd');planner=makePlanner(data.cols,[q.p[0]-25,q.p[0]+35,q.p[1]-30,q.p[1]+30]);await navigate(goal,s=>s.step.includes('Ghati ke andar')||s.step.includes('Yaksha dasta'),.9);stuck=0;last=(await snap()).p}
 }}finally{if(touched)await send('touchEnd')}
 await page.waitForFunction(()=>/Ghati ke andar|Yaksha dasta/.test($('m15s').textContent),undefined,{timeout:15000});console.log('GATE',await snap());
 const localPlanner=async(t)=>{const q=await snap();planner=makePlanner(await page.evaluate(()=>Array.from(cols)),[Math.min(t[0],q.p[0])-35,Math.max(t[0],q.p[0])+35,Math.min(t[1],q.p[1])-35,Math.max(t[1],q.p[1])+35])};
 await page.locator('#spd button[data-m="5"]').tap();
 async function approachArena(){const q=await snap();if(q.step.includes('Ghati ke andar')){await localPlanner(data.entry);await navigate(data.entry,s=>s.step.includes('Yaksha dasta')||s.dead,1.2)}await page.waitForFunction(()=>/Yaksha dasta|Yaksha Senapati/.test($('m15s').textContent),undefined,{timeout:20000});console.log('AMBUSH',await snap())}
 await approachArena();
 async function lookAt(target){for(let j=0;j<12;j++){const q=await snap(),p=q.camera,dx=target[0]-p[0],dy=target[1]-p[1],dz=target[2]-p[2],wantYaw=Math.atan2(-dx,-dz),wantPitch=Math.atan2(dy,Math.hypot(dx,dz)),diff=Math.atan2(Math.sin(wantYaw-q.aim[0]),Math.cos(wantYaw-q.aim[0]));if(Math.abs(diff)<.035&&Math.abs(wantPitch-q.aim[1])<.035)return;const sx=Math.max(-.21*viewport.width,Math.min(.21*viewport.width,-diff/.005)),sy=Math.max(-.18*viewport.height,Math.min(.18*viewport.height,-(wantPitch-q.aim[1])/.005));await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:2,x:lcx,y:lcy}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{id:2,x:lcx+sx,y:lcy+sy}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}}
 async function waitFrames(n){const f=(await snap()).frame;await page.waitForFunction(f=>rn.info.render.frame>=f, f+n,{timeout:30000})}
 let shots=0,swings=0,retries=0;
 for(let turn=0;turn<100;turn++){
  if(Date.now()-began>maxMs)throw Error('bounded combat deadline reached');let q=await snap();if(q.done===15)break;
  if(q.dead){if(retries>=1)throw Error('second actual defeat');await page.locator('#m15re').waitFor({state:'visible',timeout:10000});await page.locator('#m15re').tap();retries++;console.log('RETRY',await snap());await approachArena();continue}
  const nearby=q.targets.filter(e=>e.k!=='a'&&e.st!=='leap').sort((a,b)=>dist(q.p,[a.p[0],a.p[2]])-dist(q.p,[b.p[0],b.p[2]]))[0];
  const nearD=nearby?dist(q.p,[nearby.p[0],nearby.p[2]]):Infinity;
  const potion=q.pickups.filter(p=>p.k==='h').sort((a,b)=>dist(q.p,a.p)-dist(q.p,b.p))[0];
  if(q.hp<58&&potion){await localPlanner(potion.p);await approach(potion.p,.8,s=>s.hp>q.hp||s.dead,1);console.log('HEALTH SEEK',await snap());continue}
  if(nearby?.k==='c'&&(nearby.st==='wind'||nearby.st==='charge')&&nearD<7){const dx=q.p[0]-nearby.p[0],dz=q.p[1]-nearby.p[2],d=Math.max(.01,Math.hypot(dx,dz));const choices=[[q.p[0]+dz/d*9,q.p[1]-dx/d*9],[q.p[0]-dz/d*9,q.p[1]+dx/d*9]];const t=choices.find(p=>dist(p,data.arena)<35);if(t){await localPlanner(t);await navigate(t,s=>s.dead||s.done===15,1.5);console.log('DODGE',await snap());continue}}
  if(nearby&&nearD<3.7){await lookAt([nearby.p[0],q.camera[1],nearby.p[2]]);q=await snap();if(q.dead)continue;await page.locator('#m15d').tap();swings++;await waitFrames(9);console.log('SWORD',swings,await snap());continue}
  const archers=q.targets.filter(e=>e.k==='a'&&e.st!=='rise').sort((a,b)=>dist(q.p,[a.p[0],a.p[2]])-dist(q.p,[b.p[0],b.p[2]]));const target=archers[0]||nearby;
  if(target&&q.ammo>0){await lookAt(target.p);q=await snap();if(q.dead)continue;const button=await page.locator('#m15e').boundingBox();if(!button){await waitFrames(5);continue}await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{id:2,x:button.x+button.width/2,y:button.y+button.height/2}]});try{await page.waitForFunction(()=>M15.dbg().PL.draw>=.92||M15.dbg().M.dead,undefined,{timeout:30000})}finally{await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}shots++;await waitFrames(14);console.log('BOW',shots,await snap());continue}
  if(!q.ammo){const ammo=q.pickups.filter(p=>p.k==='a').sort((a,b)=>dist(q.p,a.p)-dist(q.p,b.p))[0];if(ammo){await localPlanner(ammo.p);await approach(ammo.p,.8,s=>s.ammo>0||s.dead,1);continue}}
  await waitFrames(8);
 }
 await page.waitForFunction(()=>completedMission===15,undefined,{timeout:20000});await page.locator('#m15win').waitFor({state:'visible',timeout:20000});const q=await snap();assert.equal(q.save,'{"15":1}');console.log('COMPLETE',q,{inputs,total,steps,shots,swings,retries,elapsed:(Date.now()-began)/1000});
 await page.locator('#m15ok').tap();await page.locator('#cards').waitFor({state:'visible'});await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[14].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M15 trail, virtual combat, final win and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||600000);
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
 for(const dx of[-1,0,1])for(const dz of[-1,0,1]){if(!dx&&!dz)continue;const n=[c.n[0]+dx,c.n[1]+dz],p=pos(n),k=key(n);if(p[0]<-120||p[0]>100||p[1]<-180||p[1]>15||done.has(k)||!clearPoint(...p,margin)||!segment(u,p,margin))continue;const d=c.g+step*Math.hypot(dx,dz);if((g.get(k)??Infinity)<=d)continue;g.set(k,d);q.push({n,g:d,f:d+dist(p,b),parent:c})}
 }
 if(!best)return null;const rev=[b];for(let c=best;c.parent;c=c.parent)rev.push(pos(c.n));const raw=rev.reverse(),smooth=[];let from=a,idx=0;
 while(idx<raw.length){let j=raw.length-1;for(;j>idx&&!segment(from,raw[j],margin);j--);smooth.push(raw[j]);from=raw[j];idx=j+1}
 return smooth;
 }
 return {plan,clearPoint};
}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const ctx=await browser.newContext({viewport:{width:390,height:720},deviceScaleFactor:1,hasTouch:true,isMobile:true});const page=await ctx.newPage(),errors=[],blocked=[];
 page.on('pageerror',e=>{errors.push(e.message);console.log('ERR',e.message)});
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);try{return r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})}catch(e){blocked.push(u.href);return r.abort()}});
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m3s').textContent,enemy:Array.from(cols.moving)[0]?.slice(0,2),toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=90,y=490)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(2).tap();
 await page.waitForFunction(()=>activeMission===3&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),guru:[KX-2,KZ+2],stand:[KX+7.4,KZ+4.8],ring:[KX+7,KZ+9]}));const planner=makePlanner(data.cols);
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
     await send('touchMove',90+side*50,490-f*50);inputs++;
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
 async function face(target){
  const s=await snap(),desired=Math.atan2(s.p[0]-target[0],s.p[1]-target[1]);let delta=Math.atan2(Math.sin(desired-s.yaw),Math.cos(desired-s.yaw));
  for(let i=0;i<6&&Math.abs(delta)>.04;i++){
   const dx=Math.max(-100,Math.min(100,-delta/.005));
   await send('touchStart',280,390);await send('touchMove',280+dx,390);await send('touchEnd');
   const q=await snap();delta=Math.atan2(Math.sin(desired-q.yaw),Math.cos(desired-q.yaw));
  }
 }
 await approach(data.guru,2,s=>s.step.includes('Shastra stand'));await page.waitForFunction(()=>$('m3s').textContent.includes('Shastra stand'),undefined,{timeout:15000});console.log('GURU',await snap());
 await approach(data.stand,1.1,s=>s.step.includes('Akhada'));await page.waitForFunction(()=>$('m3s').textContent.includes('Akhada'),undefined,{timeout:15000});console.log('STAND',await snap());
 await approach(data.ring,1.5,s=>s.step.includes('Round'));await page.waitForFunction(()=>$('m3s').textContent.includes('Round'),undefined,{timeout:20000});console.log('ARENA',await snap());
 const shield=await page.locator('#m3b').boundingBox(),strike=await page.locator('#m3a').boundingBox();assert(shield&&strike);
 let attacks=0;
 for(let attempt=0;attempt<35;attempt++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');
  let q=await snap();if(q.step.includes('Guru ko pranam'))break;
  await face(q.enemy);q=await snap();
  // Hold shield using normal touch, observe original block feedback, release
  // and strike normally while enemy's visible recovery window is open.
  const seq=q.toastSeq;await send('touchStart',shield.x+shield.width/2,shield.y+shield.height/2);
  try{await page.waitForFunction(s=>window.__toastSeq>s&&$('toast').textContent.includes('Bachav!'),seq,{timeout:90000});}
  finally{if(touched)await send('touchEnd')}
  q=await snap();console.log('BLOCK',q);
  if(dist(q.p,q.enemy)>3.4){await page.locator('#spd button[data-m="5"]').tap();await approach(q.enemy,2,s=>dist(s.p,s.enemy)<2.9,1);continue;}
  await send('touchStart',strike.x+strike.width/2,strike.y+strike.height/2);await send('touchEnd');attacks++;
  let f=(await snap()).frame;await page.waitForFunction(frame=>rn.info.render.frame>=frame+8,f,{timeout:30000});console.log('STRIKE',await snap());
 }
 await page.waitForFunction(()=>$('m3s').textContent.includes('Guru ko pranam'),undefined,{timeout:10000});console.log('ALL ROUNDS',await snap());
 await page.locator('#spd button[data-m="10"]').tap();await approach(data.guru,2,s=>s.done===3);
 await page.waitForFunction(()=>completedMission===3,undefined,{timeout:15000});await page.locator('#m3win').waitFor({state:'visible',timeout:15000});
 let s=await snap();console.log('COMPLETE',s,{inputs,attacks,total,elapsed:(Date.now()-began)/1000});assert.equal(s.save,'{"3":1}');
 await page.locator('#m3ok').tap();await page.waitForFunction(()=>activeMission===4);console.log('CONTINUE',await snap());
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();console.log('RELOAD',cards);assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[2].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M3 clear, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

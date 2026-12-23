const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||720000);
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
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m6s').textContent,rd:M6.rd(),obstacles:sc.children.filter(o=>o.isGroup&&o.visible&&o.children.length===1&&o.children[0].geometry?.parameters?.radiusTop===.58&&o.children[0].geometry?.parameters?.height===1.2).map(o=>o.position.toArray()),raceEvents:window.__raceEvents?.slice(-40)??[],toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(5).tap();
 await page.waitForFunction(()=>activeMission===6&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),guru:[YX-4.5,YZ+30.5],rath:[YX+4,YZ+30.5],center:[YX,YZ]}));const planner=makePlanner(data.cols);
 await page.evaluate(()=>{window.__toastSeq=0;window.__raceEvents=[];new MutationObserver(()=>{window.__toastSeq++;const t=$('toast').textContent;if(/Rukavat takrayi|Vijay dwar paar|Bharat jeet|Daud shuru|Parikrama.*poori|Diwar.*takkar/.test(t))window.__raceEvents.push(t)}).observe($('toast'),{childList:true,characterData:true,subtree:true})});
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

 await approach(data.guru,2,s=>s.step.includes('Training rath')||s.rd);await page.waitForFunction(()=>/Training rath|Daud/.test($('m6s').textContent),undefined,{timeout:15000});console.log('GURU',await snap());
 if(!(await snap()).rd)await approach(data.rath,3,s=>s.rd);await page.waitForFunction(()=>M6.rd()&&$('m6s').textContent.includes('Daud'),undefined,{timeout:20000});console.log('MOUNTED',await snap());
 // Follow the authored visible oval course with actual analog stick steering.
 // Math below is independent route geometry, no game state writes or speed/timer overrides.
 const R=9,hx=18,hz=14,arc=Math.PI/2*R,sg=[hx,arc,2*hz,arc,2*hx,arc,2*hz,arc,hx],L=sg.reduce((a,b)=>a+b);
 function pp(s){s=((s%L)+L)%L;let i=0;while(i<8&&s>sg[i]){s-=sg[i];i++}const a=(cx,cz,t0)=>{const t=t0+s/R;return[cx+R*Math.cos(t),cz+R*Math.sin(t),-Math.sin(t),Math.cos(t)]};
 switch(i){case 0:return[-s,23,-1,0];case 1:return a(-hx,hz,Math.PI/2);case 2:return[-27,hz-s,0,-1];case 3:return a(-hx,-hz,Math.PI);case 4:return[-hx+s,-23,1,0];case 5:return a(hx,-hz,Math.PI*1.5);case 6:return[27,-hz+s,0,1];case 7:return a(hx,hz,0);default:return[hx-s,23,-1,0]}}
 const route=Array.from({length:Math.ceil(L/.2)},(_,i)=>({s:i*.2,p:pp(i*.2)}));let nearIndex=0;
 const nearest=(x,z)=>{let bi=nearIndex,bd=Infinity;for(let k=-48;k<=48;k++){const i=(nearIndex+k+route.length)%route.length,p=route[i].p,d=(p[0]-x)**2+(p[1]-z)**2;if(d<bd){bd=d;bi=i}}nearIndex=bi;return route[bi]};
 const wrap=(s)=>((s%L)+L)%L,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
 const old={look:5.8,gain:1.65,forward:.95,lead:0},round2={look:10.951443438185379,gain:2.597864176076837,lane:2.023415601532906,zero:3.2426378675736487,forward:1.2877532441052608,lead:-2.4620991416741163},round3={"avoid":true,"look":11.560109559725973,"gain":2.456556588527747,"lane":2.023415601532906,"zero":3.2426378675736487,"forward":1.3234432810381986,"hold":4,"lead":-2.569457521336153,"offsets":[2.056374033447355,-2.0234658445231615,-2.6845356569625434,-1.560274719726294,2.9172190620563923,3.4,1.5700369688682256,-3.4,-3.4,-2.747257773112506,1.627478857990354,3.0117485743016004,1.9956263693980871,-0.9640945873223243]};
 // Optional measured local route refinement; historical default is unchanged.
 if(process.env.MISSION_M6_CLEARANCE==='1'){round3.offsets[5]=5.2;round3.offsets[12]=4.1;console.log('LOCAL WAYPOINT CLEARANCE',round3.offsets[5],round3.offsets[12])}
 const OFF=[-1.9,1.9,0,1.9,-1.9,0];let activeRoute=[];
 function planVisibleObstacles(q,round,opt){const count=[0,10,14][round-1];if(q.obstacles.length!==count)throw Error('Unexpected visible obstacle count '+q.obstacles.length+' vs '+count);if(!count)return[];
  return Array.from({length:count},(_,i)=>{const s=(i+.5)*L/count,off=OFF[i%6],v=pp(s),x=data.center[0]+v[0]-v[3]*off,z=data.center[1]+v[1]+v[2]*off;const match=q.obstacles.find(o=>Math.hypot(o[0]-x,o[2]-z)<.001);if(!match)throw Error('Observed obstacle differs from authored track '+i);const d=opt.offsets?.[i]??(off===0?(i%6===2?-opt.zero:opt.zero):off>0?-opt.lane:opt.lane);return{s,d}});
 }
 function lane(s){if(!activeRoute.length)return 0;s=wrap(s);let j=activeRoute.findIndex(o=>o.s>s);if(j<0)j=0;const a=activeRoute[(j+activeRoute.length-1)%activeRoute.length],b=activeRoute[j],f=clamp(wrap(s-a.s)/wrap(b.s-a.s),0,1),sm=f*f*(3-2*f);return a.d+(b.d-a.d)*sm}
 let last='',lastLog=0,maxCheck=0,control=0,currentRun=0,roundMax={},cadences={},starts={},retryCounts={};
 await send('touchStart');
 try{
 for(let k=0;k<1500;k++){
  if(Date.now()-began>maxMs)throw Error('bounded route budget reached');let q=await snap();if(!q.rd)break;
  const state=q.step+' '+q.target+q.detail,run=Number(q.step.match(/Daud (\d)\/3/)?.[1]||0);if(!run)throw Error('Unexpected race HUD');
  if(!state.includes('Taiyaar:')){const check=Number(q.detail.match(/^(\d)\/8$/)?.[1]||0),lap=Number(q.target.match(/Parikrama (\d)\//)?.[1]||1);maxCheck=Math.max(maxCheck,check);roundMax[run]=Math.max(roundMax[run]||0,(lap-1)*8+check)}
  if(q.target+q.detail!==last||q.frame-lastLog>=40){console.log('RACE',JSON.stringify(q),{roundMax,control,cadence:cadences[run]});last=q.target+q.detail;lastLog=q.frame}
  if(q.target==='Taiyaar:'){
   if(q.step.includes('Dobara')){retryCounts[run]=(retryCounts[run]||0)+1;if(retryCounts[run]>2)throw Error('bounded repeat cap for run '+run)}
   await send('touchMove',jcx,jcy-48);nearIndex=0;activeRoute=[];
   await page.waitForFunction(n=>!M6.rd()||$('m6s').textContent.startsWith('Daud '+n+'/3')&&$('og').textContent.startsWith('Parikrama'),String(run),{timeout:150000});q=await snap();if(!q.rd)break;
   const active=run===1?old:run===2?round2:round3;activeRoute=planVisibleObstacles(q,run,active);starts[run]=(starts[run]||0)+1;currentRun=run;console.log('AUTHORED VISIBLE OBSTACLES',run,activeRoute,q.frame);
  }
  const active=run===1?old:run===2?round2:round3;if(currentRun!==run){activeRoute=planVisibleObstacles(q,run,active);currentRun=run;nearIndex=0}
  const x=q.p[0]-data.center[0],z=q.p[1]-data.center[1],c=nearest(x,z),goal=pp(c.s+active.look),d=lane(c.s+active.look+active.lead),tx=goal[0]-goal[3]*d,tz=goal[1]+goal[2]*d;
  const err=Math.atan2(Math.sin(Math.atan2(x-tx,z-tz)-q.yaw),Math.cos(Math.atan2(x-tx,z-tz)-q.yaw));
  const steer=clamp(-err*active.gain,run===1?-.85:-.95,run===1?.85:.95),forward=run===1?Math.max(.83,Math.sqrt(1-steer*steer)):active.forward,mag=Math.max(1,Math.hypot(steer,forward));
  await send('touchMove',jcx+steer/mag*50,jcy-forward/mag*50);control++;
  await page.waitForFunction(f=>rn.info.render.frame>=f+4||!M6.rd(),q.frame,{timeout:20000});const n=await snap(),gap=n.frame-q.frame;cadences[run]??={};cadences[run][gap]=(cadences[run][gap]||0)+1;
 }
 }finally{if(touched)await send('touchEnd')}
 console.log('RACE END',await snap(),{maxCheck,control,roundMax,cadences,starts,retryCounts});
 await page.waitForFunction(()=>completedMission===6||$('m6s').textContent.includes('Sumantra ko pranam'),undefined,{timeout:10000});
 if((await snap()).done!==6){await page.locator('#spd button[data-m="10"]').tap();await approach(data.guru,2,s=>s.done===6)}
 await page.waitForFunction(()=>completedMission===6,undefined,{timeout:15000});await page.locator('#m6win').waitFor({state:'visible',timeout:15000});
 assert.equal((await snap()).save,'{"6":1}');console.log('COMPLETE',await snap(),{inputs,control,total,roundMax,cadences,starts,retryCounts,elapsed:(Date.now()-began)/1000});
 await page.locator('#m6ok').tap();await page.waitForFunction(()=>activeMission===7);
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[5].includes('Poora'));assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M6 clear, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

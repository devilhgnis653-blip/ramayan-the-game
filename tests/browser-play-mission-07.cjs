const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const maxMs=Number(process.env.MISSION_PLAY_MAX_MS||480000);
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
 const snap=()=>page.evaluate(()=>({p:[P.x,P.z],v:[P.vx,P.vz],yaw,frame:rn.info.render.frame,step:$('m7s').textContent,rd:M7.rd(),focus:M7.fx(),skill:localStorage.getItem('ft_dharma'),question:$('m7qt').textContent,toast:$('toast').textContent,toastSeq:window.__toastSeq,target:$('og').textContent,detail:$('od').textContent,done:completedMission,draw:rn.info.render.calls,save:localStorage.getItem('ft_p_Atithi')}));
 const cdp=await ctx.newCDPSession(page);let touched=false;
 const send=async(type,x=jcx,y=jcy)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});touched=type!=='touchEnd'};
 try{
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await page.locator('#gst').tap();await page.locator('#cards .cd').nth(6).tap();
 await page.waitForFunction(()=>activeMission===7&&rn.info.render.frame>0,undefined,{timeout:60000});
 const data=await page.evaluate(()=>({cols:Array.from(cols),guru:[VX+4.4,VZ-1.8],chakra:[VX,VZ],stones:[120,180,240].map(d=>{const a=d*Math.PI/180;return[VX+Math.cos(a)*8.6,VZ+Math.sin(a)*8.6]})}));const planner=makePlanner(data.cols);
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


 await approach(data.guru,2,s=>s.step.includes('Pragya Shila')||s.rd);await page.waitForFunction(()=>$('m7s').textContent.includes('Pragya Shila')||M7.rd(),undefined,{timeout:15000});console.log('GURU',await snap());
 // Actual authored riddle text visible in the modal, no direct private
 // game flags/score assignments; answer with a normal user tap.
 const answers=[['Jo baantne par','Gyan'],['Dikhta nahi','Man'],['Chor chura','Karm'],['Sarovar shaant','Shanti'],['Dhanush se chhoota','Vachan'],['Raja ka sabse','Prajaa ki raksha aur nyay']];
 const solved=new Set(),questionSet=new Set();let wrongTested=false;
 for(let k=0;k<3;k++){
  let q=await snap();
  if(!q.rd){const choices=data.stones.map((p,i)=>({p,i})).filter(x=>!solved.has(x.i)).sort((a,b)=>dist(q.p,a.p)-dist(q.p,b.p));await approach(choices[0].p,2,s=>s.rd)}
  await page.locator('#m7q').waitFor({state:'visible',timeout:15000});q=await snap();
  const i=data.stones.map((p,i)=>({i,d:dist(p,q.p)})).sort((a,b)=>a.d-b.d)[0].i;assert(!solved.has(i));
  for(let j=0;j<2;j++){
   const question=await page.locator('#m7qt').textContent(),answer=answers.find(([prefix])=>question.includes(prefix));assert(answer,'Unexpected question '+question);
   assert(!questionSet.has(answer[0]));questionSet.add(answer[0]);
   if(!wrongTested){const wrong=page.locator('#m7qo button').filter({hasNotText:answer[1]}).first();await wrong.tap();assert(await wrong.isDisabled());assert((await page.locator('#m7qh').textContent()).includes('dhairya'));wrongTested=true;console.log('WRONG ANSWER RETRY',question)}
   await page.locator('#m7qo').getByRole('button',{name:answer[1],exact:true}).tap();
   console.log('ANSWER',question,answer[1],await snap());
  }
  await page.locator('#m7q').waitFor({state:'hidden',timeout:10000});solved.add(i);console.log('STONE SOLVED',i,await snap());
 }
 assert.equal(questionSet.size,6);assert.equal(solved.size,3);
 await page.waitForFunction(()=>$('m7s').textContent.includes('Dharma Chakra'),undefined,{timeout:15000});
 await approach(data.chakra,2.65,s=>s.skill==='1');await page.waitForFunction(()=>localStorage.getItem('ft_dharma')==='1'&&$('m7s').textContent.includes('Dharma Focus'),undefined,{timeout:15000});console.log('CHAKRA UNLOCK',await snap());
 await page.locator('#m7d').tap();await page.waitForFunction(()=>M7.fx()>0&&$('m7s').textContent.includes('Guru ko pranam'),undefined,{timeout:15000});console.log('FOCUS',await snap());
 await approach(data.guru,2,s=>s.done===7);
 await page.waitForFunction(()=>completedMission===7,undefined,{timeout:15000});await page.locator('#m7win').waitFor({state:'visible',timeout:15000});
 const q=await snap();assert.equal(q.save,'{"7":1}');assert.equal(q.skill,'1');console.log('COMPLETE',q,{inputs,total,elapsed:(Date.now()-began)/1000});
 await page.locator('#m7ok').tap();await page.waitForFunction(()=>activeMission===8);
 await page.locator('#missionMenu').tap();await page.reload({waitUntil:'domcontentloaded'});await page.locator('#gst').tap();const cards=await page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(s=>s.includes('Poora')).length,1);assert(cards[6].includes('Poora'));assert.equal(await page.evaluate(()=>localStorage.getItem('ft_dharma')),'1');assert.equal(errors.length,0);assert.equal(blocked.length,0);console.log('PASS genuine M7 clear, focus unlocked, continue and reload');
 }catch(e){console.log('FAIL',e.message,await snap().catch(()=>null));process.exitCode=2}finally{if(touched)await send('touchEnd').catch(()=>{});console.log({errors,blocked});await browser.close()}
})()

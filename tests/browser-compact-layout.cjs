/* Matched compact UI fixture: original HTML/CSS and actual menu renderer.
 * No 3D engine, native Android claims or mission-state writes in live game. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist');
if(!baseline)throw Error('Usage: node tests/browser-compact-layout.cjs baseline-static-export');
const origin='https://ramayan-layout.local';const read=(r,p)=>fs.readFileSync(path.join(r,p),'utf8');
const allControls=['swb','m3a','m3b','m4d','m5d','m7d','m8s','m8d','m9d','m10d','m12d','m13d','m15d','m15e'];
const cases=[{n:2,ids:['swb','m7d']},{n:3,ids:['m3a','m3b','m7d']},{n:4,ids:['m4d','m7d']},{n:8,ids:['m8s','m8d','m7d']},{n:12,ids:['m12d','m7d']},{n:15,ids:['m15d','m15e','m7d']}];
function fixture(root){
 const html=read(root,'index.html').replace(/<script[^>]*src="[^"]+"[^>]*><\/script>/g,'');
 return html.replace('</body>',()=>`<script>const $=id=>document.getElementById(id);let activeMission=0,completedMission=0,saveMissionCompletion,launchMission=id=>{window.selected=id},leaveMission=()=>{};\n${read(root,'src/ui/profiles.js')}\nwindow.selected=0;window.taps=[];window.testGameplay=false;document.addEventListener('click',e=>{if(window.testGameplay){e.preventDefault();e.stopPropagation()}},true);document.addEventListener('touchstart',event=>{const b=event.target.closest('button');if(b&&event.isTrusted)window.taps.push(b.id||b.dataset.m)},{passive:true});</script></body>`);
}
async function run(browser,root,width,height,hasTouch){
 const ctx=await browser.newContext({hasTouch,isMobile:hasTouch,viewport:{width,height},deviceScaleFactor:1}),p=await ctx.newPage(),errors=[],blocked=[];
 p.on('pageerror',e=>{errors.push(e.message);console.error(e.stack)});
 await p.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=u.pathname==='/'?'index.html':u.pathname.slice(1),body=f==='index.html'?fixture(root):read(root,f);if(f.endsWith('.ttf'))return r.fulfill({body:fs.readFileSync(path.join(root,f)),contentType:'font/ttf'});return r.fulfill({body,contentType:f.endsWith('.css')?'text/css':'text/html'})});
 await p.goto(origin+'/',{waitUntil:'domcontentloaded'});await p.evaluate(()=>document.fonts.ready);
 const cdp=await ctx.newCDPSession(p);
 const touch=async(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:1}]});
 const swipe=async(x,y,to)=>{await touch('touchStart',x,y);for(let i=1;i<=10;i++){await touch('touchMove',x,y+(to-y)*i/10);await new Promise(r=>setTimeout(r,20))}await touch('touchEnd');await p.waitForTimeout(150)};
 const inspect=ids=>p.evaluate(ids=>ids.map(id=>{const el=id.startsWith('speed:')?document.querySelector('#spd [data-m="'+id.slice(6)+'"]'):document.getElementById(id);const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2,hit=document.elementFromPoint(x,y);return {id,rect:[r.x,r.y,r.width,r.height].map(n=>Math.round(n*10)/10),inside:r.top>=-.1&&r.left>=-.1&&r.bottom<=innerHeight+.1&&r.right<=innerWidth+.1,hit:hit===el||el.contains(hit),target:hit?.id||hit?.dataset?.m||hit?.tagName}}),ids);
 const clickAt=async rec=>{await touch('touchStart',rec.rect[0]+rec.rect[2]/2,rec.rect[1]+rec.rect[3]/2);await touch('touchEnd')};
 const loginBefore=await inspect(['gst','lgb','un','pw']);
 let loginScroll=0,menuScroll=0,menuLast=false,loginGuest=false;
 if(hasTouch){
  // Use normal visible scroll, not scrollIntoView or direct scrollTop writes.
  for(let i=0;i<5&&!((await inspect(['gst']))[0].hit);i++)await swipe(width*.45,height*.8,height*.2);
  loginScroll=await p.locator('#lg').evaluate(e=>e.scrollTop);const g=(await inspect(['gst']))[0];if(g.hit){await clickAt(g);loginGuest=await p.locator('#sel').isVisible()}
  if(loginGuest){
   for(let i=0;i<30;i++){await swipe(width*.48,height*.8,height*.18);const ok=await p.locator('#cards .cd').last().evaluate(e=>{const r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return e.contains(hit)});if(ok){menuLast=true;break}}
   menuScroll=await p.locator('#sel').evaluate(e=>e.scrollTop);
  }
 }
 await p.evaluate(()=>{window.testGameplay=true;$('lg').style.display=$('sel').style.display='none';$('missionMenu').style.display='';});
 const controls=[];
 for(const c of cases){
  await p.evaluate(({c,allControls,rootMarker})=>{for(const id of allControls)$(id).style.display=c.ids.includes(id)?'block':'none';document.body.classList.toggle('mission-15',c.n===15&&rootMarker);for(let n=1;n<=15;n++)$('m'+n+'p').style.display=n===c.n?'':'none';$('m'+c.n+'s')?.classList.add('fixture');},{c,allControls,rootMarker:read(root,'src/core/lifecycle.js').includes("classList.add('mission-15')")});
  const countBefore=await p.evaluate(()=>taps.length);const rec=await inspect([...c.ids,'missionMenu','auto','speed:1','speed:2','speed:5','speed:10','speed:15','speed:20']);const taps=[];
  if(hasTouch)for(const r of rec.filter(x=>x.hit&&x.inside)){await clickAt(r);taps.push(r.id)}
  const actualTaps=await p.evaluate(n=>window.taps.slice(n),countBefore);controls.push({n:c.n,rec,taps,actualTaps});
 }
 // Completion overlay must be above game controls; full riddle question must scroll.
 await p.evaluate(()=>{$('m2win').style.display='flex';});
 const completionBefore=await inspect(['m2ok','missionMenu','m15d']);
 if(hasTouch)for(let i=0;i<5;i++){const r=(await inspect(['m2ok']))[0];if(r.hit&&r.inside)break;await swipe(width*.48,height*.82,height*.18)}
 const completion=await inspect(['m2ok','missionMenu','m15d']);if(hasTouch&&completion[0].hit&&completion[0].inside)await clickAt(completion[0]);
 await p.evaluate(({question,answers})=>{$('m2win').style.display='none';$('m7q').style.display='flex';$('m7qt').textContent=question;$('m7qo').replaceChildren(...answers.map(t=>Object.assign(document.createElement('button'),{textContent:t})));},{question:'Paheli 1/2 · Jo baantne par badhta hai aur chhupane par ghatta hai — kya?',answers:['Dhan','Gyan','Bhay','Shakti']});
 const initialRiddle=await inspect(['m7cl']);let riddleScroll=0,riddleClose=false;
 if(hasTouch){for(let i=0;i<5&&!((await inspect(['m7cl']))[0].hit);i++)await swipe(width*.48,height*.82,height*.18);const r=(await inspect(['m7cl']))[0];riddleClose=r.hit&&r.inside;if(riddleClose)await clickAt(r);riddleScroll=await p.locator('#m7q').evaluate(e=>e.scrollTop)}
 const taps=await p.evaluate(()=>window.taps);assert.equal(errors.length,0,errors.join('\n'));assert.equal(blocked.length,0);
 await ctx.close();return {width,height,loginBefore,loginGuest,loginScroll,menuLast,menuScroll,controls,completionBefore,completion,initialRiddle,riddleClose,riddleScroll,taps};
}
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 for(const [w,h,touch] of [[844,234,true],[360,480,true],[390,720,true],[1024,768,false]]){const a=await run(browser,baseline,w,h,touch);console.log('BASE',JSON.stringify(a));if(candidate!==baseline){const b=await run(browser,candidate,w,h,touch);console.log('CANDIDATE',JSON.stringify(b));for(const c of b.controls){assert(c.rec.every(x=>x.inside&&x.hit),JSON.stringify(c));if(touch)assert.deepEqual(c.actualTaps,c.rec.map(x=>x.id.replace('speed:','')))}assert(b.completion[0].inside&&b.completion[0].hit);assert(!b.completion[1].hit&&!b.completion[2].hit);if(touch){assert(b.loginGuest&&b.menuLast);assert(b.riddleClose);assert(b.taps.includes('m7cl'));assert(b.taps.includes('m2ok'))}if(w===844&&h===234){assert(a.controls.some(c=>c.rec.some(x=>!x.inside||!x.hit)));assert(!a.riddleClose)}if(w===360&&h===480)assert(a.controls.find(c=>c.n===15).rec.find(x=>x.id==='m7d').target==='m15e');}}
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)})

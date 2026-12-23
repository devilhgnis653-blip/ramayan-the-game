const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
(async()=>{
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const ctx=await browser.newContext({viewport:{width:390,height:720},deviceScaleFactor:1,hasTouch:true,isMobile:true});
const page=await ctx.newPage(), errors=[],blocked=[];
page.on('pageerror',e=>{errors.push(e.message);console.error('PAGE_ERROR',e.message)});
await page.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin===origin){const q=path.join(root,u.pathname==='/'?'index.html':u.pathname);try{await route.fulfill({body:fs.readFileSync(q),contentType:q.endsWith('.js')?'application/javascript':q.endsWith('.css')?'text/css':q.endsWith('.ttf')?'font/ttf':'text/html'});}catch(e){await route.abort();blocked.push(u.href)}}else {blocked.push(u.origin);await route.abort()}});
const snap=()=>page.evaluate(()=>({active:activeMission,complete:completedMission,started,won,position:[P.x,P.z],objective:$('og').textContent,detail:$('od').textContent,panels:[...Array(15)].map((_,i)=>i+1).filter(i=>getComputedStyle($('m'+i+'p')).display!=='none'),lookout:getComputedStyle($('lookout')).display,dialog:$('dlg').textContent,frame:rn.info.render.frame,draw:rn.info.render.calls,tri:rn.info.render.triangles,guest:localStorage.getItem('ft_p_Atithi')}));
try{
 const t=Date.now();await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});
 console.log('DOMContentLoaded_ms',Date.now()-t);await page.waitForTimeout(400);let s=await snap();console.log('login',s);assert.equal(s.frame,0);
 await page.locator('#gst').tap();assert.equal(await page.locator('#cards .cd').count(),15);
 await page.waitForTimeout(250);s=await snap();console.log('menu',s);assert.equal(s.frame,0);
 // Normal user UI selects Mission 2; no synthetic state writes.
 const select=async i=>{const card=page.locator('#cards .cd').nth(i-1);await card.scrollIntoViewIfNeeded();await card.tap();await page.waitForFunction(id=>activeMission===id&&rn.info.render.frame>0,i,{timeout:45000});await page.waitForTimeout(500);const st=await snap();console.log('mission'+i,st);assert.equal(st.active,i);assert.deepEqual(st.panels,[i]);assert.equal(st.lookout,'none');assert.equal(st.won,false);return st};
 const menu=async()=>{await page.locator('#missionMenu').tap();await page.waitForTimeout(250);const a=await snap();await page.waitForTimeout(350);const b=await snap();assert.equal(a.active,0);assert.deepEqual(a.panels,[]);assert.equal(a.frame,b.frame);};
 const first=await select(2);
 // Use real touch joystick forward, read state to measure progress and stop.
 const cdp=await ctx.newCDPSession(page);
 await page.locator('#spd button[data-m="5"]').tap();
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:90,y:490,id:1}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:90,y:435,id:1}]});
 for(let j=0;j<18;j++){await page.waitForTimeout(300);const a=await snap();if(/Jal Seva/.test(await page.locator('#m2s').textContent()))break;if(Math.hypot(a.position[0]-first.position[0],a.position[1]-first.position[1])>25)break;}
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 const moved=await snap();console.log('touch moved',moved,await page.locator('#m2s').textContent());assert(Math.hypot(moved.position[0]-first.position[0],moved.position[1]-first.position[1])>1);assert.deepEqual(moved.panels,[2]);
 await menu();await select(3);await menu();await select(1);await menu();await select(15);await menu();await select(1);await menu();
 assert.equal((await snap()).guest,null);
 assert.equal(errors.length,0);assert.equal(blocked.length,0);
 console.log('PASS lifecycle normal touch inputs and mission replay');
}catch(e){console.error('FAILED',e);process.exitCode=2}
finally{console.log('errors',errors,'blocked',blocked);await browser.close()}
})()

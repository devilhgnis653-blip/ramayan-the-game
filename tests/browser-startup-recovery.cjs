/* Offline no-WebGL failure and retry fixture. The saved record is synthetic in
 * this isolated browser context; no real profile or gameplay flags are edited. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const origin='https://ramayan.local',base=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist');
if(!base)throw Error('Usage: node tests/browser-startup-recovery.cjs /exact/pre-fix/static-export');
async function open(browser,root,missing=false){
 const ctx=await browser.newContext({viewport:{width:360,height:480},deviceScaleFactor:1,hasTouch:true,isMobile:true}),page=await ctx.newPage(),errors=[],blocked=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.addInitScript(missing=>{
  if(sessionStorage.getItem('testBootPass'))return;
  sessionStorage.setItem('testBootPass','1');
  localStorage.setItem('ft_p_Atithi','{"2":1}');
  if(!missing){
   const standard=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,...rest){if(/webgl/i.test(type))return null;return standard.call(this,type,...rest)};
  }
 },missing);
 let missingRequests=0;
 await page.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}if(missing&&u.pathname==='/vendor/three-r128.min.js'&&missingRequests++===0)return r.abort();const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);return r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})});
 await page.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});
 return {ctx,page,errors,blocked};
}
(async()=>{
 const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 try{
  const old=await open(b,base);assert(old.errors.some(x=>/WebGL context/i.test(x)));assert.equal(await old.page.locator('#gameStartupError').count(),0);console.log('BASELINE',old.errors.slice(0,3),'no recovery panel');await old.ctx.close();
  const q=await open(b,candidate);const panel=q.page.locator('#gameStartupError');await panel.waitFor({state:'visible'});assert(q.errors.some(x=>/WebGL context/i.test(x)));
  const state=await q.page.evaluate(()=>({inert:$('lg').inert,focused:document.activeElement.id,save:localStorage.getItem('ft_p_Atithi'),failure:gameStartup.failed(),hit:document.elementFromPoint(180,240)?.closest('#gameStartupError')?.id}));
  assert.equal(state.inert,true);assert.equal(state.focused,'startupRetry');assert.equal(state.failure,true);assert.equal(state.save,'{"2":1}');assert.equal(state.hit,'gameStartupError');console.log('CANDIDATE FAILURE',state,q.errors.slice(0,3));
  q.errors.length=0;await Promise.all([q.page.waitForNavigation({waitUntil:'domcontentloaded',timeout:90000}),q.page.locator('#startupRetry').tap()]);
  await q.page.locator('#gst').waitFor({state:'visible'});assert(!(await q.page.locator('#gameStartupError').isVisible()));assert.equal(await q.page.evaluate(()=>gameStartup.failed()),false);
  await q.page.locator('#gst').tap();const cards=await q.page.locator('#cards .cd .tg').allTextContents();assert.equal(cards.filter(x=>x.includes('Poora')).length,1);assert(cards[1].includes('Poora'));
  await q.page.locator('#cards .cd').first().tap();await q.page.waitForFunction(()=>activeMission===1&&rn.info.render.frame>0,undefined,{timeout:90000});assert.equal(await q.page.evaluate(()=>localStorage.getItem('ft_p_Atithi')),'{"2":1}');assert.equal(q.errors.length,0,q.errors.join(';'));assert.equal(q.blocked.length,0);
  console.log('PASS RECOVERY',await q.page.evaluate(()=>({frame:rn.info.render.frame,draws:rn.info.render.calls,mission:activeMission,save:localStorage.getItem('ft_p_Atithi')})));await q.ctx.close();
  // Missing dependency also fails visibly; do not claim native renderer crash recovery.
  const m=await open(b,candidate,true);await m.page.locator('#gameStartupError').waitFor({state:'visible'});assert.equal(await m.page.evaluate(()=>gameStartup.failed()),true);console.log('PASS MISSING THREE DEPENDENCY RECOVERY PANEL');await m.ctx.close();
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})

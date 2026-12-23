/* Actual game startup with synthetic fictional local profile and legacy
 * save: verify migration via normal user login, actual rendered mission,
 * return/logout/reload, persistent guest remains separate. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const hs=p=>{let x=5381;for(const c of p)x=(x*33^c.charCodeAt(0))>>>0;return x};
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});try{
 const ctx=await b.newContext({viewport:{width:360,height:480},deviceScaleFactor:1,hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[],blocked=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(seed=>{if(!sessionStorage.getItem('fixtureSeeded')){sessionStorage.setItem('fixtureSeeded','1');for(const[k,v] of Object.entries(seed))localStorage.setItem(k,v)}},{ft_u:JSON.stringify({Rishi:hs('legacy-test'),Atithi:hs('former-local')}),ft_p_Rishi:'{"2":1}',ft_p_Atithi:'{"7":1}',ft_dharma:'1'});
 await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname);return r.fulfill({body:fs.readFileSync(f),contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})});
 const login=async(name,pw)=>{await p.locator('#un').fill(name);await p.locator('#pw').fill(pw);await p.locator('#lgb').tap();await p.waitForFunction(()=>!$('lgb').disabled)};
 const cards=async(id)=>{await p.locator('#sel').waitFor({state:'visible'});const rows=await p.locator('#cards .cd .tg').allTextContents();assert.equal(rows.filter(x=>x.includes('Poora')).length,1);assert(rows[id-1].includes('Poora'))};
 await p.goto(origin+'/',{waitUntil:'domcontentloaded',timeout:90000});await login('Rishi','wrong-test');assert((await p.locator('#lgm').textContent()).includes('galat'));assert.equal(await p.evaluate(()=>typeof JSON.parse(localStorage.getItem('ft_u')).Rishi),'number');
 await login('Rishi','legacy-test');await cards(2);const rec=await p.evaluate(()=>JSON.parse(localStorage.getItem('ft_u')).Rishi);assert.equal(rec.v,2);assert.equal(rec.iter,600000);
 await p.locator('#cards .cd').first().tap();await p.waitForFunction(()=>activeMission===1&&rn.info.render.frame>0,undefined,{timeout:90000});console.log('RENDERED NAMED',await p.evaluate(()=>({frame:rn.info.render.frame,draws:rn.info.render.calls,mission:activeMission})));
 await p.locator('#missionMenu').tap();await cards(2);
 // Actual user-select Night Patrol, crouch, then leave before any objective:
 // the fixed lifecycle must clear camera lowering immediately.
 await p.locator('#cards .cd').nth(7).tap();await p.waitForFunction(()=>activeMission===8&&$('m8s').style.display==='block',undefined,{timeout:60000});await p.locator('#m8s').tap();await p.waitForFunction(()=>M8.sn()&&M8.dy()>.35,undefined,{timeout:30000});const crouch=await p.evaluate(()=>M8.dy());
 await p.locator('#missionMenu').tap();await cards(2);assert.equal(await p.evaluate(()=>M8.dy()),0);assert.equal(await p.evaluate(()=>$('m8fx').style.opacity),'0');console.log('PASS actual night crouch-to-menu lifecycle',crouch,'->',0);
 await p.locator('#lgo').tap();
 await p.reload({waitUntil:'domcontentloaded'});await login('Rishi','legacy-test');await cards(2);assert.deepEqual(await p.evaluate(()=>JSON.parse(localStorage.getItem('ft_u')).Rishi),rec);await p.locator('#lgo').tap();
 await login('Atithi','former-local');assert((await p.locator('#lgm').textContent()).includes('Guest'));await p.locator('#gst').tap();await cards(7);
 const data=await p.evaluate(()=>({guest:localStorage.getItem('ft_p_Atithi'),named:localStorage.getItem('ft_p_Rishi'),skill:localStorage.getItem('ft_dharma'),alias:JSON.parse(localStorage.getItem('ft_u')).Atithi}));
 assert.deepEqual(data,{guest:'{"7":1}',named:'{"2":1}',skill:'1',alias:hs('former-local')});assert.equal(errors.length,0,errors.join(';'));assert.equal(blocked.length,0);console.log('PASS actual named legacy migration, rendered mission, reload, legacy Atithi guest access and exact original saves');
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

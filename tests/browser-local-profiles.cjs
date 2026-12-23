/* Exact profile scripts/HTML in isolated DOM-only fixture: no game renderer,
 * synthetic local registry and save keys only, no network/account access. */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const root=path.resolve(__dirname,'../dist'),origin='https://ramayan.local';
const legacy=p=>{let x=5381;for(const c of p)x=(x*33^c.charCodeAt(0))>>>0;return x};
const seed={ft_u:JSON.stringify({Rishi:legacy('legacy-test'),Other:legacy('other-test')}),ft_p_Rishi:'{"2":1}',ft_p_Other:'{"3":1}',ft_p_Atithi:'{"7":1}',ft_dharma:'1'};
async function open(b,mode='normal'){
 const ctx=await b.newContext({viewport:{width:360,height:480},hasTouch:true,isMobile:true}),p=await ctx.newPage(),errors=[],blocked=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(({mode,seed})=>{
  if(!sessionStorage.getItem('fixtureSeeded')){sessionStorage.setItem('fixtureSeeded','1');for(const[k,v] of Object.entries(seed))localStorage.setItem(k,v)}
  if(mode==='crypto')Object.defineProperty(globalThis,'crypto',{value:undefined,configurable:true});
  if(mode==='progress'){const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k.startsWith('ft_p_'))throw new DOMException('Fixture progress write denied','QuotaExceededError');return set.call(this,k,v)}}
  if(mode==='write'){const set=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(k==='ft_u')throw new DOMException('Fixture registry write denied','QuotaExceededError');return set.call(this,k,v)}}
  if(mode==='storage')Object.defineProperty(window,'localStorage',{get(){throw new DOMException('Fixture storage unavailable','SecurityError')},configurable:true});
 },{mode,seed});
 await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin){blocked.push(u.href);return r.abort()}const f=path.join(root,u.pathname==='/'?'index.html':u.pathname),body=fs.readFileSync(f);let data=body;
  if(u.pathname==='/'){const html=body.toString().replace(/<script src="[^"]+"><\/script>/g,m=>m.includes('src/ui/local-profiles.js')||m.includes('src/ui/profiles.js')?m:'').replace('<script src="src/ui/local-profiles.js">','<script>const $=id=>document.getElementById(id);let saveMissionCompletion,activeMission=0,completedMission=0;function launchMission(){}function leaveMission(){}</script><script src="src/ui/local-profiles.js">');data=Buffer.from(html)}
  return r.fulfill({body:data,contentType:f.endsWith('.js')?'application/javascript':f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})});
 await p.goto(origin+'/',{waitUntil:'domcontentloaded'});return {p,ctx,errors,blocked};
}
async function login(p,name,password){await p.locator('#un').fill(name);await p.locator('#pw').fill(password);await p.locator('#lgb').tap();await p.waitForFunction(()=>!document.getElementById('lgb').disabled)}
async function cards(p,only){await p.locator('#sel').waitFor({state:'visible'});const rows=await p.locator('#cards .cd .tg').allTextContents();assert.equal(rows.length,15);assert.equal(rows.filter(x=>x.includes('Poora')).length,only?1:0);if(only)assert(rows[only-1].includes('Poora'))}
async function logout(p){await p.locator('#lgo').tap();await p.locator('#lg').waitFor({state:'visible'})}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});try{
 const {p,ctx,errors,blocked}=await open(b);
 await login(p,'Rishi','wrong-test');assert((await p.locator('#lgm').textContent()).includes('galat'));assert.equal(await p.evaluate(()=>localStorage.getItem('ft_u')),seed.ft_u);
 assert((await p.locator('#localProfileNote').textContent()).includes('online login nahi'));
 await login(p,'Rishi','legacy-test');await cards(p,2);const record=await p.evaluate(()=>JSON.parse(localStorage.getItem('ft_u')).Rishi);assert.equal(record.v,2);assert.equal(record.iter,600000);assert.match(record.salt,/^[a-f0-9]{32}$/);assert.match(record.hash,/^[a-f0-9]{64}$/);
 await logout(p);await login(p,'Rishi','wrong-test');assert((await p.locator('#lgm').textContent()).includes('galat'));await login(p,'Rishi','legacy-test');await cards(p,2);await logout(p);
 await login(p,'Atithi','local-test');assert((await p.locator('#lgm').textContent()).includes('Guest'));await p.locator('#gst').tap();await cards(p,7);await logout(p);
 await login(p,'NewRishi','short');assert((await p.locator('#lgm').textContent()).includes('8'));await login(p,'NewRishi','fictional-only-test');await cards(p,0);
 const saved=await p.evaluate(()=>Object.fromEntries(['ft_p_Rishi','ft_p_Other','ft_p_Atithi','ft_dharma','ft_u'].map(k=>[k,localStorage.getItem(k)])));
 for(const k of ['ft_p_Rishi','ft_p_Other','ft_p_Atithi','ft_dharma'])assert.equal(saved[k],seed[k]);const registry=JSON.parse(saved.ft_u);assert.deepEqual(registry.Rishi,record);assert.equal(registry.Other,legacy('other-test'));assert.notEqual(registry.NewRishi.salt,record.salt);assert(!saved.ft_u.includes('fictional-only-test'));assert(!('Atithi' in registry));
 await p.reload({waitUntil:'domcontentloaded'});await p.locator('#gst').tap();await cards(p,7);assert.equal(errors.length,0,errors.join(';'));assert.equal(blocked.length,0);console.log('PASS legacy wrong/correct migration, new salted record, named/Atithi saved cards, actual reload, no shared profile changes');await ctx.close();
 for(const mode of ['crypto','storage','write']){const q=await open(b,mode);await login(q.p,'Rishi','legacy-test');assert((await q.p.locator('#lgm').textContent()).includes('available nahi'));await q.p.locator('#gst').tap();await cards(q.p,mode==='storage'?0:7);if(mode==='write')assert.equal(await q.p.evaluate(()=>localStorage.getItem('ft_u')),seed.ft_u);assert.equal(await q.p.locator('#guestStorageNote').isVisible(),mode==='storage');assert.equal(q.errors.length,0,q.errors.join(';'));assert.equal(q.blocked.length,0);console.log('PASS',mode,'unavailable: protected named unavailable, guest continues');await q.ctx.close()}
 // Isolated save callback fixture only, not claimed gameplay completion.
 const fail=await open(b,'progress');await fail.p.locator('#gst').tap();await cards(fail.p,7);
 await fail.p.evaluate(()=>saveMissionCompletion(9));await fail.p.locator('#missionMenu').evaluate(b=>b.click()); // isolated UI callback, renderer intentionally absent
 assert(await fail.p.locator('#guestStorageNote').isVisible());assert((await fail.p.locator('#guestStorageNote').textContent()).includes('save nahi hua'));
 assert.equal(await fail.p.evaluate(()=>localStorage.getItem('ft_p_Atithi')),seed.ft_p_Atithi);
 await fail.p.reload({waitUntil:'domcontentloaded'});await fail.p.locator('#gst').tap();await cards(fail.p,7);assert.equal(fail.errors.length,0);console.log('PASS isolated failed progress-write callback warns and reload preserves only actual prior save');await fail.ctx.close();
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

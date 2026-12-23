/* Exact HTML/CSS + extracted authored meditation text expression.
 * Focused DOM layout/trusted touch fixture, not a full M12 playthrough. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist'),origin='https://ramayan-meditation.local';
if(!baseline)throw Error('Usage: node tests/browser-meditation-layout.cjs baseline-static-export [candidate-export]');
const read=(r,p)=>fs.readFileSync(path.join(r,p),'utf8');
async function run(b,root,w,h,touch){
 const ctx=await b.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:1}),p=await ctx.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));const raw=read(root,'index.html').replace(/<script[^>]*src="[^"]+"[^>]*><\/script>/g,'');
 const m=read(root,'src/missions/mission-12.js'),expr=m.match(/\$\('m12t'\)\.textContent=([^;]+);/)[1];
 const html=raw.replace('</body>',()=>`<script>const $=id=>document.getElementById(id);const isTouch=${touch};$('lg').style.display='none';for(const id of ['m12z','m12b','m12p','m12d','m7d'])$(id).style.display='block';$('m12d').textContent='🧘';$('missionMenu').style.display='';$('m12g').style.width='45%';let M={ok:false};window.textFor=ph=>{$('m12t').textContent=${expr};return $('m12t').textContent};window.touches=[];document.addEventListener('touchstart',e=>{if(e.isTrusted)touches.push(e.target.id)});textFor(.2);</script></body>`);
 await p.route('**/*',r=>{const u=new URL(r.request().url()),f=u.pathname.slice(1);if(u.origin!==origin)return r.abort();return r.fulfill({body:f?fs.readFileSync(path.join(root,f)):html,contentType:f.endsWith('.css')?'text/css':f.endsWith('.ttf')?'font/ttf':'text/html'})});
 await p.goto(origin+'/',{waitUntil:'domcontentloaded'});await p.evaluate(()=>document.fonts.ready);
 const state=await p.evaluate(()=>{const rec=id=>{const e=$(id),r=e.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return {id,rect:[r.x,r.y,r.width,r.height],inside:r.top>=-.1&&r.bottom<=innerHeight+.1&&r.left>=-.1&&r.right<=innerWidth+.1,hit:hit===e||e.contains(hit)}};const inhale=textFor(.2),items=['m12z','m12r','m12t','m12g','m12d','m7d'].map(rec),exhale=textFor(.8);return {inhale,exhale,items}});
 if(touch){const cdp=await ctx.newCDPSession(p);for(const id of ['m12d','m7d']){const r=state.items.find(x=>x.id===id).rect;await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:r[0]+r[2]/2,y:r[1]+r[3]/2,id:1}]});await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}}
 const touches=await p.evaluate(()=>window.touches);await ctx.close();assert.equal(errors.length,0);return {...state,touches};
}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});try{for(const [w,h,touch] of [[844,234,true],[844,260,true],[568,320,true],[360,480,true],[1024,768,false]]){const a=await run(b,baseline,w,h,touch),c=await run(b,candidate,w,h,touch);console.log(JSON.stringify({w,h,touch,a,c}));if(touch){assert(c.items.every(x=>x.inside));assert.deepEqual(c.touches,['m12d','m7d']);assert(c.inhale.includes('🧘 dabaye rakho')&&c.exhale.includes('🧘 chhodo'));}else{assert.equal(a.inhale,c.inhale);assert.equal(a.exhale,c.exhale);assert.deepEqual(a.items,c.items)}if(h<=260)assert(!a.items[0].inside)}}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

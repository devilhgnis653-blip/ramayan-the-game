/* Optional exact-source DOM listener fixture. This is not a mission-clear or
 * Android interruption test; CDP trusted touch events exercise stock event
 * handlers in a minimal page. Baseline path is pre-fix static export. */
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const baseline=process.argv[2],candidate=process.argv[3]||path.resolve(__dirname,'../dist');
if(!baseline)throw Error('Usage: node tests/browser-input-interruption.cjs baseline-static-export');
const src=(root,p)=>fs.readFileSync(path.join(root,p),'utf8');
function fixture(root){
 const m3=src(root,'src/missions/mission-03.js'),m12=src(root,'src/missions/mission-12.js'),m15=src(root,'src/missions/mission-15.js'),life=src(root,'src/core/lifecycle.js');
 const fn=(s,n)=>s.match(new RegExp('function '+n+'\\(\\)\\{[^\\n]+?\\}(?=\\n)'))?.[0]||'';
 const m3handlers=m3.slice(m3.indexOf('const tb=(id,fn)'),m3.indexOf('return{tick,anim,start,stop'));
 const m12handlers=m12.slice(m12.lastIndexOf("const bd=$('m12d')"),m12.indexOf('return{tick,anim,start,stop'));
 const m15handlers=m15.slice(m15.indexOf('const tb=(id,dn,up)'),m15.indexOf('return{tick,anim,start,stop'));
 const c15=fn(m15,'cancelInput'),release=fn(life,'releaseInput'),lifecycleEvents=life.slice(life.indexOf("addEventListener('blur',releaseInput);"),life.includes('/* A restored WebGL')?life.indexOf('/* A restored WebGL'):undefined);
 return `<!doctype html><meta name="viewport" content="width=device-width,initial-scale=1"><style>button{display:block;width:100px;height:100px;margin:8px}canvas{display:block}</style><canvas id="c"></canvas><button id="m3a">tap</button><button id="m3b">hold</button><button id="m12d">hold</button><button id="m15d">tap</button><button id="m15e">hold</button><script>
 const $=id=>document.getElementById(id),cv=$('c'),K={},jb={style:{}},jk={style:{}},P={vx:0,vz:0};let drag=false,jid=null,lid=null,jx=0,jy=0;
 const shots=[],setAuto=()=>{},started=true,won=false,atk=()=>{},slash=()=>{},ach=()=>{},M={hold:false,on:true,step:4,dead:false},PL={dn:false,draw:0,arw:7,sw:0};
 let mR=false,tB=false;
 const shoot=v=>{shots.push(v);PL.arw--},toast=()=>{};
 const m3=(()=>{${m3handlers};return{cancelInput:typeof cancelInput==='function'?cancelInput:null}})();
 const m12=(()=>{${m12.match(/function press\(v\)\{[^\n]+?\}(?=\n)/)[0]};${m12handlers};return{cancelInput:typeof cancelInput==='function'?cancelInput:null}})();
 const m15=(()=>{${fn(m15,'bowDown')};${fn(m15,'bowUp')};${c15};${m15handlers};return{cancelInput:typeof cancelInput==='function'?cancelInput:null}})();
 const missionModules=[m3,m12,m15];
 ${release};${lifecycleEvents};
 window.state=()=>({tB,mR,hold:M.hold,dn:PL.dn,draw:PL.draw,arw:PL.arw,shots:[...shots]});
 // Fixture only: model elapsed hold time; not changing real mission state.
 window.charge=()=>{if(PL.dn)PL.draw=.8};
 </script>`;
}
async function run(browser,root){
 const ctx=await browser.newContext({hasTouch:true,isMobile:true,viewport:{width:390,height:720}}),p=await ctx.newPage(),cdp=await ctx.newCDPSession(p),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log("PAGE ERROR",e.message)});
 const html=fixture(root);new (require('node:vm').Script)(html.split('<script>')[1].split('</script>')[0],{filename:'fixture.js'});await p.setContent(html);const point=await p.locator('#m15e').boundingBox(),send=async(type,pos)=>{await cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchStart'?[{x:pos.x+30,y:pos.y+30,id:1}]:[]})};
 let s=()=>p.evaluate(()=>window.state());
 await send('touchStart',point);await p.evaluate(()=>window.charge());await send('touchCancel');const cancel=await s();
 await send('touchStart',point);await p.evaluate(()=>window.charge());await send('touchEnd');const ordinary=await s();
 const p3=await p.locator('#m3b').boundingBox();await send('touchStart',p3);const held=await s();await p.evaluate(()=>window.dispatchEvent(new Event('blur')));const blur=await s();await send('touchEnd');
 const p12=await p.locator('#m12d').boundingBox();await send('touchStart',p12);const med=await s();await p.evaluate(()=>window.dispatchEvent(new Event('pagehide')));const hidden=await s();await send('touchEnd');
 assert.equal(errors.length,0,errors.join(';'));await ctx.close();return {cancel,ordinary,held,blur,med,hidden};
}
(async()=>{const b=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const a=await run(b,baseline),c=await run(b,candidate);console.log({baseline:a,candidate:c});
 assert.equal(a.cancel.arw,6);assert.equal(c.cancel.arw,7);assert.equal(c.cancel.dn,false);assert.equal(c.cancel.draw,0);
 assert.equal(a.ordinary.arw,5);assert.equal(c.ordinary.arw,6);
 assert(a.held.tB&&c.held.tB);assert(a.blur.tB&&!c.blur.tB);assert(a.med.hold&&c.med.hold);assert(a.hidden.hold&&!c.hidden.hold);
 console.log('PASS baseline reproduces canceled virtual charge consuming ammo, stuck block/meditation; candidate fixes all and ordinary release preserved.');
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)})

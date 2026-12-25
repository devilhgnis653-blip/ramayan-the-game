const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=process.env.ROUND_UI_CANDIDATE||path.resolve(__dirname,'../src/missions');
const load=(dir,n)=>fs.readFileSync(path.join(dir,'mission-0'+n+'.js'),'utf8');
const slice=(s,n,next)=>s.slice(s.indexOf('function '+n+'('),s.indexOf('function '+next+'(',s.indexOf('function '+n+'(')));
const state=(n)=>{
 const M=n===6?{on:true,step:3,r:0,rd:true,lap:0,cn:8,t:31,pen:1.5,fin:1}:{on:true,step:4,r:0,h:n===4?3:4,ar:7,live:true,bow:true,rd:n===5};
 const events=[],timers=[],ui={},ctx={M,isTouch:false,NEED:n===4?[3,4,5]:[4,6,6],ARR:n===4?[10,10,12]:[10,12,12],NT:[6,8,8],SL:[],LAPS:[1,1,2],RVS:[8.6,10,11.2],NOB:[0,10,14],LN:[1,2,3],GN:'Guru',SN:'Sumantra',clear:()=>events.push('clear'),lit:(x,v)=>events.push(['lit',x,v]),blip:(x,y)=>events.push(['blip',x,y]),say:(...x)=>events.push(['say',...x]),toast:x=>events.push(['toast',x]),setup:x=>events.push(['setup',x]),missionTimeout:(f,ms)=>{timers.push({f,ms});events.push(['timer',ms])},$:id=>ui[id]??=({textContent:'',style:{}}),a:{style:{}},bm:{visible:true},RV_:{g:{visible:false}},on:true,draw:false,pow:0,ph:3,cdn:0,g:20,sp:8,pp:()=>[0,0,1,0],YX:0,YZ:0,L:240,setObs:r=>events.push(['setObs',r]),hiCk:()=>events.push('hiCk')};return {ctx,events,timers,ui};
};
function script(s,n){
 const start=n===4?'startRound':'startRun';
 const body=slice(s,'roundWin','roundFail')+slice(s,'roundFail',n===6?'start':'hitT')+slice(s,start,n===6?'stopRider':'roundWin');
 const hud=s.split('\n').find(l=>l.startsWith("$('m"+n+"s').textContent=")||l.startsWith("setNavText('m"+n+"s',"));
 const step=n===6?3:4,objective=s.split('\n').find(l=>l.startsWith("if(M.step==="+step+"){$('og')")||l.startsWith("if(M.step==="+step+"){setNavText('og',"));
 assert(hud&&objective);
 const ammoSetter=s.split('\n').find(l=>l.trimStart().startsWith("setNavText('m"+n+"ar',"));
 const ammo=n===6?'':ammoSetter?ammoSetter.trim():"$('m"+n+"ar').textContent="+s.split("$('m"+n+"ar').textContent=")[1].split(';')[0]+';';
 const helper=hud.startsWith('setNavText(')?fs.readFileSync(path.resolve(__dirname,'../src/core/loop.js'),'utf8').match(/function setNavText[^\n]+/)[0]+'\n':'';
 return helper+body+'\nfunction ui(){'+hud+'\n'+ammo+'\n'+objective+'\n}';
}
function execute(s,n,f){const st=state(n);vm.runInNewContext(script(s,n),st.ctx);vm.runInNewContext(f+'();ui()',st.ctx);return st}
const core=m=>Object.fromEntries(Object.entries(m).filter(([k])=>k!=='waiting'));
for(const n of [4,5,6])test('M'+n+' transition labels never show stale prior round score/time/ammo; authored next/retry timer and active HUD preserved',()=>{
 const current=load(root,n),win=execute(current,n,'roundWin'),retry=execute(current,n,'roundFail');
 for(const [r,id] of [[win,'next'],[retry,'retry']]){assert.equal(r.ctx.M.waiting,id);assert(r.ui['m'+n+'s'].textContent.includes('taiyaar'));assert.equal(r.ui.og.textContent,'Taiyaar:');assert.equal(r.ui.od.textContent,'--');if(n!==6)assert.equal(r.ui['m'+n+'ar'].textContent,'🏹 —');const timer=r.timers.find(x=>x.ms>3000);assert.equal(timer.ms,id==='next'?3800:n===4?3200:3300);timer.f();vm.runInNewContext('ui()',r.ctx);assert.equal(r.ctx.M.waiting,'');assert(!r.ui['m'+n+'s'].textContent.includes('taiyaar'));if(n!==6)assert.equal(r.ctx.M.h,0)}
 if(process.env.ROUND_UI_BASELINE){
  const old=load(process.env.ROUND_UI_BASELINE,n),a=execute(old,n,'roundWin'),b=execute(current,n,'roundWin');assert.notEqual(a.ui['m'+n+'s'].textContent,b.ui['m'+n+'s'].textContent);assert.deepEqual(core(a.ctx.M),core(b.ctx.M));assert.deepEqual(a.events,b.events);
  a.timers.find(x=>x.ms===3800).f();b.timers.find(x=>x.ms===3800).f();vm.runInNewContext('ui()',a.ctx);vm.runInNewContext('ui()',b.ctx);assert.deepEqual(core(a.ctx.M),core(b.ctx.M));assert.deepEqual(a.events,b.events);assert.deepEqual(a.ui,b.ui);
 }
});

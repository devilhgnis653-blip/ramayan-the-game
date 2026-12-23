/* Isolated diagnostic of authored virtual clay-target simulation only.
 * Extracts exact game source functions; no production edits, live-state
 * writes, difficulty changes, or real-world physical modeling. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const T=require('../vendor/three-r128.min.js'),src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-04.js'),'utf8');
const slice=(name,next)=>src.slice(src.indexOf('function '+name+'('),src.indexOf('function '+next+'(',src.indexOf('function '+name+'(')));
const near=src.slice(src.indexOf('const SEG='),src.indexOf('/* ---- first-person training bow'));
const targetLoop=src.slice(src.indexOf('for(const tg of TG){',src.indexOf('function anim(t,dt){')),src.indexOf('/* arrows + fragments */'));
const authored=near+slice('clear','setup')+slice('setup','startRound')+slice('hitT','dstart')+slice('dstart','shoot')+slice('shoot','drel')+slice('drel','stepArrows')+slice('stepArrows','launch')+slice('launch','start')+'\nfunction advance(t,dt){'+targetLoop+'if(cd>0)cd-=dt;if(draw)pow=Math.min(1,pow+dt/.85);stepArrows(dt)}';
const BX=49.60394143972151,BZ=-162,BY=-.8158437539732524,camP=[47.633115678098,.8841562460267476,-151.85735854398396];
function scenario({seed,dt,phase,delay,kind='fly',lead=false,extra=0,observedLag=null}){
 const q=new T.Vector3(),mk=()=>({position:new T.Vector3(),rotation:{y:0},scale:{y:1},visible:false,lookAt(){}}),tg={k:kind,g:mk(),m:mk(),car:mk(),rope:mk(),alive:false,on:false},a={g:mk(),p:q.clone(),q:q.clone(),v:q.clone(),on:false,stuck:false,life:0};
 let x=seed;const rs=()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296},ctx=vm.createContext({T,BX,BZ,BY,H:()=>BY,cam:{position:new T.Vector3(...camP)},TG:kind==='rail'?[tg,{...tg,g:mk(),m:mk(),car:mk(),rope:mk()},{...tg,g:mk(),m:mk(),car:mk(),rope:mk()}]:[tg],AR:[a],RY:[4.6,5.4],RZ:[-8,-12.5],LA:[{k:0},{k:0}],M:{on:true,step:4,r:kind==='rail'?0:2,live:true,bow:true,h:0,ar:12},NEED:[3,4,5],draw:false,pow:0,cd:0,kick:0,tw:false,yaw:0,pitch:0,isTouch:true,rs,rb:(a,b)=>a+(b-a)*rs(),blip(){},toast(){},shatter(){},roundWin(){throw Error('single shot cannot win round')}});
 vm.runInContext(authored+'\n'+(kind==='rail'?'setup(0)':'launch()')+';dstart()',ctx);let t=0;
 // Use only the current rendered virtual disc position as a test observation.
 // Warm charge during earlier time as a normal player can; no target changes.
 let prior=null; for(;t+1e-9<phase&&tg.alive;t+=dt){prior=tg.g.position.clone();ctx.advance(t,dt)}
 if(!tg.alive||ctx.pow<.99)return {expired:true};
 const v=tg.g.position.clone().sub(ctx.cam.position);
 if(lead&&prior){const virtualVel=tg.g.position.clone().sub(prior).multiplyScalar(1/dt),ahead=observedLag??delay*dt+extra;
 // Authored virtual clay mesh coordinates advanced to estimated in-game contact.
 // Use current plus previous displayed positions only; no game-state alterations.
 let travel=v.length()/52;for(let i=0;i<3;i++){const point=tg.g.position.clone().addScaledVector(virtualVel,ahead+travel);point.y-=4.9*ahead*(ahead+dt)+9.8*ahead*travel;point.sub(ctx.cam.position);point.y+=.1;travel=point.length()/52;v.copy(point)}
 }ctx.yaw=Math.atan2(-v.x,-v.z);ctx.pitch=Math.atan2(v.y,Math.hypot(v.x,v.z));
 for(let i=0;i<delay&&tg.alive;i++){t+=dt;ctx.advance(t,dt)}
 if(!tg.alive)return {expired:true};
 ctx.drel();assert.equal(ctx.M.ar,11);assert(a.on&&a.g.visible);
 for(let i=0;i<200&&a.on&&!a.stuck&&ctx.M.h===0;i++){t+=dt;ctx.advance(t,dt)}
 assert(ctx.M.h===0||ctx.M.h===1);if(ctx.M.h===1)assert(ctx.TG.some(t=>!t.alive));
 return {hit:ctx.M.h===1,stuck:!!a.stuck,alive:tg.alive,frame:Math.round(t/dt)};
}

const results=[];for(const dt of [.05,1/60])for(const delay of [0,1,2,3])for(const lead of [false,true]){let hits=0,n=0;for(let j=0;j<24;j++)for(const phase of [.9,1.1,1.3,1.5]){const r=scenario({seed:((4004+j*2654435761)>>>0),dt,phase,delay,lead});if(!r.expired){n++;hits+=!!r.hit}}results.push({dt,delay,lead,hits,n})}
console.log(JSON.stringify(results));

const fixed=[];for(const dt of [.05,1/60])for(const delay of [0,1,2,3,4]){let hits=0,n=0;for(let j=0;j<24;j++)for(const phase of [.9,1.1,1.3,1.5]){const r=scenario({seed:((4004+j*2654435761)>>>0),dt,phase,delay,lead:true,observedLag:2*dt});if(!r.expired){n++;hits+=!!r.hit}}fixed.push({dt,delay,hits,n})}
console.log('fixed 2-rendered-frame virtual observation lead',JSON.stringify(fixed));

assert(fixed.filter(r=>r.delay<=2).every(r=>r.hits===r.n));
assert(results.filter(r=>r.lead).every(r=>r.hits>=94));
console.log('PASS isolated virtual displayed-mesh observation timing, not actual gameplay or a runtime helper');

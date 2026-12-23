// Isolated authored fictional chariot course simulation. Never modifies actual game state or runtime.
const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('node:assert/strict');const source=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-06.js'),'utf8');
const from=(a,b)=>source.slice(source.indexOf(a),source.indexOf(b,source.indexOf(a)+a.length));
const course=from('const LA=27','/* ---- Ayodhya'),logic=from('const M={on:false','function setObs'),obs=from('function setObs','function hiCk'),start=from('function startRun','function stopRider');
const physics=source.slice(source.indexOf('const f=Math.max(-1,Math.min(1,((K.KeyW'),source.indexOf('// roundWin may have dismounted'));
function simulator(round){const events=[],ctx=vm.createContext({YX:0,YZ:0,YH:0,PK:[0,0],K:{},jx:0,jy:0,OB:Array.from({length:14},()=>({g:{position:{set(){}},rotation:{set(){}}},v:{set(){}}})),hiCk(){},bm:{},RV_:{g:{}},rb:(a,b)=>(a+b)/2,blip(){},toast:s=>events.push(s),result:null,roundWin(){ctx.result='win'},roundFail(){ctx.result='loss'}});
 // Exact authored functions and physics, replacing only display/animation stubs; course translated to origin.
 vm.runInContext(course+logic+obs+start+`\nconst CK=Array.from({length:8},(_,i)=>{const q=pp((i+1)*L/8);return{x:YX+q[0],z:YZ+q[1],tx:q[2],tz:q[3]}});M.on=M.rd=true;M.step=3;M.r=${round};startRun();globalThis.read=()=>({x:cx,z:cz,hd,sp,st,cn:M.cn,t:M.t,pen:M.pen,ph,L,obs:OB.filter(o=>o.on).map(o=>({s:o.s,off:o.off,hit:o.hit})),limit:tRf});globalThis.step=(dt)=>{${physics}};globalThis.course=pp;`,ctx);
 return {ctx,events};
}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),wrap=(s,L)=>((s%L)+L)%L,delta=a=>Math.atan2(Math.sin(a),Math.cos(a));
function simulate(round,opt){const {ctx,events}=simulator(round),L=ctx.read().L,route=Array.from({length:Math.ceil(L/.2)},(_,i)=>({s:i*.2,p:ctx.course(i*.2)}));let nearIndex=0;const nearest=(x,z)=>{let best=nearIndex,bd=Infinity;for(let k=-48;k<=48;k++){const i=(nearIndex+k+route.length)%route.length,p=route[i].p,d=(p[0]-x)**2+(p[1]-z)**2;if(d<bd){bd=d;best=i}}nearIndex=best;return route[best]};
 function lane(s,obs){if(!obs.length||!opt.avoid)return opt.base??0;const arr=obs.map((o,i)=>({s:o.s,d:opt.offsets?.[i]??(o.off===0?((i%6===2)?-opt.zero:opt.zero):o.off>0?-opt.lane:opt.lane)}));s=wrap(s,L);let j=arr.findIndex(o=>o.s>s);if(j<0)j=0;const a=arr[(j+arr.length-1)%arr.length],b=arr[j],length=wrap(b.s-a.s,L),part=wrap(s-a.s,L),f=clamp(part/length,0,1);const sm=f*f*(3-2*f);return a.d+(b.d-a.d)*sm}
 let next=0,j=0,liveFrames=0,pending=[],minD=Array(14).fill(Infinity);for(let frame=0;frame<2000&&!ctx.result;frame++){
 const q=ctx.read();if(q.ph===1){for(let i=0;i<q.obs.length;i++){const o=q.obs[i],b=ctx.course(o.s),bx=b[0]-b[3]*o.off,bz=b[1]+b[2]*o.off,f0=-Math.sin(q.hd),f1=-Math.cos(q.hd);minD[i]=Math.min(minD[i],Math.hypot(bx-q.x,bz-q.z)-1.7,Math.hypot(bx-q.x-f0*3.3,bz-q.z-f1*3.3)-1.6)}}if(q.ph===0){ctx.jx=0;ctx.jy=-.96}else if(liveFrames++<(opt.startDelay??0)){ctx.jx=0;ctx.jy=-.96}else if(frame>=next){const c=nearest(q.x,q.z),d=lane(c.s+opt.look+(opt.lead??0),q.obs),goal=ctx.course(c.s+opt.look),tx=goal[0]-goal[3]*d,tz=goal[1]+goal[2]*d,err=delta(Math.atan2(q.x-tx,q.z-tz)-q.hd),steer=clamp(-err*opt.gain,opt.legacy?-.85:-.95,opt.legacy?.85:.95),forward=opt.legacy?Math.max(.83,Math.sqrt(1-steer*steer)):opt.forward;const mag=Math.hypot(steer,forward);let x=steer/Math.max(1,mag),y=-forward/Math.max(1,mag);if(opt.quant){x=Math.round(x*50)/50;y=Math.round(y*50)/50;let z=Math.max(1,Math.hypot(x,y));x/=z;y/=z}pending.push([frame+(opt.lag??0),x,y]);next=frame+(opt.cadence?.[j++%opt.cadence.length]??opt.hold)}while(pending.length&&pending[0][0]<=frame){const a=pending.shift();ctx.jx=a[1];ctx.jy=a[2]}ctx.step(opt.dts?.[frame%opt.dts.length]??.05);
 }return {...ctx.read(),result:ctx.result,minD,events:events.filter(t=>t.includes('Rukavat')||t.includes('takkar'))};
}


const legacy={legacy:true,avoid:false,look:5.8,gain:1.65,base:0,forward:.95,hold:4};
const round2={avoid:true,look:10.951443438185379,gain:2.597864176076837,lane:2.023415601532906,zero:3.2426378675736487,forward:1.2877532441052608,hold:4,lead:-2.4620991416741163};
const round3={"avoid":true,"look":11.560109559725973,"gain":2.456556588527747,"lane":2.023415601532906,"zero":3.2426378675736487,"forward":1.3234432810381986,"hold":4,"lead":-2.569457521336153,"offsets":[2.056374033447355,-2.0234658445231615,-2.6845356569625434,-1.560274719726294,2.9172190620563923,3.4,1.5700369688682256,-3.4,-3.4,-2.747257773112506,1.627478857990354,3.0117485743016004,1.9956263693980871,-0.9640945873223243]};

const scenarios=[
 {cadence:[4],lag:0,quant:false},{cadence:[4],lag:1,quant:true},{cadence:[4],lag:2,quant:true},
 {cadence:[4,4,4,4,6,4,5,4,4,4],lag:1,quant:true,startDelay:4},
 {cadence:[4,4,5,4,6,4,4,4,4],lag:2,quant:true,startDelay:8},
 {cadence:[4,4,4,4,4,4,6],lag:1,quant:true,dts:[.05,.05,.05,.045,.05]},
 {cadence:[5],lag:1,quant:true,startDelay:4}
];
const evaluate=(o,sc=scenarios)=>sc.map(v=>{const q=simulate(2,{...o,...v});return{win:q.result==='win',gates:q.cn,t:q.t,pen:q.pen,clearance:q.minD,critical:Math.min(q.minD[5],q.minD[12]),min:Math.min(...q.minD)}});
const original=evaluate(round3);console.log('BASE',JSON.stringify(original));

// Compare exactly the two observed repeatedly-struck virtual obstacle ordinals.
// These are test-route waypoints, not game physics, timers or progression.
const offsets=round3.offsets.slice();offsets[5]=5.2;offsets[12]=4.1;
const revised={...round3,offsets};
const rows=evaluate(revised);console.log('REVISED',JSON.stringify(rows));
assert.equal(original.filter(r=>r.win).length,3);
assert(original.some(r=>r.pen===4.5&&r.critical<0));
assert(rows.every(r=>r.win&&r.gates===16&&r.pen===0&&r.critical>.79&&r.t<33.4015));
console.log('PASS 7/7 isolated original race trials with ordinary input latency/quantization; actual full M6 remains unverified');

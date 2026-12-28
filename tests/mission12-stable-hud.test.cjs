const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const current=fs.readFileSync(new URL('../src/missions/mission-12.js','file://'+__filename),'utf8'),loop=fs.readFileSync(new URL('../src/core/loop.js','file://'+__filename),'utf8');
const baseline="function ui(dt){const s=M.step,a=$('oa');\n$('m12b').style.display=s>=2?'':'none';\nconst prog2=s===5?M.dh:s>=6?1:0,prog3=s===6?M.dh:s>=7?1:0,F=s>=5?M.F0*(1-prog2):M.F,Hh=s>=5?M.H0*(1-prog3):M.Hn;M.Fs=F;\n$('m12h').style.width=Math.round(Hh*100)+'%';$('m12f').style.width=Math.round(F*100)+'%';$('m12k').textContent=Math.floor(M.walked/FOOT);\nconst ml=s===5||s===6;$('m12z').style.display=ml?'':'none';\nconst bd=$('m12d');bd.style.display=(s===3||ml)?'':'none';bd.textContent=ml?'🧘':'🙏';\nif(ml){const cy=CY[s-5],ph=M.ph,b=.5-.5*Math.cos(ph*PI*2);M.pr+=((M.hold?1:0)-M.pr)*Math.min(1,dt*3.5);\n$('m12o').style.transform=`translate(-50%,-50%) scale(${.35+.65*b})`;$('m12q').style.transform=`translate(-50%,-50%) scale(${.3+.7*M.pr})`;$('m12q').style.opacity=M.ok?1:.45;\n$('m12t').textContent=(ph<.5?(isTouch?'↑ Saans bharo (🧘 dabaye rakho)':'↑ Saans bharo (E dabaye rakho)'):(isTouch?'↓ Saans chhodo (🧘 chhodo)':'↓ Saans chhodo (E chhodo)'))+(M.ok?'':'  ·  man bhatak gaya!');$('m12g').style.width=Math.round(M.dh*100)+'%'}\n$('m12s').textContent=s>=7?SL[7]:s===2?'2/6 Tapovan '+Math.max(0,Math.ceil((L-M.u*L)/FOOT))+' kadam':s===5?'5/6 Bala mantra dhyan '+Math.round(M.dh*100)+'%':s===6?'6/6 Atibala mantra dhyan '+Math.round(M.dh*100)+'%':SL[s];\nif(s>=5){a.style.display='none';$('og').textContent=s>=7?'✅ Mission 12 poora':'🧘 Dhyan';$('od').textContent='';bm.visible=false;return}\nlet tg,lb;if(s===1){tg=[VM.g.position.x,VM.g.position.z];lb='Maharshi'}else if(s===2){tg=[TX+25,TZ];lb='Tapovan'}else if(s===3){tg=ACH;lb='Sarovar ghat'}else{tg=SEATR;lb='Dhyan-asan'}\nconst dx=tg[0]-P.x,dz=tg[1]-P.z,d=Math.hypot(dx,dz);$('og').textContent=lb+':';$('od').textContent=s===2?Math.ceil(d/FOOT)+' kadam':Math.round(d)+' m';\na.style.display='inline-block';a.style.transform=`rotate(${-(Math.atan2(-dx,-dz)-yaw)}rad)`;bm.visible=true;bm.position.set(tg[0],H(tg[0],tg[1])+20,tg[1])}\n";
const helper=loop.match(/function setNavText[^\n]+/)[0];
function make(source,isTouch){
 let writes=0;const nodes={},$=id=>nodes[id]??(nodes[id]=new Proxy({textContent:'',style:{}},{set(o,k,v){if(k==='textContent'){writes++;v=String(v)}o[k]=v;return true}}));
 const P={x:0,z:0}, M={step:5,dh:.3,F0:.7,H0:.5,F:.7,Hn:.5,walked:10,ph:.2,pr:0,hold:false,ok:true,u:.2},bm={visible:true,position:{v:[],set(...v){this.v=v}}};
 const ui=new Function('$','M','P','bm','isTouch',"const FOOT=.76,PI=Math.PI,CY=[3,2],SL=['','1','2','3','4','5','6','7'],VM={g:{position:{x:3,z:4}}},TX=7,TZ=9,ACH=[10,11],SEATR=[12,13],L=25,H=()=>0,objectiveGround=H,yaw=0;"+helper+'\n'+source+'\nreturn ui')($,M,P,bm,isTouch);
 return{ui,nodes,M,P,bm,count:()=>writes,snapshot:()=>JSON.stringify({nodes,bm,M})};
}
test('M12 authored HUD preserves stage, breath, step, progress and waypoint display while skipping duplicate text',()=>{
 const candidate=current.slice(current.indexOf('function ui(dt)'),current.indexOf('function cam_()'));
 for (const touch of [true,false]){
  const a=make(baseline,touch), b=make(candidate,touch);
  a.ui(.016);b.ui(.016);const old=a.count(),next=b.count();
  for(let i=0;i<60;i++){a.ui(.016);b.ui(.016);assert.equal(b.snapshot(),a.snapshot());}
  assert.equal(a.count()-old,360);assert.equal(b.count()-next,0);
  for(const stage of [1,2,3,4,5,6,7]){
   for(const q of [a,b]){q.M.step=stage;q.M.ph=.8;q.M.ok=false;q.M.walked=25;q.M.dh=.7;q.P.x=2;q.P.z=3;q.ui(.016)}
   assert.equal(b.snapshot(),a.snapshot());
  }
  b.nodes.og.textContent='stale';b.ui(.016);assert.equal(b.snapshot(),a.snapshot());
 }
});

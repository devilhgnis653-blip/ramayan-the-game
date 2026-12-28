const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
const src=id=>fs.readFileSync(new URL('../src/missions/mission-0'+id+'.js','file://'+__filename),'utf8');
function bow(source,id){const start=source.indexOf('/* first-person bow */'),end=id===4?source.indexOf('/* bow HUD */',start):source.indexOf("updateBowHud(on,draw,pow)",start);return source.slice(start,end)}
function legacy(s,id){s=s.replace('const pa=sg.attributes.position;if(!Object.is(pa.getZ(1),Math.fround(pull))){pa.setZ(1,pull);pa.needsUpdate=true}','sg.attributes.position.setZ(1,pull);sg.attributes.position.needsUpdate=true;').replace('FB.visible=on;if(on){','FB.visible=on;').replace('fa.position.z=pull-.4}fa.visible','fa.position.z=pull-.4;fa.visible');if(id===4)s=s.replace('if(M.on){const fv=', 'const fv=').replace('cam.updateProjectionMatrix()}}','cam.updateProjectionMatrix()}');return s}
function fixture(source,cam){let dirty=0,transforms=0;const M={on:false,bow:false,step:3};
 const v=()=>({value:null,set(...vs){this.value=vs;transforms++}}), FB={visible:false,position:v(),rotation:v()}, sg={attributes:{position:{z:0,getZ(){return this.z},setZ(i,z){this.z=Math.fround(z);transforms++},set needsUpdate(value){if(value)dirty++}}}},rh={position:{z:0}},fa={position:{z:0},visible:false};
 const make=new Function('M','FB','sg','rh','fa','cam','let kick=0,pull=0,draw=false,pow=0,cd=0;return {step(dt,params={}){if(params.draw!==undefined)draw=params.draw;if(params.pow!==undefined)pow=params.pow;if(params.cd!==undefined)cd=params.cd;if(params.kick!==undefined)kick=params.kick;'+source+'},state:()=>({kick,pull})}');const f=make(M,FB,sg,rh,fa,cam);
 return {M,...f,count:()=>({dirty,transforms}),snap:()=>({FB:{visible:FB.visible,position:FB.position.value,rotation:FB.rotation.value},sg:sg.attributes.position.z,rh:rh.position.z,fa:fa.position,state:f.state(),fov:cam.fov,arrow:fa.visible})}}
function camera(){return {fov:70,updates:0,updateProjectionMatrix(){this.updates++}}}
test('both hidden bows skip transforms and dirty buffer writes while visible draw/release matches authored pose',()=>{
 for(const id of [4,5]){const c=bow(src(id),id),a=fixture(legacy(c,id),camera()),b=fixture(c,camera());assert.notEqual(c,legacy(c,id));
  for(let i=0;i<60;i++){a.step(.016);b.step(.016)}assert.deepEqual(a.count(),{dirty:60,transforms:180});assert.deepEqual(b.count(),{dirty:0,transforms:0});
  for(const x of [a,b]){x.M.on=x.M.bow=true}
  for(let i=0;i<60;i++){const params={draw:i<30,pow:.6,cd:i<30?0:.5,kick:i===30?.7:undefined};a.step(.016,params);b.step(.016,params);assert.deepEqual(a.snap(),b.snap())}
 }
});
test('inactive M4 never overrides M5 bow or M6 chariot projection; active M4 owns its FOV',()=>{
 const old=camera(),next=camera(),c=bow(src(4),4),m4=fixture(c,next),m4old=fixture(legacy(c,4),old);
 const m5=fixture(bow(src(5),5),next),m5old=fixture(bow(src(5),5),old);
 for(const x of [m5,m5old])x.M.on=x.M.bow=true;
 for(let i=0;i<60;i++){m4.step(.016);m5.step(.016,{draw:true,pow:.8});m4old.step(.016);m5old.step(.016,{draw:true,pow:.8})}
 const warmOld=old.updates,warmNext=next.updates;for(let i=0;i<60;i++){m4.step(.016);m5.step(.016,{draw:true,pow:.8});m4old.step(.016);m5old.step(.016,{draw:true,pow:.8})}
 assert.equal(old.updates-warmOld,120);assert.equal(next.updates-warmNext,0);assert.ok(Math.abs(next.fov-old.fov)<=.05);
 next.fov=82;m4.step(.016);assert.equal(next.fov,82);m4.M.on=m4.M.bow=true;m4.step(.016,{draw:true,pow:.8});assert.ok(next.fov<70);
});

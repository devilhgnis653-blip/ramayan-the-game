const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const src=fs.readFileSync(path.resolve(__dirname,'../src/missions/mission-12.js'),'utf8');
const prior=src.replace('M.ok=true;M.ph=0;M.pr=0;M.fx=0;ip=0;','M.ok=true;M.ph=0;M.pr=0;ip=0;').replace('M.step=0;M.sit=false;M.hold=false;M.fx=0;','M.step=0;M.sit=false;M.hold=false;').replace('if(M.fx>.01){for(let i=0;i<PN;i++)','if(M.fx>.01)for(let i=0;i<PN;i++)').replace('pgg.attributes.position.needsUpdate=true}\nbm.material.opacity','pgg.attributes.position.needsUpdate=true;\nbm.material.opacity');
function fixture(source,{mode='active',fx=.8,step=5,dh=.6,on=true,frames=8}={}){
 const M={on,step,fx,dh,sit:true,hold:true},PN=3,pp0=[[1,2,3,.5],[2,3,4,1],[5,6,7,1.2]],ppa=new Float32Array(9),attr={version:0,set needsUpdate(v){if(v)this.version++}},pgg={attributes:{position:attr}},pm={opacity:0},shaft={material:{opacity:0}},ui={},make=()=>({g:{visible:true,position:{set(){}},rotation:{y:0}},ha:{material:{opacity:0}}}),VM=make(),LK=make(),SF=make();
 const ctx={M,PN,pp0,ppa,pgg,pm,shaft,VM,LK,SF,PI:Math.PI,ip:9,at:d=>({x:d,z:d}),H:()=>0,pose(){},fReset(){},$:id=>ui[id]??={style:{}},bm:{visible:true},cam:{rotation:{z:.01}},M11:{vm:{g:{visible:false}}},fireL:{visible:true},t:0,dt:.05,on};
 const aura=source.slice(source.indexOf('let aur=0;'),source.indexOf('bm.material.opacity=',source.indexOf('let aur=0;'))),stop=source.split('\n').find(x=>x.startsWith('function stop(){')),reset=source.slice(source.indexOf('function reset(){'),source.indexOf('function start(){'));
 vm.runInNewContext(stop+'\n'+reset+'\nfunction aura(t,dt){const on=M.on;'+aura+'}\n'+(mode==='stop'?'stop();':mode==='reset'?'reset();':''),ctx);
 for(let i=0;i<frames;i++)vm.runInNewContext('aura('+i+'*.05,.05)',ctx);
 return{M,particles:Array.from(ppa),version:attr.version,opacity:pm.opacity,shaft:shaft.material.opacity,halo:VM.ha.material.opacity,ui};
}
test('Meditation exit and reset clear stale aura instead of restoring visible old particles on global anim; idle buffers stay clean',()=>{
 const a=fixture(prior,{mode:'stop'}),b=fixture(src,{mode:'stop'});assert(a.opacity>0&&a.shaft>0);assert.equal(a.version,8);
 assert.equal(b.M.fx,0);assert.equal(b.opacity,0);assert.equal(b.shaft,0);assert.equal(b.version,0);assert.deepEqual(a.ui,b.ui);
 const oldReset=fixture(prior,{mode:'reset'}),next=fixture(src,{mode:'reset'});assert(oldReset.opacity>0);assert.equal(next.M.fx,0);assert.equal(next.opacity,0);assert.equal(next.version,0);
});
test('actual active authored aura values and particle coordinates unchanged; no dirty flag when idle data untouched',()=>{
 for(const step of [5,6,7])for(const dh of [0,.5,1])assert.deepEqual(fixture(src,{step,dh}),fixture(prior,{step,dh}));
 const old=fixture(prior,{fx:0,step:1,frames:60}),cur=fixture(src,{fx:0,step:1,frames:60});assert.deepEqual(old.particles,cur.particles);assert.equal(old.opacity,cur.opacity);assert.equal(old.version,60);assert.equal(cur.version,0);
});
if(process.env.MEDITATION_AURA_BASELINE)test('negative control equals exact prior mission12 source',()=>assert.equal(prior,fs.readFileSync(path.join(process.env.MEDITATION_AURA_BASELINE,'src/missions/mission-12.js'),'utf8')));

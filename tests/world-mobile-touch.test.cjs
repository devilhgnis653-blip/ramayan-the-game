const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const src=fs.readFileSync(process.env.WORLD_SOURCE||new URL('../src/core/world.js','file://'+__filename),'utf8');
function fixture(){
 const ev={},events={},nodes={jb:{style:{}},jk:{style:{}}},looks=[];
 const ctx=vm.createContext({cv:{addEventListener:(n,f)=>ev[n]=f},$:id=>nodes[id],started:true,won:false,document:{hidden:false},gameplayPauseReasons:new Set(),innerWidth:1000,innerHeight:500,look:(...args)=>looks.push(args),pixelBudget:{reset(){}},rn:{setSize(){}},cam:{updateProjectionMatrix(){}},addEventListener:(n,f)=>events[n]=f});
 vm.runInContext(src.slice(src.indexOf('let jx=0,jy=0'),src.indexOf('/* ---- Game loop ---- */'))+'\n'+src.slice(Math.max(src.indexOf('let touchViewportWidth='),0)||src.indexOf('function resize(){'),src.indexOf("$('go').onclick"))+'\nread=()=>({jid,lid,jx,jy});',ctx);
 const fire=(n,id,x=0,y=0)=>ev[n]({changedTouches:[{identifier:id,clientX:x,clientY:y}],preventDefault(){}});
 return {ctx,events,looks,fire,read:()=>JSON.parse(JSON.stringify(ctx.read())),nodes};
}
test('left and right thumb regions retain independent contacts',()=>{
 const a=fixture();a.fire('touchstart',0,100,100);a.fire('touchstart',1,200,100);a.fire('touchmove',1,250,120);assert.equal(a.read().lid,null);assert.deepEqual(a.looks,[]);
 a.fire('touchstart',2,700,200);a.fire('touchmove',2,710,220);assert.deepEqual(a.looks,[[10,20,.005]]);a.fire('touchmove',0,125,100);assert.equal(a.read().jx,.5);
 a.fire('touchcancel',1);assert.equal(a.read().jid,0);assert.equal(a.read().lid,2);a.fire('touchend',0);assert.equal(a.read().jx,0);assert.equal(a.read().lid,2);
});
test('hidden/paused input cannot start; changed viewport releases old touch coordinates',()=>{
 const a=fixture();a.ctx.document.hidden=true;a.fire('touchstart',1,100,100);assert.equal(a.read().jid,null);
 a.ctx.document.hidden=false;a.ctx.gameplayPauseReasons.add('graphics');a.fire('touchstart',1,100,100);assert.equal(a.read().jid,null);a.ctx.gameplayPauseReasons.clear();
 a.fire('touchstart',1,100,100);a.fire('touchstart',2,800,100);a.fire('touchmove',1,125,100);a.events.resize();assert.equal(a.read().jx,.5);
 a.ctx.innerWidth=500;a.ctx.innerHeight=1000;a.events.resize();assert.deepEqual(a.read(),{jid:null,lid:null,jx:0,jy:0});a.fire('touchmove',2,400,500);assert.deepEqual(a.looks,[]);
 a.fire('touchstart',3,400,500);a.fire('touchmove',3,410,510);assert.deepEqual(a.looks,[[10,10,.005]]);
});

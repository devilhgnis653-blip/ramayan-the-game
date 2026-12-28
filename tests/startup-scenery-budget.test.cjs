const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../src/core/world.js'),'utf8');
function load(text){
 let count=0;const math=Object.create(Math);math.hypot=(...args)=>{count++;return Math.hypot(...args)};
 const code=text.slice(text.indexOf('const sm='),text.indexOf('// The packaged Android WebView'));
 const blend=text.match(/const ay=([^;]+);if\(ay>0\)/)[1];
 const c=vm.runInNewContext(code+';({inClear,blend:(x,z)=>'+blend+',sites:[[AX,AZ,15],[KX,KZ,18],[BX,BZ,23],[SX,SZ,36],[YX,YZ,44],[VX,VZ,25],[QX,QZ,31]],city:[YX,YZ]})',{Math:math});
 return {...c,reset:()=>{count=0},count:()=>count};
}
const reference=load(source.replace(/insideClearRadius\((\d+),(x-[A-Z]+),(z-[A-Z]+)\)/g,'Math.hypot($2,$3)<$1').replace('const ay=1-radialBlend(36,48,x-YX,z-YZ);','const ay=1-sm(36,48,Math.hypot(x-YX,z-YZ));'));
const actual=load(source);
test('startup scenery clearing avoids distant full distances without changing placements',()=>{
 const points=[];
 for(let ix=0;ix<=200;ix++)for(let iz=0;iz<=190;iz++)points.push([-140+280*ix/200,-225+270*iz/190]);
 for(const [x,z,r] of actual.sites)for(const d of [0,r-1e-8,r,r+1e-8,r+1,r+1.001])for(let i=0;i<32;i++){const t=i*Math.PI/16;points.push([x+d*Math.cos(t),z+d*Math.sin(t)])}
 for(const x of [-0,0,NaN,Infinity,-Infinity,Number.MAX_VALUE])for(const z of [-0,0,NaN,Infinity,-Infinity,Number.MAX_VALUE])points.push([x,z]);
 actual.reset();reference.reset();
 for(const [x,z] of points)assert.equal(actual.inClear(x,z),reference.inClear(x,z),`clearing ${x},${z}`);
 assert(actual.count()<reference.count()*.35,`hypot ${actual.count()} vs ${reference.count()}`);
 console.log(`${points.length} exact clearing decisions; hypot ${reference.count()} -> ${actual.count()}`);
});
test('startup terrain city color blend preserves exact factors',()=>{
 const points=[];
 for(let ix=0;ix<=200;ix++)for(let iz=0;iz<=190;iz++)points.push([-140+280*ix/200,-225+270*iz/190]);
 const [x,z]=actual.city;for(const d of [0,36-1e-8,36,36+1e-8,48-1e-8,48,48+1e-8,49,49.001])for(let i=0;i<32;i++){const t=i*Math.PI/16;points.push([x+d*Math.cos(t),z+d*Math.sin(t)])}
 for(const x of [-0,0,NaN,Infinity,-Infinity,Number.MAX_VALUE])for(const z of [-0,0,NaN,Infinity,-Infinity,Number.MAX_VALUE])points.push([x,z]);
 actual.reset();reference.reset();
 for(const [x,z] of points)assert(Object.is(actual.blend(x,z),reference.blend(x,z)),`blend ${x},${z}`);
 assert(actual.count()<reference.count()*.35,`hypot ${actual.count()} vs ${reference.count()}`);
 console.log(`${points.length} exact city blend factors; hypot ${reference.count()} -> ${actual.count()}`);
});

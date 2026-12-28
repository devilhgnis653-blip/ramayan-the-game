const assert=require('node:assert/strict'),test=require('node:test'),fs=require('node:fs'),vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../src/core/world.js'),'utf8');
const terrain=source.slice(source.indexOf('const sm='),source.indexOf('// Authored terrain height'));
function load(code){
 let count=0;
 const math=Object.create(Math);math.hypot=(...args)=>{count++;return Math.hypot(...args)};
 const c=vm.runInNewContext(code+';({H,sites:[[AX,AZ,9,16],[KX,KZ,15,22],[BX,BZ,19,26],[SX,SZ,26,38],[YX,YZ,40,50],[VX,VZ,16,24],[QX,QZ,28,36],[M12X,M12Z,25,38],[HX13,HZ13,22,38],[M15AX,M15AZ,36,48]]})',{Math:math});
 return {...c,reset:()=>{count=0},count:()=>count};
}
test('terrain blends skip distant hypot calls with exact authored heights',()=>{
 const current=load(terrain);
 // Reference restores every original smoothstep distance. H1 arithmetic remains unchanged.
 const reference=load(terrain.replace(/radialBlend\((\d+),(\d+),(x-[A-Z]+),(z-[A-Z]+)\)/g,'sm($1,$2,Math.hypot($3,$4))'));
 const points=[];
 for(let x=-1000;x<=1300;x+=17)for(let z=-220;z<=2700;z+=23)points.push([x,z]);
 for(const [x,z,a,b] of current.sites)for(const r of [0,a-1e-8,a,a+1e-8,b-1e-8,b,b+1e-8,b+1,b+1.0001])for(let i=0;i<32;i++){const t=i*Math.PI/16;points.push([x+r*Math.cos(t),z+r*Math.sin(t)])}
 for(const x of [-0,0,NaN,Infinity,-Infinity,Number.MAX_VALUE])for(const z of [-0,0,NaN,Infinity,-Infinity,Number.MAX_VALUE])points.push([x,z]);
 current.reset();reference.reset();
 for(const [x,z] of points)assert(Object.is(current.H(x,z),reference.H(x,z)),`height ${x},${z}`);
 assert(current.count()<reference.count()*.35,`hypot ${current.count()} vs ${reference.count()}`);
 console.log(`exact ${points.length} terrain heights; hypot ${reference.count()} -> ${current.count()}`);
});

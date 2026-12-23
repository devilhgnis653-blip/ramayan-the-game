/* Ordered broad phase for the authored circle push-out solver.
 * The array remains canonical. Push/splice invalidate the static grid, while
 * tracked moving circles use live coordinates on every query. */
class ColliderList extends Array{
 static get [Symbol.species](){return Array}
 constructor(...items){super(...items);this.revision=0;this.moving=new Set()}
 push(...items){const n=super.push(...items);if(items.length)this.revision++;return n}
 splice(...args){const removed=super.splice(...args);if(removed.length||args.length>2)this.revision++;return removed}
 trackMoving(circle){if(!this.moving.has(circle)){this.moving.add(circle);this.revision++}}
}
class OrderedCollisionGrid{
 constructor(circles,cellSize=8){if(!(cellSize>0&&Number.isFinite(cellSize)))throw Error('Invalid cell size');this.circles=circles;this.cellSize=cellSize;this.version=-1;this.cells=new Map();this.live=[];this.rebuilds=0}
 rebuild(){
  const circles=this.circles,size=this.cellSize;this.cells.clear();this.live.length=0;
  for(let i=0;i<circles.length;i++){
   const c=circles[i];if(circles.moving.has(c)){this.live.push(i);continue}
   const x=c[0],z=c[1],r=Math.abs(c[2]+.4);
   if(!Number.isFinite(x)||!Number.isFinite(z)||!Number.isFinite(r)){this.live.push(i);continue}
   // Expand bounds conservatively at floating-point cell boundaries.
   const pad=Math.max(1e-9,Math.abs(x)*Number.EPSILON*4,Math.abs(z)*Number.EPSILON*4,r*Number.EPSILON*4);
   const x0=Math.floor((x-r-pad)/size),x1=Math.floor((x+r+pad)/size),z0=Math.floor((z-r-pad)/size),z1=Math.floor((z+r+pad)/size);
   if((x1-x0+1)*(z1-z0+1)>1024||!Number.isSafeInteger(x0)||!Number.isSafeInteger(x1)||!Number.isSafeInteger(z0)||!Number.isSafeInteger(z1)){this.live.push(i);continue}
   for(let gx=x0;gx<=x1;gx++)for(let gz=z0;gz<=z1;gz++){const k=gx+','+gz;let list=this.cells.get(k);if(!list)this.cells.set(k,list=[]);list.push(i)}
  }
  this.version=circles.revision;this.rebuilds++;
 }
 resolve(x,z,out=[0,0,0]){
  const circles=this.circles,size=this.cellSize;if(this.version!==circles.revision)this.rebuild();
  let cursor=0,checks=0;
  // Find the first overlapping circle at or after the previous circle's index,
  // perform the exact legacy push, and requery at the corrected position.
  // Earlier circles are never revisited (legacy forward-pass semantics).
  while(cursor<circles.length){
   const nearby=this.cells.get(Math.floor(x/size)+','+Math.floor(z/size));
   let best=circles.length,ax=0,az=0,r=0,d2=0;
   if(nearby)for(const i of nearby){
    if(i<cursor)continue;const c=circles[i],a=x-c[0],b=z-c[1],rad=c[2]+.4,ds=a*a+b*b;checks++;
    if(ds<rad*rad){best=i;ax=a;az=b;r=rad;d2=ds;break}
   }
   for(const i of this.live){
    if(i<cursor)continue;if(i>=best)break;const c=circles[i],a=x-c[0],b=z-c[1],rad=c[2]+.4,ds=a*a+b*b;checks++;
    if(ds<rad*rad){best=i;ax=a;az=b;r=rad;d2=ds;break}
   }
   if(best===circles.length)break;
   const c=circles[best],d=Math.sqrt(d2)||.001;x=c[0]+ax/d*r;z=c[1]+az/d*r;cursor=best+1;
  }
  out[0]=x;out[1]=z;out[2]=checks;return out
 }
}
if(typeof module!=='undefined'&&module.exports)module.exports={ColliderList,OrderedCollisionGrid};

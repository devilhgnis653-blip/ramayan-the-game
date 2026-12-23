// Device-local profile separation, not online authentication or encryption.
// Existing ft_u numbers are historical weak hashes: migrate only after the
// matching legacy password is supplied. Never create another weak record.
const localProfiles=(()=>{
 const ITER=600000,KEY='ft_u',own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
 const hex=a=>Array.from(a,x=>x.toString(16).padStart(2,'0')).join('');
 const bytes=s=>Uint8Array.from(s.match(/../g),x=>parseInt(x,16));
 const legacy=p=>{let x=5381;for(const c of p)x=(x*33^c.charCodeAt(0))>>>0;return x};
 const valid=r=>r&&typeof r==='object'&&r.v===2&&r.kdf==='PBKDF2-SHA256'&&r.iter===ITER&&/^[0-9a-f]{32}$/.test(r.salt)&&/^[0-9a-f]{64}$/.test(r.hash);
 const old=r=>typeof r==='number'&&Number.isInteger(r)&&r>=0&&r<=0xffffffff;
 function read(storage){
  const raw=storage.getItem(KEY),data=raw===null?{}:JSON.parse(raw);
  if(!data||typeof data!=='object'||Array.isArray(data))throw Error('registry');
  return Object.assign(Object.create(null),data);
 }
 function ready(storage,crypto){
  if(!crypto?.subtle||!crypto.getRandomValues||typeof TextEncoder==='undefined')throw Error('crypto');
  const probe='ft_profile_probe_'+hex(crypto.getRandomValues(new Uint8Array(12)));
  storage.setItem(probe,'1');if(storage.getItem(probe)!=='1')throw Error('storage');storage.removeItem(probe);
 }
 async function derive(crypto,p,salt){
  const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveBits']);
  return new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt,iterations:ITER,hash:'SHA-256'},key,256));
 }
 function same(a,b){if(a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a[i]^b[i];return diff===0}
 async function signIn({name,password,storage,crypto,isCurrent=()=>true}){
  if(name==='Atithi')return{ok:false,reason:'guestReserved'};
  if(!name)return{ok:false,reason:'name'};
  try{
   ready(storage,crypto);const before=read(storage),exists=own(before,name),record=before[name];
   if(exists&&valid(record)){
    const actual=await derive(crypto,password,bytes(record.salt));if(!isCurrent())return{ok:false,reason:'cancelled'};
    if(!same(actual,bytes(record.hash)))return{ok:false,reason:'password'};
    const current=read(storage);if(!own(current,name)||JSON.stringify(current[name])!==JSON.stringify(record))return{ok:false,reason:'changed'};
    return{ok:true,migrated:false};
   }
   if(exists){if(!old(record))return{ok:false,reason:'profile'};if(record!==legacy(password))return{ok:false,reason:'password'}}
   else if(password.length<8)return{ok:false,reason:'length'};
   const salt=crypto.getRandomValues(new Uint8Array(16)),digest=await derive(crypto,password,salt);
   if(!isCurrent())return{ok:false,reason:'cancelled'};
   const next=read(storage);
   // Keep unrelated named records and avoid overwriting a concurrent edit.
   if(own(next,name)!==exists||(exists&&JSON.stringify(next[name])!==JSON.stringify(record)))return{ok:false,reason:'changed'};
   next[name]={v:2,kdf:'PBKDF2-SHA256',iter:ITER,salt:hex(salt),hash:hex(digest)};
   storage.setItem(KEY,JSON.stringify(next));
   const saved=read(storage);if(JSON.stringify(saved[name])!==JSON.stringify(next[name]))return{ok:false,reason:'unavailable'};
   return{ok:true,migrated:exists};
  }catch(e){return{ok:false,reason:'unavailable'}}
 }
 return{signIn};
})();
if(typeof module!=='undefined')module.exports=localProfiles;

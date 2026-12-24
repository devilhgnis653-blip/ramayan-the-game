const test=require('node:test'),assert=require('node:assert/strict'),{webcrypto}=require('node:crypto');
const {signIn,readProgress,mergeProgress}=require('../src/ui/local-profiles.js');
const legacy=p=>{let x=5381;for(const c of p)x=(x*33^c.charCodeAt(0))>>>0;return x};
function memory(initial={}){const m=new Map(Object.entries(initial));return{getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),m}}
const input=(storage,name,password,extra={})=>signIn({storage,name,password,crypto:webcrypto,...extra});
const read=s=>JSON.parse(s.getItem('ft_u'));
test('wrong legacy password never mutates, correct fictional password migrates only that record and preserves every save',async()=>{
 const s=memory({ft_u:JSON.stringify({Alice:legacy('old-pass'),Other:legacy('other-pass')}),ft_p_Alice:'{"1":1}',ft_p_Other:'{"3":1}',ft_p_Atithi:'{"7":1}',ft_dharma:'1'}),original=s.getItem('ft_u');
 assert.deepEqual(await input(s,'Alice','wrong-test'),{ok:false,reason:'password'});assert.equal(s.getItem('ft_u'),original);
 const migrated=await input(s,'Alice','old-pass');const rec=read(s).Alice;assert.deepEqual(migrated,{ok:true,migrated:true,identity:JSON.stringify(rec)});
 assert.equal(rec.v,2);assert.equal(rec.kdf,'PBKDF2-SHA256');assert.equal(rec.iter,600000);assert.match(rec.salt,/^[a-f0-9]{32}$/);assert.match(rec.hash,/^[a-f0-9]{64}$/);assert.equal(read(s).Other,legacy('other-pass'));
 for(const [k,v] of Object.entries({ft_p_Alice:'{"1":1}',ft_p_Other:'{"3":1}',ft_p_Atithi:'{"7":1}',ft_dharma:'1'}))assert.equal(s.getItem(k),v);
 assert(!(s.getItem('ft_u').includes('old-pass')));assert.deepEqual(await input(s,'Alice','wrong-test'),{ok:false,reason:'password'});assert.deepEqual(await input(s,'Alice','old-pass'),{ok:true,migrated:false,identity:JSON.stringify(rec)});
 assert.deepEqual(read(s).Alice,rec);
});
test('new local profiles use unique salts, reserve exact Atithi, reject short passphrase, do not create prototype properties',async()=>{
 const s=memory({ft_p_Atithi:'{"7":1}'});
 assert.deepEqual(await input(s,'Atithi','guest-test'),{ok:false,reason:'guestReserved'});assert.equal(s.getItem('ft_u'),null);
 assert.deepEqual(await input(s,'Arjun','short'),{ok:false,reason:'length'});assert.equal(s.getItem('ft_u'),null);
 assert((await input(s,'Arjun','fictional-pass')).ok);assert((await input(s,'__proto__','fictional-pass')).ok);
 const u=read(s);assert.notEqual(u.Arjun.salt,u.__proto__.salt);assert.notEqual(u.Arjun.hash,u.__proto__.hash);assert.equal(Object.getPrototypeOf({}),Object.prototype);assert.equal(s.getItem('ft_p_Atithi'),'{"7":1}');
});
test('crypto/storage blocked, invalid registry or cancelled async login never overwrites legacy or creates weak fallback',async()=>{
 const s=memory({ft_u:JSON.stringify({A:legacy('test-1234'),Broken:{v:999}})}),original=s.getItem('ft_u');
 assert.deepEqual(await input(s,'A','test-1234',{crypto:null}),{ok:false,reason:'unavailable'});assert.equal(s.getItem('ft_u'),original);
 assert.deepEqual(await input(s,'A','test-1234',{isCurrent:()=>false}),{ok:false,reason:'cancelled'});assert.equal(s.getItem('ft_u'),original);
 assert.deepEqual(await input(s,'Broken','test-1234'),{ok:false,reason:'profile'});assert.equal(s.getItem('ft_u'),original);
 const blocked={...s,setItem(){throw Error('storage denied')}};assert.deepEqual(await input(blocked,'A','test-1234'),{ok:false,reason:'unavailable'});assert.equal(s.getItem('ft_u'),original);
 const invalid=memory({ft_u:'[1,2]'});assert.deepEqual(await input(invalid,'A','test-1234'),{ok:false,reason:'unavailable'});assert.equal(invalid.getItem('ft_u'),'[1,2]');
});
test('concurrent edit is not overwritten; unrelated latest record remains after migration',async()=>{
 const s=memory({ft_u:JSON.stringify({A:legacy('test-1234')})});
 const pending=input(s,'A','test-1234');s.setItem('ft_u',JSON.stringify({A:legacy('updated-test'),B:4}));
 assert.deepEqual(await pending,{ok:false,reason:'changed'});assert.equal(read(s).B,4);assert.equal(read(s).A,legacy('updated-test'));
 const pending2=input(s,'A','updated-test');s.setItem('ft_u',JSON.stringify({A:legacy('updated-test'),B:5}));
 assert((await pending2).ok);assert.equal(read(s).B,5);
});

test('legacy migration write failure never enters named profile or claims migration; legacy Atithi record remains reserved and accessible guest save unmodified',async()=>{
 const s=memory({ft_u:JSON.stringify({A:legacy('test-1234'),Atithi:legacy('former-local')}),ft_p_Atithi:'{"7":1}',ft_p_A:'{"1":1}'}),original=s.getItem('ft_u');
 const blocked={...s,setItem(k,v){if(k==='ft_u')throw Error('registry write denied');s.setItem(k,v)}};
 assert.deepEqual(await input(blocked,'A','test-1234'),{ok:false,reason:'unavailable'});assert.equal(s.getItem('ft_u'),original);assert.equal(s.getItem('ft_p_A'),'{"1":1}');
 assert.deepEqual(await input(s,'Atithi','former-local'),{ok:false,reason:'guestReserved'});assert.equal(s.getItem('ft_u'),original);assert.equal(s.getItem('ft_p_Atithi'),'{"7":1}');
});

test('named and Atithi successive tabs merge only newly earned completion IDs into the most recent valid record',async()=>{
 const s=memory({ft_p_A:'{"1":1}',ft_p_Atithi:'{"7":1}'}),login=await input(s,'A','test-1234');
 const pending=new Set([2]);s.setItem('ft_p_A','{"1":1,"3":1,"legacyNote":"preserve"}');
 const opts={storage:s,name:'A',identity:login.identity,pending};
 assert(mergeProgress(opts).ok);assert.deepEqual(JSON.parse(s.getItem('ft_p_A')),{'1':1,'2':1,'3':1,legacyNote:'preserve'});
 assert(mergeProgress(opts).ok);assert.equal(s.getItem('ft_p_Atithi'),'{"7":1}');
 assert(mergeProgress({storage:s,name:'Atithi',identity:null,pending:new Set([8])}).ok);assert.deepEqual(JSON.parse(s.getItem('ft_p_Atithi')),{'7':1,'8':1});
});
test('corrupt or unavailable progress never overwritten; pending same owner can retry after storage recovers',async()=>{
 const s=memory({ft_p_A:'[1]'}),login=await input(s,'A','test-1234'),pending=new Set([2]),opts={storage:s,name:'A',identity:login.identity,pending};
 assert.throws(()=>readProgress(s,'A'));assert.equal(mergeProgress(opts).ok,false);assert.equal(s.getItem('ft_p_A'),'[1]');
 s.setItem('ft_p_A','{"1":1}');const denied={...s,setItem(){throw Error('write denied')}};
 assert.equal(mergeProgress({...opts,storage:denied}).ok,false);assert.equal(s.getItem('ft_p_A'),'{"1":1}');assert.deepEqual([...pending],[2]);
 assert(mergeProgress(opts).ok);assert.deepEqual(JSON.parse(s.getItem('ft_p_A')),{'1':1,'2':1});
 s.setItem('ft_u','{}');assert.equal(mergeProgress({...opts,pending:new Set([4])}).ok,false);assert.deepEqual(JSON.parse(s.getItem('ft_p_A')),{'1':1,'2':1});
});
test('a write that returns without storing does not claim completion; later retry preserves concurrent marker',()=>{
 const s=memory({ft_p_Atithi:'{"1":1}'}),pending=new Set([2]),denied={...s,setItem(){}};
 assert.equal(mergeProgress({storage:denied,name:'Atithi',identity:null,pending}).ok,false);
 s.setItem('ft_p_Atithi','{"1":1,"3":1}');assert(mergeProgress({storage:s,name:'Atithi',identity:null,pending}).ok);assert.deepEqual(JSON.parse(s.getItem('ft_p_Atithi')),{'1':1,'2':1,'3':1});
});

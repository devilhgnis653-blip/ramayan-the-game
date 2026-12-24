const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),{webcrypto}=require('node:crypto');
const localProfiles=require('../src/ui/local-profiles.js'),profiles=fs.readFileSync(new URL('../src/ui/profiles.js','file://'+__filename),'utf8');
function makeProfileFixture(localProfiles,storage){
 const nodes=new Map(),make=()=>({style:{},children:[],textContent:'',value:'',hidden:false,disabled:false,addEventListener(){},appendChild(n){this.children.push(n)},set innerHTML(v){this.html=v;this.children=[]},get innerHTML(){return this.html??''}});
 const byId=id=>{if(!nodes.has(id))nodes.set(id,make());return nodes.get(id)};
 const document={querySelectorAll:s=>s==='.mand'?[byId('mand')]:s==='.embers'?[byId('embers')]:[],createElement:make,exitPointerLock(){}};
 let launches=[],toasts=[],left=0;
 const run=new Function('$','document','localStorage','localProfiles','launchMission','leaveMission','MM','globalThis',`let activeMission=0,completedMission=0,saveMissionCompletion;\n${profiles}\nreturn {complete:id=>saveMissionCompletion(id)}`);
 const actions=run(byId,document,storage,localProfiles,(...a)=>launches.push(a),()=>left++,{toast:t=>toasts.push(t)},{crypto:webcrypto});
 return{byId,launches,toasts,left:()=>left,...actions};
}
function memory(initial){const m=new Map(Object.entries(initial));let blocked=false;return{m,block:v=>blocked=v,getItem:k=>m.has(k)?m.get(k):null,setItem(k,v){if(blocked&&k.startsWith('ft_p_'))throw Error('denied');m.set(k,String(v))},removeItem:k=>m.delete(k)}}
test('complete original profile IIFE boots, guest enters all direct-select cards, failed progress retries from mission menu',()=>{
 const s=memory({ft_p_Atithi:'{"1":1}'}),f=makeProfileFixture(localProfiles,s);
 assert.match(f.byId('mand').innerHTML,/<ellipse/);assert.equal(f.byId('embers').children.length,22);
 f.byId('gst').onclick();assert.equal(f.byId('who').textContent,'Atithi');assert.equal(f.byId('cards').children.length,15);
 f.byId('cards').children[0].onclick();assert.deepEqual(f.launches,[[1,true]]);
 s.block(true);f.complete(2);assert.equal(f.byId('guestStorageNote').hidden,false);assert.equal(f.toasts.length,1);assert.equal(s.getItem('ft_p_Atithi'),'{"1":1}');
 s.block(false);s.setItem('ft_p_Atithi','{"1":1,"3":1}');f.byId('missionMenu').onclick();assert.equal(f.left(),1);assert.equal(f.byId('guestStorageNote').hidden,true);assert.deepEqual(JSON.parse(s.getItem('ft_p_Atithi')),{'1':1,'2':1,'3':1});assert.equal(f.byId('cards').children.length,15);
});
test('normal named local login through the complete profile IIFE keeps profile isolation on completion',async()=>{
 const s=memory({ft_p_Atithi:'{"7":1}',ft_p_Test:'{"3":1}'}),f=makeProfileFixture(localProfiles,s);
 f.byId('un').value='Test';f.byId('pw').value='fictional-test-pass';await f.byId('lgb').onclick();
 assert.equal(f.byId('who').textContent,'Test');assert.equal(f.byId('pw').value,'');assert.equal(f.byId('cards').children.length,15);
 f.complete(4);assert.deepEqual(JSON.parse(s.getItem('ft_p_Test')),{'3':1,'4':1});assert.equal(s.getItem('ft_p_Atithi'),'{"7":1}');
});

test('switching profiles retains only the authenticated owner’s pending progress during this session',async()=>{
 const s=memory({ft_p_Atithi:'{"1":1}'}),f=makeProfileFixture(localProfiles,s);
 f.byId('gst').onclick();s.block(true);f.complete(2);f.byId('lgo').onclick();
 f.byId('un').value='Test';f.byId('pw').value='fictional-test-pass';await f.byId('lgb').onclick();
 assert.equal(f.byId('who').textContent,'Test');assert(!f.byId('cards').children[1].innerHTML.includes('Poora'));
 f.complete(3);f.byId('lgo').onclick();s.block(false);f.byId('gst').onclick();
 assert.deepEqual(JSON.parse(s.getItem('ft_p_Atithi')),{'1':1,'2':1});assert.equal(s.getItem('ft_p_Test'),null);
 f.byId('lgo').onclick();f.byId('pw').value='fictional-test-pass';await f.byId('lgb').onclick();
 assert.deepEqual(JSON.parse(s.getItem('ft_p_Test')),{'3':1});assert.equal(f.byId('guestStorageNote').hidden,true);
});
test('a newly created credential with the same name never inherits another owner’s pending marker',async()=>{
 const s=memory({}),f=makeProfileFixture(localProfiles,s);
 f.byId('un').value='Test';f.byId('pw').value='fictional-test-pass';await f.byId('lgb').onclick();s.block(true);f.complete(5);f.byId('lgo').onclick();
 s.removeItem('ft_u');s.block(false);f.byId('pw').value='fictional-second-pass';await f.byId('lgb').onclick();
 assert.equal(f.byId('who').textContent,'Test');assert.equal(s.getItem('ft_p_Test'),null);assert(!f.byId('cards').children[4].innerHTML.includes('Poora'));
});

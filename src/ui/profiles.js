/* ======== Login + Mission select (Ramayan UI) ======== */
(()=>{
const $$=s=>document.querySelectorAll(s);
for(const m of $$('.mand')){let h='';for(let i=0;i<16;i++)h+=`<ellipse cx="0" cy="-58" rx="8" ry="26" transform="rotate(${i*22.5})"/>`;for(let i=0;i<24;i++)h+=`<circle cx="0" cy="-86" r="2" transform="rotate(${i*15})"/>`;m.innerHTML=h+'<circle r="30"/><circle r="90"/><circle r="96"/>'}
for(const e of $$('.embers'))for(let i=0;i<22;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;animation-duration:${6+Math.random()*8}s;animation-delay:${-Math.random()*10}s;width:${2+Math.random()*4}px;height:${2+Math.random()*4}px`;e.appendChild(s)}
const MS=[
{id:1,ic:'\uD83D\uDD25',t:'Putrakameshti Yajna',d:'Rishi Rishyasringa ke yajna ke liye tulsi aur lakdi ikatthi karo.',ok:1},
{id:2,ic:'\uD83C\uDFF9',t:'Gurukul Shiksha',d:'Guru Vashistha ke gurukul mein seva aur lakdi-talwar ka abhyas.',ok:1},
{id:3,ic:'\u2694',t:'Gurukul Basics',d:'Guru Vashistha ke neeche lakdi ki talwar ke sparring drills.',ok:1},{id:4,ic:'\uD83C\uDFAF',t:'Target Practice',d:'Dhanurvidya Maidan mein chalte clay targets par training bow se nishana lagao.',ok:1},{id:5,ic:'\uD83D\uDC0E',t:'Mounted Archery',d:'Sarayu ke tat par shahi ghode par sawar hokar daudte-daudte lakshya bhedo.',ok:1},{id:6,ic:'\uD83D\uDEDE',t:'Chariot Maneuvering',d:'Ayodhya ki bahri diwaron ke chaaron ore training rath daudao.',ok:1},{id:7,ic:'\uD83E\uDE94',t:'Wisdom of Vashistha',d:'Gyan Mandap mein darshanik paheliyan suljhao aur Dharma Focus skill unlock karo.',ok:1},{id:8,ic:'\uD83C\uDF19',t:'Night Patrol',d:'Rajodyan mein chupchap ghuspaithiyon ko dhoondho aur peeche se pakdo.',ok:1},{id:9,ic:'\uD83D\uDCEF',t:'The Messenger Arrives',d:'Maharshi Vishwamitra ko Ayodhya ke dwar se Raja Dasharath ki Rajsabha tak escort karo.',ok:1},{id:10,ic:'\uD83C\uDF92',t:'Departure from Ayodhya',d:'Shastragar se hathiyar pack karo, royal parivar se vida lo aur Maharshi ke saath Ayodhya se prasthan karo.',ok:1},{id:11,ic:'\uD83D\uDEF6',t:'Crossing the Sarayu',d:'Kewat ke bele par Sarayu ki tez dhaara paar karo: Dhaara Dwar, bhanwar aur bahte lakde.',ok:1},{id:12,ic:'\uD83E\uDDD8',t:'Bala & Atibala',d:'Siddhashrama marg ke Tapovan (450 kadam door) mein dhyan se Bala aur Atibala mantra seekho.',ok:1},{id:13,ic:'\uD83C\uDF2B',t:'Entering the Dark Forest',d:'Tataka Vana (450 kadam se zyada door) ke ghane kohre mein kulhadi se ugi hui jhaadi-baadh kaato aur sahi raasta dhoondo.',ok:1},{id:14,ic:'\uD83D\uDC63',t:'Tracking Tataka',d:'Dandaka Seema (450 kadam se zyada door) ke paar vishal pad-chinh aur toote pedon ka peecha karke Tataka ki gufa tak pahuncho.',ok:1},{id:15,ic:'\\uD83D\\uDC79',t:'Ambush of the Yakshas',d:'Yaksha Ghati (450 kadam se zyada door) mein Tataka ke Yaksha scouts ke ambush se ladho: khadga + dhanush, dhanurdhari aur Yaksha Senapati.',ok:1}];
let user='',prog=Object.create(null),profileIdentity=null,pending=new Set(),ownerKey='';
const pendingByOwner=new Map();
const msg=t=>$('lgm').textContent=t;
function render(){$('who').textContent=user;$('cards').innerHTML='';for(const m of MS){const c=document.createElement('div');c.className='cd'+(m.ok?'':' lk');
c.innerHTML=`<div class="ic">${m.ic}</div><div><h3>Mission ${m.id} \u00B7 ${m.t}</h3><p>${m.d}</p></div><span class="tg">${m.ok?(prog[m.id]?'\u2705 Poora':'\u25B6 Khula'):'\uD83D\uDD12 Band'}</span>`;
if(m.ok)c.onclick=()=>play(m.id);$('cards').appendChild(c)}}
let guestProbeSeq=0;
function guestStorageAvailable(){try{let k;do{k='ft_guest_probe_'+Date.now()+'_'+(++guestProbeSeq)}while(localStorage.getItem(k)!==null);localStorage.setItem(k,'1');const ok=localStorage.getItem(k)==='1';localStorage.removeItem(k);return ok}catch(e){return false}}
function enter(n,identity=null){user=n;profileIdentity=identity;ownerKey=JSON.stringify([n,identity]);pending=pendingByOwner.get(ownerKey)||new Set();let readable=true;try{prog=localProfiles.readProgress(localStorage,n)}catch(e){readable=false;prog=Object.create(null)};$('guestStorageNote').textContent='Storage available nahi: is session ka progress reload ke baad nahi reh sakta.';$('guestStorageNote').hidden=readable&&(n!=='Atithi'||guestStorageAvailable());for(const id of pending)prog[id]=1;flushProgress(false);$('lg').style.display='none';$('sel').style.display='flex';$('sel').scrollTop=0;render()}
let loginAttempt=0,loginBusy=false;
async function login(){
 if(loginBusy)return;const n=$('un').value.trim(),p=$('pw').value;
 if(!n)return msg('Pehle apna naam likho.');
 if(n==='Atithi')return msg('Atithi ke liye Guest button use karein.');
 const attempt=++loginAttempt;loginBusy=true;$('lgb').disabled=true;msg('Local profile check ho raha hai…');
 let result;try{result=await localProfiles.signIn({name:n,password:p,storage:localStorage,crypto:globalThis.crypto,isCurrent:()=>attempt===loginAttempt})}catch(e){result={ok:false,reason:'unavailable'}}
 if(attempt!==loginAttempt)return;
 loginBusy=false;$('lgb').disabled=false;
 if(result.ok){$('pw').value='';msg('');enter(n,result.identity);return}
 const messages={name:'Pehle apna naam likho.',password:'Gupt shabd galat hai.',length:'Naya local profile: kam se kam 8 akshar rakhein.',guestReserved:'Atithi ke liye Guest button use karein.',changed:'Local profile badla hai; dobara koshish karein.',profile:'Local profile record samajh nahi aaya. Guest se khelein.',unavailable:'Local profile protection ya storage available nahi hai. Guest se khel sakte hain.'};msg(messages[result.reason]||messages.unavailable);
}
function play(id){launchMission(id,true)}
function flushProgress(reportToast){
 if(!pending.size)return;
 const result=localProfiles.mergeProgress({storage:localStorage,name:user,identity:profileIdentity,pending});
 if(result.ok){prog=result.progress;pending.clear();pendingByOwner.delete(ownerKey);$('guestStorageNote').hidden=true;return}
 $('guestStorageNote').hidden=false;$('guestStorageNote').textContent='Progress is session mein hai, device par save nahi hua. Reload karne par kho sakta hai.';
 if(reportToast&&typeof MM!=='undefined')MM.toast('Progress device par save nahi hua.');
}
saveMissionCompletion=id=>{prog[id]=1;pending.add(id);pendingByOwner.set(ownerKey,pending);flushProgress(true)};
function menu(){leaveMission();flushProgress(false);if(document.exitPointerLock)document.exitPointerLock();$('sel').style.display='flex';$('sel').scrollTop=0;render()}
$('missionMenu').onclick=menu;
for(let i=1;i<=15;i++)$('m'+i+'ok').onclick=()=>{if(activeMission!==i||completedMission!==i)return;if(i===15)menu();else launchMission(i+1,false)};
$('lgb').onclick=login;$('gst').onclick=()=>{loginAttempt++;loginBusy=false;$('lgb').disabled=false;$('pw').value='';msg('');enter('Atithi')};$('pw').addEventListener('keydown',e=>{if(e.key==='Enter')login()});
$('lgo').onclick=()=>{flushProgress(false);$('sel').style.display='none';$('lg').style.display='flex';$('pw').value=''};
for(const i of['un','pw'])$(i).addEventListener('keydown',e=>e.stopPropagation());
})();


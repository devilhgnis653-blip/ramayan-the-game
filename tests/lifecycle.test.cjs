const assert=require('node:assert/strict');
const test=require('node:test'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
test('entry uses local ordered source files and all 15 authored missions',()=>{
 const html=read('index.html'), scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(x=>x[1]);
 const missions=Array.from({length:15},(_,i)=>'src/missions/mission-'+String(i+1).padStart(2,'0')+'.js');
 assert.deepEqual(scripts,['src/core/startup.js','vendor/three-r128.min.js','src/core/collisions.js','src/core/terrain.js','src/core/instance-bounds.js','src/core/world.js',...missions,'src/core/lifecycle.js','src/ui/local-profiles.js','src/ui/profiles.js','src/core/loop.js']);
 for(const script of scripts){assert(fs.existsSync(path.join(root,script)));new vm.Script(read(script),{filename:script})}
 assert(!/https?:\/\//.test([...html.matchAll(/<(?:script|link)\s+[^>]*?(?:src|href)="([^"]+)"/g)].map(x=>x[1]).join(' ')));
 const ids=[...read('src/ui/profiles.js').matchAll(/\{id:(\d+),ic:/g)].map(x=>+x[1]);assert.deepEqual(ids,Array.from({length:15},(_,i)=>i+1));
 assert.equal((missions.map(read).join('').match(/markMissionComplete\(/g)||[]).length,15);
});
test('mission epoch cancels pending callbacks and completion is idempotent and active-only',()=>{
 let serial=0;const pending=new Map(),saved=[],ran=[];
 const prelude=read('src/core/world.js').split('// All authored mission timers')[1].split('let SM=1;')[0].replace(/^ belong[^\n]*\n/,'');
 const ctx=vm.createContext({setTimeout:fn=>{pending.set(++serial,fn);return serial},clearTimeout:id=>pending.delete(id),performance:{now:()=>0},saved,ran});
 vm.runInContext(prelude,ctx);
 vm.runInContext('saveMissionCompletion=id=>saved.push(id);activeMission=1;missionTimeout(()=>ran.push(1),100);markMissionComplete(1);markMissionComplete(1);markMissionComplete(2);',ctx);
 const stale=[...pending.values()][0];
 assert.deepEqual(saved,[1]);
 vm.runInContext('cancelMissionTimers();activeMission=2;completedMission=0;missionTimeout(()=>ran.push(2),100);markMissionComplete(2)',ctx);
 stale();for(const cb of pending.values())cb();
 assert.deepEqual(ran,[2]);assert.deepEqual(saved,[1,2]);
});

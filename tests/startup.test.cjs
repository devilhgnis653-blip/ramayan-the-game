const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path');
const source=fs.readFileSync(path.resolve(__dirname,'../src/core/startup.js'),'utf8');
function fixture(){
 const listeners=new Map(),other={inert:false},panel={hidden:true},retry={addEventListener(_,f){this.click=f},focus(){this.focused=true}},location={reload(){location.reloaded=true}};
 const ctx=vm.createContext({document:{body:{children:[other,panel]},getElementById:id=>id==='gameStartupError'?panel:retry},location,window:{addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:(k,f)=>{if(listeners.get(k)===f)listeners.delete(k)}}});
 vm.runInContext(source,ctx);const ready=()=>vm.runInContext('gameStartup.complete()',ctx),failed=()=>vm.runInContext('gameStartup.failed()',ctx),error=target=>listeners.get('error')?.({target});
 return {panel,other,retry,location,ready,failed,error,listeners};
}
test('startup script failure shows one explicit reload action and disables broken UI, unrelated image failure does not',()=>{
 const a=fixture();a.error({tagName:'IMG'});assert(!a.failed()&&a.panel.hidden);a.error({tagName:'SCRIPT'});assert(a.failed()&&!a.panel.hidden&&a.other.inert&&a.retry.focused);a.ready();assert(a.failed());a.retry.click();assert(a.location.reloaded);
 const b=fixture();b.error({});assert(b.failed()&&!b.panel.hidden); // synchronous JS/graphics constructor
});
test('successful startup removes only startup error listener and leaves game UI untouched',()=>{
 const a=fixture();a.ready();assert.equal(a.listeners.size,0);a.error({tagName:'SCRIPT'});assert(!a.failed()&&a.panel.hidden&&!a.other.inert&&!a.retry.focused);
});

// Keep the normal ordered classic scripts and successful startup untouched.
// Show a recovery action if a dependency or JS/graphics initialization fails.
const gameStartup=(()=>{
 const panel=document.getElementById('gameStartupError'),retry=document.getElementById('startupRetry');
 let ready=false,failed=false;
 function fail(event){
  if(ready||failed)return;
  // Ignore unrelated resource/image errors. Script dependency failures and
  // synchronous JS/init exceptions are the game startup failure cases.
  const tag=event.target?.tagName;
  if(tag&&tag!=='SCRIPT')return;
  failed=true;panel.hidden=false;
  for(const sibling of document.body.children)if(sibling!==panel)sibling.inert=true;
  retry.focus();
 }
 retry.addEventListener('click',()=>location.reload());
 window.addEventListener('error',fail,true);
 return {complete(){if(!failed){ready=true;window.removeEventListener('error',fail,true)}},failed:()=>failed};
})();

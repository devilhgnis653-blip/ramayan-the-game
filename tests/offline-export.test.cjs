const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
test('offline export preserves all entry and CSS-nested font bytes; fails before replacing output if font missing',()=>{
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'ramayan-offline-test-'));
 try{
  for(const name of ['index.html','src','vendor','scripts'])fs.cpSync(path.join(root,name),path.join(tmp,name),{recursive:true});
  const build=()=>spawnSync(process.execPath,[path.join(tmp,'scripts/build.mjs')],{encoding:'utf8'});
  const font='vendor/fonts/TiroDevanagariHindi-Regular.ttf',first=build();assert.equal(first.status,0,first.stderr);assert.match(first.stdout,/27 entry and nested stylesheet dependencies/);
  assert.deepEqual(fs.readFileSync(path.join(tmp,'dist',font)),fs.readFileSync(path.join(tmp,font)));
  fs.unlinkSync(path.join(tmp,font));const missing=build();assert.notEqual(missing.status,0);assert.match(missing.stderr,/TiroDevanagariHindi-Regular.ttf/);assert(fs.existsSync(path.join(tmp,'dist',font)));
  fs.copyFileSync(path.join(root,font),path.join(tmp,font));
  const css=path.join(tmp,'src/styles/game.css');fs.appendFileSync(css,"\n@font-face{font-family:X;src:url('https://example.invalid/x.woff2')}");
  const remote=build();assert.notEqual(remote.status,0);assert.match(remote.stderr,/Non-local runtime reference/);assert(fs.existsSync(path.join(tmp,'dist',font)));
 }finally{fs.rmSync(tmp,{recursive:true,force:true})}
});

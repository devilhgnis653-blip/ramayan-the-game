import {cp,rm,mkdir,readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {join,resolve,dirname,relative,sep,isAbsolute} from 'node:path';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),dist=join(root,'dist');
const html=await readFile(join(root,'index.html'),'utf8');
const refs=new Set();
function localRef(base,ref){
 if(/^(?:[a-z]+:|\/)/i.test(ref)||ref.includes('\\'))throw Error('Non-local runtime reference: '+ref);
 const file=relative(root,resolve(root,dirname(base),ref));
 if(file==='..'||file.startsWith('..'+sep)||isAbsolute(file))throw Error('Runtime reference escapes export: '+ref);
 refs.add(file);return file;
}
for(const [_,ref] of html.matchAll(/<(?:script|link)\s+[^>]*?(?:src|href)="([^"]+)"/g))localRef('index.html',ref);
for(const file of refs){
 const data=await readFile(join(root,file));
 if(file.endsWith('.css'))for(const [_,quoted,plain] of data.toString().matchAll(/url\(\s*(?:["']([^"']+)["']|([^\s)]+))\s*\)/g)){
  const ref=quoted??plain;if(!ref.startsWith('data:'))localRef(file,ref);
 }
}
// Validate all nested stylesheet assets before replacing the previous export.
await rm(dist,{recursive:true,force:true});await mkdir(dist);
for(const f of ['index.html','src','vendor'])await cp(join(root,f),join(dist,f),{recursive:true});
for(const file of refs){
 const [source,exported]=await Promise.all([readFile(join(root,file)),readFile(join(dist,file))]);
 if(!source.equals(exported))throw Error('Static export byte mismatch: '+file);
}
console.log('Static game exported to dist; '+refs.size+' entry and nested stylesheet dependencies verified.');

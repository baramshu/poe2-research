// Explicit staging after tests AND browser review. This does not push or deploy.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),src=path.join(root,'research/poe2-1.0');
const manifest=JSON.parse(fs.readFileSync(path.join(src,'site-manifest.json'),'utf8'));
for(const entry of manifest.files){
 if(!['index.html','uniques.html','glossary.html'].includes(entry.path)&&!/^mod-search-v\d+\.\d+(?:\.\d+)?\.json$/.test(entry.path))throw Error('Unexpected public path');
 const file=fs.readFileSync(path.join(src,'site',entry.path));
 if(crypto.createHash('sha256').update(file).digest('hex')!==entry.sha256)throw Error('Stale package: '+entry.path);
}
for(const entry of manifest.files)fs.copyFileSync(path.join(src,'site',entry.path),path.join(root,entry.path));
console.log('Public HTML staged. Inspect git diff --stat before committing.');

const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const root=__dirname,file=process.argv[2];if(!file)throw Error('Usage: node apply-entity-migration.cjs updates/<file>.json');
const dataFile=path.join(root,'data.json'),d=JSON.parse(fs.readFileSync(dataFile,'utf8')),u=JSON.parse(fs.readFileSync(path.resolve(root,file),'utf8'));
assert.equal(u.capture_sha256,d.patch_review.capture_sha256);let applied=0;
for(const e of u.entries){const list=e.collection==='tree_nodes'?d.passive_tree.nodes:d[e.collection];assert(Array.isArray(list),e.collection);const i=list.findIndex(x=>x.id===e.id);assert(i>=0,e.id);if(JSON.stringify(list[i])===JSON.stringify(e.after))continue;assert.deepEqual(list[i],e.before,'Migration precondition '+e.id);list[i]=e.after;applied++;}
d.patch_review.adoption={version:'1.0',label:u.label,basis:u.basis,scope:u.scope,checked_at:u.date,entry_count:u.entries.length,source:'S787',migration:path.relative(root,path.resolve(root,file)).replaceAll('\\','/')};
fs.writeFileSync(dataFile,JSON.stringify(d,null,2)+'\n');console.log(JSON.stringify({applied,total:u.entries.length}));

const fs=require('node:fs'),path=require('node:path');
const root=__dirname,updatePath=process.argv[2];
if(!updatePath)throw Error('Usage: node apply-update.cjs updates/YYYY-MM-DD.json');
const d=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8'));
const u=JSON.parse(fs.readFileSync(path.resolve(root,updatePath),'utf8'));
const oldDate=d.checked_at;
const archive=path.join(root,'snapshots','data-'+oldDate.slice(0,10)+'.json');
if(oldDate!==u.date&&!fs.existsSync(archive)){fs.mkdirSync(path.dirname(archive),{recursive:true});fs.copyFileSync(path.join(root,'data.json'),archive);}
function upsert(key,rows){d[key]??=[];for(const row of rows||[]){const i=d[key].findIndex(x=>x.id===row.id);if(i<0)d[key].push(row);else d[key][i]={...d[key][i],...row};}}
upsert('sources',u.sources);upsert('sources',u.source_updates);upsert('claims',u.claims);upsert('claims',u.claim_updates);upsert('glossary',u.glossary);upsert('glossary',u.glossary_updates);upsert('catalog',u.catalog);
// Creators use their existing display name as the stable key, rather than an id.
for(const row of u.creators||[]){const i=d.creators.findIndex(x=>x.name===row.name);if(i<0)d.creators.push(row);else d.creators[i]={...d.creators[i],...row};}
if(u.patch_review_update)d.patch_review={...d.patch_review,...u.patch_review_update};
if(u.related_resources)d.related_resources=u.related_resources;
if(u.patch_note_revision)require('./patch-note-revision.cjs').apply(d,u.patch_note_revision);
upsert('ascendancies',u.ascendancy_updates);
if(u.ascendancy_release)d.ascendancy_release=u.ascendancy_release;
if(u.ascendancy_panels)d.ascendancy_panels=u.ascendancy_panels;
if(u.ascendancy_diagrams)d.ascendancy_panels.public_diagrams=u.ascendancy_diagrams;
for(const row of u.patch_topic_updates||[]){
 const i=d.patch_review.topics.findIndex(x=>x.id===row.id);
 if(i<0)d.patch_review.topics.push(row);else d.patch_review.topics[i]={...d.patch_review.topics[i],...row};
}
for(const audit of u.audits||[]){const i=d.audits.findIndex(a=>a.topic===audit.topic);if(i<0)d.audits.push(audit);else d.audits[i]=audit;}
d.created_at??='2026-12-02 KST';d.checked_at=oldDate>u.date?oldDate:u.date;if(u.scope)d.scope=u.scope;if(u.combos)d.combos=u.combos;
if(u.collection_review)d.collection_review=u.collection_review;
d.limitations[0]='보고서 갱신일은 '+d.checked_at+'이다. 기존 항목의 실제 확인일은 보존했으며 모든 과거 출처를 오늘 다시 검증한 것은 아니다. 자동 실시간 갱신본은 아니다.';
for(const text of u.limitations||[])if(!d.limitations.includes(text))d.limitations.push(text);
const change={date:u.date,summary:u.summary};if(!d.changelog.some(c=>c.date===u.date&&c.summary===u.summary))d.changelog.push(change);
for(const s of d.sources)s.title=s.title.replace('Lumd ouN','LumdouN');
fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n','utf8');
console.log(JSON.stringify({checked:d.checked_at,claims:d.claims.length,catalog:d.catalog.length,sources:d.sources.length,terms:d.glossary.length}));

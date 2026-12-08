const assert=require('node:assert/strict'),fs=require('node:fs');
const d=require('./data.json'),p=d.patch_review;
assert.equal(p.version,'1.0.0');assert(p.status.includes('공식 영문'));assert(p.sources.includes('S819'));assert(p.official_review.limits.includes('소개 확인만으로 전체 수치를 승격하지'));
assert.equal(p.topics.length,40);assert.equal(new Set(p.topics.map(x=>x.id)).size,40);
const entities=new Set([...d.catalog,...d.db_catalog,...d.gem_index,...d.uniques,...d.cultivated,...d.ascendancies].map(x=>x.id));
for(const t of p.topics){assert(t.changes.length&&t.impact);assert(t.section===null?t.official_checks.length>0:/^s(?:[1-9]|1[0-8])$/.test(t.section));for(const id of t.related_ids)assert(entities.has(id),id);}
for(const g of d.act_guides)for(const id of g.patch_impact.topics)assert(p.topics.some(t=>t.id===id));
const source=d.sources.find(x=>x.id==='S787');assert(source.note.includes('신규 영어 이름'));assert(!source.source_date);
assert(d.claims.find(x=>x.id==='C22').sources.includes('S787'));
// Patch translation is not a complete 1.0 modifier dataset or a 1.0 tree export.
assert(d.mod_search.datasets.find(x=>x.version==='1.0').partial);assert.equal(d.passive_tree.version,'0.5.5');
const html=fs.readFileSync(require('node:path').join(__dirname,'report.html'),'utf8');
for(const t of p.topics)assert(html.includes('id="'+t.id+'"'));
assert(html.includes('id="patch-review"'));assert(html.includes('data-feature="patch-review"'));
const cfg=JSON.parse(html.match(/id="discovery-config">([\s\S]*?)<\/script>/)[1]);
assert(cfg.patchTopics.some(t=>t.related_ids.includes('GK0039')));
assert(fs.readFileSync(require('node:path').join(__dirname,'uniques.html'),'utf8').includes('href="index.html#P1013"'));
assert.equal(cfg.items.length,require('./image-audit.json').summary.search_items+10+d.official_search.entities.length+d.official_search.contexts.length);
console.log('Patch review: translation provenance, topic/skill links, version separation, preserved search/image scope OK');

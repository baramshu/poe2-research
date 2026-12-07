const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const d=require('./data.json'),r=d.patch_review.official_review,fixture=require('./fixtures/official-release-1.0.json');
assert.equal(r.facts.length,14);assert.equal(new Set(r.facts.map(x=>x.id)).size,14);
for(const f of r.facts){assert(f.limit&&f.sources.length);for(const id of f.sources){const s=d.sources.find(x=>x.id===id);assert(s,id);assert(/^(www\.)?pathofexile(2)?\.com$|^poe\.kakaogames\.com$|^github\.com$/.test(new URL(s.url).hostname),s.url);}}
for(const capture of r.components){assert.equal(capture.prose,capture.matched);assert.deepEqual(capture,fixture.components.find(x=>x.component===capture.component));for(const file of [capture.module,capture.language]){assert.equal(new URL(file.url).hostname,'web.poecdn.com');assert(/^[0-9a-f]{64}$/.test(file.sha256));}}
// A matching official overview must not promote the untranslated balance details.
for(const id of ['P1001','P1002','P1004','P1010','P1012','P1013']){const t=d.patch_review.topics.find(x=>x.id===id);assert.equal(t.evidence_kind,'translation');assert(!t.confirmed_change_indices?.length);}
assert.deepEqual(d.patch_review.topics.find(x=>x.id==='P1005').confirmed_change_indices,[0]);
assert(d.patch_review.topics.find(x=>x.id==='P1016').changes[0].includes('콘솔'));
assert(r.facts.find(x=>x.id==='O012').limit.includes('PC'));assert(r.facts.find(x=>x.id==='O010').limit.includes('다운로드'));
for(const alias of r.aliases){const a=d.ascendancies.find(x=>x.id===alias.entity_id);assert.equal(a.en,alias.en);}
const knight=d.ascendancies.find(x=>x.id==='ASC04');assert.equal(knight.ko,'나이트');assert.equal(knight.translation,'공식');
const indexed=require('./discovery.cjs').buildIndex(d).find(x=>x.id==='ASC04');assert(indexed.text.includes('나이트'));assert(indexed.text.includes('기사'));
assert.equal(r.tree.version,'0.5.5');assert.equal(r.tree.latest_commit,fixture.tree.latest_commit);
const corrections=require('./fixtures/official-corrections-2026-12-07.json');
assert.equal(corrections.collections.glossary.length,7);assert.equal(corrections.collections.ascendancies.length,4);
for(const key of ['glossary','ascendancies'])for(const c of corrections.collections[key]){
 assert(Object.keys(c.after_fields).every(k=>['ko','note','translation','sources','checked_at','limits'].includes(k)));
 const item=d[key].find(x=>x.id===c.id);assert.equal(item.translation,'공식');assert(item.sources.includes('S791'));
}
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');for(const id of ['official-review','patch-evidence',...r.facts.map(f=>'official-'+f.id)])assert(html.includes('id="'+id+'"'),id);
assert(html.includes('공식으로 확인한 범위'));assert(html.includes('같은 카드의 번역 수치 전체를 확정하는 배지가 아닙니다'));
console.log('Official release: source/capture provenance, clause scope, aliases, console/Mac limits, untranslated balance separation OK');

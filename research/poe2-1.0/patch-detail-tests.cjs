const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const d=require('./data.json'),p=d.patch_review,r=p.detail_review,f=require('./fixtures/patch-details-2026-12-07.json');
a.equal(r.sections.length,18);a.equal(r.block_count,814);a.equal(r.sections.reduce((n,x)=>n+x.blocks,0),814);
a.equal(r.sections.find(x=>x.id==='s18').blocks,10);a.equal(r.pages.length,19);a.equal(r.capture_sha256,p.capture_sha256);a.equal(r.capture_sha256,f.capture_sha256);a.notEqual(r.previous_capture_sha256,r.capture_sha256);
const allTopics=new Map(p.topics.map(t=>[t.id,t])),allSources=new Map(d.sources.map(s=>[s.id,s]));
function clauses(refs){for(const c of refs){const section=f.sections.find(x=>x.id===c.section);a(section,c.section);a(c.ordinals.length);a.equal(new Set(c.ordinals).size,c.ordinals.length);for(const n of c.ordinals){a(Number.isInteger(n)&&n>=1&&n<=section.blocks,c.section+'.'+n);a(/^[0-9a-f]{64}$/.test(section.block_sha256[n-1]));}}}
for(const t of p.topics){clauses(t.clause_refs||[]);for(const x of t.details||[]){clauses(x.clause_refs);a(x.limit);for(const id of x.sources)a(allSources.has(id),id);}if(+t.id.slice(1)>1018){a.equal(t.evidence_kind,'translation');a.equal(t.official_checks.length,0);a(!t.confirmed_change_indices?.length);}}
for(const section of r.sections){const fixed=f.sections.find(x=>x.id===section.id);a.equal(fixed.blocks,section.blocks);a.equal(fixed.block_sha256.length,fixed.blocks);for(const id of section.topic_ids){const t=allTopics.get(id);a(t,id);a([...(t.clause_refs||[]),...(t.details||[]).flatMap(x=>x.clause_refs)].some(c=>c.section===section.id),id+' section coverage');}}
for(const page of r.pages){a.equal(new URL(page.url).hostname,'poe2db.tw');a.equal(allSources.get(page.source_id).url,page.url);a(page.status&&page.note);a(/^[0-9a-f]{64}$/.test(page.sha256));a.equal(page.sha256,f.pages.find(x=>x.url===page.url).sha256);}
for(const issue of r.issues){a(issue.text);for(const id of issue.sources)a(allSources.has(id));for(const id of issue.topics)a(allTopics.has(id));}
a.equal(r.issues.length,6);a(allTopics.get('P1003').changes.some(x=>x.includes('보류')));
a(allTopics.get('P1030').changes.some(x=>x.includes('Excise')&&x.includes('충돌')));
a(allTopics.get('P1040').changes.some(x=>x.includes('67')&&x.includes('66')));
// Rendering must keep the conflicting DB notes attached to their actual topic,
// and source links to every section rather than treating the main section as exhaustive.
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const h=require('./patch-detail-view.cjs'),ctx={esc,refs:ids=>ids.join(' ')};
const cb=h.topic(allTopics.get('P1003'),p,ctx);a(cb.includes('소모 비율'));a(cb.includes('S800'));a(cb.includes('#s7'));a(cb.includes('details'));
const overview=h.overview(p,ctx);a(overview.includes('patch-issue-D01'));a(overview.includes('#P1030'));a(overview.includes('#s18'));a(overview.includes('전수 실측'));
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');a(html.includes('id="patch-detail-review"'));a(html.includes('id="P1040"'));a(html.includes('세부 조건·출처 충돌 펼치기'));
console.log('Patch details: 18-section denominator, nested clause references, 19 source receipts, unresolved conflicts and translation boundaries OK');

const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict'),crypto=require('node:crypto');
const d=require('./data.json'),audit=require('./image-audit.json'),state=require('./image-state.cjs');
const hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
// Keep the image-only release checksum as a historical receipt. Later research
// revisions can update reviewed claims/dates while entity effects remain frozen.
const baseline=require('./fixtures/research-content-baseline.json');
const corrections=require('./fixtures/official-corrections-2026-12-07.json');
const migration=require('./updates/2026-12-07-entity-migration.json');
for(const [key,digest]of Object.entries(baseline.fields)){
 const restored=structuredClone(d[key]);
 if(key==='ascendancies')for(const e of require('./fixtures/ascendancy-revision-2026-12-08.json').entries){const i=restored.findIndex(x=>x.id===e.id);a.equal(hash(restored[i]),e.after_sha256,'reviewed official class revision '+e.id);restored[i]=structuredClone(e.before);}
 if(key==='creators')for(const approved of require('./updates/2026-12-07-korean-creators.json').creators){
  const i=restored.findIndex(x=>x.name===approved.name);a(i>=0,approved.name);a.deepEqual(restored[i],approved,'reviewed creator addition');restored.splice(i,1);
 }
 for(const entry of migration.entries.filter(e=>e.collection===key||key==='passive_tree'&&e.collection==='tree_nodes')){
  const list=entry.collection==='tree_nodes'?restored.nodes:restored;
  const i=list.findIndex(x=>x.id===entry.id);a(i>=0,entry.id);a.deepEqual(list[i],entry.after,'reviewed migration '+entry.id);list[i]=structuredClone(entry.before);
 }
 for(const correction of corrections.collections[key]||[]){
  const item=restored.find(x=>x.id===correction.id);a(item,'reviewed item must remain '+correction.id);
  for(const [field,expected]of Object.entries(correction.after_fields))a.deepEqual(item[field],expected,'reviewed field '+correction.id+'.'+field);
  Object.assign(item,correction.before_fields);
 }
 a.equal(hash(restored),digest,'unchanged content field '+key);
}
a.equal(hash(d.claims.filter(c=>!baseline.updated_claim_ids.includes(c.id))),baseline.unchanged_claims,'unreviewed claims must remain intact');
a.equal(hash(Object.fromEntries(d.image_review.original_media.ids.map(id=>[id,d.media[id]]))),d.image_review.original_media.sha256,'existing media evidence must remain intact');
const index=require('./discovery.cjs').buildIndex(d),http=new Map(audit.http_checks.map(x=>[x.url,x]));
const addedPassives=require('./fixtures/ascendancy-revision-2026-12-08.json').entries.reduce((sum,e)=>sum+(d.ascendancies.find(a=>a.id===e.id).passives?.length||0)-(e.before.passives?.length||0),0);
a.equal(addedPassives,10);a.equal(index.length,audit.summary.search_items+addedPassives+d.official_search.entities.length+d.official_search.contexts.length);
a.equal(audit.records.length,audit.summary.initial_missing+audit.summary.existing_broken_images);
a.equal(new Set(audit.records.map(x=>x.id)).size,audit.records.length);
a.equal(audit.records.filter(x=>x.result==='filled').length,d.image_review.added_media_ids.length);
for(const id of d.image_review.added_media_ids){const m=d.media[id],item=index.find(x=>x.id===id);a.equal(m.game,'poe2');a(http.get(m.url)?.ok,'unverified asset '+id);a.equal(item.image,m.url);a(m.checked_at&&m.http_checked_at);}
const officialImageIds=new Set(d.ascendancies.flatMap(a=>a.passives||[]).filter(n=>n.source_kind==='official-image').map(n=>n.id));
for(const [id,r]of Object.entries(d.image_review.unresolved)){const item=index.find(x=>x.id===id);a(item,id);a(!item.image&&!item.sprite,id+' must stay explicitly unresolved');a.equal(item.imageStatus,officialImageIds.has(id)?'개별 아이콘 미확인':state.label(r.status));if(officialImageIds.has(id))a(item.previewImage.url.startsWith('https://web.poecdn.com/'));}
for(const entry of audit.http_checks.filter(x=>x.ok))a(entry.status===200&&entry.type.startsWith('image/')&&entry.bytes>0);
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');
const cfg=JSON.parse(html.match(/id="asc-tree-config">([\s\S]*?)<\/script>/)[1]);
const nodes=new Set([...cfg.nodes,...cfg.classes.flatMap(c=>c.preview)].map(n=>n.id));
for(const id of Object.keys(cfg.media))a(nodes.has(id),'unrelated image metadata must not be embedded in the ascendancy viewer');
// Simulate a failed table image: preserve headings and unrelated preview images.
const frame={className:'entry-visual',textContent:''},tableImage={parentElement:frame,complete:true,naturalWidth:0,addEventListener(){}},otherFrame={textContent:'keep heading and preview'},otherImage={parentElement:otherFrame};
const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)],handler=scripts.at(-1)[1];
vm.runInNewContext(handler,{document:{querySelectorAll(selector){return selector==='.entry-visual img'?[tableImage]:[tableImage,otherImage];}}});
a.equal(frame.textContent,'이미지 연결 오류');a.equal(otherFrame.textContent,'keep heading and preview');
a(!fs.readFileSync(path.join(__dirname,'search-result.js'),'utf8').includes('준비중'));
console.log(JSON.stringify({added:d.image_review.added_media_ids.length,remaining:audit.summary.remaining,preserved_game_data:true,http_checked:audit.summary.http_urls,image_failure_keeps_titles:true}));

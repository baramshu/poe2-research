const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const d=require('./data.json'),m=require('./updates/2026-12-07-entity-migration.json'),f=require('./fixtures/patch-details-2026-12-07.json');
a.equal(m.entries.length,594);a.equal(new Set(m.entries.map(x=>x.collection+':'+x.id)).size,m.entries.length);
for(const e of m.entries){const list=e.collection==='tree_nodes'?d.passive_tree.nodes:d[e.collection],item=list.find(x=>x.id===e.id);a.deepEqual(item,e.after,e.id);a.equal(item.patch_1_0.version,'1.0');a.equal(item.patch_1_0.source,'S787');for(const c of item.patch_1_0.clauses){const section=f.sections.find(x=>x.id===c.section);a(c.ordinal>0&&c.ordinal<=section.blocks,e.id);}
 if(e.collection==='tree_nodes')for(const key of ['hash','node_id','x','y','connections','sprite'])a.deepEqual(item[key],e.before[key],'layout retained '+e.id+'.'+key);
 if(!item.patch_1_0.current_changes.length){for(const k of ['description','effects_en','effects_ko','stats','tier'])a.deepEqual(item[k],e.before[k],'quality-only must not rewrite base effects '+e.id);}
}
const gem=en=>d.gem_index.find(x=>x.en===en),node=en=>d.passive_tree.nodes.find(x=>x.en===en);
a.equal(gem('Stormblast Bolts').tier,11);a.equal(gem('Shockburst Shards').tier,9);a.equal(gem('Galvanic Rounds').tier,5);
a(gem('Stormblast Bolts').effects_en.join(' ').includes('267–632%'));a(!gem('Stormblast Bolts').effects_en.join(' ').includes('222–470%'));
a(gem('Shockburst Shards').aliases.includes('Galvanic Shards'));a(gem('Galvanic Rounds').aliases.includes('Shockburst Rounds'));
a(node("Beidat's Hand").stats.join(' ').includes('33%'));a(!node("Beidat's Hand").stats.join(' ').includes('25%'));
a(node('Gore Spike').stats.join(' ').includes('Removed'));
a(d.uniques.find(x=>x.en==='The Taming').effects_en.join(' ').includes('25–50%'));
const index=require('./discovery.cjs').buildIndex({...d,official_search:undefined});a.equal(index.filter(x=>x.patchVersion==='1.0').length,594);
a.equal(index.find(x=>x.id===gem('Stormblast Bolts').id).stage,'release');
a(index.find(x=>x.id===gem('Stormblast Bolts').id).currentEffect.effects.some(x=>x.includes('267–632%')));
// Historic MCP asset is independently preserved; patch-only rows have their own provenance.
const old=d.mod_search.datasets.find(x=>x.version==='0.5');a.equal(crypto.createHash('sha256').update(JSON.stringify(old)).digest('hex'),'60852a03e93bb3b72d961c40997f7a4a8cbcf28abfd5de0542a3b3fc8ddd2e37');
a(d.mod_search.datasets.find(x=>x.version==='1.0').mods.every(x=>x.level===null&&x.kind==='PATCH'));
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');a(!html.includes('1.0 공식 기준'));a(html.includes('공식 영문 패치'));a(html.includes('기존 594개 항목'));
console.log('Entity migration: 594 before/after receipts, tier/rename/value checks, quality/base separation, preserved topology and MCP history OK');

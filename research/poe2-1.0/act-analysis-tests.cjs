const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const d=require('./data.json'),{matches}=require('./act-analysis-engine.js'),{config}=require('./act-analysis.cjs');
const cfg=config(d),g=cfg.guides.find(g=>g.id==='ACT001'),asc=cfg.ascendancies;
assert(g);assert.equal(g.shared,true);assert.deepEqual(g.ascendancies,[]);
const f={version:'1.0',common:true};
assert(matches(g,f,asc));assert(matches(g,{...f,asc:'ASC01'},asc));assert(matches(g,{...f,asc:'ASC02'},asc));
assert(!matches(g,{...f,asc:'ASC01',common:false},asc));assert(!matches(g,{...f,asc:'ASC04'},asc));
assert(!matches(g,{...f,common:false},asc));
assert(!matches(g,{...f,className:'Duelist'},asc));assert(!matches(g,{...f,version:'0.5'},asc));
assert(matches(g,{...f,q:'장막 shroud'},asc));assert(!matches(g,{...f,q:'없는스킬'},asc));
for(const kind of ['starter','showcase'])assert(matches(g,{...f,kind},asc));
assert.equal(g.stages.filter(s=>s.act_ids.includes('1')).length,2);
assert.equal(g.stages.filter(s=>s.act_ids.includes('5')).length,1);
assert(matches(cfg.guides.find(x=>x.id==='ACT002'),{...f,asc:'ASC12',common:false},asc));
assert(!matches(cfg.guides.find(x=>x.id==='ACT002'),{...f,asc:'ASC13'},asc));
assert(matches(cfg.guides.find(x=>x.id==='ACT003'),{...f,asc:'ASC24',common:false},asc));
assert(!matches(cfg.guides.find(x=>x.id==='ACT003'),{...f,asc:'ASC23'},asc));
assert.equal(cfg.guides.length,4);
const sourceIds=new Set(d.sources.map(s=>s.id)),itemIds=new Set([...d.catalog,...d.db_catalog,...d.gem_index].map(s=>s.id)),all=new Set();
for(const guide of cfg.guides){
 assert(!all.has(guide.id));all.add(guide.id);
 assert.equal(guide.contexts.length,4);assert.equal(new Set(guide.contexts.map(c=>c.key)).size,4);
 assert(guide.information_date);assert(guide.checked_at);assert(guide.limits.length);
 for(const id of [...guide.sources,...guide.mechanics.flatMap(m=>m.sources)])assert(sourceIds.has(id),id);
 for(const s of guide.stages){assert(!all.has(s.id));all.add(s.id);for(const id of s.skills)assert(itemIds.has(id),id);assert(s.act_ids.every(x=>/^[1-6]$/.test(x)));}
 for(const id of guide.ascendancies)assert(asc.some(a=>a.id===id&&a.class_en===guide.class_en));
 for(const c of guide.chapters)assert(c.start>=0&&c.end>c.start&&c.end<=608);
}
assert(new URL(d.sources.find(s=>s.id==='S786').url).searchParams.get('ws-ngf5-f7d82102-7e77-4a44-ad24-33b67e8ae7bf').endsWith(',3'));
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');
assert.equal((html.match(/role="tab" /g)||[]).length,12);
for(const id of ['tab-acts','pane-acts','act-analysis','act-q','act-class','act-asc','act-common',...all])assert(html.includes('id="'+id+'"'),id);
assert(html.includes('data-feature="act-analysis"'));
const actMarkup=html.match(/<section id="act-analysis">[\s\S]*?<\/section>/)[0];assert(!/NaN|undefined|&t=undefined/.test(actMarkup));
assert(html.includes('href="https://poe2db.tw/us/Ice_Shot"'));assert(!html.includes('id="print"'));
console.log('Act analysis: common-class scope, version isolation, stage filters, provenance, anchors, 12 tabs OK');

const a=require('node:assert/strict'),crypto=require('node:crypto'),d=require('./data.json'),r=require('./fixtures/official-patch-revision-2026-12-08.json'),rev=require('./updates/2026-12-08-ascendancies.json').patch_note_revision,n=d.patch_notes.notes.find(n=>n.id==='patch-683'),rows=require('./ascendancy-release.cjs').build(d);
const hash=s=>crypto.createHash('sha256').update(s).digest('hex'),byId=new Map(n.blocks.map(b=>[b.id,b]));
a.equal(n.blocks.length,1823);a.equal(r.added.length,26);a.equal(r.changed.length,6);a.equal(r.previous_order.length,1797);
for(const id of r.previous_order)a(byId.has(id),'old deep link retained '+id);
const before=new Map(r.changed.map(c=>[c.before.id,c.before]));a.equal(hash(r.previous_order.map(id=>(before.get(id)||byId.get(id)).en||'').join('')),r.previous_text_sha256,'original snapshot reconstructs without source loss');
a.equal(hash(n.blocks.map(b=>b.en||'').join('')),r.source_text_sha256);a.equal(n.blocks.flatMap(b=>b.images||[]).length,6);
for(const image of r.images){a(n.blocks.some(b=>b.images?.some(i=>i.src===image.url)));a.equal(image.width,3840);a.equal(image.height,2160);a.match(image.sha256,/^[a-f0-9]{64}$/);}
a.equal(rows.length,27);a.equal(rows.filter(r=>r.changes.length).length,19);
const expected=n.blocks.filter(b=>b.kind==='paragraph'&&(b.section==='Ascendancy Changes'&&b.subsection&&b.en.trim()||b.id==='O1691')).map(b=>b.id),actual=rows.flatMap(r=>r.block_ids);
a.deepEqual([...actual].sort(),[...expected].sort(),'every official class-specific clause covered once');a.equal(new Set(actual).size,actual.length);
for(const id of [...actual,'O0579'])a(!/자동/.test(byId.get(id).translation_review),'every class change manually compared '+id);
a.equal(rows.find(r=>r.id==='ASC25').changes.length,1);a.equal(rows.find(r=>r.id==='ASC25').block_ids.length,79,'Gemling quality remains within parent');
const cls=id=>d.ascendancies.find(a=>a.id===id);a.equal(cls('ASC01').passives.length,9);a.equal(cls('ASC02').passives.length,8);a.equal(cls('ASC04').passives.length,14);
for(const [id,major]of [['ASC01',9],['ASC02',8],['ASC04',7]]){const c=cls(id);a.equal(c.passives.filter(p=>p.source_kind==='official-image').length,major);a.equal(c.preview_sheets.length,2);a(c.passives.every(p=>!p.preview_position));for(const s of c.preview_sheets)for(const id of Object.keys(s.positions))a(c.passives.some(p=>p.id===id&&p.source_kind==='official-image'));}
a(!cls('ASC03').passives?.length);a(cls('ASC03').preview_note.includes('추정하지 않음'));
a.match(byId.get('O0661').en,/20% more Area of Effect/);a.match(byId.get('O1802').en,/Herald of the Dreamer/);
a(d.effect_review.entries.ASC09.official_blocks.includes('O1802'));a(d.effect_review.entries.ASC09.effects.some(s=>s.includes('Herald of the Dreamer')),'whole-class summary also includes newly added clause');
const stable=JSON.stringify(n);require('./patch-note-revision.cjs').apply(d,rev);a.equal(JSON.stringify(n),stable,'revision is idempotent');const invalid=structuredClone(d);invalid.patch_notes.notes[0].content_sha256='wrong';a.throws(()=>require('./patch-note-revision.cjs').apply(invalid,rev));
console.log('Official class release: 27 classes, all 19 changed classes/clauses, 24 official major nodes, 6 image sheets, 0.5 topology separate, 1797 stable anchors and reversible snapshot OK');

const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const d=require('./data.json'),m=require('./updates/2026-12-07-entity-migration.json'),view=require('./effect-view.cjs'),{compile}=require('./compile-current-effects.cjs');
a.deepEqual(compile(),d.effect_review,'reproducible effect projection');a.equal(Object.keys(d.effect_review.entries).length,594);
const snapshot=JSON.stringify(d),legacy={...d,official_search:undefined},p=view.project(legacy);a.equal(JSON.stringify(d),snapshot,'view must not mutate migration evidence');
const item=(c,en)=>p[c].find(x=>x.en===en),tree=en=>p.passive_tree.nodes.find(x=>x.en===en),effects=x=>x.current_effect.effects.join(' ');
a.match(effects(item('uniques','The Taming')),/所有|원소 저항/);a.match(effects(item('uniques','The Taming')),/25–50%/);a(!effects(item('uniques','The Taming')).includes('동시 강화'));
a.match(effects(tree("Beidat's Hand")),/최대 에너지 보호막 \+1/);a.match(effects(tree("Beidat's Hand")),/33%/);a(!effects(tree("Beidat's Hand")).includes('25% 점유'));
a.match(effects(tree('Harmony Within')),/생명력 최대치 15% 감폭/);a.match(effects(tree('Harmony Within')),/50%/);
a.equal(item('uniques','Killjoy').requirements,'요구 레벨: 45');
const bolt=item('gem_index','Stormblast Bolts');a.match(effects(bolt),/267–632%/);a(!effects(bolt).includes('222–470%'));a(bolt.current_effect.changes.some(c=>c.text.includes('222-470%')));
a(!effects(item('gem_index','Pursuit I')).includes('35%'));a.match(effects(item('gem_index','Pursuit III')),/35%/);
const tier=require('./compile-current-effects.cjs').otherTier;a(tier('Pursuit III : Damage','Pursuit I'));a(!tier('Double Barrel I and Double Barrel III now have 100% Cost Multiplier.','Double Barrel III'));a(!tier('Pursuit I : Damage','Pursuit I'));
a.equal(tree('Arcane Alchemy').current_effect.changes[0].kind,'buff');a.equal(tree("Beidat's Hand").current_effect.changes[0].kind,'nerf');a.equal(item('gem_index','Snipe').current_effect.changes[0].kind,'mixed');
for(const e of m.entries){const r=d.effect_review.entries[e.id];a(r.effects.length);a(r.coverage_label&&r.note);a(!r.effects.some(t=>/\bnow\b|\bwas\b|Divine Orbs/i.test(t)),'historical text in effect '+e.id);for(const c of r.changes){a(['buff','nerf','mixed','rework','unknown'].includes(c.kind));a(c.text);a(!c.text.includes('&#39;'));}if(!e.after.patch_1_0.current_changes.length){a.equal(r.coverage,'base-unverified');a(r.quality.length);a.equal(r.changes.length,0);}}
const index=require('./discovery.cjs').buildIndex(legacy);a.equal(index.length,7531);a.equal(index.filter(x=>x.currentEffect).length,594);a(!JSON.stringify(index).includes('1.0 공식 기준'));
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const history=view.history(bolt.current_effect,{esc});a(history.includes('patch-mixed'));a(!history.includes('<details open'));a(history.includes('222-470'));a(history.includes('<strong>'));a(history.includes('community/post/683'));
const unsafe=view.history({...bolt.current_effect,changes:[{kind:'unknown',text:'<script>alert(1)</script>'}]},{esc});a(!unsafe.includes('<script>'));
for(const file of ['report.html','uniques.html','glossary.html']){const html=fs.readFileSync(path.join(__dirname,file),'utf8');a(!html.includes('1.0 공식 기준'),file);a(html.includes('patch-history'),file);a(html.includes('community/post/683'),file);}
console.log('Current effects: 594 reviewed scopes; retained stats, current/history separation, color semantics, escaping and provisional labels OK');

const a=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),crypto=require('node:crypto');
const d=require('./data.json'),assets=require('./mod-search.cjs').assets(d),sandbox={};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'mod-search-engine.js'),'utf8'),sandbox);
const engine=sandbox.PoE2Mods,old=d.mod_search.datasets.find(x=>x.version==='0.5');
a.match(d.mod_search.target_version,/^1\.0(?:\.\d+)?$/);a.equal(old.game,'poe2');a.equal(old.mods.length,2585);a.equal(new Set(old.mods.map(m=>m.id)).size,2585);
a.equal(engine.search(old,{version:'1.0',query:''}).length,0,'Never reuse 0.5 for 1.0');
const strength=old.mods.find(m=>m.id==='Strength1');a(strength);a.equal(strength.kind,'SUFFIX');a.equal(strength.stats[0].id,'additional_strength');a.equal(strength.stats[0].min,5);a.equal(strength.stats[0].max,8);
a.equal(engine.statText(strength.stats[0],old.templates),'+(5–8) to Strength');
const future={...old,version:'1.0',mods:[{...strength,id:'future-fixture',stats:[{id:'additional_strength',min:123,max:123}]}]};
a.equal(engine.search(future,{version:'1.0',query:'힘'})[0].effects[0],'+123 to Strength');
a.equal(engine.search(future,{version:'0.5'}).length,0);
a(engine.search(old,{version:'0.5',query:'힘'}).some(m=>m.id==='Strength1'));
a.equal(engine.search(old,{version:'0.5',query:'힘',kind:'PREFIX'}).some(m=>m.id==='Strength1'),false);
a(engine.search(old,{version:'0.5',query:'화염 저항',maxLevel:'30'}).length>0);
for(const m of engine.search(old,{version:'0.5',query:'화염 저항',maxLevel:'30'}))a(m.level<=30);
for(const m of engine.search(old,{version:'0.5',stat:'additional_strength'}))a(m.stats.some(s=>s.id==='additional_strength'));
a.equal(engine.search(old,{version:'0.5',query:'zz_no_match'}).length,0);
a.equal(engine.statText({id:'unknown',min:1,max:3},{}),'unknown: (1–3)');
a.equal(engine.statText({id:'test',min:-2,max:-1},{test:[{range:'1|#',text:'{0}% increased'}]}),'test: (-2–-1)','Do not apply an incompatible variant');
for(const dataset of d.mod_search.datasets)for(const m of dataset.mods){a(['PREFIX','SUFFIX','PATCH'].includes(m.kind));a(m.id&&m.name&&(Number.isInteger(m.level)||dataset.partial&&m.level===null));for(const s of m.stats)a(s.id&&Number.isFinite(s.min)&&s.min<=s.max);}
const patch=d.mod_search.datasets.find(x=>x.version==='1.0');a.equal(patch.mods.length,13);a(patch.partial&&patch.source_kind==='patch-extract');
a.equal(engine.search(patch,{version:'1.0',maxLevel:'100'}).length,0,'Unknown level is excluded by a level bound');
a(engine.search(patch,{version:'1.0',query:'생명력'})[0].effects[0].includes('225–250'));
for(const asset of assets){a.equal(crypto.createHash('sha256').update(asset.text).digest('hex'),asset.sha256);a.equal(JSON.parse(asset.text).version,asset.version);a.match(asset.name,/^mod-search-v\d+\.\d+(?:\.\d+)?\.json$/);}
const html=fs.readFileSync(path.join(__dirname,'report.html'),'utf8');a(html.includes('id="mod-search"'));a(html.includes('href="#mod-search"'));a(html.includes('id="mod-search-config"'));a(!html.includes('"id":"Strength1"'),'Affix data must stay outside the main HTML');
console.log(JSON.stringify({version:old.version,mods:old.mods.length,separate_versions:true,filters:true,lazy_asset:true}));

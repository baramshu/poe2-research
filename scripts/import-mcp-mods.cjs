// Import only versioned equipment affixes; never replace the existing game ledger.
const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),crypto=require('node:crypto'),assert=require('node:assert/strict');
const ledger=path.resolve(__dirname,'../research/poe2-1.0/data.json');
function extract(root,commit){
 assert.match(commit,/^[a-f0-9]{40}$/);
 assert.equal(cp.execFileSync('git',['rev-parse','HEAD'],{cwd:root,encoding:'utf8'}).trim(),commit,'Pin the source checkout');
 assert.match(cp.execFileSync('git',['remote','get-url','origin'],{cwd:root,encoding:'utf8'}).trim(),/^https:\/\/github.com\/HivemindOverlord\/poe2-mcp(?:\.git)?$/,'PoE2 source repository required');
 const hashes={},read=file=>{const bytes=fs.readFileSync(path.join(root,file));hashes[file]=crypto.createHash('sha256').update(bytes).digest('hex');return JSON.parse(bytes);};
 const version=read('data/game/version.json'),mods=read('data/game/mods/mods.json'),descriptions=read('data/game/stat_descriptions/stat_descriptions.json');
 assert.match(version.patch_version,/^\d+\.\d+(?:\.\d+)?$/);assert(Array.isArray(mods.mods));assert(Array.isArray(descriptions.descriptions));
 const entries=mods.mods.filter(m=>m.domain===1&&['PREFIX','SUFFIX'].includes(m.generation_type_name)).map(m=>{
  assert(m.mod_id&&Number.isInteger(m.level_requirement));
  const stats=m.stats.filter(s=>!s.is_empty).map(s=>{assert(s.stat_id&&Number.isFinite(s.min_value)&&Number.isFinite(s.max_value)&&s.min_value<=s.max_value,'Unresolved or invalid stat '+m.mod_id);return {id:s.stat_id,min:s.min_value,max:s.max_value};});
  return {id:m.mod_id,name:m.display_name||m.mod_id,level:m.level_requirement,kind:m.generation_type_name,family:String(m.type_key),stats};
 }).filter(m=>m.stats.length);
 assert(entries.length>0);assert.equal(new Set(entries.map(m=>m.id)).size,entries.length);
 const ids=new Set(entries.flatMap(m=>m.stats.map(s=>s.id))),templates={};
 for(const d of descriptions.descriptions)if(d.stat_ids.length===1&&ids.has(d.stat_ids[0]))templates[d.stat_ids[0]]=d.variants.filter(v=>v.handlers.length===0).map(v=>({range:v.range,text:v.template}));
 return {schema:1,game:'poe2',version:version.patch_version,revision:version.released_as,source:'S784',commit,source_files:hashes,checked_at:new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Seoul'})+' KST',templates,mods:entries};
}
if(require.main===module){
 const [root,commit]=process.argv.slice(2);if(!root||!commit)throw Error('Usage: node scripts/import-mcp-mods.cjs <source-checkout> <commit>');
 const dataset=extract(path.resolve(root),commit),d=JSON.parse(fs.readFileSync(ledger,'utf8'));
 d.mod_search??={target_version:'1.0',datasets:[]};const old=d.mod_search.datasets.find(x=>x.version===dataset.version);
 if(old&&JSON.stringify(old.source_files)===JSON.stringify(dataset.source_files))dataset.checked_at=old.checked_at;
 d.mod_search.datasets=d.mod_search.datasets.filter(x=>x.version!==dataset.version).concat(dataset).sort((a,b)=>a.version.localeCompare(b.version,undefined,{numeric:true}));
 if(dataset.version.split('.').slice(0,2).join('.')===d.mod_search.target_version.split('.').slice(0,2).join('.'))d.mod_search.target_version=dataset.version;
 const source={id:'S784',title:'poe2-mcp · 버전별 장비 접두·접미 속성',url:'https://github.com/HivemindOverlord/poe2-mcp/tree/'+commit+'/data/game',published:'데이터 버전별 manifest 참조',source_date:'',date_kind:'출처 커밋·패치 버전 별도 기록',origin:'poe2-mcp-game-extraction',access:'고정 커밋의 장비 속성·스탯 설명 JSON',checked:dataset.checked_at,note:'PoB/MCP 수치는 명시된 게임 버전의 데이터로 채택. 다른 패치로 승격하지 않음. 도메인1의 PREFIX/SUFFIX만 수집하며 부착 가능성·가중치·티어를 추정하지 않음.'};
 const i=d.sources.findIndex(s=>s.id===source.id);if(i<0)d.sources.push(source);else d.sources[i]=source;
 fs.writeFileSync(ledger,JSON.stringify(d,null,2)+'\n');console.log(JSON.stringify({version:dataset.version,revision:dataset.revision,mods:dataset.mods.length,stats:Object.keys(dataset.templates).length}));
}
module.exports={extract};

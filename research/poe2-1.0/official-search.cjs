// Exact official headings identify entities; incidental mentions are context, never base stats.
const sections=new Set(['Unique Items','Skill Changes','Support Gem Changes','Other New Skills','New Class: The Shadow','New Class: The Duelist']);
const norm=s=>String(s||'').replace(/[’‘]/g,"'").replace(/\s+/g,' ').trim().toLowerCase();
function names(text){
 if(/^New Ascendancy:|^Pustules,/.test(text))return null;
 const added=text.match(/^(?:New|Reworked|Rebalanced) (?:Unique item|(?:Lineage )?Support|(?:[\w ]+ )?Skill):\s*([^.,]+)(?:[.,]|$)/i);
 if(added)return {names:[added[1].trim()],added:/^New /i.test(text)};
 const m=text.match(/^([^:]{1,100}):\s+/);if(!m)return null;
 const name=m[1].replace(/ Skill$| Support$/,'');
 if(/^(?:The following|Player Skill)/.test(name))return null;
 const parts=name.replace(/,? and /g,', ').split(/, /),family=parts[0].match(/^(.*?) (I|II|III|IV)$/);
 return {names:parts.length>1&&family?parts.map((p,i)=>i&&/^(I|II|III|IV)$/.test(p)?family[1]+' '+p:p):[name],added:false};
}
function groups(note){
 const result=[];let parent=null;
 for(const b of note.blocks){
  if(b.kind!=='paragraph'||!b.en.trim()){parent=null;continue;}
  if(!sections.has(b.section)&&b.section!=='Item Changes'&&!(b.section==='Bug Fixes'&&/Skill Gems|Support Gems|Items/.test(b.subsection))){parent=null;continue;}
  const named=sections.has(b.section)&&(b.section!=='Unique Items'||/^(New|Reworked|Rebalanced) Unique item:/i.test(b.en))?names(b.en):null;
  if(parent&&!named&&b.section===parent.blocks[0].section&&b.depth>parent.blocks[0].depth){parent.blocks.push(b);continue;}
  parent={blocks:[b],named};result.push(parent);
 }return result;
}
function current(text){return text.replace(/\([^()]*(?:previously|unchanged|이전|기존)[^()]*\)/gi,'').replace(/^(?:New|Reworked|Rebalanced) [^:]+:\s*/i,'').replace(/^새로운?[^:]*:\s*/,'').replace(/\bnow\s+/gi,'').replace(/이제\s*/g,'').replace(/\s+([.,])/g,'$1').trim();}
function compile(d){
 const note=d.patch_notes.notes.find(n=>n.id==='patch-683'),entities=[],contexts=[],rows=[],objects=[];
 for(const collection of ['catalog','db_catalog','gem_index','uniques'])for(const x of d[collection]){if(collection==='db_catalog'&&x.catalog_id)continue;objects.push({x,collection,kind:collection==='uniques'?'고유 아이템':x.kind==='보조 젬'?'보조 젬':'스킬'});}
 const officialRenames=new Map();for(const b of note.blocks){const to=b.en.match(/(?:renamed to|renamed as) ([^.,]+)(?:[.,]|$)/i)?.[1],from=names(b.en);if(to&&from)for(const name of from.names)officialRenames.set(norm(name),to);}
 const byName=new Map();for(const o of objects){const legacy=o.x.patch_1_0?.legacy_name,renamed=officialRenames.get(norm(legacy));
  // A provisional rename can collide with a different real gem (Blind I -> Ambush).
  // Official Blind I -> Surprise Attack must not absorb Ambush Support -> Find Weakness.
  const stale=renamed&&norm(legacy)!==norm(o.x.en)&&norm(renamed)!==norm(o.x.en);
  for(const name of [stale?null:o.x.en,...(o.x.aliases||[]),legacy,renamed].filter(Boolean)){const key=norm(name);if(!byName.has(key))byName.set(key,[]);if(!byName.get(key).some(t=>t.x.id===o.x.id))byName.get(key).push(o);}
 }
 const entityMap=new Map(),knownKinds=new Map();for(const r of Object.values(d.effect_review.entries))for(const c of r.changes||[])if(c.block_id&&c.kind!=='unknown')knownKinds.set(c.block_id,c.kind);
 const add=(name,kind,blocks,added)=>{
  const identity={'Blue Flame Bracers':'Blueflame Bracers','Everlasting Gaze':'The Everlasting Gaze','Pandemonius':'The Pandemonius',"Icefang's Orbit":'Icefang Orbit','The Belly of the Beast':'Belly of the Beast','Soul Rend':'Soulrend','Ice Tipped Arrows':'Ice-Tipped Arrows','Skeletal Snipers':'Skeletal Sniper','Lighting Penetration':'Lightning Penetration I','Fire Penetration':'Fire Penetration I','Bounty':'Bounty I','Armour Demolish I':'Armour Demolisher I','Armour Demolish II':'Armour Demolisher II',"Uul Netol's Embrace":"Uul-Netol's Embrace"};
  name=identity[name]||name;
  if(name==='Pustules, created by Toxic Domain')name='Toxic Domain';
  if(name==='Wardbound Minions')kind='스킬';
  let targets=(byName.get(norm(name))||[]).filter(o=>o.kind===kind);
  const renamed=blocks.map(b=>b.en.match(/(?:renamed to|renamed as) ([^.,]+)(?:[.,]|$)/i)?.[1]).filter(Boolean);
  for(const currentName of renamed)for(const target of (byName.get(norm(currentName))||[]).filter(o=>o.kind===kind))if(!targets.some(o=>o.x.id===target.x.id))targets.push(target);
  if(!targets.length){const id='OF-'+blocks[0].id+'-'+norm(name).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'');
   const record={id,en:name,ko:name,kind,sources:['S819'],checked_at:'2026-12-09 KST',status:'1.0 공식 패치 확인',description:'',tags:[],groups:[],aliases:[]};
   entities.push(record);targets=[{x:record,collection:'official_search',kind}];byName.set(norm(name),targets);
  }
  for(const {x,collection}of targets){let row=entityMap.get(x.id);if(!row){row={id:x.id,collection,en:x.en,ko:x.ko,kind,blocks:[],context:[],added:false};entityMap.set(x.id,row);}row.added||=added;for(const b of blocks)if(!row.blocks.includes(b.id))row.blocks.push(b.id);}
  return targets.map(o=>o.x.id);
 };
 for(const g of groups(note)){
  const b=g.blocks[0];let ids=[];
  if(g.named){const kind=b.section==='Unique Items'?'고유 아이템':b.section==='Support Gem Changes'?'보조 젬':'스킬';for(const name of g.named.names)ids.push(...add(name,kind,g.blocks,g.named.added));}
  else {
   // Whole-word, longest-name matching attaches ONLY related rules/fixes, not current effects.
   for(const [key,targets]of [...byName].sort((a,b)=>b[0].length-a[0].length)){
    if(key.length<4)continue;const escaped=key.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    if(!new RegExp('(?<![a-z0-9])'+escaped+'(?![a-z0-9])','i').test(norm(b.en)))continue;
    for(const {x,collection,kind}of targets){let row=entityMap.get(x.id);if(!row){row={id:x.id,collection,en:x.en,ko:x.ko,kind,blocks:[],context:[],added:false};entityMap.set(x.id,row);}for(const block of g.blocks)if(!row.context.includes(block.id))row.context.push(block.id);ids.push(x.id);}
   }
   contexts.push({id:'OR-'+b.id,en:b.section,ko:b.ko||b.en,kind:'패치·공개 정보',description:g.blocks.map(x=>x.ko||x.en).join('\n'),blocks:g.blocks.map(x=>x.id),sources:['S819'],checked_at:'2026-12-09 KST'});
  }
  rows.push({block_ids:g.blocks.map(x=>x.id),entity_ids:[...new Set(ids)],scope:g.named?'entity':'context'});
 }
 const blockMap=new Map(note.blocks.map(b=>[b.id,b]));
 for(const row of entityMap.values()){
  const blocks=row.blocks.map(id=>blockMap.get(id)),previous=d.effect_review.entries[row.id];
  const changes=[...row.blocks,...row.context].map(id=>{const b=blockMap.get(id);return {block_id:id,text:b.en,ko:b.ko,kind:knownKinds.get(id)||'unknown',source:'S819',context:row.context.includes(id)};});
  const renames=blocks.map(b=>b.en.match(/(?:renamed to|renamed as) ([^.,]+)(?:[.,]|$)/i)?.[1]).filter(Boolean);
  const removed=blocks.some(b=>/Can no longer be obtained|existing items will be deleted/i.test(b.en));
  // Preserve hand-reconstructed complete effects; newly covered clauses are displayed separately.
  const oldIds=new Set(previous?.changes?.map(c=>c.block_id)||[]),extra=blocks.filter(b=>!oldIds.has(b.id));
  let effects=previous&&(previous.coverage==='reconstructed'||blocks.every(b=>oldIds.has(b.id)))?[...previous.effects,...extra.filter(b=>!/^\w.*Unique Item:/i.test(b.en)).map(b=>current(b.ko||b.en))]:blocks.filter(b=>!(/^(?:New|Reworked|Rebalanced) Unique item:/i.test(b.en)&&blocks.length>1)).map(b=>current(b.ko||b.en));
  if(!blocks.length)effects=previous?.effects||['개별 기본 효과의 변경은 이 문단에 명시되지 않았습니다. 아래 관련 공통 규칙·수정 내역을 확인하세요.'];
  if(row.added&&blocks.length===1&&blocks[0].en.split(':').slice(1).join(':').trim().replace(/\.$/,'')===names(blocks[0].en)?.names[0])effects=['1.0 신규 추가 확인 · 개별 수치·전체 효과표는 공식 패치에 미기재'];
  if(removed)effects=['1.0에서 더 이상 획득할 수 없습니다.',...effects];
  if(row.en==='The Taming')effects=effects.filter(t=>!/다수의 원소 지대|다중.*지대|multiple.*(?:Ground|Elemental)/i.test(t));
  if(row.en==='Keelhaul')effects=['생명력·마나 플라스크가 각각 초당 충전 1–2 획득','생명력·마나 플라스크 회복 속도 각각 50% 감소','플라스크 사용 시 근처 적에게 간헐천(Geyser) 발동 · 적에게 동결 가능한 냉기 피해를 주는 물기둥 생성'];
  if(row.blocks.includes('O1115'))effects=['보조 대상 스킬이 생명력이 최대인 적 명중 시 치명적 약점 5중첩 유발','생명력이 최대인 적에 대한 치명타 명중 확률 100% 증폭 효과 없음'];
  if(row.blocks.includes('O1132'))effects=['보조 대상 스킬이 생명력이 최대인 적을 명중하면 실명 유발'];
  row.review={effects:[...new Set(effects)],effects_en:blocks.map(b=>current(b.en)),coverage:'official-scope',coverage_label:removed?'공식 1.0 · 획득 불가':row.added?'공식 1.0 · 신규':blocks.length?'공식 1.0 · 명시 효과':'공식 1.0 · 관련 규칙·수정',note:'공식에 명시된 범위입니다. 미기재 기본 속성·전체 젬 레벨별 수치는 이전 자료를 1.0으로 추정하지 않습니다.',authority:blocks.length?'official':previous?.authority||'partial',source:'S819',source_url:note.url,note_id:note.id,changes,quality:previous?.quality||[],...(renames.length?{current_name:renames.at(-1)}:{})};
  if(!blocks.length&&previous){row.review.coverage_label=previous.coverage_label+' · 공식 관련 규칙 연결';row.review.note=previous.note;}
 }
 return {checked_at:'2026-12-09 KST',source:'S819',note_id:note.id,content_sha256:note.content_sha256,entities,contexts,entries:[...entityMap.values()],coverage:rows};
}
function apply(d){
 if(!d.official_search)return d;const s=d.official_search,byId=new Map([...d.catalog,...d.db_catalog,...d.gem_index,...d.uniques,...s.entities].map(x=>[x.id,x]));
 for(const row of s.entries){const x=byId.get(row.id);if(!x)throw Error('Missing official search entity '+row.id);x.previous_collection={description:x.description,effects_ko:x.effects_ko,effects_en:x.effects_en,fields:x.fields,preview_values:x.preview_values,checked_at:x.checked_at};x.patch_1_0={...x.patch_1_0,version:'1.0',source:s.source,label:'1.0 공식 패치 확인',checked_at:s.checked_at,legacy_name:x.en,current_changes:row.review.effects,gemling_quality_changes:row.review.quality,clauses:[]};d.effect_review.entries[x.id]=row.review;x.checked_at=s.checked_at;}
 return d;
}
if(require.main===module){const fs=require('node:fs'),file=__dirname+'/data.json',d=JSON.parse(fs.readFileSync(file));d.official_search=compile(d);fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n');console.log({entries:d.official_search.entries.length,new:d.official_search.entities.length,contexts:d.official_search.contexts.length,blocks:d.official_search.coverage.reduce((n,r)=>n+r.block_ids.length,0)});}
module.exports={compile,apply,groups,names,current};

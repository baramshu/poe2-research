const eligible=new Set(['스킬','보조 젬','고유 아이템','전직 패시브','트리 패시브','용어','직업·전직']);
function validate(d){
 const a=require('node:assert/strict'),scope=require('./source-scope.cjs'),rows=d.related_resources?.entries||[],ids=new Set(),urls=new Set(),entities=new Set([...d.catalog,...d.db_catalog,...d.gem_index,...d.uniques,...d.cultivated,...d.glossary,...d.ascendancies,...d.passive_tree.nodes,...d.ascendancies.flatMap(x=>x.passives||[])].map(x=>x.id));
 const canonical=s=>{const u=new URL(s);return u.origin+u.pathname.replace(/\/$/,'');};
 for(const r of rows){a(!ids.has(r.id));ids.add(r.id);a(!urls.has(canonical(r.url)),'duplicate resource URL');urls.add(canonical(r.url));a.equal(r.game,'poe2');const u=new URL(r.url);a.equal(u.protocol,'https:');a(!scope.inspectUrl(r.url));a(r.title&&r.creator&&r.kind&&r.platform&&r.checked_at&&r.version_note);a.match(r.version,/^(?:0\.5(?:\.5)?|1\.0(?:\.0)?)$/);a(r.access);a(r.relations.length);
  const s=d.sources.find(s=>s.id===r.source_id);a(s&&canonical(s.url)===canonical(r.url),'source identity '+r.id);a.equal(new URL(r.thumbnail.url).protocol,'https:');a(['page','video','entity'].includes(r.thumbnail.kind));a(r.thumbnail.label&&r.thumbnail.source_url);
  for(const rel of r.relations){a(rel.role&&rel.reason&&rel.evidence&&rel.entity_ids.length);a.equal(new Set(rel.entity_ids).size,rel.entity_ids.length);for(const id of rel.entity_ids)a(entities.has(id),'unknown entity '+id);}
 }
 return rows;
}
function enrich(index,d){
 const rows=validate(d),lookup=new Map();
 for(const resource of rows)for(const relation of resource.relations){for(const id of relation.entity_ids){if(!lookup.has(id))lookup.set(id,[]);lookup.get(id).push({resource_id:resource.id,role:relation.role,reason:relation.reason});}}
 const resources=new Map(rows.map(r=>[r.id,r]));
 for(const n of index){if(!eligible.has(n.type))continue;n.resourceQuery=n.en||n.title;const id=n.id.startsWith('term-')?n.id.slice(5):n.id;
  const seen=new Set();n.relatedResources=(lookup.get(id)||[]).filter(r=>{const u=resources.get(r.resource_id).url;if(seen.has(u))return false;seen.add(u);return true;}).sort((a,b)=>{
   const rank=r=>(r.version.startsWith('1.0')?100:0)+(r.kind==='빌드 가이드'?20:0);return rank(resources.get(b.resource_id))-rank(resources.get(a.resource_id))||a.resource_id.localeCompare(b.resource_id);
  });
  if(n.relatedResources.length>2){const first=resources.get(n.relatedResources[0].resource_id).platform,other=n.relatedResources.findIndex((r,i)=>i>0&&resources.get(r.resource_id).platform!==first);if(other>1)n.relatedResources.splice(1,0,n.relatedResources.splice(other,1)[0]);}
 }
 return index;
}
module.exports={enrich,eligible,validate};

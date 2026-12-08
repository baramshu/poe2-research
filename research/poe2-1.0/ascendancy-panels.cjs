// A current presentation composed from immutable 0.5 nodes and explicit 1.0 edits.
const migration=require('./updates/2026-12-07-entity-migration.json');
const before=new Map(migration.entries.filter(e=>e.collection==='tree_nodes').map(e=>[e.id,e.before]));
const normalize=s=>String(s||'').toLowerCase().replace(/[’‘]/g,"'");
function baseline(d){if(d._ascendancy_baseline)return structuredClone(d._ascendancy_baseline);return d.passive_tree.nodes.filter(n=>n.ascendancy).map(n=>{const x=structuredClone(before.get(n.id)||n);for(const k of ['current_effect','current_effect_html','patch_history_html','patch_1_0'])delete x[k];return x;});}
function build(d){
 const review=d.ascendancy_panels;if(!review)return [];const old=baseline(d),note=d.patch_notes.notes.find(n=>n.id===d.ascendancy_release.note_id),blocks=new Map(note.blocks.map(b=>[b.id,b]));
 const terms=review.terms;
 return d.ascendancies.map(a=>{
  const removed=[],nodes=old.filter(n=>n.ascendancy===a.en).map(n=>{
   const edit=review.overrides[n.id]||{},result={...n,...edit,kind:n.kind,patch_kind:edit.kind,basis:Object.keys(edit).length?'changed':'carried',source_kind:'current-node',checked_at:review.checked_at,patch_blocks:edit.patch_blocks||[],sources:[n.translation_source||d.passive_tree.source,...(edit.patch_blocks?.length?['S819']:[])]};
   if(edit.removed){removed.push(result);return null;}
   const grantNames=(result.stats||[]).join(' ');result.granted_skills=(review.granted_skills[n.id]||[]).filter(g=>!edit.stats||normalize(grantNames).includes(normalize(g.en)));
   return result;
  }).filter(Boolean);
  for(const n of a.passives||[])nodes.push({...n,stats_ko:[n.effect],stats:[n.effect_en],basis:n.source_kind==='official-image'?'image':'earlier-preview'});
  for(const n of review.additions[a.id]||[])nodes.push({...n,ascendancy:a.en,checked_at:review.checked_at});
  const diagram=review.public_diagrams?.[a.id]||review.diagrams[a.id];
  for(const n of [...nodes,...removed]){
   if(diagram?.positions?.[n.id])n.diagram_position=diagram.positions[n.id];
   n.patch_blocks??=[];n.blocks=n.patch_blocks.map(id=>blocks.get(id)).filter(Boolean);
   n.granted_updates=(n.granted_blocks||[]).map(id=>blocks.get(id)).filter(Boolean);
   const hay=normalize([n.stats,n.stats_ko,n.notes,n.choices,n.granted_updates.map(b=>b.ko),n.granted_skills].flat(Infinity).map(x=>typeof x==='object'?JSON.stringify(x):x).join(' '));
   const direct=new Set(review.node_terms[n.id]||[]);
   n.term_ids=terms.filter(t=>{const ko=normalize(t.ko),en=normalize(t.en),title=normalize(t.title);return (direct.has(t.ko)||t.official_blocks?.length)&&[ko,title].some(w=>w&&hay.includes(w))||en.length>3&&new RegExp('(^|[^a-z])'+en.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'([^a-z]|$)').test(hay);}).map(t=>t.id);
   if(n.kind==='주요 패시브'&&!n.stats?.length&&n.connections)n.option_nodes=nodes.filter(o=>n.connections.includes(String(o.hash))&&Math.hypot(o.x-n.x,o.y-n.y)<160).map(o=>({id:o.id,ko:o.ko,en:o.en}));
   if(diagram?.options?.[n.id])n.option_nodes=diagram.options[n.id].map(id=>nodes.find(o=>o.id===id)).filter(Boolean).map(o=>({id:o.id,ko:o.ko,en:o.en}));
  }
  return {id:a.id,en:a.en,ko:a.ko,nodes,removed,diagram,baseline_count:old.filter(n=>n.ascendancy===a.en).length};
 });
}
module.exports={build,baseline};

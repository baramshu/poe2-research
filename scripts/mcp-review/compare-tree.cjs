const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(process.argv[2]||'artifacts/poe2-mcp-review');
const d=require('../../research/poe2-1.0/data.json');
const read=p=>JSON.parse(fs.readFileSync(path.join(root,'vendor',p),'utf8'));
const canonical=Object.values(read('data/game/passive_tree/tree.json').nodes);
const served=read('data/psg_passive_nodes.json');
const norm=stats=>JSON.stringify((stats||[]).flatMap(s=>s.normalize('NFKC').split(/\r?\n/)).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean).sort());
function compare(label,rows,key){
 const map=new Map(rows.map(x=>[String(key(x)),x]));
 let shared=0,equal=0,missing=0;const samples=[];
 for(const n of d.passive_tree.nodes){
  const lookup=label==='canonical'?n.node_id:n.hash,x=map.get(String(lookup));if(!x)continue;
  shared++;if(norm(n.stats)===norm(x.stats))equal++;else{
   if(n.stats.length&&!x.stats?.length)missing++;
   if(samples.length<5)samples.push({id:lookup,name:n.en,official:n.stats,mcp:x.stats||[]});
  }
 }
 return {source:label,official_version:d.passive_tree.version,official_nodes:d.passive_tree.nodes.length,mcp_nodes:rows.length,duplicate_ids:rows.length-map.size,matched:shared,equal_full_effects:equal,different_or_missing_effects:shared-equal,missing_mcp_effects:missing,unmatched_official:d.passive_tree.nodes.length-shared,samples};
}
const result={checked_at:new Date().toISOString(),normalization:'NFKC, split lines, collapse whitespace, sort nonempty effect lines; not semantic equivalence',canonical:compare('canonical',canonical,x=>x.id),served:compare('served',Object.entries(served).map(([hash,n])=>({...n,hash})),x=>x.hash)};
fs.writeFileSync(path.join(root,'tree-review.json'),JSON.stringify(result,null,2)+'\n');
console.log(JSON.stringify(Object.fromEntries(['canonical','served'].map(k=>[k,{matched:result[k].matched,equal:result[k].equal_full_effects,different_or_missing:result[k].different_or_missing_effects}]))));

const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),a=require('node:assert/strict');
const d=require('./data.json'),items=require('./discovery.cjs').buildIndex(d),ctx={};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'discovery-engine.js'),'utf8'),ctx);
const search=(list,q='',kind='',options={})=>ctx.PoE2Discovery.search(list,[],q,kind,false,options);
const make=(hash,extra={})=>({id:'T'+hash,type:'트리 패시브',stage:'tree',status:'공식 트리 0.5.5',title:'Node '+hash,en:'Node '+hash,text:'damage node '+hash,sources:[{id:'S754',url:'https://poe2db.tw/us/passive-skill-tree/'}],...extra,treeNode:{hash,id:'node'+hash,kind:'소형 패시브',ascendancy:'',stats:['10% increased Damage'],x:hash*10,y:hash*20,connections:[999],...(extra.treeNode||{})}});
const sample=[
 make(1,{title:'Alpha',en:'Alpha',text:'alpha damage 1',treeNode:{stats:['10% increased Damage','+5 to Strength']}}),
 make(2,{title:'Beta',en:'Beta',text:'beta damage 2',treeNode:{stats:[' +5 to Strength ','10%  increased Damage']}}),
 make(3,{treeNode:{stats:['11% increased Damage','+5 to Strength']}}),
 make(4,{treeNode:{stats:['10% increased Damage while Moving','+5 to Strength']}}),
 make(5,{treeNode:{kind:'주요 패시브',stats:['10% increased Damage','+5 to Strength']}}),
 make(6,{status:'공식 트리 1.0',treeNode:{stats:['10% increased Damage','+5 to Strength']}}),
 make(7,{treeNode:{stats:[]}}),make(8,{treeNode:{stats:[]}}),
 make(9,{type:'전직 패시브',treeNode:{ascendancy:'Pathfinder',stats:['10% increased Damage','+5 to Strength']}}),
 make(10,{type:'전직 패시브',treeNode:{ascendancy:'Pathfinder',stats:['10% increased Damage','+5 to Strength']}}),
 make(11,{treeNode:{stats:['10% increased Damage','10% increased Damage','+5 to Strength']}})
];
const snapshot=JSON.stringify(sample),result=search(sample);
a.equal(result.total,10,'only exact non-empty effects in the same kind/version may merge');
const group=result.matches.find(r=>r.item.treeGroup)?.item.treeGroup;
a(group);a.equal(group.count,2);a.equal(group.matchedCount,2);
a.deepEqual(Array.from(group.nodes,n=>n.hash),[1,2]);a.equal(group.names.length,2);
a.equal(JSON.stringify(sample),snapshot,'source search items must remain unchanged');
const alias=search(sample,'beta').matches[0].item;
a.equal(alias.en,'Beta');a.equal(alias.treeGroup.count,2);a.equal(alias.treeGroup.matchedCount,1);
const exact=search(sample,'2','',{stage:'tree'}).matches;
a.equal(exact.length,1);a.equal(exact[0].item.treeNode.hash,2);a(!exact[0].item.treeGroup);
const all=search(items),tree=search(items,'','트리 패시브'),official=search(items,'','',{stage:'tree'});
a.equal(items.length,7531+d.official_search.entities.length+d.official_search.contexts.length);a.equal(all.total,tree.matches.length+items.filter(x=>x.type!=='트리 패시브').length);
a(tree.matches.length>=2400,'version-separated updates must not merge unverified replacement effects');
a(official.matches.every(x=>x.item.stage==='tree'));
const originals=items.filter(n=>n.type==='트리 패시브'),covered=tree.matches.flatMap(r=>r.item.treeGroup?r.item.treeGroup.nodes.map(n=>n.resultId):[r.item.id]);
a.equal(covered.length,originals.length);a.equal(new Set(covered).size,originals.length);
a.deepEqual([...covered].sort(),originals.map(n=>n.id).sort(),'every original node must remain reachable');
a(tree.matches.filter(r=>r.item.treeGroup).length>500,'unchanged equivalent effects remain grouped');
a.equal(all.matches.filter(r=>r.item.type!=='트리 패시브').length,items.filter(n=>n.type!=='트리 패시브').length,'other categories must not merge');
const attributes=tree.matches.find(r=>r.item.treeNode.stats.includes('+5 to any Attribute'));
a.equal(attributes.item.treeGroup.count,293);
const render={esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))};
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'search-result.js'),'utf8'),render);
const detail=render.treeDetail(attributes.item);
a(detail.includes('포함된 노드·위치·연결 보기 (293개)'));
for(const n of attributes.item.treeGroup.nodes){a(detail.includes('data-tree-node="'+n.hash+'"'));a(detail.includes('좌표 ('+n.x+', '+n.y+')'));for(const connected of n.connections)a(detail.includes('data-tree-node="'+connected+'"'));}
const report={raw_tree_passives:originals.length,displayed_tree_groups:tree.matches.length,merged_duplicate_nodes:originals.length-tree.matches.length,duplicate_effect_groups:tree.matches.filter(r=>r.item.treeGroup).length,raw_search_items:items.length,displayed_search_results:all.total,official_tree_results:official.total,source_nodes_preserved:d.passive_tree.nodes.length,checks:['exact values and conditions','kind/version boundary','empty node preservation','ascendancy exclusion','all aliases and locations','numeric node lookup','all source nodes reachable','no source mutation']};
fs.writeFileSync(path.join(__dirname,'tree-grouping-validation.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify(report));

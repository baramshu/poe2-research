/* Shared pure search engine: AND across concepts, OR across their aliases. */
(function(root){
 const normalize=s=>String(s||'').toLocaleLowerCase().normalize('NFKC').replace(/[·\/_-]/g,' ').replace(/\s+/g,' ').trim();
 const treeCatalogues=new WeakMap();
 function treeEffectKey(item){
  if(item.type!=='트리 패시브'||item.stage!=='tree'||!item.treeNode||item.treeNode.ascendancy)return '';
  if(item.currentEffect&&item.currentEffect.coverage!=='reconstructed')return '';
  const stats=(item.treeNode.stats||[]).map(s=>String(s).normalize('NFKC').replace(/\s+/g,' ').trim()).filter(Boolean).sort();
  return stats.length?JSON.stringify([item.status||'',item.treeNode.kind||'',(item.sources||[]).map(s=>s.id).sort(),stats]):'';
 }
 function treeCatalogue(items){
  if(treeCatalogues.has(items))return treeCatalogues.get(items);
  const catalogue=new Map();
  for(const item of items){const key=treeEffectKey(item);if(key){if(!catalogue.has(key))catalogue.set(key,[]);catalogue.get(key).push(item);}}
  treeCatalogues.set(items,catalogue);return catalogue;
 }
 function mergeTreeMatches(matches,items,exactNode){
  if(exactNode)return matches;
  const catalogue=treeCatalogue(items),seen=new Map(),result=[];
  for(const match of matches){
   const key=treeEffectKey(match.item),members=key&&catalogue.get(key);
   if(!members||members.length<2){result.push(match);continue;}
   if(seen.has(key)){seen.get(key).item.treeGroup.matchedCount++;continue;}
   const names=[...new Map(members.map(n=>[n.title+'|'+n.en,{title:n.title,en:n.en}])).values()];
   const grouped={...match,item:{...match.item,treeGroup:{count:members.length,matchedCount:1,names,nodes:members.map(n=>({...n.treeNode,title:n.title,en:n.en,resultId:n.id})).sort((a,b)=>Number(a.hash)-Number(b.hash))}}};
   seen.set(key,grouped);result.push(grouped);
  }
  return result;
 }
 function search(items,aliases,query,kind='',expand=true,options={}){
  const selected=options.tags||[],mode=options.mode||'all',definitions=options.definitions||[];
  const isGem=n=>['스킬','보조 젬'].includes(n.type);
  // Tags come only from the DB tag field. Related concepts never create a tag.
  let tagGroups=[];
  if(mode==='tags'&&normalize(query)){
   let remaining=normalize(query);
   const terms=definitions.flatMap(t=>[t.id,t.en,t.ko,...(t.aliases||[])].map(s=>({term:normalize(s),id:t.id}))).sort((a,b)=>b.term.length-a.term.length);
   while(remaining){const found=terms.find(t=>remaining===t.term||remaining.startsWith(t.term+' '));if(!found){tagGroups=[['__unknown_tag__']];break;}tagGroups.push([found.id]);remaining=remaining.slice(found.term.length).trim();}
  }
  const q=normalize(query),words=q.split(/\s+/).filter(Boolean);
  const groupFor=w=>{const entry=expand?aliases.find(g=>g.terms.some(t=>normalize(t)===w)):null;return entry?entry.terms.map(normalize):[w]};
  // Recognise multi-word Korean/English phrases before splitting ordinary queries.
  const phrase=expand?aliases.find(g=>g.terms.some(t=>normalize(t)===q)):null;
  const groups=phrase?[phrase.terms.map(normalize)]:words.map(groupFor);
  const expansions=[...new Set(groups.flat())].filter(s=>!words.includes(s)&&s!==q);
  const rawMatches=items.map(item=>{
   if(q&&item.treeNode&&/^\d+$/.test(q)&&String(item.treeNode.hash)!==q)return null;
   if((mode==='tags'||mode==='text')&&!isGem(item))return null;
   if(options.stage&&item.stage!==options.stage)return null;
   if(mode==='tags'&&!item.tags?.length&&!['preview','release'].includes(item.stage))return null;
   if(selected.length&&(!isGem(item)||!(options.match==='any'?selected.some(t=>item.tags?.includes(t)):selected.every(t=>item.tags?.includes(t)))))return null;
   if(mode==='tags'&&tagGroups.some(g=>!g.some(t=>item.tags?.includes(t))))return null;
   const hay=normalize(mode==='text'?(item.keywordText??item.text):item.text),title=normalize(item.title+' '+item.en);
   if(mode!=='tags'&&groups.some(g=>!g.some(term=>hay.includes(term))))return null;
   const direct=words.every(w=>hay.includes(w));
   const matched=[...new Set(groups.flatMap(g=>g.filter(t=>hay.includes(t))))];
   const weights={'기제 분석':15,'패시브':9,'스킬':8,'보조 젬':7,'고유 아이템':6,'직업·전직':5,'기제 자료':4,'패치·공개 정보':2,'용어':0};
   let score=(weights[item.type]||0)+(direct?30:0);
   if(q&&normalize(item.title)===q)score+=120;if(q&&normalize(item.en)===q)score+=120;
   if(q&&title.includes(q))score+=45;if(words.length&&words.every(w=>title.includes(w)))score+=20;
   if(!q)score=(item.stage==='preview'?60:item.type==='기제 분석'?80:item.type==='스킬'?40:item.type==='패시브'?30:0);
   return {item,score,direct,matched:mode==='tags'?(item.tags||[]).filter(t=>tagGroups.some(g=>g.includes(t))):matched};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||a.item.title.localeCompare(b.item.title,'ko'));
  const matches=mergeTreeMatches(rawMatches,items,/^\d+$/.test(q)),counts={},rawCounts={};
  for(const {item}of rawMatches)rawCounts[item.type]=(rawCounts[item.type]||0)+1;
  for(const {item}of matches)counts[item.type]=(counts[item.type]||0)+1;
  return {matches:kind?matches.filter(r=>r.item.type===kind):matches,counts,total:matches.length,rawTotal:rawMatches.length,rawCounts,expansions};
 }
 root.PoE2Discovery={normalize,search};
})(typeof window!=='undefined'?window:globalThis);

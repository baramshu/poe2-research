const fs=require('fs'),path=require('path'),root=__dirname,d=require('./data.json');
const tree=require('./captures/official-tree-0.5.5.json'),sprites=require('./captures/official-tree-skills-sprites.json'),checked=new Date().toISOString();
const commit='bd87e6512c92b868542eddfb1ba4ea8b6dc2da36';
let next=Math.max(...d.sources.map(x=>+x.id.slice(1)))+1;
let source=d.sources.find(x=>x.url===`https://github.com/grindinggear/poe2-skilltree-export/blob/${commit}/data.json`);
if(!source){source={id:'S'+next++,url:`https://github.com/grindinggear/poe2-skilltree-export/blob/${commit}/data.json`,title:'GGG 공식 PoE2 패시브 트리 export · 0.5.5',published:'2026-09-04T17:12:04Z',source_date:'2026-09-04',date_kind:'공식 데이터 커밋일',origin:'GGG-official-tree-0.5.5',access:'고정 커밋 JSON 전체 수집',checked,note:'전체 5,153개 노드, 6,076개 연결. 1.0 공개 예정 트리와 구분. 노드 ID·좌표·효과·연결을 보존.'};d.sources.push(source);}
const clean=s=>String(s||'').replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$2').replace(/\[([^\]]+)\]/g,'$1');
const asc=new Map(tree.classes.flatMap(c=>c.ascendancies.map(a=>[a.id,{name:a.name,class:c.name}])));
const words=[...d.gem_tags,...d.glossary].filter(t=>t.en&&t.ko&&t.en!==t.ko);
d.passive_tree={version:'0.5.5',commit,checked_at:checked,source:source.id,total_nodes:Object.keys(tree.nodes).length,total_edges:tree.edges.length,sprite_url:`https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/${commit}/assets/skills.webp`,sprite_size:sprites.meta.size,nodes:Object.entries(tree.nodes).map(([key,n])=>{
 const owner=asc.get(n.ascendancyId),name=clean(n.name)||'이름 없는 노드',stats=(n.stats||[]).map(clean),blob=[name,...stats].join(' '),kind=n.isKeystone?'핵심노드':n.isNotable?'주요 패시브':n.isJewelSocket?'주얼 소켓':n.isAscendancyStart?'전직 시작':n.classStartIndex!==undefined?'직업 시작':n.isGenericAttribute?'능력치 선택':'소형 패시브';
 const spriteKey=[n.isKeystone?'keystoneActive':n.isNotable?'notableActive':'normalActive','normalActive'].map(p=>p+':'+n.icon).find(k=>sprites.frames[k]);
 return {id:'PT'+key,node_id:n.id,hash:/^\d+$/.test(key)?+key:key,en:name,ko:d.glossary.find(t=>t.en===name)?.ko||name,stats,kind,ascendancy:owner?.name||'',class:owner?.class||'',x:n.x,y:n.y,connections:[...new Set([...(n.in||[]),...(n.out||[])])],keywords:[...new Set(words.filter(t=>blob.toLowerCase().includes(t.en.toLowerCase())).map(t=>t.ko))],sprite:spriteKey?sprites.frames[spriteKey].frame:null};
 })};
// Extract only explicitly displayed header tags from the original preview captures.
const pages=new Map();for(const file of fs.readdirSync(path.join(root,'captures')).filter(f=>/^db-gems.*\.json$/.test(f))){const r=JSON.parse(fs.readFileSync(path.join(root,'captures',file),'utf8'));for(const c of r.content||[])for(const b of (c.text||'').split(/\n-{10,}\n/)){
 const url=b.match(/^.+?\((https:[^)]+)\)/)?.[1];if(!url)continue;const lines=[...b.matchAll(/^L(\d+): ?(.*)$/gm)].filter(m=>+m[1]<20).map(m=>m[2].trim());const header=lines.slice(0,lines.findIndex(s=>/^(Tier:|Level:|Cost:|Reservation:)/.test(s)));const tags=header.flatMap(s=>s.split(',').map(s=>s.trim())).filter(t=>d.gem_tags.some(x=>x.id===t));if(tags.length)pages.set(url,[...new Set(tags)]);
}}
d.preview_gem_tags={};for(const x of [...d.catalog,...d.db_catalog]){
 if(x.kind==='메커니즘'||x.kind==='제작 재료')continue;
 const s=x.sources.map(id=>d.sources.find(s=>s.id===id)).find(s=>pages.has(s.url));
 if(s)d.preview_gem_tags[x.id]={tags:pages.get(s.url),source:s.id,checked_at:x.checked_at,basis:'사전 공개 개별 페이지 상단 태그 · 기존 수집본'};
}
d.gem_tags.sort((a,b)=>a.ko.localeCompare(b.ko,'ko')||a.en.localeCompare(b.en,'en'));
d.presentation_updated_at=checked;
const summary='태그 가나다순·사전공개 스킬 태그 검색·GGG 0.5.5 전체 패시브 검색·대표 이미지·상하단 페이지 번호 이동. 전직 hover 안내창 제거.';
if(!d.changelog.some(x=>x.summary===summary))d.changelog.push({date:'2026-12-07 KST',summary});
fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n');
console.log(JSON.stringify({tree_nodes:d.passive_tree.total_nodes,ascendancy_nodes:d.passive_tree.nodes.filter(x=>x.ascendancy).length,preview_tags:Object.keys(d.preview_gem_tags).length,sprite_nodes:d.passive_tree.nodes.filter(x=>x.sprite).length}));

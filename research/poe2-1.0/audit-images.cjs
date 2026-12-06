const fs=require('node:fs'),path=require('node:path');
const root=__dirname,captures=path.join(root,'captures');
const PIN='7d6f530cbdab20389ff8bc6ba97a37ac27f74e41';
const TREE_PIN='bd87e6512c92b868542eddfb1ba4ea8b6dc2da36';
const decode=s=>s.replace(/&(?:amp|quot|apos|#39|lt|gt);/g,m=>({'&amp;':'&','&quot;':'"','&apos;':"'",'&#39;':"'",'&lt;':'<','&gt;':'>'}[m]));
const text=s=>decode(s.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim());
const attr=(s,n)=>decode(s.match(new RegExp('\\b'+n+'=["\x27]([^"\x27]*)["\x27]','i'))?.[1]||'');
function pageKey(url){try{const u=new URL(url,'https://poe2db.tw/us/');return u.hostname==='poe2db.tw'&&u.pathname.startsWith('/us/')?decodeURIComponent(u.pathname):'';}catch{return '';}}
function parseList(html,page){
 const images=new Map(),names=new Map();
 for(const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)){
  const key=pageKey(attr(m[1],'href'));if(!key)continue;
  const img=m[2].match(/<img\b[^>]*>/i);
  if(img){const url=attr(img[0],'src');if(/^https:\/\/cdn\.poe2db\.tw\/image\/Art\/2D/.test(url)){if(!images.has(key))images.set(key,new Set());images.get(key).add(url);}}
  else {const name=text(m[2].match(/<span class="uniqueName">([\s\S]*?)<\/span>/)?.[1]||m[2]);if(name&&!names.has(key))names.set(key,name);}
 }
 return [...images].map(([key,urls])=>({key,name:names.get(key)||'',urls:[...urls],page:'https://poe2db.tw/us/'+page}));
}
fs.mkdirSync(captures,{recursive:true});
async function get(url){
 const r=await fetch(url,{signal:AbortSignal.timeout(45000),headers:{'User-Agent':'PoE2-Research/1.0 (public image attribution audit)'}});
 if(!r.ok)throw Error(url+' HTTP '+r.status);
 return r.text();
}
async function main(){
 if(process.argv[2]==='lists'){
  for(const page of ['Skill_Gems','Support_Gems','Unique_item','Currency']){
   try{const html=await get('https://poe2db.tw/us/'+page);fs.writeFileSync(path.join(captures,'image-list-'+page+'.html'),html);console.log(JSON.stringify({page,bytes:html.length,images:(html.match(/<img\b/g)||[]).length}));}catch(e){console.log(e.message);}
  }
 }
 if(process.argv[2]==='baseline'){
  const files=['src/Data/Gems.lua',...['act_dex','act_int','act_str','other','sup_dex','sup_int','sup_str'].map(n=>'src/Data/Skills/'+n+'.lua')];
  const records=[];
  for(let start=0;start<files.length;start+=4)await Promise.all(files.slice(start,start+4).map(async file=>{
   const url=`https://raw.githubusercontent.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/${PIN}/${file}`,text=await get(url);
   records.push({file,url,names:[...new Set([...text.matchAll(/\n\s*name = "([^"]+)"/g)].map(m=>m[1]))]});
  }));
  const tree=JSON.parse(await get(`https://raw.githubusercontent.com/grindinggear/poe2-skilltree-export/${TREE_PIN}/data.json`));
  fs.writeFileSync(path.join(captures,'image-baseline-tree.json'),JSON.stringify(tree));
  const baseline={game:'Path of Exile 2',version_scope:'0.5 season; PoB2 v0.23.1 name identity only, GGG 0.5.5 art',pob_commit:PIN,tree_commit:TREE_PIN,checked_at:new Date().toISOString(),records:records.sort((a,b)=>a.file.localeCompare(b.file)),classes:tree.classes.map(c=>({name:c.name,image:c.image,ascendancies:c.ascendancies.map(a=>({name:a.name,image:a.image}))})),granted_skills:Object.values(tree.nodes).filter(n=>n.stats?.some(s=>s.includes('Grants Skill:'))).map(n=>({node:n.skill,name:n.name,skills:n.stats.filter(s=>s.includes('Grants Skill:')).map(s=>text(s).replace(/^Grants Skill: /,'').replace(/[{}]/g,''))}))};
  fs.writeFileSync(path.join(root,'image-baseline-0.5.json'),JSON.stringify(baseline,null,2)+'\n');
  console.log(JSON.stringify({baseline_files:records.length,names:new Set(records.flatMap(r=>r.names)).size,tree_nodes:Object.keys(tree.nodes).length}));
 }
 if(process.argv[2]==='candidates'){
  const d=require('./data.json'),baseline=require('./image-baseline-0.5.json'),known=new Set(baseline.records.flatMap(r=>r.names));
  const entries=['Skill_Gems','Support_Gems','Unique_item','Currency'].flatMap(page=>parseList(fs.readFileSync(path.join(captures,'image-list-'+page+'.html'),'utf8'),page));
  const map=new Map(entries.map(x=>[x.key,x]));
  const found=d.gem_index.map(g=>({id:g.id,en:g.en,known_0_5:known.has(g.en),entry:map.get(pageKey(g.url))}));
  fs.writeFileSync(path.join(captures,'image-list-candidates.json'),JSON.stringify(entries,null,2));
  console.log(JSON.stringify({list_entries:entries.length,gem_matches:found.filter(x=>x.entry).length,baseline_matches:found.filter(x=>x.entry&&x.known_0_5).length,ambiguous:entries.filter(x=>x.urls.length>1).map(x=>({name:x.name,urls:x.urls})).slice(0,8),missing:found.filter(x=>!x.entry).map(x=>({id:x.id,en:x.en}))}));
 }
 if(process.argv[2]==='exceptions'){
  const d=require('./data.json'),baseline=require('./image-baseline-0.5.json'),known=new Set(baseline.records.flatMap(r=>r.names));
  const items=[...new Map(d.gem_index.filter(g=>!known.has(g.en)).map(g=>[g.url,{name:g.en,url:g.url}])).values()];
  const results=[];
  for(let start=0;start<items.length;start+=4)await Promise.all(items.slice(start,start+4).map(async item=>{
   try{const html=await get(item.url);fs.writeFileSync(path.join(captures,'image-page-'+encodeURIComponent(item.name)+'.html'),html);const rows=[...html.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m=>text(m[1])).filter(s=>/^0\.[0-5]\./.test(s));results.push({...item,status:'fetched',version_rows:rows.slice(0,8)});}catch(e){results.push({...item,status:'unavailable',error:e.message});}
  }));
  fs.writeFileSync(path.join(captures,'image-exceptions.json'),JSON.stringify(results,null,2)+'\n');
  console.log(JSON.stringify(results.map(r=>({name:r.name,status:r.status,version_rows:r.version_rows?.map(s=>s.slice(0,140))}))));
 }
 if(process.argv[2]==='plan'){
  const d=require('./data.json'),baseline=require('./image-baseline-0.5.json'),lists=require('./captures/image-list-candidates.json'),exceptions=require('./captures/image-exceptions.json');
  const known=new Set([...baseline.records.flatMap(r=>r.names),...(baseline.granted_skills||[]).flatMap(r=>r.skills)]);
  const normalize=s=>s.normalize('NFKC').replace(/[’‘]/g,"'").toLowerCase();
  const versionProof=new Map();
  for(const e of exceptions){
   // Ghost Shroud is a buff, not evidence that the later Shroud skill name existed.
   if(e.name==='Shroud')continue;
   const needle=normalize(e.name);const rows=(e.version_rows||[]).filter(s=>{const value=normalize(s);let pos=value.indexOf(needle);while(pos!==-1){if(!/[a-z]/.test(value[pos-1]||'')&&!/[a-z]/.test(value[pos+needle.length]||''))return true;pos=value.indexOf(needle,pos+1);}return false;});if(rows.length){known.add(e.name);versionProof.set(e.name,{url:e.url,rows});}}
  const index=require('./discovery.cjs').buildIndex(d),missing=index.filter(x=>!x.image&&!x.sprite),missingIds=new Set(missing.map(x=>x.id));
  const maps=new Map(lists.map(x=>[x.key,x]));
  const plan={checked_at:new Date().toISOString(),game:'Path of Exile 2',scope:'0.5 identity with currently published PoE2DB artwork; existing vetted artwork reuse is separately labeled',baseline:{pob_commit:PIN,tree_commit:TREE_PIN},initial_total:index.length,initial_missing:missing.length,candidates:{},unresolved:[]};
  const imageFor=(entry,kind)=>{if(!entry)return '';const sorted=[...entry.urls].filter(u=>!u.includes('/4K/'));return sorted.find(u=>kind==='보조 젬'?u.includes('/SkillIcons/Support/')||u.includes('/Gems/'):kind==='고유 아이템'?u.includes('/2DItems/'):kind==='직업·전직'?u.includes('/BaseClassIllustrations/'):u.includes('/SkillIcons/')||u.includes('/BuffIcons/'))||'';};
  const add=(id,url,meta)=>{if(url&&!d.media[id]&&missingIds.has(id))plan.candidates[id]={url,game:'poe2',...meta};};
  for(const g of d.gem_index){if(!known.has(g.en))continue;const entry=maps.get(pageKey(g.url)),url=imageFor(entry,g.kind);add(g.id,url,{name:g.en,entity_type:g.kind,source_url:g.url,list_url:entry?.page,basis:'0.5 name identity + exact PoE2DB entity URL',version_evidence:versionProof.get(g.en)||{pob_commit:PIN,tree_commit:TREE_PIN},alternatives:entry?.urls.length>1?entry.urls:undefined});}
  for(const a of d.ascendancies){const art=d.ascendancy_art[a.en];if(art)add(a.id,art.url,{name:a.en,entity_type:'직업·전직',source_url:a.poe2db_url,basis:'GGG official PoE2 0.5.5 class artwork',tree_commit:TREE_PIN});}
  // The 0.5.4b Untether history explicitly identifies the granting unique gloves.
  const untether=exceptions.find(e=>e.name==='Untether');
  if(untether?.version_rows.some(s=>/^0\.5\.4b/.test(s)&&s.includes("The Master's Reach"))){const item=d.uniques.find(x=>x.en==="The Master's Reach"),entry=lists.find(x=>x.name===item?.en);if(item)add(item.id,imageFor(entry,'고유 아이템'),{name:item.en,entity_type:'고유 아이템',source_url:'https://poe2db.tw'+entry.key,list_url:entry.page,basis:'PoE2DB 0.5.4b history identifies this unique + exact item list',version_evidence:{url:untether.url,patch:'0.5.4b'}});}
  // These are unranked support-family overview entries, not a claim that 1.0 art/effects are final.
  for(const x of d.catalog.filter(x=>x.kind==='보조 젬'&&['Chain','Brutality'].includes(x.en))){
   const family=d.gem_index.filter(g=>g.kind==='보조 젬'&&known.has(g.en)&&g.en.startsWith(x.en+' ')&&/ [IVX]+$/.test(g.en));
   const urls=[...new Set(family.map(g=>imageFor(maps.get(pageKey(g.url)),g.kind)).filter(Boolean))];
   if(family.length&&urls.length===1)add(x.id,urls[0],{name:x.en,entity_type:x.kind,source_url:family[0].url,basis:'0.5 ranked support family shares the same icon; unranked preview overview only',representation:'0.5 계열 공통 아이콘 · 1.0 최종 이미지 미확인',family_members:family.map(g=>g.en),version_evidence:{pob_commit:PIN}});
  }
  const catalog=[...d.catalog,...d.db_catalog,...d.uniques,...d.cultivated,...d.ascendancies,...d.gem_index];
  const images=new Map();
  for(const x of catalog){const m=plan.candidates[x.id]||d.media[x.id];if(!m?.url)continue;const kind=d.ascendancies.includes(x)?'직업·전직':d.uniques.includes(x)||d.cultivated.includes(x)?'고유 아이템':x.kind;
   const key=kind+'|'+x.en;if(!images.has(key))images.set(key,{...m,reused_from:x.id});}
  for(const x of [...d.catalog,...d.db_catalog]){if(d.media[x.id]||plan.candidates[x.id])continue;const match=images.get(x.kind+'|'+x.en);if(match)add(x.id,match.url,{...match,name:x.en,entity_type:x.kind,basis:'exact same PoE2 entity name/type artwork reuse',reused_from:match.reused_from});}
  for(const x of d.glossary){const kind=x.definition.startsWith('고유 아이템')?'고유 아이템':x.definition.startsWith('보조 젬')?'보조 젬':x.definition.startsWith('스킬')?'스킬':/클래스|전직/.test(x.definition)?'직업·전직':'';const match=images.get(kind+'|'+x.en);if(kind&&match)add('term-'+x.id,match.url,{...match,name:x.en,entity_type:'용어 ('+kind+')',basis:'exact same PoE2 entity in bilingual glossary',reused_from:match.reused_from});}
  for(const x of missing){if(plan.candidates[x.id])continue;const structural=x.stage==='tree'&&!x.treeNode.stats.length;const term=d.glossary.find(t=>'term-'+t.id===x.id),entityTerm=term&&/^(스킬|보조 젬|고유 아이템)|전직|클래스/.test(term.definition);const abstract=x.type==='용어'&&!entityTerm||x.type==='패치·공개 정보'||x.type==='기제 자료';plan.unresolved.push({id:x.id,en:x.en,type:x.type,stage:x.stage||'archive',status:structural?'no_published_node_art':abstract?'no_dedicated_artwork':'not_verified_in_0_5',reason:structural?'Official 0.5.5 export has no icon/stat for this structure node':abstract?'Concept/document without verified dedicated artwork':'0.5 identity or corresponding official image not verified; no PoE1 substitution'});}
  fs.writeFileSync(path.join(captures,'image-plan.json'),JSON.stringify(plan,null,2)+'\n');
  console.log(JSON.stringify({initial_missing:missing.length,proposed:Object.keys(plan.candidates).length,unresolved:plan.unresolved.length,gem_proposed:d.gem_index.filter(g=>plan.candidates[g.id]).length,version_proofs:[...versionProof.keys()]}));
 }
 if(process.argv[2]==='verify'){
  const plan=require('./captures/image-plan.json'),d=require('./data.json'),urls=[...new Set([...Object.values(plan.candidates),...Object.values(d.media),...Object.values(d.ascendancy_art||{})].map(m=>m.url).filter(Boolean))],results=[];
  const oldFile=path.join(captures,'image-http-checks.json');
  const cache=new Map(fs.existsSync(oldFile)?JSON.parse(fs.readFileSync(oldFile,'utf8')).filter(r=>Date.now()-Date.parse(r.checked_at)<86400000&&r.ok).map(r=>[r.url,r]):[]);
  let done=0;
  async function check(url){
   if(cache.has(url)){results.push(cache.get(url));done++;return;}
   let result;
   for(let attempt=0;attempt<3;attempt++){
    try{const r=await fetch(url,{method:'HEAD',signal:AbortSignal.timeout(20000)});const type=r.headers.get('content-type')||'',bytes=Number(r.headers.get('content-length'));result={url,status:r.status,type,bytes,ok:r.ok&&type.startsWith('image/')&&bytes>0,checked_at:new Date().toISOString()};if(r.status!==429&&r.status<500)break;}catch(e){result={url,ok:false,error:e.message,checked_at:new Date().toISOString()};}
    await new Promise(r=>setTimeout(r,500*(attempt+1)));
   }
   results.push(result);done++;
   if(done%200===0)console.log(JSON.stringify({checked:done,total:urls.length}));
  }
  for(let start=0;start<urls.length;start+=8){await Promise.all(urls.slice(start,start+8).map(check));fs.writeFileSync(oldFile,JSON.stringify(results,null,2)+'\n');}
  console.log(JSON.stringify({unique_urls:urls.length,passed:results.filter(x=>x.ok).length,failed:results.filter(x=>!x.ok)}));
 }
 if(process.argv[2]==='repair-pages'){
  for(const page of ['Kaoms_Roots','Siegebreaker']){const html=await get('https://poe2db.tw/us/'+page);fs.writeFileSync(path.join(captures,'image-page-'+page+'.html'),html);console.log(JSON.stringify({page,images:[...html.matchAll(/<img\b[^>]*>/g)].map(m=>({src:attr(m[0],'src'),alt:attr(m[0],'alt')})).filter(x=>/2DItems/.test(x.src)).slice(0,8)}));}
 }
 if(process.argv[2]==='apply'){
  const crypto=require('node:crypto'),hash=x=>crypto.createHash('sha256').update(JSON.stringify(x)).digest('hex');
  const d=require('./data.json');if(d.image_review)throw Error('Image audit already applied; review the existing receipt before a new audit.');
  const plan=require('./captures/image-plan.json'),checks=require('./captures/image-http-checks.json'),http=new Map(checks.map(x=>[x.url,x]));
  const before=require('./discovery.cjs').buildIndex(d),ids=Object.keys(d.media).sort();
  const preserve=Object.fromEntries(Object.entries(d).filter(([k])=>!['media','sources','changelog','image_review','screen_updated_at'].includes(k)));
  const original={ids,sha256:hash(Object.fromEntries(ids.map(id=>[id,d.media[id]]))),payload_sha256:hash(preserve)};
  const added=[];
  for(const [id,m]of Object.entries(plan.candidates)){
   if(!http.get(m.url)?.ok)continue;
   const record={...m};if(record.version_evidence?.rows)record.version_evidence={url:record.version_evidence.url,patches:[...new Set(record.version_evidence.rows.map(s=>s.match(/^0\.\d+\.[\da-z]+/)?.[0]).filter(Boolean))]};
   delete record.alternatives;delete record.checked_at;
   d.media[id]={...record,checked_at:plan.checked_at,origin:record.basis,http_checked_at:http.get(m.url).checked_at};added.push(id);
  }
  const failed=checks.filter(x=>!x.ok).map(x=>({...x,entity_ids:Object.entries(d.media).filter(([id,m])=>m.url===x.url).map(([id])=>id)}));
  const remaining={};for(const x of plan.unresolved)remaining[x.id]={status:x.status,reason:x.reason};
  for(const [id,m]of Object.entries(plan.candidates))if(!http.get(m.url)?.ok)remaining[id]={status:'http_failed',reason:'Source image returned HTTP '+http.get(m.url)?.status};
  for(const x of failed)for(const id of x.entity_ids)remaining[id]={status:'http_failed',reason:'Existing image returned HTTP '+x.status+'; corresponding page is 1.0 preview, not verified 0.5 art'};
  d.image_review={checked_at:plan.checked_at,scope:plan.scope,baseline:plan.baseline,initial_search_items:before.length,initial_missing:plan.initial_missing,added_media_ids:added,original_media:original,http_summary:{urls:checks.length,passed:checks.filter(x=>x.ok).length,failed:failed.length},failed_urls:failed.map(x=>({url:x.url,status:x.status,entity_ids:x.entity_ids})),unresolved:remaining};
  const next=Math.max(...d.sources.map(s=>Number(s.id.replace(/^S/,''))||0))+1;
  d.sources.push({id:'S'+next,url:`https://github.com/PathOfBuildingCommunity/PathOfBuilding-PoE2/tree/${PIN}/src/Data`,title:'PoB2 v0.23.1 · 0.5 이미지 식별용 이름 목록',published:'2026-07-28',source_date:'2026-07-28',date_kind:'릴리스일; 이미지 게시일 아님',origin:'PoE2-image-audit-0.5',access:'고정 커밋 Gems.lua·Skills 7개 파일에서 이름만 대조',checked:plan.checked_at,note:'0.5 시기 엔티티 식별 보조. 현재 효과·수치의 근거로 사용하지 않음. 이미지 URL은 PoE2DB 목록의 실제 src, 공식 전직 원화는 GGG 0.5.5에서 대조.'});
  d.changelog.push({date:'2026-12-07',summary:`0.5 시즌 이미지 전수 대조: ${added.length}개 누락 이미지 연결. 스킬·보조·전직 원화 및 동일 항목 용어집 대응. 404 2개는 별도 미확인 표시하며 효과·수치·기존 확인일은 유지.`});
  fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n');
  const records=[...before.filter(x=>!x.image&&!x.sprite),...before.filter(x=>failed.some(f=>f.entity_ids.includes(x.id)))].map(x=>({id:x.id,en:x.en,type:x.type,stage:x.stage||'archive',result:added.includes(x.id)?'filled':remaining[x.id]?.status||'unresolved',...(added.includes(x.id)?{image_url:d.media[x.id].url,source_url:d.media[x.id].source_url,reused_from:d.media[x.id].reused_from}:{reason:remaining[x.id]?.reason})}));
  const report={checked_at:plan.checked_at,scope:plan.scope,baseline:plan.baseline,summary:{search_items:before.length,initial_missing:plan.initial_missing,existing_broken_images:failed.length,added_media:added.length,remaining:records.filter(x=>x.result!=='filled').length,http_urls:checks.length,http_ok:checks.filter(x=>x.ok).length},limitations:['0.5 identity does not prove the current CDN bitmap was unchanged since 0.5; no historical binary claim','PoB2 is used only for names, GGG export for official class art/granted skill identity','Current image availability checked by HEAD; browser visual sampling is a separate verification','No PoE1-only substitutions, no guessed art for unused/structural nodes','Shroud history referring to Ghost Shroud is not evidence of the renamed skill; excluded as version proof','Kaoms Roots and Siegebreaker existing URLs return 404; current pages identify 1.0 release, so no 0.5 substitute was assigned'],http_checks:checks,records};
  fs.writeFileSync(path.join(root,'image-audit.json'),JSON.stringify(report,null,2)+'\n');
  console.log(JSON.stringify(report.summary));
 }
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={get,parseList,pageKey,text,attr};

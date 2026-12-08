// Presentation projection: immutable migration receipts remain historical evidence.
// Current effects and patch history are separate, reviewed fields in effect_review.
function provisional(text){return typeof text==='string'?text.replaceAll('1.0 공식 기준 · 사용자 지정','1.0 잠정 기준 · 공식 패치 대기').replaceAll('1.0 공식 기준','1.0 잠정 기준'):text;}
function project(input){
 const d=structuredClone(input);
 if(d.ascendancy_panels)Object.defineProperty(d,'_ascendancy_baseline',{value:require('./ascendancy-panels.cjs').baseline(input)});
 function walk(x){if(!x||typeof x!=='object')return;for(const k of Object.keys(x)){if(typeof x[k]==='string')x[k]=provisional(x[k]);else walk(x[k]);}}walk(d);
 require('./official-search.cjs').apply(d);
 const entries=d.effect_review?.entries||{};
 for(const collection of ['catalog','db_catalog','gem_index','uniques','glossary','ascendancies','tree_nodes','official_search'])for(const x of collection==='tree_nodes'?d.passive_tree.nodes:collection==='official_search'?(d.official_search?.entities||[]):d[collection]){
  const r=entries[x.id];if(!r)continue;x.current_effect=r;
  if(r.authority){x.patch_1_0.label=r.coverage==='official-scope'?r.coverage_label:r.authority==='official'?'1.0 공식 패치 확인 · 부분 효과':r.authority==='partial'?'1.0 공식 일부 대조':'1.0 번역 자료 · 공식 대응 미확인';x.patch_1_0.source=r.source;x.status=x.patch_1_0.label;}
  if(r.current_name&&r.current_name!==x.en){x.aliases=[...new Set([...(x.aliases||[]),x.en,x.patch_1_0.legacy_name])];x.en=r.current_name;x.ko=r.current_name+' · 한국어 명칭 미확인';}
  if(collection==='uniques'&&x.en==='Killjoy'){x.requirements='요구 레벨: 45';x.base='Buckled Wraps';}
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  x.current_effect_html=effect(r,{esc});x.patch_history_html=history(r,{esc});
  if(!x.patch_1_0?.current_changes.length)continue;
  if(collection==='tree_nodes'){x.stats=r.effects;x.stats_ko=r.effects;}
  else if(collection==='uniques'){x.effects_en=r.effects_en?.length?r.effects_en:r.effects;x.effects_ko=r.effects;x.description='1.0 효과 · '+r.coverage_label;}
  else if(collection==='gem_index'){x.description=r.effects.join('\n');x.effects_en=r.effects;}
  else if(collection==='glossary'){x.definition=r.effects.join('\n');x.note=r.coverage_label;}
  else if(collection==='ascendancies')x.summary=r.effects.join('\n');
  else {x.description=r.effects.join('\n');if(x.fields)x.fields=r.effects;}
 }
 if(d.ascendancy_release)for(const r of require('./ascendancy-release.cjs').build(d)){const a=d.ascendancies.find(a=>a.id===r.id);if(r.changes.length){a.status=`공식 1.0 변경 ${r.changes.length}항목 확인 · 전체 효과표 별도`;a.sources=[...new Set([...a.sources,d.ascendancy_release.source])];a.checked_at=d.ascendancy_release.checked_at;}}
 if(d.ascendancy_panels){const panelNodes=new Map(require('./ascendancy-panels.cjs').build(d).flatMap(p=>[...p.nodes,...p.removed]).filter(n=>n.hash).map(n=>[n.id,n]));for(const x of d.passive_tree.nodes.filter(n=>n.ascendancy)){const n=panelNodes.get(x.id);if(!n)continue;x.stats=n.stats;x.stats_ko=n.stats_ko;x.en=n.en;x.ko=n.ko;x.ascendancy_current={basis:n.basis,removed:!!n.removed,sources:n.sources,checked_at:n.checked_at};
  if(x.current_effect){const previous=x.current_effect;x.current_effect={...previous,effects:n.removed?['공식 1.0에서 삭제된 전직 노드']:[...n.stats_ko],coverage_label:n.removed?'1.0 삭제':n.basis==='carried'?'0.5 기본 효과 유지':'0.5 기본 + 공식1.0 변경 적용',note:'전직 기본 노드 효과를 유지하고 공식에 명시된 변경만 적용했습니다.',changes:n.blocks.map(b=>({kind:n.patch_kind||'rework',text:b.en,ko:b.ko,block_id:b.id,source:'S819'})),quality:previous.quality};const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));x.current_effect_html=effect(x.current_effect,{esc});x.patch_history_html=history(x.current_effect,{esc});}
 }}
 Object.defineProperty(d,'_effect_projected',{value:true});return d;
}
function history(r,{esc}){
 if(!r?.changes?.length&&!r?.quality?.length)return '';
 const labels={buff:'▲ 버프',nerf:'▼ 너프',mixed:'↕ 복합 변경',rework:'◆ 개편·조건 변경',unknown:'? 판단 보류'};
 const marked=t=>esc(t).replace(/\d+(?:[.,–—-]\d+)*%?/g,'<strong>$&</strong>');
 const item=c=>`<li class="patch-change patch-${c.kind}"><span class="patch-kind">${labels[c.kind]}</span>${c.highlights?.length?`<p>${c.highlights.map(t=>`<strong>${esc(t)}</strong>`).join('<br>')}</p>`:''}${c.ko?`<p lang="ko">${marked(c.ko)}</p>`:''}<p lang="en">${marked(c.text)}</p>${c.block_id?`<a href="./index.html#note-${esc(r.note_id)}-${esc(c.block_id)}">번역 전문의 이 문단 →</a>`:''}</li>`;
 return `<details class="patch-history"><summary>패치 언급·주요 변화 (${r.changes.length})</summary><p class="patch-provenance">공식 영문 패치 확보 · 항목별 확인 범위를 구분합니다. 버프·너프는 명시된 속성 기준이며 빌드 전체 성능 평가가 아닙니다.</p><ul class="patch-change-list">${r.changes.map(item).join('')}</ul>${r.quality?.length?`<h4>젬링 추가 퀄리티 · 기본 효과와 별도</h4><ul>${r.quality.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}<a href="${esc(r.source_url||'https://poe2db.tw/us/Version_1.0.0')}" target="_blank" rel="noopener noreferrer">${r.source==='S819'?'GGG 공식 영문':'PoE2DB 번역 기록'} 원문 ↗</a></details>`;
}
function effect(r,{esc}){return `<div class="current-effect"><b>1.0 기준 효과</b><small class="effect-coverage">${esc(r.coverage_label)}</small><ul>${r.effects.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${r.note?`<p class="muted">${esc(r.note)}</p>`:''}</div>`;}
module.exports={project,history,effect,provisional};

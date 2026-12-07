// Presentation projection: immutable migration receipts remain historical evidence.
// Current effects and patch history are separate, reviewed fields in effect_review.
function provisional(text){return typeof text==='string'?text.replaceAll('1.0 공식 기준 · 사용자 지정','1.0 잠정 기준 · 공식 패치 대기').replaceAll('1.0 공식 기준','1.0 잠정 기준'):text;}
function project(input){
 const d=structuredClone(input);
 function walk(x){if(!x||typeof x!=='object')return;for(const k of Object.keys(x)){if(typeof x[k]==='string')x[k]=provisional(x[k]);else walk(x[k]);}}walk(d);
 const entries=d.effect_review?.entries||{};
 for(const collection of ['catalog','db_catalog','gem_index','uniques','glossary','ascendancies','tree_nodes'])for(const x of collection==='tree_nodes'?d.passive_tree.nodes:d[collection]){
  const r=entries[x.id];if(!r)continue;x.current_effect=r;
  if(collection==='uniques'&&x.en==='Killjoy'){x.requirements='요구 레벨: 45';x.base='Buckled Wraps';}
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  x.current_effect_html=effect(r,{esc});x.patch_history_html=history(r,{esc});
  if(!x.patch_1_0?.current_changes.length)continue;
  if(collection==='tree_nodes'){x.stats=r.effects;x.stats_ko=r.effects;}
  else if(collection==='uniques'){x.effects_en=r.effects;x.effects_ko=r.effects;x.description='1.0 효과 · '+r.coverage_label;}
  else if(collection==='gem_index'){x.description=r.effects.join('\n');x.effects_en=r.effects;}
  else if(collection==='glossary'){x.definition=r.effects.join('\n');x.note=r.coverage_label;}
  else if(collection==='ascendancies')x.summary=r.effects.join('\n');
  else {x.description=r.effects.join('\n');if(x.fields)x.fields=r.effects;}
 }
 Object.defineProperty(d,'_effect_projected',{value:true});return d;
}
function history(r,{esc}){
 if(!r?.changes?.length&&!r?.quality?.length)return '';
 const labels={buff:'▲ 버프',nerf:'▼ 너프',mixed:'↕ 복합 변경',rework:'◆ 개편·조건 변경',unknown:'? 판단 보류'};
 const marked=t=>esc(t).replace(/\d+(?:[.,–—-]\d+)*%?/g,'<strong>$&</strong>');
 const item=c=>`<li class="patch-change patch-${c.kind}"><span class="patch-kind">${labels[c.kind]}</span>${c.highlights?.length?`<p>${c.highlights.map(t=>`<strong>${esc(t)}</strong>`).join('<br>')}</p>`:''}<p lang="en">${marked(c.text)}</p></li>`;
 return `<details class="patch-history"><summary>패치 언급·주요 변화 (${r.changes.length})</summary><p class="patch-provenance">1.0 잠정 자료 · 공식 패치노트 대기. 버프·너프는 명시된 속성 기준이며 빌드 전체 성능 평가가 아닙니다.</p><ul class="patch-change-list">${r.changes.map(item).join('')}</ul>${r.quality?.length?`<h4>젬링 추가 퀄리티 · 기본 효과와 별도</h4><ul>${r.quality.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}<a href="https://poe2db.tw/us/Version_1.0.0#${esc(r.section)}" target="_blank" rel="noopener noreferrer">PoE2DB 패치 언급 원문 ↗</a></details>`;
}
function effect(r,{esc}){return `<div class="current-effect"><b>1.0 기준 효과</b><small class="effect-coverage">${esc(r.coverage_label)}</small><ul>${r.effects.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${r.note?`<p class="muted">${esc(r.note)}</p>`:''}</div>`;}
module.exports={project,history,effect,provisional};

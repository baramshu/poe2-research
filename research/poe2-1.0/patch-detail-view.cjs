function clauses(rows,url,{esc}){
 function ranges(nums){const n=[...new Set(nums)].sort((a,b)=>a-b),out=[];for(let i=0;i<n.length;i++){const start=n[i];while(i+1<n.length&&n[i+1]===n[i]+1)i++;out.push(start===n[i]?String(start):start+'–'+n[i]);}return out.join(', ');}
 return (rows||[]).map(r=>`<a href="${esc(url+'#'+r.section)}" target="_blank" rel="noopener noreferrer">${esc(r.section)} · 항목 ${esc(ranges(r.ordinals))} ↗</a>`).join(' · ');
}
function topic(t,p,helpers){
 const {esc,refs}=helpers;
 const detail=(t.details||[]).map(x=>`<h4>${esc(x.label)}</h4><p>${esc(x.text)}</p><p class="muted">조건·한계 · ${esc(x.limit)}</p><p>${clauses(x.clause_refs,p.url,helpers)} ${refs(x.sources||[])}</p>`).join('');
 return `${detail?`<details class="analysis-detail"><summary>세부 조건·출처 충돌 펼치기</summary>${detail}</details>`:''}${t.clause_refs?.length?`<details class="analysis-detail"><summary>대조한 조항 위치</summary><p>최상위 목록 항목 순서 기준입니다. 하위 목록은 부모 항목에 포함됩니다. 원문이 수정되면 위치가 달라질 수 있습니다.</p><p>${clauses(t.clause_refs,p.url,helpers)}</p></details>`:''}`;
}
function overview(p,helpers){
 const {esc,refs}=helpers,r=p.detail_review;if(!r)return '';
 const adoption=p.adoption?`<p class="notice"><b>${esc(p.adoption.label)}</b> · 기존 ${p.adoption.entry_count}개 항목의 변경 조항 적용<br>${esc(p.adoption.basis)}<br>${esc(p.adoption.scope)}</p>`:'';
 return `${adoption}<details class="search-guide" id="patch-detail-review"><summary>세부 조사 · ${r.sections.length}개 절 / 개별 DB ${r.pages.length}개 · 충돌·누락</summary><p>${esc(r.scope)}</p><p>${esc(r.counting)}</p><p>${esc(r.delta)}</p><p>이하 절별 집계는 이전 번역의 조사 기록이며 전수 실측·전체 효과 이관의 분모가 아닙니다. 공식 전문은 위 전문 열람 기능에서 확인합니다.</p><h3>기존 차이와 공식 대조 결과</h3>${r.issues.map(x=>`<div id="patch-issue-${esc(x.id)}"><h4>${esc(x.title)}</h4>${x.official_update?`<p>${esc(x.official_update)}</p><p>${refs(['S819'])}</p><details><summary>이전 번역의 차이 기록</summary><p>${esc(x.text)}</p></details>`:`<p>${esc(x.text)}</p>`}<p>${x.topics.map(id=>`<a href="#${esc(id)}">${esc(id)} →</a>`).join(' · ')} ${refs(x.sources)}</p></div>`).join('')}<details><summary>개별 DB 대조 기록 · ${r.pages.length}개</summary>${r.pages.map(x=>`<p><b>${esc(x.name.replaceAll('_',' '))} · ${esc(x.status)}</b><br>${esc(x.note)} ${refs([x.source_id])}</p>`).join('')}</details><details><summary>절별 조사 범위 · ${r.sections.length}개</summary><p>목록 점검과 개별 효과 심화 대조를 구분합니다. 치장 절은 게임 성능 변경으로 합산하지 않습니다.</p><ul>${r.sections.map(x=>`<li><a href="${esc(p.url+'#'+x.id)}" target="_blank" rel="noopener noreferrer">${esc(x.id+' '+x.title)} ↗</a> · ${x.blocks}개 블록 · ${esc(x.status)}<br>${x.topic_ids.map(id=>`<a href="#${esc(id)}">${esc(id)}</a>`).join(' · ')}</li>`).join('')}</ul></details></details>`;
}
module.exports={overview,topic};

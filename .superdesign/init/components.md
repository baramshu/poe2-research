# Shared UI primitives

Static CommonJS HTML generators plus vanilla JavaScript. No React, Tailwind, or component dependency.

### research/poe2-1.0/search-result.js
```javascript
/* Native disclosure opens in the result card, without changing tab or hash. */
function resultImage(n){
 if(n.sprite)return `<span class="passive-sprite" role="img" aria-label="패시브 아이콘" style="background-image:url('${esc(config.treeReview.sprite_url)}');background-position:-${n.sprite.x}px -${n.sprite.y}px;width:${n.sprite.w}px;height:${n.sprite.h}px"></span>`;
 if(n.image){const img=`<img class="search-icon" src="${esc(n.image)}" alt="${esc(n.title)} · ${esc(n.imageLabel||'대표 이미지')}" loading="lazy" width="54" height="64">`;return n.imageLabel?`<span class="search-icon-family">${img}<small>0.5 계열 공통</small></span>`:img;}
 return `<span class="search-image-placeholder" aria-label="${esc(n.imageStatus||'이미지 미확인')}">${esc(n.imageStatus||'이미지 미확인')}</span>`;
}
function renderResult({item:n,direct,matched}){
 const detail=n.treeNode?`<p>${esc([n.treeNode.kind,n.treeNode.class,n.treeNode.ascendancy].filter(Boolean).join(' · '))}</p><p>노드 #${esc(n.treeNode.hash)} · ${esc(n.treeNode.id)}</p>${n.treeNode.stats.map(s=>`<p>${esc(s)}</p>`).join('')}<p>연결 노드: ${n.treeNode.connections.map(id=>`<button type="button" data-tree-node="${esc(id)}">#${esc(id)}</button>`).join(' ')||'없음'}</p><small>공식 0.5.5 기준 · 좌표 (${n.treeNode.x}, ${n.treeNode.y})</small>`:n.detailFields?.length?n.detailFields.map(f=>`<div class="result-detail-field"><b>${esc(f.label)}</b><p>${esc(f.text)}</p></div>`).join(''):`<p>${esc(n.summary)}</p><p>전체 효과·적용 조건은 아래 PoE2DB 원문에서 확인하세요.</p>`;
 return `<article class="discovery-result" data-result-id="${esc(n.id)}"><div class="result-title">${resultImage(n)}<div><span class="result-type">${esc(n.type)}</span><h3>${n.external?`<a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">${esc(n.title)} ↗</a>`:esc(n.title)}</h3>${n.en?`<small lang="en">${esc(n.en)}</small>`:''}</div></div>${n.tags?.length?`<div class="result-gem-tags" aria-label="젬 태그">${sortedTags(n.tags).map(id=>`<button type="button" data-result-tag="${esc(id)}" aria-pressed="${selected.includes(id)}" title="${esc(id)}">${esc(tagName(id))}</button>`).join('')}</div>`:''}<p class="result-excerpt">${esc(n.summary)}</p><details class="result-detail"><summary>${n.treeNode?'전체 효과·노드 정보 펼치기':n.detailFields?.length?'전체 효과·조건 펼치기':'수집된 정보 펼치기'}</summary><div class="result-detail-body">${detail}${n.previewImage?`<figure><img src="${esc(n.previewImage.url)}" alt="${esc(n.title)} 사전 공개 툴팁" loading="lazy"><figcaption>${esc(n.previewImage.label)}</figcaption></figure>`:''}<div class="result-links">${n.sources.map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} 원문 ↗</a>`).join('')}</div></div></details><div class="result-tags"><span class="result-status">${esc(n.status)}</span>${q.value.trim()?`<span class="match-label">${mode==='tags'?'태그 일치':direct?'직접 일치':'연관어 일치'}</span>`:''}</div>${q.value.trim()&&matched.length?`<p class="matched-terms">일치: ${esc(matched.slice(0,3).map(t=>mode==='tags'?tagName(t):t).join(' · '))}</p>`:''}<div class="result-links">${n.external?`<a href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">PoE2DB 원문 ↗</a>`:''}${n.sources.slice(0,2).map(s=>`<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} ↗</a>`).join('')}</div>${n.tagChecked?`<small class="tag-check-date">태그 확인 ${esc(displayDate(n.tagChecked))}</small>`:''}</article>`;
}

```

### research/poe2-1.0/gem-keywords.cjs
```javascript
function controls(d,{esc}){
 const tags=[...(d.gem_tags||[])].sort((a,b)=>a.ko.localeCompare(b.ko,'ko'));
 return `<div class="gem-keyword-tools"><div class="search-modes" role="group" aria-label="검색 범위"><button type="button" data-search-mode="all" aria-pressed="true">통합 검색</button><button type="button" data-search-mode="tags" aria-pressed="false">젬 태그 검색</button><button type="button" data-search-mode="text" aria-pressed="false">젬 설명 검색</button></div><label class="discovery-scope">자료 범위 <select id="discovery-stage"><option value="">전체 자료</option><option value="preview">사전 공개</option><option value="db">일반 DB</option><option value="tree">공식 0.5.5 트리</option></select></label><details id="gem-tag-browser"><summary>젬 키워드 고르기 <span id="selected-tag-count"></span></summary><div class="tag-toolbar"><label>태그 찾기<input id="gem-tag-q" type="search" placeholder="공격, 투사체, AoE…"></label><label>여러 태그<select id="gem-tag-match"><option value="all">모두 포함 (AND)</option><option value="any">하나 이상 (OR)</option></select></label><button type="button" id="gem-tag-clear">태그 해제</button></div><div class="gem-tag-options">${tags.map(t=>`<button type="button" data-gem-tag="${esc(t.id)}" aria-pressed="false" title="${esc(t.en)}">${esc(t.ko)} <small lang="en">${esc(t.en)}</small></button>`).join('')}</div><p id="gem-tag-no-options" hidden>일치하는 태그가 없습니다.</p></details><div id="selected-gem-tags" class="selected-gem-tags" aria-label="선택한 태그"></div><p id="gem-search-hint" class="use-hint">태그를 누르면 같은 태그의 스킬·보조 젬을 찾습니다. 중독·격노·소모 같은 설명 속 용어는 ‘젬 설명 검색’을 사용하세요.</p><details class="search-guide"><summary>젬 태그와 설명 키워드의 차이</summary><p>젬 태그는 상단에 표시되는 공격·주문·투사체 등의 분류입니다. 설명 키워드는 효과·조건에 등장하는 용어입니다. 같은 태그라도 보조 적용 여부는 보조 젬의 대상·제외 조건을 확인해야 합니다.</p><p>일반 DB 목록에서 이름·태그 조합 ${d.gem_index?.length||0}개를 수집했습니다. 같은 이름의 부여 스킬·다른 태그 변형을 구분하며, 1.0 시연 효과와 합치지 않습니다. 사전 공개 스킬은 확인된 태그만 포함하며 미확인 태그는 추정하지 않습니다. 설명 검색은 확보된 설명에 한정합니다.</p><p><a href="https://poe2db.tw/kr/Keywords" target="_blank" rel="noopener noreferrer">PoE2DB 키워드 사전 ↗</a> · <a href="https://poe2db.tw/kr/Skill_Gems" target="_blank" rel="noopener noreferrer">스킬 태그 ↗</a> · <a href="https://poe2db.tw/kr/Support_Gems" target="_blank" rel="noopener noreferrer">보조 태그 ↗</a><br>태그 확인: ${esc(new Date(d.gem_keyword_review.checked_at).toLocaleString('sv-SE',{timeZone:'Asia/Seoul'}))} KST · DB 게시·수정일 미표시</p></details></div>`;
}
module.exports={controls};

```

### research/poe2-1.0/reading-guide.cjs
```javascript
const hints={
 unique:'이름 검색 → 신규·변경 필터 → 효과·수치 펼치기',
 catalog:'스킬 검색 → 종류·획득 방식 선택 → 시연 값 확인',
 db:'이름 검색 → 본문 확보 상태 선택',
 claim:'주제·제작자 선택 → 정보와 근거 확인',
 creator:'제작자 검색 → 자료·출처 확인',
 audit:'검수 대상 검색 → 채택·보류 판단 확인',
 term:'한글·영문 검색 → 표기 수준 확인',
 source:'제목·S번호 검색 → 원문 또는 검수 메모 확인',
 asc:'직업 선택 → 패시브 보기 · 이름 클릭은 PoE2DB'
};
const plain=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const fold=(label,body)=>`<details class="reading-detail"><summary>${label}</summary>${body}</details>`;
function trimIntro(s,prefix){
 const end=s.indexOf('</h2>')+5,start=s.indexOf('<div class="controls"');
 if(end<5||start<end)return s;
 const intro=s.slice(end,start);
 s=s.slice(0,end)+`<p class="use-hint">${hints[prefix]||''}</p>`+s.slice(start);
 return intro.trim()?s.replace(/<\/section>$/,fold('자료 범위·주의사항',intro)+'</section>'):s;
}
function simplifyControls(s,prefix){
 const primary={unique:['unique-change'],catalog:['catalog-kind'],claim:['claim-topic','claim-creator'],db:['db-kind'],asc:['asc-class']};
 if(!primary[prefix])return s;
 return s.replace(/(<div class="controls"[^>]*>)([\s\S]*?)(<\/div>)/,(_,open,body,end)=>{
  const labels=[...body.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/g)].map(m=>m[0]);
  const more=labels.filter(label=>!label.includes('id="'+prefix+'-q"')&&!primary[prefix].some(id=>label.includes('id="'+id+'"')));
  if(!more.length)return open+body+end;
  for(const label of more)body=body.replace(label,'');
  const extra=`<details id="${prefix}-more" class="filter-more"><summary id="${prefix}-more-label">추가 필터</summary><div class="filter-fields">${more.join('')}</div></details>`;
  body=body.replace(/<button\b/,extra+'<button');return open+body+end;
 });
}
function compactNotes(s,prefix){
 const range=new RegExp('(<tbody id="'+prefix+'-rows">)([\\s\\S]*?)(<\\/tbody>)');
 return s.replace(range,(_,open,rows,end)=>open+rows.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/g,(_,attr,cells)=>{
  let col=0;return '<tr'+attr+'>'+cells.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g,(_,a,body)=>{
   const i=col++;
   if(['unique','catalog'].includes(prefix)&&i===2){
    body=body.replace(/<p>([\s\S]*?)<\/p>/g,(p)=>fold('조건·한계',p));
   }
   if(prefix==='db'&&i===2)body=body.replace(/<p class="muted">[\s\S]*?<\/p>/g,p=>fold('확보 범위',p));
   if((['unique','catalog'].includes(prefix)&&i===3)||(prefix==='claim'&&i===2))body=body.replace(/<p class="muted">[\s\S]*?<\/p>/g,p=>fold('날짜 기준',p));
   if(prefix==='term'&&i===2){const last=body.indexOf('<p>');if(last>0&&plain(body.slice(0,last)).length>85)body=fold('구분·혼용 주의',body.slice(0,last))+body.slice(last);}
   return '<td'+a+'>'+body+'</td>';
  })+'</tr>';
 })+end);
}
function compactCards(s,prefix){
 if(prefix==='source')return s.replace(/(<article\b[^>]*>)([\s\S]*?)(<\/article>)/g,(_,open,body,end)=>{
  const url=body.match(/<p class="url">[\s\S]*?<\/p>/)?.[0]||'';
  body=body.replace(url,'');
  const note=body.match(/<\/div>(<p>[\s\S]*?<\/p>)$/)?.[1]||'';
  if(note)body=body.slice(0,-note.length);
  body=body.replace(/<span>원출처 계열 ([\s\S]*?)<\/span>/,'');
  return open+body+fold('링크·검수 메모',url+note)+end;
 });
 if(prefix==='creator')return s.replace(/(<article\b[^>]*>)([\s\S]*?)(<\/article>)/g,(_,open,body,end)=>{
  body=body.replace(/(<p class="interpret">[\s\S]*?<\/p>)(<p class="muted">[\s\S]*?<\/p>)/,(_,a,b)=>fold('활용·확인 한계',a+b));
  return open+body+end;
 });
 return s;
}
const guide=`<details id="reading-guide" class="reading-guide"><summary>사용 방법 · 표기 안내</summary><div class="guide-grid"><div><h3>찾아보기</h3><ol><li>주제 탭 선택</li><li>검색·필터로 좁히기</li><li>노드에 마우스 · 클릭해 펼치기</li></ol></div><div><h3>기호</h3><dl><dt>↗ / S번호</dt><dd>외부 원문 열기</dd><dt>ⓘ</dt><dd>출처 검수 기록</dd><dt>◆ / ◇</dt><dd>주요 / 소형 패시브</dd></dl></div><div><h3>자료 상태</h3><dl><dt>공식</dt><dd>공식 발표 확인</dd><dt>전사·잠정</dt><dd>공개 자료 기반 · 변경 가능</dd><dt>보류</dt><dd>효과·수치 미확정</dd></dl></div><div><h3>번역·날짜</h3><dl><dt>공식 / DB 한국어 / 임시</dt><dd>한국 공식 / DB 표기 / 작업 번역</dd><dt>기준일 / 확인일</dt><dd>정보의 시점 / 조사한 날짜</dd><dt>스냅샷</dt><dd>열람 당시 내용 · 게시일 아님</dd></dl></div></div><p>필터는 함께 적용됩니다. 초기화로 전체 목록을 복원합니다. 모바일은 노드를 누르세요.</p></details>`;
const css=`.reading-guide{border:1px solid var(--line);border-radius:8px;background:var(--panel);margin:12px 0;padding:10px 14px}.reading-guide>summary{font-size:13px}.guide-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;padding:12px 0}.guide-grid h3{margin:0 0 8px}.guide-grid ol{padding-left:20px;margin:0}.guide-grid dl{margin:0}.guide-grid dt{font-weight:600;color:var(--gold);font-size:12px}.guide-grid dd{margin:0 0 8px;font-size:12px;color:var(--muted)}.reading-guide>p{font-size:12px;color:var(--muted)}.reading-detail{margin:8px 0;font-size:12px}.reading-detail>summary{font-size:12px}.use-hint{font-size:12px;color:var(--muted);margin:6px 0 12px}.quick-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:16px 0}.quick-link{display:block;border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:16px}.quick-link strong{display:block;color:var(--gold);font-size:17px}.quick-link small{display:block;margin-top:4px}.status-strip{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--muted)}.status-strip .badge{margin:0}.passive-panel .reading-detail{margin:4px 0 10px}#quick-summary>.notice{padding:10px 14px;font-size:12px}#classes{padding-top:10px}.roster-fold{margin-top:18px}.roster-fold>summary{font-size:14px}.source-meta{display:flex;gap:6px 14px;flex-wrap:wrap}.row-brief{font-size:13px}@media(max-width:800px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.quick-links{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){.quick-links{grid-template-columns:1fr}}`;
module.exports={guide,css,trimIntro,simplifyControls,compactNotes,compactCards,hints};

```

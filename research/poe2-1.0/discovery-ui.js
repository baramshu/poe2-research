(()=>{'use strict';
const $=id=>document.getElementById(id),config=JSON.parse($('discovery-config').textContent);
const q=$('discovery-q'),expand=$('discovery-expand'),kinds=[...document.querySelectorAll('[data-discovery-kind]')],modes=[...document.querySelectorAll('[data-search-mode]')],tagButtons=[...document.querySelectorAll('[data-gem-tag]')];
let kind='',mode='all',selected=[],page=0,timer;const size=12;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sortedTags=tags=>[...tags].sort((a,b)=>tagName(a).localeCompare(tagName(b),'ko'));
const tagName=id=>config.tags.find(t=>t.id===id)?.ko||id;
const displayDate=v=>Number.isNaN(Date.parse(v))?v:new Date(v).toLocaleString('sv-SE',{timeZone:'Asia/Seoul'})+' KST';
/* RESULT_RENDERER */
function toggleTag(id){selected=selected.includes(id)?selected.filter(t=>t!==id):[...selected,id];kind='';run();}
function run(reset=true){if(reset)page=0;
 const result=window.PoE2Discovery.search(config.items,config.aliases,q.value,kind,expand.checked,{mode,stage:$('discovery-stage').value,tags:selected,match:$('gem-tag-match').value,definitions:config.tags}),pages=Math.max(1,Math.ceil(result.matches.length/size));page=Math.min(Math.max(0,page),pages-1);
 $('discovery-count').textContent=`${result.matches.length}개 결과${kind?' · 전체 '+result.total+'개':''}${result.rawTotal>result.total?' · 동일 효과 트리 노드 묶음':''}`;
 $('discovery-expansion').textContent=mode!=='tags'&&q.value.trim()&&result.expansions.length?'연관어: '+result.expansions.slice(0,6).join(' · '):'';
 expand.disabled=mode==='tags';
 for(const b of modes)b.setAttribute('aria-pressed',String(b.dataset.searchMode===mode));
 for(const button of kinds){const value=button.dataset.discoveryKind;button.setAttribute('aria-pressed',String(value===kind));button.textContent=(value||'전체')+' '+(value?(result.counts[value]||0):result.total);button.disabled=(mode!=='all'||selected.length>0)&&value!==''&&!['스킬','보조 젬'].includes(value);}
 for(const b of tagButtons)b.setAttribute('aria-pressed',String(selected.includes(b.dataset.gemTag)));
 $('selected-tag-count').textContent=selected.length?`· ${selected.length}개 선택`:'';
 $('selected-gem-tags').innerHTML=selected.map(id=>`<button type="button" data-remove-tag="${esc(id)}" aria-label="${esc(tagName(id))} 태그 해제">${esc(tagName(id))} ×</button>`).join('');
 for(const b of $('selected-gem-tags').querySelectorAll('[data-remove-tag]'))b.addEventListener('click',()=>toggleTag(b.dataset.removeTag));
 q.placeholder=mode==='tags'?'태그 이름: 공격 투사체 / Spell Fire…':mode==='text'?'젬 이름·설명: 중독, 격노, 소모…':'중독, 샷건, 스냅샷, 스킬·아이템 이름…';
 $('gem-search-hint').textContent=mode==='tags'?'젬에 표시된 태그만 검색합니다. 여러 단어는 모두 포함하며, 선택 태그에도 AND/OR 조건이 적용됩니다.':mode==='text'?'확보한 젬 이름·설명에서 검색합니다. 설명에 등장한 용어와 실제 젬 태그는 구분합니다.':'태그를 누르면 같은 태그의 스킬·보조 젬을 찾습니다. 효과·조건 용어는 젬 설명 검색을 사용하세요.';
 $('discovery-results').innerHTML=result.matches.slice(page*size,(page+1)*size).map(renderResult).join('');
 $('discovery-empty').hidden=result.matches.length>0;$('discovery-empty').textContent=mode==='tags'?'일치하는 젬 태그가 없습니다. 중독·격노 같은 효과 용어는 젬 설명 검색에서 찾아보세요.':'관련 항목이 없습니다. 검색어나 선택 태그를 줄여보세요.';
 $('discovery-page').textContent=(page+1)+' / '+pages;$('discovery-prev').disabled=page===0;$('discovery-next').disabled=page>=pages-1;
 window.reportPageButtons('discovery',page,pages,p=>{page=p;run(false);},['discovery-top-numbers','discovery-numbers']);
 for(const b of $('discovery-results').querySelectorAll('[data-tree-node]'))b.addEventListener('click',()=>{mode='all';selected=[];kind='';$('discovery-stage').value='tree';q.value=b.dataset.treeNode;run();});
 for(const b of $('discovery-results').querySelectorAll('[data-result-tag]'))b.addEventListener('click',()=>{q.value='';mode='tags';selected=[b.dataset.resultTag];kind='';run();$('gem-tag-browser').open=true;tagButtons.find(t=>t.dataset.gemTag===b.dataset.resultTag)?.focus();});
 for(const img of $('discovery-results').querySelectorAll('img'))img.addEventListener('error',()=>{img.outerHTML=img.closest('.related-resource-thumb')?'<span class="resource-image-error">미리보기 없음</span>':'<span class="search-image-placeholder">이미지 연결 오류</span>';});
}
q.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>run(),90);});
expand.addEventListener('change',()=>run());
for(const b of kinds)b.addEventListener('click',()=>{kind=b.dataset.discoveryKind;run();});
for(const b of modes)b.addEventListener('click',()=>{mode=b.dataset.searchMode;kind='';run();});
for(const b of tagButtons)b.addEventListener('click',()=>toggleTag(b.dataset.gemTag));
$('discovery-stage').addEventListener('change',()=>{kind='';if($('discovery-stage').value==='tree'){mode='all';selected=[];}run();});
$('gem-tag-match').addEventListener('change',()=>run());
$('gem-tag-q').addEventListener('input',()=>{const value=window.PoE2Discovery.normalize($('gem-tag-q').value);let visible=0;for(const b of tagButtons){const t=config.tags.find(t=>t.id===b.dataset.gemTag);b.hidden=![t.ko,t.en,...(t.aliases||[])].some(s=>window.PoE2Discovery.normalize(s).includes(value));if(!b.hidden)visible++;}$('gem-tag-no-options').hidden=visible>0;});
$('gem-tag-clear').addEventListener('click',()=>{selected=[];run();});
for(const b of document.querySelectorAll('[data-discovery-query]'))b.addEventListener('click',()=>{q.value=b.dataset.discoveryQuery;kind='';mode='all';selected=[];run();q.focus();});
$('discovery-clear').addEventListener('click',()=>{clearTimeout(timer);q.value='';kind='';mode='all';selected=[];expand.checked=true;$('discovery-stage').value='';$('gem-tag-match').value='all';$('gem-tag-q').value='';for(const b of tagButtons)b.hidden=false;$('gem-tag-no-options').hidden=true;run();q.focus();});
$('discovery-prev').addEventListener('click',()=>{page--;run(false);$('discovery-results').scrollIntoView({block:'start'});});
$('discovery-next').addEventListener('click',()=>{page++;run(false);$('discovery-results').scrollIntoView({block:'start'});});
document.addEventListener('keydown',e=>{if(e.key==='/'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$('tab-summary').click();q.focus();}});
run();
})();

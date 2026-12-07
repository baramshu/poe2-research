(()=>{'use strict';
 const $=id=>document.getElementById(id),panel=$('mod-search');if(!panel)return;
 const cfg=JSON.parse($('mod-search-config').textContent),q=$('mod-q'),version=$('mod-version'),kind=$('mod-kind'),level=$('mod-level'),stat=$('mod-stat');
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const cache=new Map();let current=null,page=0,request=0,timer;
 async function load(meta){
  if(!cache.has(meta.version))cache.set(meta.version,(async()=>{
   const response=await fetch('./'+meta.name,{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);
   const text=await response.text();
   if(window.crypto?.subtle){const hash=Array.from(new Uint8Array(await window.crypto.subtle.digest('SHA-256',new TextEncoder().encode(text))),x=>x.toString(16).padStart(2,'0')).join('');if(hash!==meta.sha256)throw Error('Dataset hash mismatch');}
   const data=JSON.parse(text);if(data.schema!==1||data.game!=='poe2'||data.version!==meta.version||data.revision!==meta.revision||!Array.isArray(data.mods)||data.mods.length!==meta.count)throw Error('Version mismatch');return data;
  })());
  try{return await cache.get(meta.version);}catch(e){cache.delete(meta.version);throw e;}
 }
 function render(reset=true){
  if(reset)page=0;if(!current||current.version!==version.value)return;
  if(level.value!==''&&(!Number.isInteger(Number(level.value))||Number(level.value)<1||Number(level.value)>100)){$('mod-status').textContent='요구 레벨은 1–100 사이의 정수로 입력하세요.';$('mod-results').innerHTML='';$('mod-numbers').innerHTML='';$('mod-page').textContent='';return;}
  const rows=window.PoE2Mods.search(current,{version:version.value,query:q.value,kind:kind.value,maxLevel:level.value,stat:stat.value}),pages=Math.max(1,Math.ceil(rows.length/12));page=Math.min(page,pages-1);
  $('mod-status').textContent=`${current.version} 기준 · ${rows.length.toLocaleString('ko-KR')}개 결과 / ${current.mods.length.toLocaleString('ko-KR')}개 장비 속성 · ${current.revision}${current.partial?' · 패치 명시 값만 수록 · 전체 티어 아님':''}`;
  const source=current.source_url||'https://github.com/HivemindOverlord/poe2-mcp/blob/'+current.commit+'/data/game/mods/mods.json';
  $('mod-source').href=source;$('mod-source').hidden=false;
  $('mod-results').innerHTML=rows.slice(page*12,page*12+12).map(m=>`<article class="discovery-result mod-result"><div class="card-topline"><span class="result-type">${m.kind==='PATCH'?'패치 명시 값':m.kind==='PREFIX'?'접두':'접미'}</span><span class="tree-merge-badge">${esc(current.version)} 기준</span></div><h3 lang="en">${esc(m.name)}</h3><p class="mod-effects">${m.effects.map(esc).join('<br>')}</p><p class="mod-level">요구 레벨 ${m.level===null?'미기재':m.level}</p><details><summary>속성 ID·스탯 값 보기</summary>${current.partial?`<p>${esc(current.scope)}</p>`:''}<code>${esc(m.id)}</code><p>원본 분류 ID: ${esc(m.family)}</p>${m.stats.map(s=>`<p><button type="button" class="mod-stat-link" data-mod-stat="${esc(s.id)}">${esc(s.id)}</button><br>${s.min===s.max?s.min:s.min+'–'+s.max}</p>`).join('')}<small>확인 ${esc(current.checked_at)}</small><p><a href="${esc(source)}" target="_blank" rel="noopener noreferrer">수치 원문 ↗</a></p></details></article>`).join('')||'<p class="mod-empty">일치하는 속성이 없습니다. 검색어·종류·레벨·스탯 조건을 줄여보세요.</p>';
  $('mod-page').textContent=(page+1)+' / '+pages;window.reportPageButtons('mod',page,pages,p=>{page=p;render(false);},['mod-numbers']);
  for(const b of $('mod-results').querySelectorAll('[data-mod-stat]'))b.addEventListener('click',()=>{stat.value=b.dataset.modStat;q.value='';render();});
 }
 async function choose(){
  const ticket=++request,meta=cfg.datasets.find(x=>x.version===version.value);current=null;page=0;
  $('mod-results').innerHTML='';$('mod-numbers').innerHTML='';$('mod-page').textContent='';$('mod-source').hidden=true;$('mod-retry').hidden=true;
  $('mod-legacy').hidden=!!meta||!cfg.datasets.some(x=>x.version!==version.value);
  if(!meta){stat.innerHTML='<option value="">전체 스탯</option>';$('mod-status').textContent=version.value+' 데이터가 아직 등록되지 않았습니다. 다른 버전의 수치를 자동으로 가져오지 않습니다.';return;}
  $('mod-status').textContent=meta.version+' 속성 데이터를 불러오는 중…';
  try{
   const data=await load(meta);if(ticket!==request)return;current=data;
   const old=stat.value,ids=[...new Set(data.mods.flatMap(m=>m.stats.map(s=>s.id)))].sort();stat.innerHTML='<option value="">전체 스탯</option>'+ids.map(id=>`<option value="${esc(id)}">${esc(id)}</option>`).join('');stat.value=ids.includes(old)?old:'';render();
  }catch(e){if(ticket!==request)return;$('mod-status').textContent='속성 데이터를 불러오지 못했습니다. 연결을 확인하고 다시 시도하세요.';$('mod-retry').hidden=false;}
 }
 version.addEventListener('change',choose);
 q.addEventListener('input',()=>{clearTimeout(timer);timer=setTimeout(()=>render(),100);});
 for(const x of [kind,level,stat])x.addEventListener('input',()=>render());
 $('mod-legacy').addEventListener('click',()=>{version.value=cfg.datasets.find(x=>x.version!==version.value).version;choose();});
 $('mod-retry').addEventListener('click',()=>{cache.delete(version.value);choose();});
 $('mod-reset').addEventListener('click',()=>{clearTimeout(timer);q.value='';kind.value='';level.value='';stat.value='';version.value=cfg.target;choose();});
 // Only fetch when this section becomes visible; future 1.0 datasets stay lazy too.
 if(!cfg.datasets.some(x=>x.version===version.value))choose();
 if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){if(!current)choose();observer.disconnect();}});observer.observe(panel);}else choose();
})();

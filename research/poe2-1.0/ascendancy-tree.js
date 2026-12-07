(()=>{'use strict';
const $=id=>document.getElementById(id),cfg=JSON.parse($('asc-tree-config').textContent),mode=$('asc-tree-mode'),select=$('asc-tree-class'),q=$('asc-tree-q'),svg=$('asc-tree-svg');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let chosen='',nodes=[],owner,box=[0,0,800,600],drag=null;
const isOfficial=()=>mode.value==='official';
const allFor=a=>isOfficial()?cfg.nodes.filter(n=>n.ascendancy===a.en&&(n.stats.length||n.en!=='이름 없는 노드')):a.preview;
function setBox(){svg.setAttribute('viewBox',box.join(' '));}
function image(n){if(n.sprite)return `<span class="passive-sprite" style="background-image:url('${esc(cfg.sprite)}');background-position:-${n.sprite.x}px -${n.sprite.y}px;width:${n.sprite.w}px;height:${n.sprite.h}px" role="img" aria-label="${esc(n.ko||n.en)} 아이콘"></span>`;const m=cfg.media[n.id];return m?`<img class="asc-node-icon" src="${esc(m.url)}" alt="${esc(n.ko||n.en)} 아이콘">`:'<span class="node-mark" aria-hidden="true">◆</span>';}
function matches(n){const text=[n.ko,n.en,n.effect,n.effect_en,...(n.stats||[]),...(n.stats_ko||[]),...(n.keywords||[])].join(' ').toLowerCase();return q.value.trim().toLowerCase().split(/\s+/).every(w=>text.includes(w));}
function inspect(){const n=nodes.find(n=>n.id===chosen);if(!n){$('asc-tree-inspector').innerHTML='<p>검색과 일치하는 노드가 없습니다.</p>';return;}
 const stats=n.stats_ko||[n.effect],english=n.stats||[n.effect_en],status=n.patch_1_0?n.patch_1_0.label:isOfficial()?'GGG 공식 0.5.5':'1.0 사전 공개 · 잠정';
 const bilingual=`<div lang="ko">${stats.filter(Boolean).map(s=>`<p>${esc(s)}</p>`).join('')||'<p>효과가 없는 구조 노드입니다.</p>'}</div>${english.filter(Boolean).length?`<div class="asc-effects-en" lang="en">${english.filter(Boolean).map(s=>`<p>${esc(s.replace(/<[^>]*>/g,'').replace(/[{}]/g,''))}</p>`).join('')}</div>`:''}<small class="muted">${esc(n.effect_translation||(isOfficial()?'한국어: PoE2DB · 영문: GGG 0.5.5':'한국어: 임시 번역 · English summary'))}</small>`;
 $('asc-tree-inspector').innerHTML=`<div class="asc-inspector-title">${image(n)}<div><small>${esc(n.kind)}</small><h3>${esc(n.ko||n.en)}</h3><span lang="en">${esc(n.en)}</span></div></div><span class="badge pending">${status}</span>${n.current_effect_html||`<div class="asc-inspector-effects">${stats.filter(Boolean).map(s=>`<p>${esc(s)}</p>`).join('')||'<p>효과가 없는 구조 노드입니다.</p>'}</div>`}${n.patch_history_html||''}${isOfficial()?`<p class="muted">노드 #${esc(n.hash)} · ${esc(n.node_id)}</p><p class="muted">연결 노드 ${n.connections.length}개</p>`:`<small>확인 ${esc(n.checked_at||'출처 기록 참조')}</small>`}${n.previewImage?`<details><summary>공개 툴팁 이미지 보기</summary><img class="passive-preview-image" src="${esc(n.previewImage.url)}" alt="${esc(n.ko)} 공개 툴팁" loading="lazy"></details>`:''}<p><a href="${esc(owner.url)}" target="_blank" rel="noopener noreferrer">PoE2DB 전직 원문 ↗</a></p>`;
 $('asc-tree-inspector').innerHTML=$('asc-tree-inspector').innerHTML.replace(/(<div class="asc-inspector-effects">)[\s\S]*?(<\/div>)/,()=>`<div class="asc-inspector-effects">${bilingual}</div>`);
 for(const el of [...svg.querySelectorAll('[data-tree-pick]'),...$('asc-tree-preview').querySelectorAll('[data-tree-pick]')]){const active=el.dataset.treePick===chosen;el.setAttribute('aria-pressed',String(active));el.classList.toggle('chosen',active);}
 for(const el of $('asc-tree-node-list').querySelectorAll('button'))el.setAttribute('aria-pressed',String(el.dataset.treePick===chosen));
}
function pick(id){chosen=id;inspect();}
function render(){owner=cfg.classes.find(a=>a.id===select.value);if(!owner)return;nodes=allFor(owner);const hits=nodes.filter(matches);if(!hits.some(n=>n.id===chosen))chosen=hits[0]?.id||'';
 $('asc-tree-count').textContent=`${hits.length} / ${nodes.length}개 노드`;
 $('asc-tree-note').textContent=isOfficial()?'GGG 공식 0.5.5 연결 기준 · 클릭하여 효과 확인':'공개 이미지의 노드를 클릭하세요. 위치 미공개 노드는 아래 버튼으로 선택합니다. 포인트 배분 검증은 지원하지 않습니다.';
 svg.toggleAttribute('hidden',!isOfficial());$('asc-tree-preview').hidden=isOfficial();for(const id of ['asc-tree-minus','asc-tree-plus','asc-tree-fit'])$(id).disabled=!isOfficial();
 $('asc-tree-preview').innerHTML=!isOfficial()&&owner.treeImage?`<div class="asc-preview-stage"><img src="${esc(owner.treeImage)}" alt="${esc(owner.ko)} 사전 공개 트리 원본">${nodes.filter(n=>n.preview_position).map(n=>{const [x,y,w]=n.preview_position;return `<button type="button" class="asc-preview-hotspot ${matches(n)?'':'dimmed'}" style="left:${x}%;top:${y}%;width:${w}%" data-tree-pick="${esc(n.id)}" aria-label="${esc(n.ko||n.en)}" title="${esc(n.ko||n.en)}" aria-pressed="${n.id===chosen}"><span class="sr-only">${esc(n.ko||n.en)}</span></button>`;}).join('')}</div><p class="asc-preview-credit"><a href="${esc(owner.treeImage)}" target="_blank" rel="noopener noreferrer">공개 이미지 원본 ↗</a> · 이미지 위치: vaal.tools</p>`:'';
 for(const b of $('asc-tree-preview').querySelectorAll('[data-tree-pick]'))b.addEventListener('click',()=>pick(b.dataset.treePick));
 for(const img of $('asc-tree-preview').querySelectorAll('img'))img.addEventListener('error',()=>{img.alt='공개 트리 이미지 준비중';for(const b of $('asc-tree-preview').querySelectorAll('[data-tree-pick]'))b.hidden=true;$('asc-tree-note').textContent='공개 이미지 준비중 · 아래 노드 버튼으로 효과를 확인하세요.';});
 $('asc-tree-node-list').innerHTML=hits.map(n=>`<button type="button" data-tree-pick="${esc(n.id)}" aria-pressed="${n.id===chosen}">${esc(n.ko||n.en)}</button>`).join('');
 for(const b of $('asc-tree-node-list').querySelectorAll('button'))b.addEventListener('click',()=>pick(b.dataset.treePick));
 if(isOfficial()&&nodes.length){
  const minX=Math.min(...nodes.map(n=>n.x)),maxX=Math.max(...nodes.map(n=>n.x)),minY=Math.min(...nodes.map(n=>n.y)),maxY=Math.max(...nodes.map(n=>n.y)),scale=Math.min(640/Math.max(1,maxX-minX),440/Math.max(1,maxY-minY));
  const pos=new Map(nodes.map(n=>[String(n.hash),{x:80+(n.x-minX)*scale,y:80+(n.y-minY)*scale}])),edges=new Set();
  let lines='';for(const n of nodes)for(const hash of n.connections){const a=pos.get(String(n.hash)),b=pos.get(String(hash)),key=[String(n.hash),String(hash)].sort().join(':');if(!b||edges.has(key))continue;edges.add(key);lines+=`<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}"/>`;}
  svg.innerHTML=(owner.art?`<image class="asc-tree-art" href="${esc(owner.art)}" x="0" y="0" width="800" height="600" preserveAspectRatio="xMidYMid slice" opacity="0.55"/><rect width="800" height="600" fill="#080d12" opacity="0.28"/>`:'')+`<g class="asc-tree-edges">${lines}</g>`+nodes.map(n=>{const p=pos.get(String(n.hash)),frame=n.sprite,r=n.kind==='주요 패시브'||n.kind==='핵심노드'?29:23;return `<g class="asc-svg-node ${matches(n)?'':'dimmed'}" data-tree-pick="${esc(n.id)}" role="button" tabindex="0" aria-label="${esc(n.ko||n.en)}" aria-pressed="${n.id===chosen}" transform="translate(${p.x},${p.y})"><circle r="${r}"/>${frame?`<svg x="-20" y="-20" width="40" height="40" viewBox="${frame.x} ${frame.y} ${frame.w} ${frame.h}"><image href="${esc(cfg.sprite)}" width="${cfg.size.w}" height="${cfg.size.h}"/></svg>`:`<text text-anchor="middle" y="6">◆</text>`}<text class="asc-node-name" text-anchor="middle" y="${r+19}">${esc(n.ko||n.en)}</text></g>`;}).join('');
  for(const el of svg.querySelectorAll('[data-tree-pick]')){el.addEventListener('click',()=>pick(el.dataset.treePick));el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(el.dataset.treePick);}});}
  for(const img of svg.querySelectorAll('.asc-tree-art'))img.addEventListener('error',()=>{$('asc-tree-note').textContent='전직 배경 이미지 준비중 · GGG 공식 0.5.5 연결 기준';});
 }
 box=[0,0,800,600];setBox();inspect();
}
function classes(){const previous=select.value,list=cfg.classes.filter(a=>allFor(a).length).sort((a,b)=>(a.class_ko+a.ko).localeCompare(b.class_ko+b.ko,'ko'));select.innerHTML=list.map(a=>`<option value="${esc(a.id)}">${esc([a.class_ko,a.ko].filter(Boolean).join(' / '))}</option>`).join('');select.value=list.some(a=>a.id===previous)?previous:(!isOfficial()&&list.some(a=>a.id==='ASC02')?'ASC02':list[0]?.id||'');chosen='';render();}
function zoom(factor){const w=Math.max(220,Math.min(2400,box[2]*factor)),h=w*.75;box=[box[0]+(box[2]-w)/2,box[1]+(box[3]-h)/2,w,h];setBox();}
mode.addEventListener('change',classes);select.addEventListener('change',()=>{chosen='';render();});q.addEventListener('input',render);
$('asc-tree-plus').addEventListener('click',()=>zoom(.8));$('asc-tree-minus').addEventListener('click',()=>zoom(1.25));$('asc-tree-fit').addEventListener('click',()=>{box=[0,0,800,600];setBox();});
svg.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY<0?.9:1.1);},{passive:false});
svg.addEventListener('pointerdown',e=>{if(e.target.closest('[data-tree-pick]'))return;drag={x:e.clientX,y:e.clientY,box:[...box]};svg.setPointerCapture(e.pointerId);});
svg.addEventListener('pointermove',e=>{if(!drag)return;const r=svg.getBoundingClientRect();box=[drag.box[0]-(e.clientX-drag.x)*drag.box[2]/r.width,drag.box[1]-(e.clientY-drag.y)*drag.box[3]/r.height,...drag.box.slice(2)];setBox();});
svg.addEventListener('pointerup',()=>{drag=null;});svg.addEventListener('pointercancel',()=>{drag=null;});classes();
})();

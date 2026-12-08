const fs=require('fs'),path=require('path'),imageState=require('./image-state.cjs');
module.exports={home,notes,enhance};
function home(d,utils){return require('./discovery.cjs').home(d,utils);}
function notes(d,{esc,refs}){
 return `<section id="builder-analysis"><div class="section-heading"><div><div class="eyebrow">MECHANICS / BUILD DECISIONS</div><h2>메커니즘 분석</h2><p class="use-hint">작동 원리와 실제 성능을 구분합니다. 사냥·보스 버튼으로 관점을 바꿔보세요.</p></div><span class="evidence-label">문헌 분석 · 자체 실측 없음</span></div><div class="analysis-toolbar"><label class="grow">메커니즘·스킬 검색<input id="analysis-q" type="search" placeholder="스냅샷 / 투사체 / Lightning / 전령"></label><label>작동 방식<select id="analysis-kind"><option value="">전체</option>${[...new Set(d.builder_notes.map(n=>n.mechanism))].map(k=>`<option>${esc(k)}</option>`).join('')}</select></label><div class="context-switch" role="group" aria-label="분석 관점"><button type="button" data-context="all" aria-pressed="true">함께 보기</button><button type="button" data-context="mapping" aria-pressed="false">사냥</button><button type="button" data-context="boss" aria-pressed="false">보스</button></div><output id="analysis-count" aria-live="polite"></output><button type="button" id="analysis-reset">초기화</button></div><div class="analysis-grid">${d.builder_notes.map(n=>`<article class="analysis-card" id="${n.id}" data-analysis="${esc(JSON.stringify(n).toLowerCase())}" data-kind="${esc(n.mechanism)}"><div class="card-topline"><span class="card-kicker">${esc(n.mechanism)}</span><span class="badge ${/공식/.test(n.status)?'official':'pending'}">${esc(n.status)}</span></div><h3>${esc(n.title)}</h3><p class="english-name" lang="en">${esc(n.en)}</p><p class="analysis-takeaway">${esc(n.summary)}</p><div class="context-line mapping-context"><b>사냥</b><p>${esc(n.mapping)}</p></div><div class="context-line boss-context"><b>보스</b><p>${esc(n.boss)}</p></div><details class="analysis-detail"><summary>조건·검증 포인트</summary><p>${esc(n.limits)}</p><p><b>확인할 것</b> ${esc(n.check)}</p><small>${esc(n.version)}<br>확인 ${esc(n.checked_at)}</small></details><div class="analysis-foot">${refs(n.sources)}</div></article>`).join('')}</div><p id="analysis-empty" hidden>일치하는 분석이 없습니다. 검색어나 작동 방식을 바꿔보세요.</p></section>`;
}
function enhance(html,d,{esc},mode){
 const brands=s=>{const u=s?.url||'';return /poe2db/.test(u)?'poe2db':/youtube|youtu.be/.test(u)?'YouTube':/reddit/.test(u)?'reddit':/mobalytics/.test(u)?(/Fubgun/i.test(s.title)?'Fubgun':/p4wnyhof/i.test(s.title)?'p4wnyhof':'Mobalytics'):/pathofexile|kakaogames/.test(u)?'공식':/maxroll/.test(u)?'Maxroll':/metaroad/.test(u)?'Metaroad':/vaal.tools/.test(u)?'vaal.tools':/poe2source/.test(u)?'PoE2Source':new URL(u||'https://example.org').hostname.replace(/^www\./,'');};
 html=html.replace(/(<a class="ref"[^>]*>)(S\d+) ↗<\/a>/g,(_,open,id)=>open+esc(brands(d.sources.find(s=>s.id===id)))+' ↗</a>');
 const items=new Map([...d.uniques,...d.cultivated,...d.catalog,...d.db_catalog].map(x=>[x.id,x]));
 html=html.replace(/<tr\b([^>]*id="((?:U|CV|G|DB)\d+)"[^>]*)>([\s\S]*?)<\/tr>/g,(whole,attrs,id,body)=>{
  const item=items.get(id);if(!item)return whole;
  const url=imageState.imageUrl(d,id);const visual=url?`<span class="entry-visual"><img src="${esc(url)}" alt="${esc(item.ko)}" loading="lazy" decoding="async" width="64" height="72" referrerpolicy="no-referrer"></span>`:`<span class="image-pending">${esc(imageState.label(imageState.unavailable(d,id)))}</span>`;
  const changed=(d.patch_review?.topics||[]).filter(t=>t.related_ids.includes(id));
  const patchNote=changed.length?'<p class="notice">1.0 번역 패치 대조<br>'+changed.map(t=>'<a href="'+(mode==='report'?'':'index.html')+'#'+esc(t.id)+'">'+esc(t.title)+' →</a>').join(' · ')+'</p>':'';
  body=body.replace(/(<td[^>]*>)/,'$1'+visual+patchNote);return '<tr'+attrs+'>'+body+'</tr>';
 });
 // Cell labels make the same semantic tables readable as stacked entries on phones.
 html=html.replace(/<table\b([^>]*)>([\s\S]*?)<\/table>/g,(_,attrs,body)=>{
  const labels=[...body.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/g)].map(m=>m[1].replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim());
  body=body.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/g,(_,a,row)=>{let i=0;return '<tr'+a+'>'+row.replace(/<td\b([^>]*)>/g,(_,a)=>'<td'+a+' data-label="'+esc(labels[i++]||'정보')+'">')+'</tr>';});return '<table'+attrs+'>'+body+'</table>';
 });
 html=html.replace(/<title>[^<]*<\/title>/,`<title>${mode==='report'?'PoE2 빌드 아카이브':mode==='uniques'?'PoE2 고유 아이템':'PoE2 한영 용어집'}</title>`);
 const releaseTime=new Date(require('./presentation-release.json').updated_at||d.image_review?.checked_at||d.presentation_updated_at).toLocaleString('sv-SE',{timeZone:'Asia/Seoul'});
 html=html.replace(/<header>[\s\S]*?<\/header>/,`<header class="report-header"><a class="brand" href="./"><span class="brand-mark">II</span><span><b>PoE2 <span>빌드 아카이브</span></b><small>PATH OF EXILE · RESEARCH &amp; MECHANICS</small></span></a><div class="header-actions"><span>자료 갱신 <time>${esc(d.checked_at)}</time></span><span>화면 갱신 <time>${releaseTime} KST</time></span></div></header>`);
 html=html.replace('</header>',`</header><h1 class="sr-only">${mode==='report'?'PoE2 빌드 아카이브':mode==='uniques'?'PoE2 고유 아이템':'PoE2 한영 용어집'}</h1>`);
 html=html.replace('<noscript>',require('./collection-review.cjs')(d,esc)+'<noscript>');
 html=html.replace('</head>',`<style>${fs.readFileSync(path.join(__dirname,'builder-theme.css'),'utf8')}</style><style>${fs.readFileSync(path.join(__dirname,'explorer-theme.css'),'utf8')}</style><style>${fs.readFileSync(path.join(__dirname,'ascendancy-release.css'),'utf8')}</style></head>`);
 if(mode==='report')html=html.replace('<section id="db-ledger">',require('./mod-search.cjs').panel(d,{esc})+'<section id="db-ledger">');
 if(mode==='report')html=html.replace('</head>',`<style>${fs.readFileSync(path.join(__dirname,'patch-reading.css'),'utf8')}</style></head>`);
 const analysisScript=mode==='report'?`<script>${fs.readFileSync(path.join(__dirname,'builder-ui.js'),'utf8')}</script>`+require('./discovery.cjs').scripts(d)+require('./ascendancy-tree.cjs').script(d)+require('./mod-search.cjs').script(d)+require('./act-analysis.cjs').script(d)+require('./patch-review.cjs').script()+require('./patch-notes.cjs').script(d):'';
 const imageScript=`<script>(()=>{for(const img of document.querySelectorAll('.entry-visual img')){function failed(){const frame=img.parentElement;frame.className='entry-visual image-failed';frame.textContent='이미지 연결 오류';}img.addEventListener('error',failed);if(img.complete&&img.naturalWidth===0)failed();}})();</script>`;
 html=html.replace('</body>',()=>analysisScript+imageScript+'</body>');
 return html;
}

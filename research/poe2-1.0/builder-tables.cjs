module.exports=(html,prefix,d,{esc,refs,badge})=>{
 if(!['unique','catalog','claim','db'].includes(prefix))return html;
 const objects=prefix==='unique'?[...d.uniques,...d.cultivated]:prefix==='catalog'?d.catalog:prefix==='db'?d.db_catalog:d.claims;
 const map=new Map(objects.map(x=>[x.id,x]));
 const fold=(label,body)=>`<details class="row-details"><summary>${label}</summary>${body}</details>`;
 const meta=x=>`<small>기준 ${esc(x.information_date)}<br>확인 ${esc(x.checked_at)}</small><p>${refs(x.sources)}</p>${x.date_basis?fold('날짜 기준',`<p>${esc(x.date_basis)}</p>`):''}`;
 html=html.replace(new RegExp('(<tbody id="'+prefix+'-rows">)([\\s\\S]*?)(</tbody>)'),(_,open,rows,end)=>{
  return open+rows.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/g,(whole,attrs,old)=>{
   let id=attrs.match(/\bid="([^"]+)"/)?.[1];
   if(!id&&prefix==='claim')id=old.match(/<code>([^<]+)<\/code>/)?.[1];
   const x=map.get(id);if(!x)return whole;
   if(!/\bid=/.test(attrs))attrs+=' id="'+esc(id)+'"';
   if((prefix==='catalog'||prefix==='db')&&x.current_effect)return `<tr${attrs}><td><code>${esc(x.id)}</code><h3>${esc(x.ko)}</h3><p lang="en">${esc(x.en)}</p><small>${esc(x.kind)}</small></td><td>${x.current_effect_html}${x.patch_history_html}${fold('조건·원출처 보기',`<p>${esc(x.limits)}</p><p>${esc(x.acquisition)}</p>`)}</td><td>${meta(x)}</td></tr>`;
   if(prefix==='db')return whole;
   if(prefix==='unique'){
    if(x.current_effect)return `<tr${attrs}><td><code>${esc(x.id)}</code><h3>${esc(x.ko)}</h3><p lang="en">${esc(x.en)}</p><small>${esc(x.base)} · ${esc(x.category)}</small><p>${badge('1.0 잠정 기준')}</p></td><td>${x.current_effect_html}${x.patch_history_html}${fold('요구 사항·확인 범위',`<p>${esc(x.requirements)}</p><p>${esc(x.current_effect.note)}</p>`)}</td><td>${meta(x)}</td></tr>`;
    const effects=x.effects_ko?.length?x.effects_ko:x.effects_en||[];
    const preview=effects.slice(-3);
    return `<tr${attrs}><td><code>${esc(x.id)}</code><h3>${esc(x.ko)}</h3><p lang="en">${esc(x.en)}</p><small>${esc(x.base||'재배 변형')} · ${esc(x.category)}</small><p>${badge(x.change)}</p></td><td><ul class="effect-preview">${preview.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${fold('전체 효과·조건 보기',`<p>${esc(x.description)}</p><ul>${effects.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>${x.english_excerpt?`<p lang="en">${esc(x.english_excerpt)}</p>`:''}<p>${esc(x.limits)}</p><small>${esc(x.requirements||'')}<br>${esc(x.version||'버전 미확인')}<br>${esc(x.individual_access||'기본 항목 참조')} · ${esc(x.status)}<br>한국어 ${esc(x.translation||'변형')}</small>`)}</td><td>${meta(x)}</td></tr>`;
   }
   if(prefix==='catalog')return `<tr${attrs}><td><code>${esc(x.id)}</code><h3>${esc(x.ko)}</h3><p lang="en">${esc(x.en)}</p><small>${esc(x.kind)} · ${esc(x.family)}</small><p>${badge(x.change)}</p></td><td><p>${esc(x.description)}</p><p class="interpret"><b>시연·DB 값</b><br>${esc(Array.isArray(x.preview_values)?x.preview_values.join(' / '):x.preview_values)}</p>${fold('조건·원출처 보기',`<p>${esc(x.limits)}</p><p>${esc(x.status)} · ${esc(x.acquisition)} · 한국어 ${esc(x.translation)}</p>${(x.provenance||[]).map(p=>`<p>${refs([p.source])} · ${esc(p.time)}<br>${esc(p.verification)}</p>`).join('')}`)}</td><td>${meta(x)}</td></tr>`;
   return `<tr${attrs}><td><code>${esc(x.id)}</code><h3>${esc(x.title)}</h3>${badge(x.status)}<br><small>${esc(x.category)}</small></td><td><p>${esc(x.detail)}</p>${fold('해석·확인 범위',`<p>${esc(x.check)}</p><p>${esc(x.impact||'')}</p>${x.timestamp?`<p>${esc(x.timestamp)}</p>`:''}`)}</td><td>${meta(x)}</td></tr>`;
  })+end;
 });
 return prefix==='db'?html:html.replace(/<thead>[\s\S]*?<\/thead>/,`<thead><tr><th style="width:27%">${prefix==='claim'?'변경·공개 내용':'이름 / 분류'}</th><th style="width:49%">${prefix==='claim'?'핵심 내용':'핵심 효과 / 조건'}</th><th style="width:24%">근거 / 확인일</th></tr></thead>`);
};

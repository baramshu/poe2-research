function enrich(index,d){
 const objects=new Map([...d.catalog,...d.db_catalog,...d.gem_index,...d.uniques,...d.cultivated,...d.claims,...d.ascendancies,...d.passive_tree.nodes,...d.ascendancies.flatMap(a=>a.passives||[]),...d.glossary.map(t=>({...t,id:'term-'+t.id})),...(d.official_search?.entities||[]),...(d.official_search?.contexts||[])].map(x=>[x.id,x]));
 const names={description:'작동 방식',preview_values:'시연·DB 수치',effects_ko:'전체 효과',effects_en:'영문 전체 효과',fields:'DB 표시 값',limits:'조건·예외',requirements:'요구 사항',acquisition:'획득·부여 방식',effect:'효과',definition:'뜻',note:'확인 메모',detail:'공개 내용',impact:'영향',check:'확인할 조건',summary:'요약',points:'주요 내용',version:'버전',information_date:'정보 기준일',checked_at:'확인일'};
 for(const n of index){const x=objects.get(n.id);n.detailFields=x?Object.entries(names).filter(([k])=>x[k]!==undefined&&x[k]!==''&&(!Array.isArray(x[k])||x[k].length)).map(([k,label])=>({label,text:Array.isArray(x[k])?x[k].join('\n'):String(x[k])})):[];
  if(x?.patch_1_0){const p=x.patch_1_0;n.status=p.label;n.stage='release';n.patchVersion='1.0';n.text+=' '+[x.aliases,p.legacy_name,p.current_changes,p.gemling_quality_changes].flat(Infinity).filter(Boolean).join(' ').toLocaleLowerCase();
   if(x.current_effect){n.currentEffect=x.current_effect;n.currentEffectHtml=x.current_effect_html;n.patchHistoryHtml=x.patch_history_html;n.summary=x.current_effect.effects.join(' · ');n.text+=' '+x.current_effect.changes.map(c=>c.text).join(' ').toLocaleLowerCase();n.detailFields=n.detailFields.filter(f=>['요구 사항','획득·부여 방식','확인일','정보 기준일'].includes(f.label));}
   else if(p.current_changes.length){n.summary=p.ko_summary||p.current_changes[0].slice(0,220);n.detailFields.unshift({label:'1.0 언급된 효과',text:p.current_changes.join('\n')});}
   if(p.conflict)n.detailFields.push({label:'출처 충돌',text:p.conflict});
   n.patchClauses=p.clauses;n.patchSource=p.source;
   const source=d.sources.find(s=>s.id===p.source);n.sources=[{id:source.id,url:source.url,label:'1.0 기준 문서'},...n.sources.filter(s=>s.id!==p.source)];
   if(x.previous_collection){if(x.limits)n.detailFields.push({label:'조건·예외',text:x.limits});for(const key of ['description','effects_ko','effects_en','fields','preview_values']){const value=x.previous_collection[key];if(value?.length)n.detailFields.push({label:'이전 수집본 · '+(names[key]||key)+' (1.0 전체 대조 전)',text:Array.isArray(value)?value.join('\n'):value});}}
   const seen=new Set();n.detailFields=n.detailFields.filter(f=>{const key=f.text.replace(/\s+/g,' ').trim();if(seen.has(key))return false;seen.add(key);return true;});
   if(x.tag_checked_at)n.tagChecked=x.tag_checked_at;
  }
  if(d.passive_icons?.[n.id])n.sprite=d.passive_icons[n.id].sprite;
  if(x?.id.startsWith('OR-')){const note=d.patch_notes.notes.find(v=>v.id===d.official_search.note_id);n.status='공식 1.0 · 공통 규칙·수정';n.patchHistoryHtml=require('./effect-view.cjs').history({changes:x.blocks.map(id=>{const b=note.blocks.find(b=>b.id===id);return {block_id:id,text:b.en,ko:b.ko,kind:'unknown'};}),quality:[],note_id:note.id,source:'S819',source_url:note.url},{esc:s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))});n.text+=' '+x.blocks.map(id=>note.blocks.find(b=>b.id===id).en).join(' ').toLowerCase();}
  if(d.passive_preview_images?.[n.id])n.previewImage=d.passive_preview_images[n.id];
  if(x?.source_kind==='official-image'){
   n.status='1.0 공식 공개 이미지';n.imageStatus='개별 아이콘 미확인';
   const source=d.sources.find(s=>x.sources.includes(s.id)&&s.url.startsWith('https://web.poecdn.com/public/news/2026-12-08/'));
   if(source)n.previewImage={url:source.url,label:'GGG 공식 공개 효과 이미지 · 표시 레벨 기준'};
   n.detailFields.push({label:'영문 효과',text:x.effect_en});
   if(x.notes?.length)n.detailFields.push({label:'추가 조건',text:x.notes.join('\n')});
   if(x.granted_skills?.length)n.detailFields.push({label:'부여 스킬 · 공개 표시 레벨',text:x.granted_skills.map(s=>[s.ko+' / '+s.en,'표시 스킬 레벨 '+s.display_level,...s.stats].join('\n')).join('\n\n')});
   n.text+=' '+[x.effect_en,x.notes,(x.granted_skills||[]).map(s=>[s.en,s.ko,s.stats])].flat(Infinity).filter(Boolean).join(' ').toLocaleLowerCase();
  }
 }
 return index;
}
module.exports={enrich};

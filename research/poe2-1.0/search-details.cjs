function enrich(index,d){
 const objects=new Map([...d.catalog,...d.db_catalog,...d.gem_index,...d.uniques,...d.cultivated,...d.claims,...d.ascendancies,...d.passive_tree.nodes,...d.ascendancies.flatMap(a=>a.passives||[]),...d.glossary.map(t=>({...t,id:'term-'+t.id}))].map(x=>[x.id,x]));
 const names={description:'작동 방식',preview_values:'시연·DB 수치',effects_ko:'전체 효과',effects_en:'영문 전체 효과',fields:'DB 표시 값',limits:'조건·예외',requirements:'요구 사항',acquisition:'획득·부여 방식',effect:'효과',definition:'뜻',note:'확인 메모',detail:'공개 내용',impact:'영향',check:'확인할 조건',summary:'요약',points:'주요 내용',version:'버전',information_date:'정보 기준일',checked_at:'확인일'};
 for(const n of index){const x=objects.get(n.id);n.detailFields=x?Object.entries(names).filter(([k])=>x[k]!==undefined&&x[k]!==''&&(!Array.isArray(x[k])||x[k].length)).map(([k,label])=>({label,text:Array.isArray(x[k])?x[k].join('\n'):String(x[k])})):[];
  if(x?.patch_1_0){const p=x.patch_1_0;n.status=p.label;n.stage='release';n.patchVersion='1.0';n.text+=' '+[x.aliases,p.legacy_name,p.current_changes,p.gemling_quality_changes].flat(Infinity).filter(Boolean).join(' ').toLocaleLowerCase();
   if(p.current_changes.length){n.summary=p.ko_summary||p.current_changes[0].slice(0,220);n.detailFields.unshift({label:'1.0 현재 적용 변경',text:p.current_changes.join('\n')});}
   if(p.gemling_quality_changes.length)n.detailFields.push({label:'젬링 추가 퀄리티 · 기본 효과와 별도',text:p.gemling_quality_changes.join('\n')});
   n.detailFields.push({label:'적용 범위',text:p.scope+(p.conflict?' '+p.conflict:'')});
   n.patchClauses=p.clauses;n.patchSource=p.source;
   const source=d.sources.find(s=>s.id===p.source);n.sources=[{id:source.id,url:source.url,label:'1.0 기준 문서'},...n.sources.filter(s=>s.id!==p.source)];
   const seen=new Set();n.detailFields=n.detailFields.filter(f=>{const key=f.text.replace(/\s+/g,' ').trim();if(seen.has(key))return false;seen.add(key);return true;});
   if(x.tag_checked_at)n.tagChecked=x.tag_checked_at;
  }
  if(d.passive_icons?.[n.id])n.sprite=d.passive_icons[n.id].sprite;
  if(d.passive_preview_images?.[n.id])n.previewImage=d.passive_preview_images[n.id];
 }
 return index;
}
module.exports={enrich};

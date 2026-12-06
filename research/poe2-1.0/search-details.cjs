function enrich(index,d){
 const objects=new Map([...d.catalog,...d.db_catalog,...d.uniques,...d.cultivated,...d.claims,...d.ascendancies,...d.ascendancies.flatMap(a=>a.passives||[]),...d.glossary.map(t=>({...t,id:'term-'+t.id}))].map(x=>[x.id,x]));
 const names={description:'작동 방식',preview_values:'시연·DB 수치',effects_ko:'전체 효과',effects_en:'영문 전체 효과',fields:'DB 표시 값',limits:'조건·예외',requirements:'요구 사항',acquisition:'획득·부여 방식',effect:'효과',definition:'뜻',note:'확인 메모',detail:'공개 내용',impact:'영향',check:'확인할 조건',summary:'요약',points:'주요 내용',version:'버전',information_date:'정보 기준일',checked_at:'확인일'};
 for(const n of index){const x=objects.get(n.id);n.detailFields=x?Object.entries(names).filter(([k])=>x[k]!==undefined&&x[k]!==''&&(!Array.isArray(x[k])||x[k].length)).map(([k,label])=>({label,text:Array.isArray(x[k])?x[k].join('\n'):String(x[k])})):[];
  if(d.passive_icons?.[n.id])n.sprite=d.passive_icons[n.id].sprite;
  if(d.passive_preview_images?.[n.id])n.previewImage=d.passive_preview_images[n.id];
 }
 return index;
}
module.exports={enrich};

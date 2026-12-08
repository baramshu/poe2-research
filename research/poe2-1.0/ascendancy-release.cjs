// Official release clauses are a separate layer from the retained 0.5.5 graph.
const key=s=>s.toLowerCase().replace(/[^a-z]/g,'');
function build(d){
 const note=d.patch_notes.notes.find(n=>n.id===d.ascendancy_release?.note_id);
 const blocks=note?.blocks.filter(b=>b.section==='Ascendancy Changes')||[];
 const entries=Object.entries(d.effect_review?.entries||{}).filter(([id])=>!id.startsWith('ASC')).map(([,entry])=>entry);
 return d.ascendancies.map(a=>{
  const own=blocks.filter(b=>b.kind==='paragraph'&&key(b.subsection)===key(a.en)&&b.en.trim());
  // The release also contains one class-specific fix outside this chapter.
  if(a.en==='Tactician')own.push(...note.blocks.filter(b=>b.id==='O1691'));
  const groups=[];
  const followers={O0583:['O0584','O0585','O0586','O0587'],O0747:['O0748','O0749','O0750'],O0757:['O0758','O0759','O0760','O0761']};
  for(const b of own){const last=groups.at(-1),sameSkill=last&&b.en.includes(':')&&last[0].en.split(':')[0]===b.en.split(':')[0];if(last&&(b.depth>1||followers[last[0].id]?.includes(b.id)||sameSkill))last.push(b);else groups.push([b]);}
  const changes=groups.map(g=>{
   const first=g[0],review=entries.find(e=>e.official_blocks?.includes(first.id));
   const match=first.en.match(/^Added (?:a )?new (?:multi-choice )?Ascendancy Passive Skill, (.+?)(?:,|\.| which)/i)||first.en.match(/^The (.+?) (?:Ascendancy Passive Skill|Notable Passive Skill|Notable)(?: |,)/i);
   const titles={O0601:'Obsessive Rituals · Sorcery Ward',O0603:'Advanced Thaumaturgy · 추가 퀄리티',O0583:'Answered Call · 선대의 혼백',O0590:'Heat of the Forge',O0591:'Living Weapon',O0596:'Forced Outcome',O0597:'First Sting',O0700:'The Natural Order · 길들인 야수',O0707:'Primal Bounty',O0708:"Primal Bounty · Mhacha’s Gift",O0709:'Catha’s Guidance / The Mórrigan’s Balance',O0711:'Corrupted Lifeforce · Blood Boil',O0732:'Umbral Well · Umbral Souls',O0742:"Kelari’s Malediction",O0753:'Grasp of the Void · Void Illusion',O0756:'Hollow Form Technique',O0757:'Way of the Stone · Fist of Stone',O0765:'...and I Shall Rage',O0767:'...and Scatter Them to the Winds',O1691:'Unleash Hell · 버그 수정'};
   const title=titles[first.id]||match?.[1]||(first.en.includes(':')?first.ko.split(':')[0]:first.en.slice(0,85));
   const current=review||{effects:first.id==='O0603'?['퀄리티 20 기준, 공식 공개된 78개 스킬의 추가 퀄리티 변경을 아래에서 확인하세요. 일반 퀄리티·스킬 기본 효과와 구분합니다.']:g.map(b=>b.ko.replace(/\((?:기존|이전)[^)]*\)/g,'').trim()),coverage_label:'공식 기재 효과 · 전체 효과표 미확인',note:'공식에 명시된 변경 범위입니다. 미언급 효과와 모든 레벨의 수치를 보충하지 않았습니다.'};
   const translated=[...d.passive_tree.nodes,...d.gem_index].find(n=>n.en===title)?.ko;
   return {id:'release-'+first.id,en:title,ko:translated||title,kind:'공식 1.0 변경',effect:first.ko,effect_en:first.en,blocks:g,current_effect:current,source_kind:'official-clause',sources:[note.source],checked_at:d.ascendancy_release.checked_at};
  });
  const base=['Shadow','Duelist'].includes(a.class_en)?note.blocks.filter(b=>b.section==='New Class: The '+a.class_en&&b.kind==='paragraph'&&b.en.trim()):[];
  return {id:a.id,base,changes,block_ids:own.map(b=>b.id),global:blocks.filter(b=>b.kind==='paragraph'&&!b.subsection),summary:a.summary,limits:!own.length&&!a.preview_sheets?'현재 공식 패치에 개별 전직 변경이 기재되지 않았습니다. 기존 전체 효과의 1.0 일치를 뜻하지 않습니다. '+(a.preview_note||a.limits||''):a.preview_note||a.limits};
 });
}
module.exports={build,key};

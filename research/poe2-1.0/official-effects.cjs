const review=require('./fixtures/official-patch-2026-12-08.json');
function apply(result,d,m,{clean,otherTier}){
 const note=d.patch_notes?.notes.find(n=>n.id===review.note_id);if(!note)return result;
 const blocks=new Map(note.blocks.map(b=>[b.id,b])),map=new Map(review.mappings.map(r=>[r.section+':'+r.ordinal,r]));
 for(const e of m.entries){const r=result.entries[e.id],p=e.after.patch_1_0,b=e.before;let all=true,global=false;const ids=[];
  const base=p.clauses.filter(c=>!(c.section==='s10'&&c.ordinal===81));
  for(const c of base){const hit=map.get(c.section+':'+c.ordinal);if(!hit?.block_ids.length){all=false;continue;}global||=hit.scope.startsWith('일반');ids.push(...hit.block_ids);}
  if(e.collection==='ascendancies')ids.push(...note.blocks.filter(x=>x.kind==='paragraph'&&x.section==='Ascendancy Changes'&&require('./ascendancy-release.cjs').key(x.subsection)===require('./ascendancy-release.cjs').key(e.after.en)&&x.en.trim()).map(x=>x.id));
  const quality=note.blocks.filter(x=>x.subsection==='Gemling Legionnaire'&&x.depth===2&&[b.en,e.after.en].some(name=>x.en?.toLowerCase().startsWith(name.toLowerCase()+':')));
  const unique=[...new Set(ids)],official=unique.map(id=>blocks.get(id)).filter(Boolean),own=official.filter(x=>!otherTier(x.en,b.en));
  if(!base.length){all=quality.length>0;r.quality=quality.length?quality.map(x=>x.ko):r.quality;}
  else if(quality.length)r.quality=quality.map(x=>x.ko);
  r.authority=all&&!global?'official':unique.length||quality.length?'partial':'translation';r.official_blocks=[...new Set([...unique,...quality.map(x=>x.id)])];r.source=r.authority==='translation'?'S787':'S819';
  r.source_url=r.source==='S819'?note.url:'https://poe2db.tw/us/Version_1.0.0';r.note_id=note.id;
  const previous=r.changes;r.changes=official.map(x=>({kind:previous[0]?.kind||'unknown',text:x.en,ko:x.ko,block_id:x.id,source:'S819',highlights:[]}));
  if(!all&&base.length)r.changes.push(...previous.map(x=>({...x,kind:'unknown',source:'S787',highlights:['기존 번역 기록 · 공식 대응 미확인']})));
  if(r.authority==='official'&&base.length){
   // Explicitly retained old stats remain separate from unverified complete stat tables.
   if(!require('./effect-rules.cjs')[e.after.en]&&!require('./effect-rules.cjs')[b.en]&&r.coverage!=='removed')r.effects=own.map(x=>clean(x.en.replace(/\s*\(previously[^)]*\)/gi,'').replace(/\s*\(unchanged\)/gi,''))).filter(Boolean);
   if(!r.effects.length)r.effects=['해당 등급의 기본 효과는 공식 패치에 미기재'];
   if(e.collection==='ascendancies')r.effects=own.map(x=>x.ko.replace(/\((?:기존|이전)[^)]*\)/g,'').trim());
   r.coverage_label=r.coverage==='reconstructed'?'기존 효과 + 공식 변경 · 전체 표 미확인':r.coverage==='removed'?'공식 패치: 제거 상태':'공식 패치에 명시된 효과 범위';
   r.note='공식 영문 패치의 변경 조항을 적용했습니다. 미기재 전체 효과표·단계별 값·실제 게임 재현은 별도입니다.';
  }else if(r.authority==='partial'){r.coverage_label='공식 일부 대조 · 미확인 범위 있음';r.note='공식에서 확인한 조항과 기존 번역에만 남은 조항을 구분합니다. 개별 노드 수치가 없는 공통 규칙을 해당 노드의 확정 값으로 승격하지 않습니다.';}
  else {r.coverage_label='번역 자료 · 공식 대응 미확인';r.note='이 항목의 기존 번역 변경을 공식 원문에서 확정하지 못했습니다. 공식 패치 확보 여부와 개별 항목 확인 여부는 다릅니다.';}
  if(r.authority!=='translation'&&own.length){const renamed=own.map(x=>x.en.match(/(?:renamed to|renamed as)\s+([^.,]+?)(?:[.,]| and )/i)?.[1]).find(Boolean);if(renamed)r.current_name=renamed.trim();}
  if(b.en==='Sundered Armour'&&own.length)r.effects=['받는 물리 피해 25% 추가 증가'];
  if(b.en==='Fully Broken Armour'&&own.length)r.effects=['받는 물리 피해 25% 증가'];
  if(b.en==='Corrupted Blood'&&own.length)r.effects=['최대 생명력의 절반까지 타락한 피 축적','피해로 생명력을 잃을 때 같은 양의 타락한 피를 제거하여 해당 생명력 손실을 두 배로 만듦','제거할 수 있는 타락한 피를 초과하는 생명력 손실은 두 배가 되지 않음','초과 생명력 회복으로 타락한 피를 안전하게 제거','타락한 피를 유발하는 명중은 타락한 피를 동시에 제거하지 못함'];
  if(b.en==='Snipe'&&own.length)r.changes[0].highlights=['얼음 폭발 764-3067% → 484-2337%','고유 적 폭발 33-50% 증폭 삭제 · 희귀/고유의 동결 반복 소모'];
  if(b.en==='Forced Outcome'&&own.length)r.changes[0].highlights=['치명타 실패당 치명타 피해 보너스 감폭: 30% → 50%'];
  if(b.en==='Stormblast Bolts'&&own.length)r.changes[0].highlights=['공격 피해 222-470% → 267-632% · 젬 단계 9 → 11'];
  if(r.authority==='official'){
   const renames={Firewalker:'Flamewalker','Bone Spear Thicket':'Bonespear Field','Venomous Serpent':'Serpent Bearer','Corrupting Poison':'Necrotic Poison','Plummeting Anchor':'Anchor Drop'};
   r.effects=r.effects.map(s=>{for(const[from,to]of Object.entries(renames))s=s.replaceAll(from,to);return s;});
   if(b.en==='Gloomform')r.effects=r.effects.filter(s=>!/연막/.test(s));
   if(b.en==='Nightscale'){r.effects=r.effects.filter(s=>!/150%|Cannot Regenerate|재생.*불가|재생할 수 없/.test(s));r.effects.push('최근 치명타 명중 시 마나 재생 속도 100% 증가',"Siren's Scales 스킬 부여: 활성화 중 마나를 소모하며 받는 물리·냉기 피해 감소");r.changes.forEach(c=>c.kind='mixed');}
  }
 }
 result.date=review.date;result.status='1.0 공식 영문 패치 대조 · 항목별 범위 구분';result.basis=note.url;result.official_source='S819';result.content_sha256=note.content_sha256;
 return result;
}
module.exports={apply};

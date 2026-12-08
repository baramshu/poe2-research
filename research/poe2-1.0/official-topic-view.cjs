function blocksFor(t,d){
 const note=d.patch_notes?.notes.find(n=>n.id===d.official_patch?.note_id);if(!note)return [];
 const references=[...(t.clause_refs||[]),...(t.details||[]).flatMap(x=>x.clause_refs||[])];
 const ids=[...new Set(references.flatMap(ref=>ref.ordinals.flatMap(ord=>d.official_patch.mappings.find(m=>m.section===ref.section&&m.ordinal===ord)?.block_ids||[])))];
 return ids.map(id=>note.blocks.find(b=>b.id===id)).filter(Boolean);
}
function render(t,d,{esc}){
 const note=d.patch_notes?.notes.find(n=>n.id===d.official_patch?.note_id),blocks=blocksFor(t,d);if(!blocks.length)return '';
 const row=b=>`<div class="patch-note-pair"><p lang="ko" class="patch-note-korean">${esc(b.ko)}</p><p lang="en" class="patch-note-original">${esc(b.en)}</p><p><a href="#note-${note.id}-${b.id}">전문에서 이 변경 보기 →</a></p></div>`;
 return `<div class="official-topic"><p class="badge official">공식 원문 대조</p>${blocks.slice(0,2).map(row).join('')}${blocks.length>2?`<details class="analysis-detail"><summary>관련 변경 ${blocks.length-2}개 더 보기</summary>${blocks.slice(2).map(row).join('')}</details>`:''}</div>`;
}
module.exports={render,blocksFor};

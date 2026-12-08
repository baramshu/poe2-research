function blocksFor(t,d){
 const note=d.patch_notes?.notes.find(n=>n.id===d.official_patch?.note_id);if(!note)return [];
 const references=[...(t.clause_refs||[]),...(t.details||[]).flatMap(x=>x.clause_refs||[])];
 const ids=[...new Set(references.flatMap(ref=>ref.ordinals.flatMap(ord=>d.official_patch.mappings.find(m=>m.section===ref.section&&m.ordinal===ord)?.block_ids||[])))];
 return ids.map(id=>note.blocks.find(b=>b.id===id)).filter(Boolean);
}
function render(t,d,{esc}){
 const note=d.patch_notes?.notes.find(n=>n.id===d.official_patch?.note_id),blocks=blocksFor(t,d);if(!blocks.length)return '';
 const row=b=>`<p lang="ko">${esc(b.ko)}</p><p><a href="#note-${note.id}-${b.id}">공식 대조 문단 ${b.id} →</a></p>`;
 return `<div class="official-topic"><p class="badge official">공식 영문 대응 ${blocks.length}개 문단 · 한국어 비공식 번역</p>${blocks.slice(0,2).map(row).join('')}${blocks.length>2?`<details class="analysis-detail"><summary>나머지 공식 대응 문단 ${blocks.length-2}개</summary>${blocks.slice(2).map(row).join('')}</details>`:''}</div>`;
}
module.exports={render,blocksFor};

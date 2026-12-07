module.exports=(d,esc)=>{
 const review=d.collection_review;if(!review)return '';
 const refs=review.sources.map(id=>{const s=d.sources.find(s=>s.id===id);return `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)} ↗</a>`;}).join(' · ');
 return `<details class="reading-guide" id="collection-review"><summary>정보 수집 방법·이번 갱신 범위 · ${esc(review.checked_at)}</summary><ol>${review.method.map(s=>`<li>${esc(s)}</li>`).join('')}</ol><p><b>이번 확인</b> ${esc(review.summary)}</p><p><b>확인 한계·다음 조사</b> ${esc(review.limits)}</p><p>${refs}</p></details>`;
};

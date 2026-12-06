/* Shared numbered navigation; both bars drive one page state. */
window.reportPageRange=(page,pages)=>[...new Set([0,pages-1,...Array.from({length:5},(_,i)=>page+i-2)])].filter(p=>p>=0&&p<pages).sort((a,b)=>a-b);
window.reportPageButtons=(prefix,page,pages,change,ids=[prefix+'-numbers',prefix+'-bottom-numbers'])=>{
 for(const id of ids){const host=document.getElementById(id);if(!host?.querySelectorAll)continue;
  let last=-1;const numbers=window.reportPageRange(page,pages).map(p=>{const gap=last>=0&&p-last>1?' <span aria-hidden="true">…</span> ':'';last=p;return gap+`<button type="button" data-number="${p}" aria-label="${p+1} 페이지" ${p===page?'aria-current="page"':''}>${p+1}</button>`;}).join(' ');
  host.innerHTML=`<button type="button" data-number="${page-1}" aria-label="이전 페이지" ${page===0?'disabled':''}>이전</button> ${numbers} <button type="button" data-number="${page+1}" aria-label="다음 페이지" ${page>=pages-1?'disabled':''}>다음</button>`;
  for(const b of host.querySelectorAll('[data-number]'))b.addEventListener('click',()=>change(Number(b.dataset.number)));
 }
};

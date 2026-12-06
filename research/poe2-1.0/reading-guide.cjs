const hints={
 unique:'이름 검색 → 신규·변경 필터 → 효과·수치 펼치기',
 catalog:'스킬 검색 → 종류·획득 방식 선택 → 시연 값 확인',
 db:'이름 검색 → 본문 확보 상태 선택',
 claim:'주제·제작자 선택 → 정보와 근거 확인',
 creator:'제작자 검색 → 자료·출처 확인',
 audit:'검수 대상 검색 → 채택·보류 판단 확인',
 term:'한글·영문 검색 → 표기 수준 확인',
 source:'제목·S번호 검색 → 원문 또는 검수 메모 확인',
 asc:'직업 선택 → 패시브 보기 · 이름 클릭은 PoE2DB'
};
const plain=s=>s.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const fold=(label,body)=>`<details class="reading-detail"><summary>${label}</summary>${body}</details>`;
function trimIntro(s,prefix){
 const end=s.indexOf('</h2>')+5,start=s.indexOf('<div class="controls"');
 if(end<5||start<end)return s;
 const intro=s.slice(end,start);
 s=s.slice(0,end)+`<p class="use-hint">${hints[prefix]||''}</p>`+s.slice(start);
 return intro.trim()?s.replace(/<\/section>$/,fold('자료 범위·주의사항',intro)+'</section>'):s;
}
function simplifyControls(s,prefix){
 const primary={unique:['unique-change'],catalog:['catalog-kind'],claim:['claim-topic','claim-creator'],db:['db-kind'],asc:['asc-class']};
 if(!primary[prefix])return s;
 return s.replace(/(<div class="controls"[^>]*>)([\s\S]*?)(<\/div>)/,(_,open,body,end)=>{
  const labels=[...body.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/g)].map(m=>m[0]);
  const more=labels.filter(label=>!label.includes('id="'+prefix+'-q"')&&!primary[prefix].some(id=>label.includes('id="'+id+'"')));
  if(!more.length)return open+body+end;
  for(const label of more)body=body.replace(label,'');
  const extra=`<details id="${prefix}-more" class="filter-more"><summary id="${prefix}-more-label">추가 필터</summary><div class="filter-fields">${more.join('')}</div></details>`;
  body=body.replace(/<button\b/,extra+'<button');return open+body+end;
 });
}
function compactNotes(s,prefix){
 const range=new RegExp('(<tbody id="'+prefix+'-rows">)([\\s\\S]*?)(<\\/tbody>)');
 return s.replace(range,(_,open,rows,end)=>open+rows.replace(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/g,(_,attr,cells)=>{
  let col=0;return '<tr'+attr+'>'+cells.replace(/<td([^>]*)>([\s\S]*?)<\/td>/g,(_,a,body)=>{
   const i=col++;
   if(['unique','catalog'].includes(prefix)&&i===2){
    body=body.replace(/<p>([\s\S]*?)<\/p>/g,(p)=>fold('조건·한계',p));
   }
   if(prefix==='db'&&i===2)body=body.replace(/<p class="muted">[\s\S]*?<\/p>/g,p=>fold('확보 범위',p));
   if((['unique','catalog'].includes(prefix)&&i===3)||(prefix==='claim'&&i===2))body=body.replace(/<p class="muted">[\s\S]*?<\/p>/g,p=>fold('날짜 기준',p));
   if(prefix==='term'&&i===2){const last=body.indexOf('<p>');if(last>0&&plain(body.slice(0,last)).length>85)body=fold('구분·혼용 주의',body.slice(0,last))+body.slice(last);}
   return '<td'+a+'>'+body+'</td>';
  })+'</tr>';
 })+end);
}
function compactCards(s,prefix){
 if(prefix==='source')return s.replace(/(<article\b[^>]*>)([\s\S]*?)(<\/article>)/g,(_,open,body,end)=>{
  const url=body.match(/<p class="url">[\s\S]*?<\/p>/)?.[0]||'';
  body=body.replace(url,'');
  const note=body.match(/<\/div>(<p>[\s\S]*?<\/p>)$/)?.[1]||'';
  if(note)body=body.slice(0,-note.length);
  body=body.replace(/<span>원출처 계열 ([\s\S]*?)<\/span>/,'');
  return open+body+fold('링크·검수 메모',url+note)+end;
 });
 if(prefix==='creator')return s.replace(/(<article\b[^>]*>)([\s\S]*?)(<\/article>)/g,(_,open,body,end)=>{
  body=body.replace(/(<p class="interpret">[\s\S]*?<\/p>)(<p class="muted">[\s\S]*?<\/p>)/,(_,a,b)=>fold('활용·확인 한계',a+b));
  return open+body+end;
 });
 return s;
}
const guide=`<details id="reading-guide" class="reading-guide"><summary>사용 방법 · 표기 안내</summary><div class="guide-grid"><div><h3>찾아보기</h3><ol><li>주제 탭 선택</li><li>검색·필터로 좁히기</li><li>노드에 마우스 · 클릭해 펼치기</li></ol></div><div><h3>기호</h3><dl><dt>↗ / S번호</dt><dd>외부 원문 열기</dd><dt>ⓘ</dt><dd>출처 검수 기록</dd><dt>◆ / ◇</dt><dd>주요 / 소형 패시브</dd></dl></div><div><h3>자료 상태</h3><dl><dt>공식</dt><dd>공식 발표 확인</dd><dt>전사·잠정</dt><dd>공개 자료 기반 · 변경 가능</dd><dt>보류</dt><dd>효과·수치 미확정</dd></dl></div><div><h3>번역·날짜</h3><dl><dt>공식 / DB 한국어 / 임시</dt><dd>한국 공식 / DB 표기 / 작업 번역</dd><dt>기준일 / 확인일</dt><dd>정보의 시점 / 조사한 날짜</dd><dt>스냅샷</dt><dd>열람 당시 내용 · 게시일 아님</dd></dl></div></div><p>필터는 함께 적용됩니다. 초기화로 전체 목록을 복원합니다. 모바일은 노드를 누르세요.</p></details>`;
const css=`.reading-guide{border:1px solid var(--line);border-radius:8px;background:var(--panel);margin:12px 0;padding:10px 14px}.reading-guide>summary{font-size:13px}.guide-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;padding:12px 0}.guide-grid h3{margin:0 0 8px}.guide-grid ol{padding-left:20px;margin:0}.guide-grid dl{margin:0}.guide-grid dt{font-weight:600;color:var(--gold);font-size:12px}.guide-grid dd{margin:0 0 8px;font-size:12px;color:var(--muted)}.reading-guide>p{font-size:12px;color:var(--muted)}.reading-detail{margin:8px 0;font-size:12px}.reading-detail>summary{font-size:12px}.use-hint{font-size:12px;color:var(--muted);margin:6px 0 12px}.quick-links{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:16px 0}.quick-link{display:block;border:1px solid var(--line);border-radius:8px;background:var(--panel);padding:16px}.quick-link strong{display:block;color:var(--gold);font-size:17px}.quick-link small{display:block;margin-top:4px}.status-strip{display:flex;gap:8px;align-items:center;flex-wrap:wrap;font-size:12px;color:var(--muted)}.status-strip .badge{margin:0}.passive-panel .reading-detail{margin:4px 0 10px}#quick-summary>.notice{padding:10px 14px;font-size:12px}#classes{padding-top:10px}.roster-fold{margin-top:18px}.roster-fold>summary{font-size:14px}.source-meta{display:flex;gap:6px 14px;flex-wrap:wrap}.row-brief{font-size:13px}@media(max-width:800px){.guide-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.quick-links{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:480px){.quick-links{grid-template-columns:1fr}}`;
module.exports={guide,css,trimIntro,simplifyControls,compactNotes,compactCards,hints};

const fs=require('fs'),path=require('path'),p=path.join(__dirname,'data.json'),d=JSON.parse(fs.readFileSync(p,'utf8'));
const checked=d.gem_keyword_review.checked_at;
let next=Math.max(...d.sources.map(s=>+s.id.slice(1)))+1;
for(const lang of ['us','kr']){
 const url=`https://poe2db.tw/${lang}/Keywords`;
 if(!d.sources.some(s=>s.url===url))d.sources.push({id:'S'+next++,url,title:`PoE2DB ${lang} 게임 키워드 설명 목록`,published:'게시·수정일 미표시',source_date:'',date_kind:'동적 DB · 게시일 미확인',origin:'PoE2DB-keyword-snapshot',access:'본문 일부 열람',checked,note:'게임 용어 설명 목록과 젬 상단 태그 목록의 구분을 확인. 전체 776개 정의를 전수 검수한 것은 아님.'});
}
const summary='젬 태그 53종 검색·선택, 이름·태그 조합 965개 추가. 여러 태그 AND/OR, 결과 태그 클릭, 한영 태그·젬 설명 검색 구분.';
if(!d.changelog.some(c=>c.summary===summary))d.changelog.push({date:'2026-12-07 KST',summary});
if(!d.audits.some(a=>a.topic==='젬 키워드와 태그 검색'))d.audits.push({topic:'젬 키워드와 태그 검색',observation:'PoE2DB Keywords의 설명 용어, 젬 상단 태그, 개별 내부 Type/Acronym은 구분된다. 한영 태그 목록은 표시행·티어·태그 대응과 누락을 검사했다.',decision:'태그는 명시된 필드만 인덱싱하고 연관 검색·본문 단어에서 생성하지 않는다. 일반 DB 태그와 기존 1.0 프리뷰를 분리한다. 태그만으로 보조 적용을 확정하지 않는다.',checked_at:checked,sources:d.sources.filter(s=>/\/(Keywords|Skill_Gems|Support_Gems)$/.test(s.url)&&s.url.includes('poe2db')).map(s=>s.id)});
fs.writeFileSync(p,JSON.stringify(d,null,2)+'\n');

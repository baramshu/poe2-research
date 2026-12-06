const fs=require('fs'),path=require('path'),root=__dirname,d=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8'));
const checked='2026-12-03 KST';
function source(url,title){let s=d.sources.find(s=>s.url===url);if(!s){s={id:'S'+(Math.max(...d.sources.map(s=>+s.id.slice(1)))+1),url,title,published:'게시·수정일 미표시',source_date:'',date_kind:'동적 목록 · 게시일 미확인',origin:'PoE2DB-live-snapshot',access:'상단 직업·전직 목록 표시 텍스트',note:'전직명·기본 직업 대응 확인용. 기존 데이터·미출시 직업 틀·특수 전직이 포함될 수 있어 최종 1.0 노드 효과로 취급하지 않는다.',checked};d.sources.push(s);}return s.id;}
const en=source('https://poe2db.tw/us/Ascendancy_class','PoE2DB · 직업별 전직 영문 목록'),kr=source('https://poe2db.tw/kr/Ascendancy_class','PoE2DB · 직업별 전직 한국어 목록');
const roster=[
 ['Shadow','쉐도우',[['Assassin','어쌔신'],['Infiltrator','인필트레이터']]],
 ['Duelist','듀얼리스트',[['Master-at-Arms','무기의 달인'],['Knight','기사']]],
 ['Witch','위치',[['Infernalist','인퍼널리스트'],['Blood Mage','블러드 메이지'],['Lich','리치'],['Abyssal Lich','심연의 리치']]],
 ['Monk','몽크',[['Acolyte of Chayula','애컬라이트 오브 차율라'],['Invoker','인보커'],['Martial Artist','마셜 아티스트']]],
 ['Ranger','레인저',[['Deadeye','데드아이'],['Pathfinder','패스파인더']]],
 ['Huntress','헌트리스',[['Amazon','아마존'],['Spirit Walker','스피릿 워커'],['Ritualist','리추얼리스트']]],
 ['Sorceress','소서리스',[['Stormweaver','스톰위버'],['Chronomancer','크로노맨서'],['Disciple of Varashta','디사이플 오브 바라시타']]],
 ['Warrior','워리어',[['Titan','타이탄'],['Warbringer','워브링어'],['Smith of Kitava','스미스 오브 키타바']]],
 ['Mercenary','머서너리',[['Tactician','택티션'],['Witchhunter','위치헌터'],['Gemling Legionnaire','젬링 리저네어']]],
 ['Druid','드루이드',[['Oracle','오라클'],['Shaman','샤먼']]]
];
const summaries={
 'Assassin':['발표 확인 · 수치 보류','쉐도우의 신규 전직으로 발표됐다. DB의 미사용 노드·외형 상품 데이터와 섞여 있어 최종 전직 효과는 확정하지 않았다.','PoE1 어쌔신의 효과를 PoE2에 복사하지 않는다.',['S04','S691']],
 'Infiltrator':['공식 소개 확인','훔친 유물·기계 장치를 활용하는 쉐도우 전직. 독·카오스, 다트 덫과 음영을 활용하는 방향의 공식 소개를 확보했다.','공식 한국어명은 인필트레이터. DB의 Longliner·Phantom 미사용 노드는 별도로 취급한다.',['S35','S41','S692']],
 'Master-at-Arms':['발표 확인 · 수치 보류','듀얼리스트의 신규 전직명은 확인했다. 상세 노드 표를 확보하지 못해 능력·수치를 임의로 채우지 않았다.','무기의 달인은 임시 번역. 듀얼리스트 공통 자세 스킬을 이 전직 전용 효과로 귀속하지 않는다.',['S04','S694']],
 'Knight':['공개 전사 · 잠정','깃발·종자·전차로 아군을 지원하는 듀얼리스트 전직. 군기 선택과 Summon Squire, Liberator’s Chariot가 관련 자료에 표시된다.','Glory와 Valour를 동의어로 쓰지 않는다. DB 상단의 Giller 미사용 노드와 본문 전사를 구분한다.',['S04','S693']],
 'Infernalist':['개편 방향 확인','소환·악마 계약 개편이 예고됐다. 장착한 주문을 순서대로 사용하는 동료 Demon Magus 등 관련 스킬 자료를 정리했다.','개편 발표와 기존 DB 노드 수치를 합쳐 하나의 최종 전직표로 보지 않는다.',['S04','S695']],
 'Blood Mage':['개편 방향 확인','혈액을 저장·활용하는 신규 스킬·저주와 타락한 피 개편이 예고됐다.','기존 치명타·출혈 노드의 수치를 1.0 확정값으로 유지하지 않는다. 출혈·타락한 피·혈액 손실을 구분한다.',['S04','S696']],
 'Acolyte of Chayula':['개편 방향 확인','육척봉 스킬을 쓰는 동료와 분신·자기 몸의 희생을 활용하는 개편 방향이 공개됐다.','신규 쉐도우의 Darkness와 수행자의 기존 동명 자원을 섞어 계산하지 않는다. 차율라의 수행자는 기존 문서 검색 별칭.',['S04','S697']],
 'Abyssal Lich':['특수 항목 · 별도 확인','DB의 위치 관련 목록에 별도 전직 항목으로 수록돼 있다. 일반 전직 목록과 구분해 보존했다.','일반 전직 26개와 단순 합산해 공식 1.0 전직 수를 다시 계산하지 않는다.',[en,kr]]
};
const previousAscendancies=new Map((d.ascendancies||[]).map(a=>[a.en,a]));
d.ascendancies=[];
for(const [class_en,class_ko,list] of roster)for(const [name,ko] of list){const s=summaries[name]||['목록 확인 · 변경 미검수','DB의 기본 직업·전직 대응과 한국어 표기를 확인했다. 이번 보고서에서는 1.0 개편 노드·수치를 별도로 확정하지 않았다.','기존 전직이라는 사실과 1.0에서 모든 효과가 유지된다는 주장은 다르다.',[en,kr]];d.ascendancies.push({...previousAscendancies.get(name),id:'ASC'+String(d.ascendancies.length+1).padStart(2,'0'),class_en,class_ko,en:name,ko,translation:name==='Infiltrator'?'공식':['Assassin','Knight','Master-at-Arms'].includes(name)?'임시':'DB 한국어',status:s[0],summary:s[1],limits:s[2],information_date:'2026-12-03',checked_at:checked,sources:s[3]});}
const summary='보고서를 주제별 탭·기본 10개 페이지로 개편하고 직업·어센던시 전용 탭을 추가. 전직명 27개 목록에는 별도 확인이 필요한 심연의 리치 항목을 포함하며 최종 1.0 전직 수로 단순 집계하지 않음.';
if(!d.changelog.some(c=>c.summary===summary))d.changelog.push({date:checked,summary});
fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n');console.log(JSON.stringify({ascendancies:d.ascendancies.length,classes:roster.length,sources:d.sources.length}));

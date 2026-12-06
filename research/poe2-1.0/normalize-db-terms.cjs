const fs=require('fs'),path=require('path'),file=path.join(__dirname,'data.json'),d=JSON.parse(fs.readFileSync(file,'utf8'));
const terms=[
 ['Glory','영광','영광을 요구하는 스킬의 생성·소비 자원. 기백(Valour)과 구분.','S725'],
 ['Valour','기백','깃발 관련 기존 설명과 Honourbound Blade에 쓰이는 자원명. 영광과 별도. 기존 표기 용맹은 별칭.','S726'],
 ['Guard','가호','생명력·에너지 보호막보다 먼저 명중 피해를 받는 버프. 룬 수호와 별도. 기존 표기 가드는 별칭.','S727'],
 ['Runic Ward','룬 수호','치명적 피해를 생명력 대신 흡수하는 방어 자원. 가호와 구분.','S728'],
 ['Presence','접근','캐릭터 주위의 특정 효과 적용 범위. 효과 설명에서는 접근 범위로 표기.','S729'],
 ['Hazard','위해 요소','PoE2DB 한국어 젬 태그. 덫만을 뜻하지 않는다. 기존 위험 지대는 검색 별칭.','S730'],
 ['Companion','반려수','PoE2DB 한국어 스킬 태그. 아군 전체를 뜻하는 Allies(동료들)와 구분.','S731']
];
for(const [en,ko,definition,id] of terms){
 const url='https://poe2db.tw/kr/'+en.replaceAll(' ','_');
 const source={id,url,title:`PoE2DB 한국어 용어 · ${ko} / ${en}`,published:'게시·수정일 미표시',source_date:'',date_kind:'동적 문서 · 게시일 미확인',origin:'PoE2DB-terminology-review',access:'한국어 제목·설명 또는 젬 태그',note:'한국어 표기 확인용. 기존 DB 설명 전체를 1.0 신규 규칙으로 확정하지 않음.',checked:'2026-12-04 KST'};
 const i=d.sources.findIndex(x=>x.id===id);if(i<0)d.sources.push(source);else d.sources[i]=source;
 let g=d.glossary.find(g=>g.en===en);if(!g){g={id:'mechanic-'+en.toLowerCase().replaceAll(' ','-'),en};d.glossary.push(g);}
 Object.assign(g,{ko,definition,translation:'DB 한국어',terminology_url:url,checked_at:'2026-12-04 KST',sources:[...new Set([...(g.sources||[]),id])],note:`PoE2DB 한국어 대조 2026-12-04 KST. ${en==='Companion'?'태그 번역이며 종자(Squire)의 현지화 확정을 뜻하지 않는다.':'기존 임시 표기는 검색 별칭으로만 보존.'}`});
}
const replacements=[['용맹','기백'],['가드','가호'],['존재 범위','접근 범위'],['위험 지대','위해 요소']];
function normalize(x){if(typeof x==='string'){for(const [old,next]of replacements)x=x.replaceAll(old,next);return x;}if(Array.isArray(x))return x.map(normalize);if(x&&typeof x==='object')for(const k of Object.keys(x)){if(!['note','effects_ko','ko_lines','sources','url','capture_ref'].includes(k))x[k]=normalize(x[k]);}return x;}
// Descriptions and working translations change; captured original strings remain intact.
for(const key of ['catalog','db_catalog','db_modules','ascendancies','combos','claims'])normalize(d[key]);
for(const g of d.glossary){g.definition=normalize(g.definition);if(g.ko==='가드')g.ko='가호';if(g.ko==='용맹')g.ko='기백';}
const knight=d.ascendancies.find(a=>a.en==='Knight');for(const n of knight.passives||[])if(n.en==='Companion Damage'){n.ko='반려수 피해';n.effect='반려수(Companion) 피해 15% 증가.';}
for(const a of d.ascendancies)for(const n of a.passives||[]){n.terminology_sources=terms.map(t=>t[3]);const g=d.glossary.find(g=>g.en===n.en);if(g){g.ko=n.ko;g.definition=n.effect;}}
d.passive_terms=terms.map(([en,ko,definition,id])=>({en,ko,definition,source:id,url:'https://poe2db.tw/kr/'+en.replaceAll(' ','_')}));
for(const [id,slug,title]of [['S732','Knight','기사 한국어 페이지'],['S733','Infiltrator','인필트레이터 한국어 페이지']])if(!d.sources.some(s=>s.id===id))d.sources.push({id,url:'https://poe2db.tw/kr/'+slug,title,published:'게시·수정일 미표시',source_date:'',date_kind:'동적 문서 · 게시일 미확인',origin:'PoE2DB-terminology-review',access:'상단 원시 데이터·하단 Community Wiki',note:'상단 슬레이어·트릭스터는 미사용 원시 데이터의 번역. 신규 Knight·Infiltrator의 한국어명으로 대체하지 않는다. 하단 신규 패시브는 영어로 남아 있음.',checked:'2026-12-04 KST'});
if(!d.changelog.some(c=>c.summary.includes('마우스')))d.changelog.unshift({date:'2026-12-04',summary:'패시브 마우스·키보드 초점 툴팁 추가. PoE2DB 대조로 기백(Valour)·가호(Guard)·접근(Presence)·위해 요소(Hazard)·반려수(Companion)를 통일.'});
fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n');

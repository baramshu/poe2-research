// Curated summaries from mechanics-study; preserves the original evidence ledger.
const fs=require('fs'),path=require('path'),root=__dirname;
const d=JSON.parse(fs.readFileSync(path.join(root,'data.json'),'utf8'));
const checked='2026-12-07 00:07–00:11 KST';
function source(url,title,access,published='게시·수정일 미확인',origin='mechanics-study'){
 let s=d.sources.find(s=>s.url===url);if(s)return s.id;
 const id='S'+(Math.max(...d.sources.map(s=>+s.id.slice(1)))+1);
 d.sources.push({id,url,title,access,published,origin,source_date:(published.match(/\d{4}-\d{2}-\d{2}/)||[])[0]||'',date_kind:'원문 표시일 또는 미확인',checked,note:'2026-12-07 메커니즘 학습 조사. 실행 버전 실측과 원문 열람을 구분. 상세 접근 범위는 분석 카드에 표시.'});return id;
}
const S={
 proj:source('https://poe2db.tw/us/Projectile','PoE2DB · 투사체와 석궁 예외','Projectile·Crossbows 설명 구간'),
 patch55:source('https://www.pathofexile.com/forum/view-thread/4000864','GGG · 0.5.5 패치 노트','주얼·무기 세트 버그 수정 조항','2026-09-02 · 표시 시간대 미확인','GGG-0.5.5'),
 patch50:source('https://www.pathofexile.com/forum/view-thread/3932540','GGG · 0.5.0 패치 노트','Lightning Arrow·Time of Need 관련 조항','게시일 이번 조사 미확인','GGG-0.5.0'),
 sb:source('https://poe2db.tw/us/Shockburst_Rounds','PoE2DB · Shockburst Rounds','탄약·Projectile·Pulse 구분'),
 yt:source('https://www.youtube.com/watch?v=lHkEMeQsYDM','Bigdaddy · Shockburst 다중 적중 실험','설명 전체·고정 댓글·일반 댓글 7개·답글 1개. 전체 프레임·음성 미검수; 자막 확보 실패','2025-01-23','Bigdaddy-shockburst-test'),
 cl:source('https://poe2db.tw/us/Cluster_Grenade','PoE2DB · Cluster Grenade','Primary·Mini Grenades 설명과 수량·반경'),
 clguide:source('https://mobalytics.gg/poe-2/profile/p4wnyhof/builds/shotgun-cluster-grenade-gemling','p4wnyhof · Cluster Grenade 운용','Overview와 사냥·보스 로테이션; 영상 전체 미검수','2026-06-07 수정 · 0.5.5 태그와 날짜 혼재','p4wnyhof-cluster'),
 la:source('https://poe2db.tw/us/Lightning_Arrow','PoE2DB · Lightning Arrow','Projectile·Beam 및 버전 이력'),
 lr:source('https://poe2db.tw/us/Lightning_Rod','PoE2DB · Lightning Rod','burst 조건·수명·상한·버전 이력'),
 laguide:source('https://mobalytics.gg/poe-2/builds/lightning-arrow-farmer-fubgun','Fubgun · Lightning Arrow Deadeye','본문·스킬·운용; 제목 1.0/본문 0.5 충돌','2026-12-05 수정','Fubgun-LA-guide'),
 ht:source('https://poe2db.tw/us/Herald_of_Thunder','PoE2DB · Herald of Thunder','처치 발동 조건과 Buff/Bolt'),
 sf:source('https://poe2db.tw/us/Spearfield','PoE2DB · Spearfield','본체·폭발·한도·조기 파괴 감폭'),
 dr:source('https://poe2db.tw/us/Delayed_Reaction','PoE2DB · Delayed Reaction','만료 발동과 생성 즉시 발동 예외'),
 rem:source('https://metaroad.gg/poe2/build-guides/lightning-minion-acolyte-of-chayula-build-guide','DarkPirate · 지역 입장 스냅샷','Optional Snapshotting Remnants; 자체 재현 없음','2026-11-12 게시 · 수정 11-12/11-16 혼재','DarkPirate-remnant-guide')
};
d.builder_notes=[
 {id:'BN01',title:'추가 투사체 ≠ 보스 DPS 배수',en:'Projectile overlap',mechanism:'다중 적중',status:'DB 문구',version:'동적 DB · 실행 패치 미확인',summary:'동시 충돌·순차 발사·폭발 중첩을 먼저 구분합니다.',mapping:'추가 투사체는 커버리지에 기여할 수 있습니다.',boss:'석궁 예외가 있어도 발사 시간·감폭·유효 적중 수를 함께 봐야 합니다.',check:'같은 장비에서 발사·재장전 시간을 포함한 처치 시간 비교.',limits:'일반 투사체는 묶음당 대상 1회가 기본. 같은 DB의 석궁 설명에는 예외와 순차 발사가 명시됨. 전탄 적중·최종 DPS 실측은 아님.',sources:[S.proj],tags:['사냥','보스','다중 적중']},
 {id:'BN02',title:'스냅샷은 스탯별로 확인',en:'Snapshot / weapon swap',mechanism:'스냅샷',status:'공식 수정',version:'0.5.5 수정 범위',summary:'주얼 버그 수정과 스킬의 지속 동작을 구분합니다.',mapping:'지역 이동·레벨업 등 초기화 조건도 확인해야 합니다.',boss:'생성 세트의 피해와 전환 뒤 방어를 자동으로 합산하지 않습니다.',check:'A로 생성→B 전환 / B로 생성→A 전환을 스탯별 비교.',limits:'Prism of Belief·From Nothing 스냅샷 및 비활성 무기 세트 관련 버그 수정이 공식에 명시됨. 모든 스킬의 스냅샷 삭제를 의미하지 않음.',sources:[S.patch55],tags:['사냥','보스','스냅샷']},
 {id:'BN03',title:'Shockburst: 적중 수와 발사 주기',en:'Shockburst Rounds',mechanism:'다중 적중',status:'과거 실험 · 보류',version:'2025-01 영상 · 현행 호환 미확인',summary:'중독 상한 5 관찰만으로 정확히 6적중을 확정할 수 없습니다.',mapping:'발사 확산과 재장전 빈도는 별도 평가 대상입니다.',boss:'탄환과 조건부 Pulse를 분리하고 장전 시간을 포함합니다.',check:'보조 유무별 탄창 소비·발사 간격·처치 시간을 재측정.',limits:'작성자는 5중첩을 보고. 설명은 펄스 최소 2회, 고정 댓글은 3회로 차이가 있음. 설명·댓글 검토이며 영상 전체 프레임/음성과 자체 재현은 미검수.',sources:[S.yt,S.sb],tags:['보스','다중 적중','과거 자료']},
 {id:'BN04',title:'Cluster Grenade: 생성 수와 겹침',en:'Cluster Grenade',mechanism:'폭발 중첩',status:'작성자 보고 · 조건부',version:'0.5.5 태그 / 6월 수정일 혼재',summary:'많이 생성돼도 한 보스에게 모두 맞는 것은 아닙니다.',mapping:'가이드는 Explosive Shot·Flash Grenade 중심으로 운용합니다.',boss:'방어구 파괴→Riven Armour→Cluster의 준비 순서를 따집니다.',check:'작은/큰/이동 보스에서 거리·반경별 유효 적중 비교.',limits:'Primary와 Mini는 별도. Mini 투사체 수 변경 불가 문구를 상위 발사 수와 혼동하지 않음. 작성자의 72개 설명은 실제 보스 72적중 검증이 아님.',sources:[S.clguide,S.cl],tags:['사냥','보스','다중 적중']},
 {id:'BN05',title:'Lightning Arrow와 Rod의 역할 분리',en:'Lightning Arrow / Lightning Rod',mechanism:'설치·발동',status:'가이드 · 버전 충돌',version:'제목 1.0 / 본문 0.5',summary:'일반 사냥의 LA와 보스용 Rod 설치 콤보는 다릅니다.',mapping:'LA 중심. 단단한 희귀에는 Rod를 추가하는 운용입니다.',boss:'Rod 설치·Tornado Shot·LA 순서와 재설치 비용을 봅니다.',check:'선설치 허용/불허, 이동 후 재설치 시간을 분리.',limits:'Fubgun 본문 기준. 1.0 출시 실측 아님. 공식 0.5.0의 LA 동일 대상 Beam 제한과 Rod의 별도 burst를 구분. 최대 설치 수를 DPS 배수로 쓰지 않음.',sources:[S.laguide,S.patch50,S.la,S.lr],tags:['사냥','보스','설치·발동']},
 {id:'BN06',title:'전령 연쇄와 단독 보스 첫 진입',en:'Herald of Thunder',mechanism:'처치 조건',status:'DB 조건',version:'동적 DB · 실행 패치 미확인',summary:'처치 공급이 없는 보스 첫 진입은 따로 평가합니다.',mapping:'감전된 적 처치 뒤의 추가 번개가 연쇄에 기여합니다.',boss:'추가 적·이월 효과가 없으면 처치 발동분을 상시로 넣지 않습니다.',check:'초기화한 단독 보스 / 직전 처치 후 진입 / 추가 적 전투 비교.',limits:'비전령 공격 적중으로 감전된 적을 처치하는 조건. 활성 버프 자체의 별도 효과와 처치 후 발동분은 구분해야 함.',sources:[S.ht],tags:['사냥','보스','처치 조건']},
 {id:'BN07',title:'Spearfield: 한도 70개 ≠ 70적중',en:'Spearfield / Delayed Reaction',mechanism:'설치·발동',status:'DB 조건',version:'동적 DB · 실행 패치 미확인',summary:'배치 영역·폭발 반경·조기 발동을 따로 계산합니다.',mapping:'생성 즉시 발동 여부가 첫 피해와 감폭에 영향을 줍니다.',boss:'적 크기·이동에 따라 겹침이 달라집니다.',check:'빈 곳에 설치→유도 / 적 위에 직접 설치를 비교.',limits:'Delayed Reaction에도 생성 즉시 발동 예외가 남음. 모든 창이 성숙 뒤 적중한다고 가정하지 않음. 실제 겹침·DPS는 미측정.',sources:[S.sf,S.dr],tags:['사냥','보스','설치·발동']},
 {id:'BN08',title:'지역 입장 시점의 효과 유지',en:'Remnant snapshot',mechanism:'스냅샷',status:'작성자 보고 · 미재현',version:'가이드 0.5.5',summary:'입장 시점과 스킬 사용 시점의 스냅샷은 별개입니다.',mapping:'가이드는 입장 세트·재입장·레벨업 초기화를 설명합니다.',boss:'가이드의 향상 수치를 보스 DPS 보장으로 사용하지 않습니다.',check:'스킬 순서는 고정하고 입장 무기 세트만 A/B 비교.',limits:'DarkPirate의 Optional Snapshotting Remnants 절. 자체 인게임 재현 없음. 주얼 스냅샷 수정과 동일 현상으로 병합하지 않음.',sources:[S.rem],tags:['사냥','보스','스냅샷']}
].map(n=>({...n,checked_at:checked,information_date:'2026-12-07',reproduced:false}));
d.media=Object.fromEntries(require('./captures/published-media.json').items.map(x=>[x.id,{url:x.url,checked_at:'2026-12-04T16:51:17+09:00',origin:'기존 공개 페이지 이미지 원본'}]));
d.discovery_aliases=[
 {terms:['스냅샷','snapshot','snapshotting','무기 전환','weapon swap','weapon set']},
 {terms:['샷건','shotgun','shotgunning','다중 적중','동일 대상','multiple projectiles','폭발 중첩']},
 {terms:['중독','poison','poisoned','poisoning']},
 {terms:['출혈','bleed','bleeding']},
 {terms:['점화','ignite','ignited','igniting']},
 {terms:['감전','shock','shocked','shocking']},
 {terms:['동결','freeze','frozen','freezing']},
 {terms:['투사체','projectile','projectiles']},
 {terms:['치명타','critical','critical strike','crit']},
 {terms:['발동','trigger','triggered','triggering','트리거']},
 {terms:['충전','charge','charges']},
 {terms:['격노','rage']},
 {terms:['방어구 파괴','방어구파괴','armour break','broken armour','riven armour']},
 {terms:['회복','recovery','recover','regenerate','regeneration','leech','recoup','recharge']},
 {terms:['소환수','소환물','minion','minions']},
 {terms:['범위','반경','area of effect','radius','aoe']},
 {terms:['지속 피해','지속피해','damage over time','도트','dot']},
 {terms:['연쇄','chain','chaining','chains']},
 {terms:['쿨다운','재사용','cooldown','재사용 대기시간']},
 {terms:['보스','boss','unique enemy']}
];
d.presentation_updated_at=new Date().toISOString();d.mechanics_checked_at=checked;
const redesign=d.changelog.find(c=>c.key==='builder-redesign');if(redesign)redesign.summary='키워드·기제 통합 탐색: 스킬·보조·장비·패시브·용어·분석을 함께 검색. 한영·연관어 확장과 종류별 필터, 사냥/보스 분석 8개, 가독성 개선. 기존 항목 확인일은 유지.';
if(!d.changelog.some(c=>c.key==='builder-redesign'))d.changelog.unshift({key:'builder-redesign',date:'2026-12-07',summary:'빌드 제작 중심 개편: 사냥·보스 분석 8개, 핵심 효과와 수치 우선, 대비·글꼴·이미지·탐색 개선. 분석은 12/07 조사, 기존 항목 확인일은 유지.'});
fs.writeFileSync(path.join(root,'data.json'),JSON.stringify(d,null,2)+'\n');
console.log(JSON.stringify({notes:d.builder_notes.length,media:Object.keys(d.media).length,sources:d.sources.length}));

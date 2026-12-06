const fs=require('fs'),path=require('path'),root=__dirname;
const file=path.join(root,'data.json'),d=JSON.parse(fs.readFileSync(file,'utf8'));
const sources=[
 ['S716','https://vaal.tools/release-1-0/infiltrator/','인필트레이터 잠정 트리','위치 미확인: Expert Planning·Stolen Sight. 일반 DB 0.5.5h와 프리뷰를 구분.'],
 ['S717','https://vaal.tools/release-1-0/knight/','기사 잠정 트리','14개 툴팁 이름 확인. Lead the Crusade 표기 대조.'],
 ['S718','https://poe2source.com/news/poe2-infiltrator-ascendancy-revealed','인필트레이터 공식 영상 전사 기사','공식 영상의 2차 전사. 영상 본문 직접 판독은 미완료.','2026-12-02'],
 ['S719','https://timesaver.gg/blog/poe2-infiltrator-ascendancy-explained-1-0','인필트레이터 전사 교차 대조','상업 서비스 블로그. 헤더 수정일 12/2와 본문 Updated 12/3이 다름. 독립 실측 아님. Scapegoat 수치는 보류.','2026-12-03'],
 ['S720','https://www.reddit.com/r/PathOfExile2/comments/1ybcx79/preliminary_infiltrator_ascendancy/','잠정 인필트레이터 트리 댓글 검수','vaal.tools와 같은 작성자·원영상 계열. 댓글의 선행 노드·4포인트 배치 해석이 엇갈려 연결 확정에서 제외.'],
 ['S721','https://vaal.tools/release-1-0/assassin/','어쌔신 유출 경고','공식 근거 없음·미확인 유출이라고 명시. 효과를 검증된 노드로 수록하지 않음.'],
 ['S722','https://poe2db.tw/us/Knight','기사 Community Wiki 재확인','상단 Giller 미사용 데이터와 하단 Passive Skills 전사를 분리. Leaf the Crusade 오기 의심: vaal.tools의 Lead와 대조.'],
 ['S723','https://poe2db.tw/us/Assassin','어쌔신 진위 경고 재확인','Community Wiki에 not official, could be fake 경고. MTX·DNT는 전직 효과로 제외.'],
 ['S724','https://poe2db.tw/us/Infiltrator','인필트레이터 DB 재확인','상단 Longliner·Phantom 미사용 데이터 제외. 하단은 원영상·부여 스킬 링크만 제공.']
];
for(const [id,url,title,note,date=''] of sources){const s={id,url,title,published:date||'게시·수정일 미표시',source_date:date,date_kind:date?'원문 표시일 (본문·헤더 차이는 비고 참조)':'동적 문서 · 게시일 미확인',origin:'Ascendancy-preview-review',access:'본문 표시 텍스트 · 영상 직접 판독 미완료',note,checked:'2026-12-04 KST'};const i=d.sources.findIndex(s=>s.id===id);if(i<0)d.sources.push(s);else d.sources[i]=s;}
const knight=[
 ['Banner Duration','깃발 지속시간','소형','깃발 스킬 지속시간 25% 증가.'],
 ['Bannerlord','군기 지휘관','주요','마라케스·카루이·바알·에조미어·칼구르 군기 중 하나를 선택해 부여.'],
 ['Companion Damage','동료 피해','소형','동료 피해 15% 증가.'],
 ['Esteemed Mentor','존경받는 스승','주요','종자 소환(Summon Squire) 부여.'],
 ['Glory Generation','영광 생성','소형','영광(Glory)이 필요한 스킬이 2초마다 영광 1 생성.'],
 ['Glorious Entrance','영광스러운 등장','주요','해방자의 전차(Liberator’s Chariot) 부여.'],
 ['Empowered Attack Damage','강화 공격 피해','소형','강화된 공격 피해 20% 증가.'],
 ['Oathsworn','맹세한 자','주요','용맹(Valour) 효과 중 무작위 비피해 성소 버프를 20초간 획득.'],
 ['Glory Generation (upper branch)','영광 생성 · 위쪽 계열','소형','영광이 필요한 스킬이 2초마다 영광 1 생성. 동명 소형 노드와 구분.'],
 ['Lead the Crusade','성전 지휘','주요','선택: 희귀·고유 적이 존재 범위에 있으면 피해 15% 증폭 / 포위 시 받는 피해 15% 감폭. 또는 두 조건을 서로 교환.'],
 ['Armour and Evasion','방어도 및 회피','소형','방어도·회피 15% 증가.'],
 ['Honourbound','명예의 서약','주요','명예의 칼날(Honourbound Blade) 부여. 존재 범위 내 희귀·고유 적이 있으면 2초마다 용맹 5, 영광 10 소비당 용맹 5 획득.'],
 ['Block','막기','소형','막기 확률 8% 증가.'],
 ['Righteous Bastion','정의의 보루','주요','막은 피해의 25%에 해당하는 가드(Guard)를 4초간 획득.']
];
const infil=[
 ['Expert Planning','치밀한 계획','주요','재사용 대기시간 회복 속도 30% 증가. 즉시 시전이 아닌 스킬의 재사용 횟수 +1.'],
 ['Stolen Sight','훔친 시야','주요','내가 실명시킨 적의 치명타 확률 30% 감소. 실명한 적이 존재 범위에 있으면 정확도·회피 20% 증폭, 치명타 확률 30% 증가 버프. 실명 강도 보정이 버프에도 적용.'],
 ['Perfect Crime','완전범죄','주요','희생양(Scapegoat) 부여. 피격 시 음영(Shade)을 생성하는 방향. 피해 분담 정확한 수치·상시 유지 여부는 보류.'],
 ["Target: Maligaro's Workshop",'목표: 말리가로의 작업장','강탈','검은 맹독(Black Venom): 꿰뚫기를 영체화하고 회수 시 카오스 폭발·신경독(Neurotoxin)을 활용.'],
 ["Target: The Lord's Labyrinth",'목표: 군주의 미궁','강탈','다트 덫(Dart Traps) 부여. 위험 지대(Hazard) 발동 시 독성 다트 방출.'],
 ["Target: Cadigan's Forge",'목표: 캐디건의 대장간','강탈','룬 수호(Runic Ward) 및 칼구르 룬 주조·스킬 선택. 방어구 연동.'],
 ['The Grand Heist','대강탈','대강탈','말리가로의 완벽·이자로의 시제품·캐디건의 걸작 중 선택. 시연된 이자로 토템은 주변 위험 지대를 반복 발동. 다른 두 보상의 상세 효과는 보류.']
];
for(const a of d.ascendancies){a.class_url='https://poe2db.tw/us/'+a.class_en.replaceAll(' ','_');a.poe2db_url='https://poe2db.tw/us/'+a.en.replaceAll(' ','_');}
const master=d.ascendancies.find(a=>a.en==='Master-at-Arms');master.poe2db_url='https://poe2db.tw/us/Ascendancy_class';master.preview_note='개별 페이지 접근 실패로 PoE2DB 전직 목록에 연결합니다. 신규 상세 노드는 미확보 상태입니다.';
for(const [en,rows,refs] of [['Knight',knight,['S722','S717']],['Infiltrator',infil,['S718','S719','S716','S41']]]){
 const a=d.ascendancies.find(a=>a.en===en);a.passives=rows.map(([en,ko,kind,effect],i)=>({id:`${a.id}-N${String(i+1).padStart(2,'0')}`,en,ko,kind,effect,translation:'임시',status:'공개 전사 · 출시 전 잠정',information_date:'2026-12-04',checked_at:'2026-12-04 KST',date_basis:'확인일 스냅샷. 원문 게시·수정일은 출처별 표시.',sources:refs}));
 a.preview_note='효과별 카드 지도이며 실제 트리 좌표·선행 조건·포인트 비용을 재현하지 않음. 출시 전 수치.';
 a.preview_sources=refs;a.preview_checked_at='2026-12-04 KST';
 for(const n of a.passives)if(!d.glossary.some(g=>g.en===n.en))d.glossary.push({id:'asc-'+n.id.toLowerCase(),en:n.en,ko:n.ko,translation:'임시',definition:n.effect,note:'전직 패시브명 작업 번역. 최종 1.0 수치 아님. '+a.en,sources:n.sources});
}
const assassin=d.ascendancies.find(a=>a.en==='Assassin');assassin.preview_note='미확인 유출: PoE2DB는 가짜일 수 있다고 경고하며 vaal.tools도 공식 근거 없음을 명시. 효과·수치는 수록 보류.';assassin.preview_sources=['S721','S723'];assassin.preview_checked_at='2026-12-04 KST';
d.ascendancy_review={checked_at:'2026-12-04 KST',note:'PoE Source·Timesaver·vaal.tools·Reddit은 같은 공식 영상·전사 계열. 반복 게시를 독립 검증으로 세지 않음. Reddit 댓글은 Perfect Crime 선행 관계에 이견이 있어 연결·포인트 비용 제외. 영상 직접 프레임 판독 미완료.',sources:['S718','S719','S720','S716']};
if(!d.changelog.some(c=>c.summary.includes('패시브 카드 지도')))d.changelog.unshift({date:'2026-12-04',summary:'직업·어센던시 탭에 선택형 패시브 카드 지도 추가. 인필트레이터 7개·기사 14개 전사와 PoE2DB 바로가기, 어쌔신 유출 경고·댓글 검수 반영.'});
fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n');
